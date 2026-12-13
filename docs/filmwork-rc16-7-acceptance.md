# FilmWork RC16.7 — candidate acceptance review

Tested source: 8a8106e9193740d31e48400925530abe0e2930ea
CI: https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49122807474
Film and actor-review artifact: https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49122807474/artifacts/16680805618

## Technical acceptance

All steps passed, including the real actor review, all six dialogue windows, 20/20 NVCC voice samples, 336 video timestamps, 701 audio packets, and the independent free-film archive. The camera, gaze, body acting and tailoring regressions covered 964, 8646, 3364 and 4545 samples respectively; rim lighting covered 1323 samples. These are sampled poses or parameter values, not distinct test cases.

Independent FFprobe inspection of the downloaded exports:
| Metric | RC15 | RC16 candidate |
|---|---:|---:|
| Width x height | 1280x720 | 1280x720 |
| Duration | 14.000 s | 14.000 s |
| Video frames | 336 | 336 |
| Opus packets | 702 | 701 |
| Duplicate/reversed PTS | 1 | 0 |
| Duplicate/reversed DTS | 1 | 0 |
| Packet interval | 0–20 ms | 20 ms |

RC16 film SHA256: ff787982343813c925f00df2cfb4ab795b888576b61dc7f8036a1a6640312dd6

## Visual acceptance: not passed

The two exported frames at 3 s and 10 s were compared at the same size and time. RC16 has more visible cool edge light in the night scene and altered hairline contours, but the visual improvement is modest. Both hair caps remain helmet-like; stubble reads as abrupt dark polygons around the mouth and jaw, and the sweater has an irregular opening at the neck. No claim of photorealism, realistic cloth dynamics, or convincing acting follows from the technical checks. Listening approval remains outstanding.

## Next visual work

1. Replace the stubble shell look with an anatomically bounded fine-grain skin-attached treatment; verify mouth clearance, multiple lighting angles and facial morph independence.
2. Improve scalp fit and silhouette rather than simply adding triangles or roughness.
3. Correct neck openings and garment overlap with targeted close-up tests.
4. Compare actual exported frames and evaluate complete moving footage and dialogue by viewing/listening.

The candidate is separate from draft PR #1135, and is not approved for merge or deployment. Keep the tested film as a stable reference.
