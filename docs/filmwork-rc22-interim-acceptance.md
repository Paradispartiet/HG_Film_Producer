# RC22.5 interim acceptance: RC22.2 verified, later renders pending

Latest independently inspected finished film: RC22.2, commit bd2ccb63862b70e89b57379e6f2e92ef64c772ae, workflow https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49267221947, artifact https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49267221947/artifacts/16741077521.

Independent FFprobe: VP8 1280x720, 24 fps, 336 decoded frames, 14.000 seconds, 701 Opus packets, zero non-increasing PTS/DTS. Film 6,372,014 bytes; SHA256 26129e1cecde5d66b3ba29fa6a0112e55a72aa4cd90578ad9f971899278966f8. Archive 220 entries, 202 PNGs. CI export 228.64 s. All 18,050 authored emotion states passed. Expression normal affected vertices: actor-02 [210,204,207,161], actor-03 [210,204,209,159].

## Visual review
Compared actual smile and anger review screenshots with RC21.5. Changes remain modest, particularly the smile; no recognition or naturalism approval. New bust framing reveals an angular neck opening despite precise seam alignment. The old collar framing was tighter, so do not compare collar images as identical camera positions.

Independent screenshot comparison against the neutral frame, using the viewport crop x=36..847, y=173..714. Counts of pixels with max RGB channel difference >=10 (not an emotion-recognition score):
| Expression | actor-02 | actor-03 |
| --- | ---: | ---: |
| Smile | 109 | 322 |
| Anger | 869 | 1248 |
| Sadness | 106 | 463 |
| Fear | 58 | 938 |
| Surprise | 398 | 1369 |
| Focus | 386 | 798 |

RC22.5 adds a conservative minimum rendered contrast test (20 pixels with >=10 max channel difference) and JSON diagnostics for all 12 actor-expression combinations. This detects an invisible regression but cannot establish human emotional readability.

RC22.3 workflow #109 (49270221124) and RC22.4 #116 (49270607296) were rendering when last checked; do not label the RC22.2 export RC22.5. No full motion review or listening approval. No production merge or deployment authorized.
