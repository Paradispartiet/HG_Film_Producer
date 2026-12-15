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
