# RC23 interim technical and visual review

RC23.1 commit 4d9750b131f48ddd110b8dae63bbb4f7853bfebc passed workflow #130 (49394287089), artifact 16812170335. Independently checked WebM: 6,029,925 bytes, SHA256 bb720739fd90410c46e23e3820af1e7b31a08f875a67b9cb8ff4391a855c1061; 1280x720, 24 fps, 336 decoded frames, 701 audio packets with strictly increasing PTS/DTS. Archive 222 entries, 202 PNGs. CI export 137.88s. 3993 corner mixing states passed. Affected corner vertices actor-02 [112,102], actor-03 [116,112].

Rendered contrast counts (max RGB delta >=10, from neutral):
| Expression | 02 RC22.7 | 02 RC23.1 | 03 RC22.7 | 03 RC23.1 |
|---|---:|---:|---:|---:|
| Smile |108|392|457|746|
| Sadness |106|386|629|906|
| Anger |1223|1352|1671|1819|
| Fear |371|513|1435|1606|
| Surprise |1146|1146|2033|2033|
| Focus |681|739|1066|1157|

Actual matched screenshots inspected: mouth corners change, but the neutral, smile and sadness expressions still look remarkably similar. Strong pixel changes do not prove recognizable emotions. The independent cheek and eyelid work should be evaluated before further increases in amplitude. Full motion and audio listening approval outstanding.

RC23.2 (#135), RC23.3 (#142), RC23.4 (#147) queued at initial review. Do not describe RC23.1 media as a complete RC23.5 export. No production deployment authorized.

## Independent preflight while CI is queued

The latest RC23.4 code is at ec8cd607b8d9da1da026643570a5550ecb4af81d. Retrieved binary GLB parts directly from that Git revision and decoded POSITION and triangle index accessors. Recalculated the corner landmarks and RC23.2 cheek displacement formula in a separate JavaScript execution, restricted to retained body vertices and excluding all 104 mouth transfer anchors.

| Model | Retained body vertices | Cheek vertices left/right | Maximum displacement | Eye-to-corner vertical gap |
|---|---:|---:|---:|---:|
| actor-02 | 14517 | 214 / 214 | 3.911 mm | 82.816 mm |
| actor-03 | 14517 | 216 / 216 | 3.868 mm | 81.781 mm |

Both have bilateral positive cheek lift and displacement below 5.5 mm. No new mesh or topology changes.

Separately executed copied scalar formulas from RC23.2–23.4: 9,261 cheek/jaw, 161,051 blink/emotion and 14,641 speech release combinations; 184,953 total, zero failed assertions. These are independent numeric preflight checks, not an invocation of the repository modules or validation of browser rendering. Do not count them as additional unique test combinations beyond the existing regression suite.

Full CI runs #135, #142, #147 still queued at preflight. Shader/morph integration, animation, beard synchronization, real browser output and HD production remain unverified for the combined RC23.4. No merge, publication, or further feature commits during this preflight.
