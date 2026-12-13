"""Offline Norwegian synthetic speech fixture, no network or voice cloning."""
import array, io, json, math, shutil, subprocess, wave
from pathlib import Path
RATE=16000
LINES=[('A',0,2.5,'Fant du nøkkelen?'),('B',2.5,5,'Den lå i skuffen.'),('A',5,7,'Da går vi.'),('B',7,9,'Er det her?'),('A',9,11.5,'Ja. Jeg har ventet.'),('B',11.5,14,'Da åpner vi.')]

def wav_bytes(samples):
    b=io.BytesIO()
    with wave.open(b,'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes(samples.tobytes())
    return b.getvalue()

def make_speech():
    engine=shutil.which('espeak-ng') or shutil.which('espeak')
    if not engine: raise RuntimeError('Install eSpeak NG with Norwegian voice support')
    tracks={r:array.array('h',[0])*(RATE*14) for r in ('A','B')}; report=[]
    for role,start,end,text in LINES:
        speed,pitch=(155,38) if role=='A' else (170,62)
        raw=subprocess.check_output([engine,'-v','no','-s',str(speed),'-p',str(pitch),'--stdout',text])
        def decode(data,tempo=1):
            return array.array('h',subprocess.check_output(['ffmpeg','-v','error','-i','pipe:0','-af',f'atempo={tempo}','-ac','1','-ar',str(RATE),'-f','s16le','pipe:1'],input=data))
        pcm=decode(raw); limit=int((end-start-.24)*RATE)
        if len(pcm)>limit: pcm=decode(raw,min(2,max(1,len(pcm)/limit*1.04)))
        peak=max(abs(v) for v in pcm)
        assert 0<len(pcm)<=limit and peak>100 and len(set(pcm))>100,(text,len(pcm),limit)
        pcm=array.array('h',(round(v*11000/peak) for v in pcm)); pos=round((start+.12)*RATE)
        tracks[role][pos:pos+len(pcm)]=pcm
        report.append({'role':role,'text':text,'start':start,'end':end,'speechStart':pos/RATE,'speechEnd':(pos+len(pcm))/RATE,'peak':max(abs(v) for v in pcm)})
    return {r:wav_bytes(s) for r,s in tracks.items()},report

def verify_speech_mix(pcm,tracks,report):
    decoded=array.array('h',pcm); result=[]
    for line in report:
        with wave.open(io.BytesIO(tracks[line['role']]),'rb') as w: source=array.array('h',w.readframes(w.getnframes()))
        a=round(line['speechStart']*RATE); b=round(line['speechEnd']*RATE); step=4
        ref=source[a:b:step]; power=sum(v*v for v in ref)
        best=-1
        # Opus may introduce a small alignment offset. Match original speech, not merely nonzero audio.
        for lag in range(-320,321,16):
            if a+lag<0 or b+lag>len(decoded): continue
            target=decoded[a+lag:b+lag:step]; q=sum(v*v for v in target)
            if q: best=max(best,sum(x*y for x,y in zip(ref,target))/math.sqrt(power*q))
        assert best>.55,(line['text'],best)
        result.append({**line,'correlation':round(best,4)})
    return result

if __name__=='__main__':
    out=Path(__file__).parent; tracks,report=make_speech()
    for role,data in tracks.items(): (out/f'{role}.wav').write_bytes(data)
    (out/'speech-manifest.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
    with wave.open(io.BytesIO(tracks['A']),'rb') as w: a=array.array('h',w.readframes(w.getnframes()))
    with wave.open(io.BytesIO(tracks['B']),'rb') as w: b=array.array('h',w.readframes(w.getnframes()))
    mixed=array.array('h',(int((x+y)*.56) for x,y in zip(a,b)))
    encoded=subprocess.check_output(['ffmpeg','-v','error','-i','pipe:0','-c:a','libopus','-f','ogg','pipe:1'],input=wav_bytes(mixed))
    decoded=subprocess.check_output(['ffmpeg','-v','error','-i','pipe:0','-ac','1','-ar',str(RATE),'-f','s16le','pipe:1'],input=encoded)
    print(json.dumps(verify_speech_mix(decoded,tracks,report),ensure_ascii=False,indent=2))
