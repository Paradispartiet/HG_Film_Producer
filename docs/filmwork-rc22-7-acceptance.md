# RC22.7 technical acceptance and RC23 priorities

Commit 3af8372561c3cf4dcb3ad7cb1ba89ce577f73307. Workflows #117, #119 and #123 completed successfully. Final workflow: https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49272146103. Artifact 16743992555.

Independent inspection: 222 archive entries, 202 PNGs. Film 6,035,173 bytes, SHA256 cc7edaef8c7c748a201a1e2dc24671c904ecdd7b1cea72ae66d9fa3cb54f40c5. VP8 1280x720, 24 fps, 336 decoded frames, 14.000s. 701 Opus packets, zero non-increasing PTS/DTS. CI export 232.61s; six Norwegian speech windows passed.

All 10 hairstyle/model combinations, 18,050 authored emotion states, 18,050 shared face/gaze states, 5,324 posture configurations passed. All 104 transferred mouth-anchor deltas preserved in all four expression fields on both models. Expression affected vertex counts (channels lift, drop, brow lift, brow knit): actor-02 [124,120,159,146], actor-03 [124,120,166,148].

Rendered contrast, pixels with max RGB difference >=10:
| Expression | Actor 02 RC22.2 | Actor 02 RC22.7 | Actor 03 RC22.2 | Actor 03 RC22.7 |
|---|---:|---:|---:|---:|
| Smile |109|108|322|457|
| Anger |869|1223|1248 |1671|
| Sadness |106|106|463|629|
| Fear |58|371|938|1435|
| Surprise |398|1146|1369|2033|
| Focus |386|681|798|1066|

Actual RC22.3/22.7 hair comparison: narrower stochastic fringe clearly visible; cap-like silhouette persists. Actual RC22.2/22.7 face comparison: changes still modest; smile on actor-02 not convincingly recognizable. Pixel contrast is not emotion recognition. Full motion review and listening approval outstanding.

RC23 priority: improve explicit mouth-corner and cheek articulation with speech-compatible expression mixing, test eyelid/lip separation, measure landmarks and review rendered expressions. Do not increase mesh counts or amplitude indiscriminately. Keep original GLBs unchanged and retain regression gates. No production merge or deployment authorized.
