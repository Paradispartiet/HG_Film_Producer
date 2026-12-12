# FilmWork 12.0 RC – visual audit 2026-12-12

Reviewed the actual downloaded CI artifact from run 49016915079, not a mock-up.

- Sample WebM: 602627 bytes, VP8 480x270 and Opus 48 kHz. Independently decoded 103 video frames across the 14-second timeline (~7.4 fps, not the requested 24 fps). Rendering quality and real-time capture performance are not release-approved.
- Three corridor shots are too dark: mean RGB brightness of sampled video frames approximately 3–5 / 255; 89–95% of sampled image area below 12 / 255 (caption band excluded).
- Actor 02/03 show severe visible facial polygon artifacts, including in model-review screenshots. Candidate rigs are **not** visually approved; source geometry/materials need investigation or replacement. No cosmetic claim of repair.
- iPad-sized and mobile screenshots show cropped controls inside the cast dock, even though the document width test passed.

This patch bounds the cast controls, adds camera-aligned fill and stronger sample corridor fill, preserves low luminance in the grading pass, skips unnecessary depth taps when blur is off, and adds tests for actual dock geometry, canvas luminance and recording frame-count telemetry. The new visual results must be reviewed. Existing source actor files are unchanged.

Previous test artifacts: https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49016915079/artifacts/16635611015

Still blocked: visual actor quality, consistent frame cadence, actual iPad verification, full app checks and explicit publication approval.
