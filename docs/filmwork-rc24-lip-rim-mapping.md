# RC24.1 — measured source lip rims

Both original GLB meshes have a closed welded body surface; raw UV boundaries identify the external lip-to-mouth-interior transitions. The actor-02 diffuse atlas was visually inspected. Its lip patch is centered near pixel (465,265) at 512x512; matching UV topology and symmetric vertex coordinates were independently checked on both actors. This is a source-specific seam mapping, not a generic anatomical detector.

Implemented public/filmwork-actor-lip-rims.mjs: trace 25 upper and 15 lower rim entries in source topology, sharing two commissure endpoints (38 unique rim vertices). Identify position-coincident aliases to preserve UV seams during future deformation. Validate every path edge is a raw boundary, UV range, strict left-to-right order and welded aliases. Generate 37 lateral comparison positions per model by piecewise-linear interpolation; compare vertical, depth and Euclidean gap at equal x.

Independent preflight directly decoded GLB POSITION, TEXCOORD_0 and triangle index data from commit 8e088d605ead0a13e1006d81a51b4c3577533c34 and recalculated the mapped rim measurements:
| Model | Mouth width mm | Center 3D gap mm | Maximum 3D gap mm | Maximum vertical gap mm | Rim aliases |
|---|---:|---:|---:|---:|---:|
| actor-02 |44.991|1.145|3.533|2.565|77|
| actor-03 |44.583|1.090|3.496|2.589|77|

Zero path-edge, ordering, UV-range or alias failures in independent preflight. 38 raw boundary edges per actor. Gap measures the source exterior-to-interior UV seam, not necessarily visible opening from every camera angle. No physical lip closure, new morph, changed animation, or rendered visual improvement is claimed in RC24.1.

Next: constrained contact deformation using common lateral sample geometry, preserving coincident aliases and smooth surrounding displacement; verify residual gap, triangle orientation, pose interaction and actual rendered closed speech. The actual regression module has been added to the existing wardrobe CI and the lip module is included in workflow triggers. Full CI pending. No merge or deployment.

## RC24.2 — orientation-guarded contact prototype

CI #156 stopped in the test accessor: missing VEC2 dimension produced a NaN UV byte offset. Corrected in 8032e29118906fdf20114f54a720eb14ac31114a; no source model changes.

Implemented a shared midpoint curve between the two traced UV rims, with identical displacement for all coincident aliases and smooth local falloff. The first unrestricted candidate reduced the maximum measured gap by about 90%, but inverted eight affected triangles on each model. It is rejected. Added a sampled orientation/area guard (64 deformation increments, local bisection at first rejected increment, minimum normal cosine .05, minimum relative doubled triangle area .10). No claim of continuous collision detection.

Executed the actual repository module (verified blob d8171e7c595e72a4743e00ed12173a5c381671a8, export declarations adapted to the isolated JS execution environment) on original GLB positions, UV and indices from revision ce5e7c7b4d8da9a05a4f407fbbcb3ba58ef05528.

| Model | Baseline max gap mm | Unguarded max gap mm | Guarded max gap mm | Guarded center gap mm | Guarded mean gap mm | Guarded weight | Checked triangles | Rejected at guarded weight |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| actor-02 |3.533|0.348|1.160|0.306|0.580|0.732813|684|0|
| actor-03 |3.496|0.338|1.007|0.242|0.492|0.778236|686|0|

331 candidate vertices per model, 77 coincident lip aliases per model, maximum guarded displacement 1.295 / 1.360 mm. Minimum normal cosine .452 / .302; minimum relative triangle area approximately .100001 on both. These are bind-space sampled results, not physical lip contact or a real-time animation test. The guard limits the deformation before full closure. Further local deformation refinement is required; no runtime morph integration or new film export claimed. Regression added in ce5e7c7b4d8da9a05a4f407fbbcb3ba58ef05528; run #160 queued at review. Production unchanged.


## RC24.3 — local contact and shared smile arc

