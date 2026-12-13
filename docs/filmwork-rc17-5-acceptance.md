# FilmWork RC17.5 — candidate acceptance review

Tested source: b2ca4109f96dad0cd06b7da134ba7988ba9ecc75
CI: https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49138059783
Film and actor-review artifact: https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49138059783/artifacts/16686741278

## Technical acceptance

The complete candidate workflow passed. RC17 adds 11,011 stubble-density samples, 1,442 scalp-contour samples and 10,201 skin-material samples, alongside the existing regression suite. These are sampled parameter values, not distinct test cases.
The real meshes have 477/479 affected stubble vertices and 1,246/1,252 regional skin-response vertices respectively. The artifact contains 147 actor-review screenshots and 21 film-related screenshots.

Independent FFprobe inspection of all three downloaded exports:
| Metric | RC15 | RC16 | RC17 |
|---|---:|---:|---:|
| Width x height | 1280x720 | 1280x720 | 1280x720 |
| Duration | 14.000 s | 14.000 s | 14.000 s |
| Video frames | 336 | 336 | 336 |
| Opus packets | 702 | 701 | 701 |
| Duplicate/reversed PTS | 1 | 0 | 0 |
| Duplicate/reversed DTS | 1 | 0 | 0 |
| Packet interval | 0–20 ms | 20 ms | 20 ms |

RC17 film SHA256: b77957dbe0eb6f0b0bdcf77b9325461202d8ba904e979469a9f59e9a15086745

## Visual review: partial improvement, not accepted

Compared exported frames at 3 s and 10 s for RC15, RC16 and RC17, and actor-review screenshots for stubble, swept hair and sweater.
- Dark polygon patches around the mouth and chin are no longer visible in the RC17 close-up. Skin-attached stubble is much subtler, nearly invisible at this distance; do not claim realistic visible stubble yet.
- Hair silhouette is narrower and follows the head more closely; the solid cap is still helmet-like and the front contour is scalloped.
- Sweater neckline remains jagged, with a visible dark gap at the shoulders. Turning in the edges did not fix the underlying boundary. Full-figure actor-review images also reveal exposed skin near the waist when the sweater is selected with the base trousers.
- Skin changes are subtle and not independently isolated by an A/B render. No claim of physical subsurface scattering or photorealism.
- The RC17 HD export took 208.63 s, compared with 165.02 s for RC16 on separate CI runs. This is an observed timing difference, not a controlled performance benchmark.
- Listening approval and full moving-picture review remain outstanding.

## Next phase

RC18 should focus on visible defects rather than more parameter sweeps:
1. Replace the artificial scalp-cap silhouette with hair geometry/coverage derived from the source head, including a useful source-hair baseline and a side-by-side rendering.
2. Repair underlying neckline and waist coverage, not merely the raised edge; compare skin/garment overlap in actual moving poses.
3. Evaluate visible stubble under consistent close-up lighting against the clean-shaven baseline.
4. Review motion and listen to both dialogue voices before acceptance.

This is a validation-only candidate, separate from draft PR #1135. Do not merge or deploy without approval.
