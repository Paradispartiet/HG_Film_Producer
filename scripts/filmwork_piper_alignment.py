"""Convert Piper's own phoneme sample counts to FilmWork cues.

Time fitting is a global proportional approximation if ffmpeg atempo was used.
Unsupported nonzero symbols are reported, never relabelled as known phonemes.
"""
import math, unicodedata
SUPPORTED=set("a ɑ æ ɛ e ʌ ə ɐ u ʉ o ɔ ø œ ʊ y ʏ i ɪ j m b p f v ʋ t d n l r ɾ ɹ ɽ s z ʃ ʂ ç ɕ ɲ ŋ k g ɡ h ʈ ɖ ɳ ɭ x ʔ ts tʃ dʒ".split())
REST=set("^ $ _ , . ! ? ; : - …".split())|{" ","","\n"}
def make_cues(alignments,raw_frames,start,end):
    if not alignments or raw_frames<=0 or not math.isfinite(start) or not math.isfinite(end) or end<=start:
        raise ValueError("Missing Piper alignment or invalid duration")
    total=sum(int(a.num_samples) for a in alignments)
    if abs(total-raw_frames)>max(512,raw_frames*.03): raise ValueError(f"Alignment/sample mismatch: {total} vs {raw_frames}")
    cues=[]; cursor=0; unknown={}; covered=0
    for item in alignments:
        n=int(item.num_samples)
        if n<0: raise ValueError("Negative phone duration")
        a=start+(end-start)*cursor/total;cursor+=n;b=start+(end-start)*cursor/total
        if not n: continue
        phone=unicodedata.normalize("NFC",item.phoneme).translate(str.maketrans("","","ːˑˈˌ"))
        if phone in REST: phone="sil"
        if phone not in SUPPORTED and phone!="sil":
            unknown[item.phoneme]=unknown.get(item.phoneme,0)+n
            continue
        cues.append({"start":a,"end":b,"phoneme":phone});covered+=n
    if not cues or covered/total<.65: raise ValueError(f"Insufficient supported phone coverage: {covered/total:.2f}")
    return cues,{"coverage":covered/total,"unknownSamples":unknown,"rawSamples":raw_frames,"alignmentSamples":total}

if __name__=="__main__":
    from types import SimpleNamespace
    seq=[SimpleNamespace(phoneme=p,num_samples=n) for p,n in [("^",100),("m",200),("ɑ",600),("ː",100),("$",100)]]
    c,r=make_cues(seq,1100,2,3)
    assert len(c)==5 and c[0]["start"]==2 and c[-1]["end"]==3 and r["coverage"]==1
    assert c[1]["phoneme"]=="m" and c[2]["phoneme"]=="ɑ"
    try: make_cues(seq,5000,2,3)
    except ValueError: pass
    else: raise AssertionError("Invalid sample counts accepted")
    print("PASS Piper alignment conversion and duration guard")