The RC24.2 NVCC audition run [#160](https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49523615930) succeeded and verified the previous guarded contact metrics. It did not render that contact morph. RC24.3 selects from six local radii per shape (12 profiles per actor), retaining the previous RC24.2 default unchanged. The smile target raises the shared contact line toward the corners by at most 1.5 mm. Extra orientation/area margins are used during profile selection. A separate check validates the actual Float32 fields at 65 weights along rest-to-neutral, rest-to-smile and neutral-to-smile paths. No continuous collision detection, runtime integration or visual approval is claimed.

Independent execution used the repository module adapted to the isolated JS environment, with the original POSITION/UV/index accessors at revision ff407f79166aef55f149b08d52fab08e1aed4264. Results:

| Actor | RC24.2 max gap mm | Refined neutral gap mm | Refined smile gap mm | Relative corner lift mm | Transition triangles | Rejected sampled triangle states |
|---|---:|---:|---:|---:|---:|---:|
| actor-02 | 1.160 | 1.026 | 1.143 | 1.105 | 576 | 0 |
| actor-03 | 1.007 | 0.591 | 0.991 | 1.173 | 412 | 0 |

Both poses preserve all mapped rim aliases, have zero lateral displacement, and only affect retained body vertices. Regressions added to the existing audition test. Residual UV seam distance remains; the actual visible mouth, expression/viseme combinations and HD render still require validation. No production merge.


## RC24.4 — phoneme-driven contact integration

Append two named relative position/normal morphs without changing the existing jaw, lipPress, expression or eyelid channel mappings. The actor review and film extra-cast paths synchronize contact only after all other facial weights. The continuous envelope uses the existing press/round/jaw inputs (including Piper when supplied by the film pipeline); F/V, round/spread/open vowels and rest do not activate full contact. Source-geometry review disables the correction. The local guard compares the actual combined bind-space pose to the proposed correction along sampled increments and rejects a correction if either measured max or mean rim gap worsens. Previously unsafe geometry is not certified and must not worsen. This is not continuous collision detection or a post-skinning guarantee.

Independent preflight used the original positions, UVs and retained indices of both actors and the transferred jaw field, existing viseme and expression fields. Across 70 canonical pose/smile combinations, all 10 closed cases activated and reduced the gap; 60 other canonical poses stayed inactive. Maximum gap for neutral closure: 1.026 / 0.591 mm; full smile closure: 1.143 / 0.991 mm. No physical closure or visual approval is claimed. The checked-in regression additionally uses the original actor-02 native jaw accessor, eyelid fields, and 306 mixed phoneme states per actor. Browser regression checks activation and reset. CI and new HD output pending.


## RC24.5 — HD integration regression and native phone evidence

Run [#161](https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49529068270) completed successfully. Run [#162](https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49531952610) verified the actual native actor-02 jaw and transferred actor-03 jaw: both passed 35 canonical poses and 306 mixed phoneme transitions (70 and 612 total). The actor-02 browser review passed the new contact activation/reset tests, then stopped at the old hard-coded 16-channel beard assertion. The beard already copies and synchronizes all source channels by name; RC24.4 adds two, making 18. RC24.5 checks the exact channel name set and adds direct weight synchronization and deterministic reset checks for the three mesh beard styles on both actors. The native Piper director sample additionally checks all actual bilabial cue midpoints, with a temporary exact-time seek step, measures the active actor's improvement and verifies that the listening actor stays inactive. It saves contact diagnostics and screenshots separately from the existing six open-phoneme checks. No change to script, assets, production branch or existing HD media acceptance criteria. Full browser/render run pending.


## RC25.0 — isolated visual contact review

Independent review downloaded the original screenshots from [run #161](https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49529068270/artifacts/16876650003) and partial browser artifact [run #162](https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49531952610/artifacts/16875785949). In actor-02 screenshot pixels x=[382,510), y=[603,665), with the same 1194x834 viewport, the closed pose had 817 changed pixels (105 with maximum channel delta >=10), and smiling pressed speech had 812 (76 >=10). Rest, round, spread, F/V-contact, smile alone and smiling rounded speech were pixel-identical in that crop. The rendered difference is subtle; a visible dark lip line remains. Pixel difference does not certify realistic closure. The prior 14-second film's native cue tracks also contain only one literal M/B/P cue (role B, /p/, about 35 ms). More representative speech is needed before generalizing visual quality.

This revision adds a default-on, review-only geometric-contact A/B control, disabled for the original actor and source-layer mode. The film runtime and authored assets remain unchanged. Automated browser review captures both on/off canvas states at -35, 0, +35 degrees with neutral and smiling closed poses for each candidate actor: 12 paired views, 24 canvas images and 10 non-contact/open-jaw negative controls. It compares unchanged original morph weights, requires a visible pixel delta in closure poses, verifies deterministic restoration and saves JSON contrast/geometry evidence. These are newly added tests, not yet executed by CI. The screen comparison does not substitute for human visual acceptance.


## RC25.1 — locally projected lip surface candidate

The previous midpoint approach limited the entire shape when a few local triangles became compressed. An independent geometric experiment on both original POSITION/UV/index accessors tested 12 profiles per actor (three radii, two anterior-roll settings, two expressions). The selected profiles use 4 mm neutral and 8 mm smiling radii, a bounded 0.3 mm anterior-roll target, grouped welded vertices, and 100 local projection sweeps. X positions remain fixed; signed triangle-area projection redistributes the deformation through surrounding vertices. Original Float32 triangles are then independently checked using the existing orientation/area guard. This is not a collision or anatomical volume solver.

| Actor | Previous neutral max gap mm | Projected neutral max gap mm | Previous smile max gap mm | Projected smile max gap mm | Center gap mm | Smile transition triangles |
|---|---:|---:|---:|---:|---:|---:|
| actor-02 | 1.026 | 0.367 | 1.143 | 0.364 | 0 | 840 |
| actor-03 | 0.591 | 0.352 | 0.991 | 0.352 | 0 | 834 |

The selected independent profiles passed at full weight, with zero rejected sampled smile-transition triangle states; relative corner lift is about 1.38 mm for each. A dark texture line may remain, and a zero mapped center distance is not physical closure or human visual approval. Added regression checks compare the existing and candidate fields against native jaw, eyelids, all expressions/visemes and 612 mixed states; they also check all position-group aliases, bounded support, normal fields and sampled rest paths. The candidate is separate from the film runtime until the combined pose preflight is checked.


## RC25.1 — candidate integration

Run [#163](https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49541823073) completed successfully, including the one actual Piper bilabial cue, 336 HD video timestamps, 701 audio packets and the complete 14-second film. The separate RC25.1 commit passed the geometry step of [#165](https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49543749597), including native jaw regression tests. Independently executing the committed solver with both original models and transferred jaw fields confirmed all 70 canonical and 612 mixed states; 10 closed states improved, none of the 612 mixed states required a guard limit. The runtime now uses the projected surface in the same two existing morph channels; the on/off review remains available. No change to original meshes, voice data or production branch. Browser and HD export assertions now identify the projected surface so the next rendered artifact cannot be mistaken for the old midpoint field. New browser/HD validation pending.


## RC25.2 — rim-protected jaw and cheek support

The full projected lip-surface integration [run #166](https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49544048647) passed including both actors, all 12 contact A/B views, one actual Piper bilabial cue and the complete 336-frame HD film. RC25.2 adds three relative skin fields, using verified lip landmarks to guide jaw/chin following and opposing inward/outward cheek movements for rounded/spread vowels. Welded vertex groups receive identical deltas, lip rim support fades out within 8 mm, and the fields are bounded to 3 mm. Existing 18 channels keep their indices; three new channels follow them. The support fades out at strong lip press. The runtime evaluates the actual current bind-space pose first; the lip contact guard then receives the accepted support fields. An analytic quadratic minimum checks projected signed triangle area along the entire linear support path, including its interior extrema. This is not a biomechanical simulation, a collision solver or post-skinning certification.

Independent execution on the original position/UV/index accessors of both candidate models with transferred jaw and existing facial fields verified 98 canonical combinations and 612 mixed states, with 520 active support cases, zero limited support cases, and all 14 strong closed combinations retaining geometric lip correction. Actor-02 field counts: 243/230/230; actor-03: 245/234/234. Standalone sampled triangle paths had zero rejected states. Added native jaw regression and isolated browser A/B support controls, including 6 new paired renders and unaffected closed controls. HD pipeline now verifies active support at all six native peak jaw poses and zero support during the actual bilabial cue. New CI and visual validation pending; no production merge.


## RC25.3 — channel-specific facial timing

Preserve the director's authored emotion profiles, reaction beats, speech windows and attention. Apply a short, normalized seven-tap temporal filter to the four existing expression channels at absolute timeline coordinates. Effective delays: corner lift +56.8 ms, corner drop +30.4 ms, brow lift -43.2 ms (anticipation), brow knit +12 ms. These are weighted timing offsets, not physiological measurements or audio delays. No added morph channels, audio changes, random state or text-sentiment inference. The existing shared embodiment signal derives from the filtered expression, so gaze and posture retain their coordinated response. The existing speech support and lip contact guards still receive the actual active morph weights.

Independent comparison against the previous authored expression function used 25 direction pairs, two roles, four contrasting gesture/direction slots, 481 points at 60 Hz per role: 24,050 face states, 450 exact repeat checks. Activity, attention and anticipation/reaction beats were identical to the previous function. Maximum per-step channel change fell from 0.037051 to 0.026830; squared first-difference sum 2.873134 to 1.704193; squared second-difference sum 0.082628 to 0.022883. The latter is a discrete channel smoothness proxy, not measured visual quality. Added automated continuity, static-state, text-independence and reverse-seek regression and actual director-render weight checks. RC25.2 geometry step in [#167](https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49550746163) passed before this revision; complete browser/HD validation remains pending. No production merge.


### Combined dialogue geometry regression

Independent execution on the repository's original POSITION/UV/index accessors, the actual native actor-02 jaw POSITION target and transferred actor-03 jaw, combined retimed authored expression, deterministic blinks, synthetic imported IPA cues, guarded cheek/jaw support and projected lip contact. Eight seconds, 24 Hz plus endpoint, 193 points per actor; 386 total. Each actor: 52 active support points, 26 active contact points, 125 non-speaking points with both speech corrections inactive, six M/B/P cue-midpoint checks and nine reverse seeks. No support or contact guard limitation in this fixture. Maximum midpoint rim gap: actor-02 0.367 mm, actor-03 0.352 mm. All repeated samples identical. This controlled fixture is not an audio-derived alignment or visual approval. The permanent native geometry regression now repeats it on CI.


## RC25.4 — native bilabial speech stress and frame audit

All of runs [#166](https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49544048647), [#167](https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49550746163), [#168](https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49551318997), and [#169](https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49551675310) completed successfully. The authored sample still exercises only one literal bilabial cue. The new independent stress fixture uses six short Norwegian lines with the same roles and time windows, requiring each actual native Piper alignment to cover M, B and P on both actors. The existing model, voice identities, film script, subtitles and original saved soundtrack remain unchanged. The test imports alternate synthesized tracks without saving them, checks native cue midpoint geometry and inactive listeners, checks the actual 336-frame grid for missed/weak contact poses and renders one available strong grid point per cue. It records misses instead of pretending that exact midpoint success implies every cue is sampled at 24 fps. Reverse-seek equality and restoration of the saved original dialogue are required before the existing HD export. New tests are pending CI; this is an expanded diagnostic fixture, not new speech synthesis or forced alignment technology.


## RC25.5 — bounded visual sampling for short bilabials

Run [#170](https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49555246300) passed existing geometry, actor review and original native dialogue checks, then failed in Playwright range filling ("0.500000000" was rejected as malformed). Its [partial artifact](https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49555246300/artifacts/16885883834) contains both alternate native Piper tracks. Independent sampling of 123 cue segments (63 A, 60 B) found 26 M/B/P segments, 13 per role, including adjacent repeated-symbol segments. Only 19/26 had an in-cue sample with press >= .72 on the original 24 fps grid (A 10/13, B 9/13). Bounded midpoint selection covered 26/26 in that fixture, changing seven role/frame poses (3 A, 4 B), maximum absolute sample offset 20.565 ms. This is a visual sampling preflight, not a completed render or guarantee for all short phones.

Fixed-frame export now requests the new sampling only for imported/native timed speech, not script-estimated tracks, ordinary playback or real-time recording. Audio, authored timestamps, camera, subtitles and fixed media frame count remain unchanged. Already strong samples are preserved; a weak sample can use the nearest bilabial midpoint at most half a frame away. Muted/out-of-range tracks remain inactive. Geometry guards still evaluate the selected pose. Browser diagnostics expose adjusted poses through the shared preview path. Exact-time seeking uses the numeric range setter plus input event. New tests exercise all three phones, varied phase/duration and 12–60 fps, ordinary poses, offsets/mutes, and the actual native stress frame audit. CI and visual confirmation pending; no production merge.
