"""Convert Piper phoneme sample counts to FilmWork cues.

Global proportional time fitting is not a local forced alignment.
Coverage of spoken samples is measured separately from silence.
"""
import math
import operator
import unicodedata

SUPPORTED = set("a \u0251 \u00e6 \u025b e \u028c \u0259 \u0250 u \u0289 o \u0254 \u00f8 \u0153 \u028a y \u028f i \u026a j m b p f v \u028b t d n l r \u027e \u0279 \u027d s z \u0283 \u0282 \u00e7 \u0255 \u0272 \u014b k g \u0261 h \u0288 \u0256 \u0273 \u026d x \u0294 ts t\u0283 d\u0292".split())
REST = set("^ $ _ , . ! ? ; : - \u2026 sil sp pau".split()) | {" ", "", "\n"}
MODIFIERS = "\u02d0\u02d1\u02c8\u02cc"
MIN_SPEECH_COVERAGE = .95


def make_cues(alignments, raw_frames, start, end):
    if not math.isfinite(start) or not math.isfinite(end) or start < 0 or end <= start:
        raise ValueError("Invalid alignment time window")
    raw_frames = operator.index(raw_frames)
    items = [(a.phoneme, operator.index(a.num_samples)) for a in alignments or ()]
    if not items or raw_frames <= 0 or any(n < 0 for _, n in items):
        raise ValueError("Missing alignment or invalid sample count")
    total = sum(n for _, n in items)
    if total <= 0 or abs(total - raw_frames) > max(512, raw_frames * .03):
        raise ValueError(f"Alignment/sample mismatch: {total} vs {raw_frames}")
    cues, unknown = [], {}
    cursor = spoken = silence = missing = 0
    for symbol, n in items:
        a = start + (end - start) * cursor / total
        cursor += n
        b = end if cursor == total else start + (end - start) * cursor / total
        if not n:
            continue
        phone = unicodedata.normalize("NFC", symbol)
        # Standalone stress/length markers with duration are not proven silence.
        if phone in REST:
            phone = "sil"
            silence += n
        else:
            phone = phone.translate(str.maketrans("", "", MODIFIERS))
            if phone not in SUPPORTED:
                missing += n
                unknown[symbol] = unknown.get(symbol, 0) + n
                continue
            spoken += n
        cues.append({"start": a, "end": b, "phoneme": phone})
    speech_total = spoken + missing
    speech_coverage = spoken / speech_total if speech_total else 0
    if speech_coverage < MIN_SPEECH_COVERAGE:
        raise ValueError(f"Insufficient supported speech coverage: {speech_coverage:.3f}; unknown={unknown}")
    return cues, {"coverage": (spoken + silence) / total,
                  "speechCoverage": speech_coverage, "speechSamples": spoken,
                  "silenceSamples": silence, "unknownSpeechSamples": missing,
                  "unknownSamples": unknown, "rawSamples": raw_frames,
                  "alignmentSamples": total, "sampleMismatch": total - raw_frames,
                  "timeMapping": "global-proportional"}


if __name__ == "__main__":
    import unittest
    from types import SimpleNamespace

    def seq(*pairs):
        return [SimpleNamespace(phoneme=p, num_samples=n) for p, n in pairs]

    class AlignmentTests(unittest.TestCase):
        def test_native(self):
            c, r = make_cues(seq(("^",100),("m",200),("\u0251\u02d0",600),("$",100)),1000,2,3)
            self.assertEqual([x["phoneme"] for x in c], ["sil","m","\u0251","sil"])
            self.assertEqual((c[0]["start"],c[-1]["end"]),(2,3))
            self.assertEqual((r["speechSamples"],r["silenceSamples"],r["speechCoverage"]),(800,200,1))
        def test_silence_cannot_mask_missing_speech(self):
            with self.assertRaisesRegex(ValueError,"speech coverage"):
                make_cues(seq(("_",9500),("m",300),("?unknown",200)),10000,0,1)
        def test_exact_threshold_and_gap(self):
            c,r = make_cues(seq(("m",950),("?unknown",50),("_",1000)),2000,0,2)
            self.assertEqual(r["speechCoverage"],.95)
            self.assertEqual(r["unknownSpeechSamples"],50)
            self.assertAlmostEqual(c[1]["start"]-c[0]["end"],.05)
        def test_silence_only(self):
            with self.assertRaises(ValueError): make_cues(seq(("_",1000)),1000,0,1)
        def test_zero_total(self):
            with self.assertRaises(ValueError): make_cues(seq(("m",0)),10,0,1)
        def test_negative_count(self):
            with self.assertRaises(ValueError): make_cues(seq(("m",1001),("_",-1)),1000,0,1)
        def test_fractional_count(self):
            with self.assertRaises(TypeError): make_cues(seq(("m",1000.5)),1000,0,1)
        def test_sample_mismatch(self):
            with self.assertRaises(ValueError): make_cues(seq(("m",1000)),5000,0,1)
        def test_invalid_time(self):
            for a,b in [(-1,1),(1,1),(float('nan'),1),(0,float('inf'))]:
                with self.subTest(a=a,b=b), self.assertRaises(ValueError):
                    make_cues(seq(("m",1000)),1000,a,b)
        def test_standalone_modifier_not_silence(self):
            with self.assertRaises(ValueError): make_cues(seq(("m",900),("\u02d0",100)),1000,0,1)
        def test_zero_count_unknown_ignored(self):
            _,r = make_cues(seq(("m",1000),("?unknown",0)),1000,0,1)
            self.assertEqual(r["unknownSamples"],{})
        def test_proportional_fit_is_disclosed(self):
            c,r = make_cues(seq(("m",250),("a",750)),1000,3,5)
            self.assertEqual(c[0]["end"],3.5)
            self.assertEqual(r["timeMapping"],"global-proportional")
    unittest.main()
