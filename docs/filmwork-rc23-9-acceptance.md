# RC23.9 technical acceptance, visual rejection

Candidate commit 2280d55b0e4ae27e4f4533ff2e22228b44b1bf05. Workflow #154 (49404018103) success. Previous #147 (speech correction) and #151 (active anterior landmarks) also success. RC23.1–23.8 six feature packages are technically validated.

188,946 sampled combinations: 3,993 corner/speech, 9,261 cheek/jaw, 161,051 aperture/blink, 14,641 local speech correction. Counts are sampled combinations, not separate independent test cases. Actual GLB actor geometry, browser morph integration, 16 synchronized facial channels, six Norwegian speech windows and final export passed.

Artifact 16816387072 (37,549,177 bytes, 228 entries, 208 PNGs); film 6,035,456 bytes, SHA256 eedfdce99db3f71da3d985530b07f19fe281ec3d5b422153c0ae46766f7f023e. Independently decoded 336 VP8 frames, 1280x720, 24fps, duration 14.0s; 701 Opus packets with strictly increasing PTS/DTS, zero violations. CI export 139.99s.

Rendered contrast at max RGB delta >=10:
| Expression | 02 RC23.3 | 02 RC23.8 | 03 RC23.3 | 03 RC23.8 |
|---|---:|---:|---:|---:|
| Smile |2547|2867|3025|3324|
| Sadness |478|908|1013|1483|
| Anger |3046|3209|3718|3884|
| Fear |1393|1613|2639|2830|
| Surprise |2328|2328|3371|3371|
| Focus |2116|2156|2706|2759|

Inspected matched close-up screenshots of RC23.3 smile and RC23.8 smile, sadness and pressed speech. Eye aperture changes are clear but mouth contour is still near neutral; lips are visibly parted even in the pressed-speech diagnostic. The closed-phoneme regression proves weights, not physical lip contact. Geometric anchor displacement alone has not delivered a convincing smile. Do not approve visual realism, claim physical closure, or continue raising arbitrary amplitudes. Next investigate actual lip-edge geometry/UV features and paired upper/lower lip seam, then design explicit smile and closure deformation constrained by contact and symmetry. Full motion and audio listening acceptance outstanding. No merge or production deployment.
