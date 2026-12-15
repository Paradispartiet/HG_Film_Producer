"""Offline Norwegian synthetic speech fixture, no network or voice cloning."""
import array, hashlib, io, json, math, os, shutil, subprocess, wave
from pathlib import Path
RATE=16000
LINES=[('A',0,2.5,'Fant du nøkkelen?'),('B',2.5,5,'Den lå i skuffen.'),('A',5,7,'Da går vi.'),('B',7,9,'Er det her?'),('A',9,11.5,'Ja. Jeg har ventet.'),('B',11.5,14,'Da åpner vi.')]

# Separate native speech stress fixture. Same shot windows and roles as the
# authored film, but never used as its soundtrack or captions.
CONTACT_LINES=[
    ('A',0,2.5,'Mamma ba pappa.'),
    ('B',2.5,5,'Pappa ba mamma.'),
    ('A',5,7,'Min blå pose.'),
    ('B',7,9,'Min brune pakke.'),
    ('A',9,11.5,'Bli med på tur.'),
    ('B',11.5,14,'Pakk med mat.'),
]

def speech_fixture_lines(lines=LINES):
    """Validate a 14-second two-role fixture with the authored shot windows."""
    lines=list(lines)
    if len(lines)!=len(LINES):
        raise ValueError('Unexpected fixture line count')
    for original,line in zip(LINES,lines,strict=True):
        if len(line)!=4 or tuple(line[:3])!=tuple(original[:3]) or not isinstance(line[3],str) or not line[3].strip():
            raise ValueError('Unexpected fixture role, timing or empty text')
    return lines

