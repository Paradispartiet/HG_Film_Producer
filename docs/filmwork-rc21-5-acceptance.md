# FilmWork RC21.5 — technical acceptance, visual review

Tested commit: 4220b4b55a28b5dca87c9cb572d7e57dfd8d4984
Successful workflow: https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49230755417
Artifact: https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49230755417/artifacts/16724808100
Archive SHA256: e0dcf8ed2e35cf5115eae1d16dc82058c18ba3cdf9367d2953d20ecadc276f06 (independently matched).
Film SHA256: 08f0472ffd22d445a880a505fb201368c1ccdf1771b10288ecc0dae6ca184fa0.
Film bytes: 6,369,977; 220 archive entries including 202 PNGs.

## Verified evidence
- All 22 workflow steps succeeded. Separate FFprobe inspection: VP8 1280x720, 24 fps, 336 decoded frames, 14.000 seconds; 701 Opus audio packets, no non-increasing PTS or DTS.
- Six native Norwegian synthesized speech windows passed; distinct stable speaker identities. Export time 134.99 seconds (CI).
- 1,442 dialogue timing samples, 1,764 dialogue body states.
- All six actor/upper-garment combinations generated 46 replacement collar edges, 184 sampled positions (185 rows including duplicated seam), 1,104 collar triangles each, no fallback.
- Wave-phase 0.5 measured maximum seam mismatch before correction 0.819776 mm; after correction maximum 0.00005972 mm, no singular or limited rows. Three additional phase selections and backward seek passed.
- Static cast/costume continuity across both scenes passed after separating changing pose metrics from identity; pose fit remains independently asserted.

## Actual visual review
Compared frames at 3 and 10 seconds against RC20.3 and RC21.2. Narrower hairline coverage is visibly improved compared with RC20.3, although the hair remains cap-like. The raised collar is visible in RC21.2 and RC21.5; the original neckline silhouette remains angular, so geometric seam alignment is not the same as a naturally rounded opening. RC21.5 is visually very similar to RC21.2 at these two frames. The existing face review camera crops most of the lower neckline, limiting useful visual inspection of the collar.
No full moving-picture review or listening approval was performed.

## Next acceptance gate
Use a dedicated neckline review framing that includes chin, entire neck, shoulders and upper chest, capture stationary and moving poses, then address the base opening silhouette itself if needed. Keep current seam-fit, original animation, voice, and continuity regression checks. No production merge or deployment approved.
