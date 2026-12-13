"""Experimental Norwegian voice audition; never deploys or selects a cast."""
import hashlib
import io
import json
import math
import os
import wave
from pathlib import Path
from piper_tts import PiperVoice, SynthesisConfig
from filmwork_piper_alignment import make_cues
from filmwork_sample_speech import select_speaker

TEXTS = ("Fant du nøkkelen?", "Ja. Jeg har ventet.")
OUT = Path("filmwork-nvcc-audition")

def main():
    OUT.mkdir(exist_ok=True)
    model = Path(os.environ["FILMWORK_NVCC_MODEL"])
    with model.open("rb") as f:
        digest = hashlib.file_digest(f, "sha256").hexdigest()
    voice = PiperVoice.load(model, include_alignments=True)
    config = voice.config
    assert config.num_speakers == 10, config.num_speakers
    ids = sorted(config.speaker_id_map.items(), key=lambda kv: kv[1])
    assert [i for _,i in ids] == list(range(10)), ids
    report = {"model": model.name, "sha256": digest, "speakerCount": 10,
              "text": list(TEXTS), "attempts": [], "listeningApproved": False}
    for name, speaker_id in ids:
        for index, text in enumerate(TEXTS, 1):
            row = {"speakerId": speaker_id, "speakerKey": name, "line": index}
            report["attempts"].append(row)
            try:
                assert select_speaker(config, name, "A") == speaker_id
                buf = io.BytesIO()
                with wave.open(buf, "wb") as w:
                    phones = voice.synthesize_wav(text, w,
                        syn_config=SynthesisConfig(speaker_id=speaker_id, length_scale=1.0),
                        include_alignments=True)
                data = buf.getvalue()
                with wave.open(io.BytesIO(data), "rb") as w:
                    frames, rate = w.getnframes(), w.getframerate()
                    samples = w.readframes(frames)
                assert frames > 0 and rate > 0 and len(set(samples)) > 10
                stem = f"speaker-{speaker_id:02d}-line-{index}"
                (OUT / (stem + ".wav")).write_bytes(data)
                row.update(seconds=frames / rate, frames=frames, sampleRate=rate,
                           audio=stem + ".wav", audioSha256=hashlib.sha256(data).hexdigest())
                cues, quality = make_cues(phones, frames, 0, frames / rate)
                assert cues and math.isfinite(quality["speechCoverage"])
                (OUT / (stem + ".json")).write_text(json.dumps(
                    {"version":1,"unit":"seconds","method":"piper-synthesis-alignment-v1","cues":cues},
                    ensure_ascii=False, indent=2), encoding="utf-8")
                row.update(alignment=quality, phonemes=stem + ".json", status="pass")
            except Exception as exc:
                row.update(status="fail", error=f"{type(exc).__name__}: {exc}")
                print(row, flush=True)
    passed = [r for r in report["attempts"] if r.get("status") == "pass"]
    report["passed"] = len(passed)
    report["total"] = len(report["attempts"])
    report["completeSpeakers"] = sorted(i for i in range(10)
        if sum(r["speakerId"] == i for r in passed) == len(TEXTS))
    (OUT / "audition-report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Audition: {report['passed']}/{report['total']} alignment checks; complete speakers: {report['completeSpeakers']}")
    assert report["passed"] == 20, "Some native speech/alignment checks failed; inspect artifact"

if __name__ == "__main__":
    main()