def wav_bytes(samples):
    b=io.BytesIO()
    with wave.open(b,'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes(samples.tobytes())
    return b.getvalue()

def select_speaker(config, requested, role):
    """Resolve a numeric ID or a configured speaker key, without silent fallback."""
    count = int(config.num_speakers)
    if count < 1:
        raise ValueError(f'Invalid speaker count for role {role}')
    if requested is None:
        speaker = getattr(config, 'default_speaker_id', 0)
        speaker = 0 if speaker is None else speaker
    elif requested in config.speaker_id_map:
        speaker = config.speaker_id_map[requested]
    else:
        try:
            speaker = int(requested)
        except (ValueError, TypeError) as exc:
            raise ValueError(f'Unknown speaker for role {role}: {requested}') from exc
    if not isinstance(speaker, int) or not 0 <= speaker < count:
        raise ValueError(f'Speaker out of range for role {role}: {speaker}/{count}')
    return speaker


def speech_backend():
    backend=os.environ.get('FILMWORK_SPEECH_ENGINE','espeak')
    if backend=='espeak':
        engine=shutil.which('espeak-ng') or shutil.which('espeak')
        if not engine: raise RuntimeError('Install eSpeak NG with Norwegian voice support')
        def speak(role,text):
            speed,pitch=(155,38) if role=='A' else (170,62)
            return subprocess.check_output([engine,'-v','no','-s',str(speed),'-p',str(pitch),'--stdout',text]), {'engine':'espeak','language':'no','speed':speed,'pitch':pitch}
        return speak
    if backend!='piper': raise ValueError('Unknown speech engine')
    from piper_tts import PiperVoice, SynthesisConfig
    align=os.environ.get("FILMWORK_PIPER_ALIGNMENT")=="1"
    voices={}
    for role in ('A','B'):
        path=os.environ.get('FILMWORK_PIPER_MODEL_'+role) or os.environ.get('FILMWORK_PIPER_MODEL')
        if not path or not Path(path).is_file(): raise RuntimeError('Missing local Piper model for role '+role)
        path=Path(path).resolve()
        if path not in voices:
            with path.open('rb') as model: digest=hashlib.file_digest(model,'sha256').hexdigest()
            voices[path]=(PiperVoice.load(path,include_alignments=align),digest)
        voice,digest=voices[path]
        speaker=select_speaker(voice.config,os.environ.get('FILMWORK_PIPER_SPEAKER_'+role),role)
        voices[role]=(path,voice,digest,speaker)
    distinct_model=voices['A'][2]!=voices['B'][2]
    distinct_identity=(voices['A'][2],voices['A'][3])!=(voices['B'][2],voices['B'][3])
    if os.environ.get('FILMWORK_REQUIRE_DISTINCT_VOICES')=='1' and not distinct_identity:
        raise ValueError('Roles A and B must use different model/speaker identities')
    def speak(role,text,length_scale=None):
        path,voice,digest,speaker=voices[role]; scale=length_scale if length_scale is not None else (.92 if role=='A' else .84)
        b=io.BytesIO()
        with wave.open(b,'wb') as w:
            phone_alignments=voice.synthesize_wav(text,w,syn_config=SynthesisConfig(speaker_id=speaker if voice.config.num_speakers>1 else None,length_scale=scale,noise_scale=.5,noise_w_scale=.333,sentence_silence=.08),include_alignments=align)
        return b.getvalue(), {'engine':'piper','model':path.name,'modelSha256':digest,'lengthScale':scale,'distinctModel':distinct_model,'distinctIdentity':distinct_identity,'speakerId':speaker,'speakerCount':voice.config.num_speakers, '_alignments':phone_alignments}
    return speak

def fit_speech(speak, decode, role, text, limit, require_alignment=False):
    """Prefer native synthesis timing; never time-stretch aligned speech."""
    if limit <= 0:
        raise ValueError('Invalid dialogue window')
    raw, provenance = speak(role, text)
    pcm = decode(raw)
    attempts = 1
    if not len(pcm):
        raise ValueError('Empty synthesized speech')
    if provenance.get('engine') == 'piper':
        while len(pcm) > limit and attempts < 4:
            old_scale = provenance['lengthScale']
            scale = max(.70, old_scale * min(.94, limit / len(pcm) * .97))
            if scale >= old_scale - .0001:
                break
            raw, provenance = speak(role, text, length_scale=scale)
            pcm = decode(raw)
            attempts += 1
            if not len(pcm):
                raise ValueError('Empty synthesized speech')
    tempo = 1
    if len(pcm) > limit:
        if require_alignment:
            raise ValueError(f'Native speech exceeds dialogue window for {role}: {len(pcm)} > {limit}; extend the shot or change the script')
        tempo = min(2, max(1, len(pcm) / limit * 1.04))
        pcm = decode(raw, tempo)
    if not 0 < len(pcm) <= limit:
        raise ValueError('Speech does not fit dialogue window')
    provenance.update(fitTempo=tempo, synthesisAttempts=attempts,
                      fitMethod='native-synthesis' if tempo == 1 else 'atempo-approximate')
    return raw, pcm, provenance

def make_speech(lines=LINES):
    lines=speech_fixture_lines(lines)
    speak=speech_backend()
    tracks={r:array.array('h',[0])*(RATE*14) for r in ('A','B')}; report=[]
    for role,start,end,text in lines:
        def decode(data,tempo=1):
            filters=['-af',f'atempo={tempo}'] if tempo != 1 else []
            return array.array('h',subprocess.check_output(['ffmpeg','-v','error','-i','pipe:0',*filters,'-ac','1','-ar',str(RATE),'-f','s16le','pipe:1'],input=data))
        limit=int((end-start-.24)*RATE)
        raw,pcm,provenance=fit_speech(speak,decode,role,text,limit,
            require_alignment=os.environ.get('FILMWORK_PIPER_ALIGNMENT')=='1')
        alignments=provenance.pop('_alignments',None)
        if os.environ.get('FILMWORK_PIPER_ALIGNMENT')=='1' and not alignments: raise RuntimeError('Piper returned no phoneme sample alignments')
        peak=max(abs(v) for v in pcm)
        assert 0<len(pcm)<=limit and peak>100 and len(set(pcm))>100,(text,len(pcm),limit)
        pcm=array.array('h',(round(v*11000/peak) for v in pcm)); pos=round((start+.12)*RATE)
        tracks[role][pos:pos+len(pcm)]=pcm
        phone_cues=[]
        if alignments:
            from filmwork_piper_alignment import make_cues
            with wave.open(io.BytesIO(raw),'rb') as w: raw_frames=w.getnframes()
            phone_cues,alignment_info=make_cues(alignments,raw_frames,pos/RATE,(pos+len(pcm))/RATE)
            provenance['alignment']=alignment_info
        report.append({'phoneCues':phone_cues,'role':role,'text':text,'start':start,'end':end,'speechStart':pos/RATE,'speechEnd':(pos+len(pcm))/RATE,'peak':max(abs(v) for v in pcm),'voice':provenance})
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
