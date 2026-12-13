# FilmWork RC18.5 — candidate acceptance review

Tested source: 8d7d91c1e125348b9bfc5dfe3748fa8858ca6e9f
CI: https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49156238860
Artifact: https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49156238860/artifacts/16692914822

## Technical acceptance

All workflow steps passed. The additional 9,261 stubble pigment samples, 1,212 movement-transition samples and 3,364 head-accent samples passed. These are parameter samples, not distinct test cases. The two actors each have 2,532 torso-underlay triangles. Four of five hairstyles have no source-fit fallback on either actor; nape has 107 fallback vertices out of 3,585 per actor. In total 34,484 of 34,698 generated hair vertices used source-fit. This measures fitting availability, not collision-free or realistic hair.

Independent FFprobe inspection of downloaded RC17 and RC18 films confirmed VP8 at 1280x720, 24 fps, 336 decoded video frames, 14 seconds, 701 Opus packets, no duplicate or reversed PTS/DTS. The RC18 film SHA256 is 7e1c57862e170dde5e83807f47bf737e585cb7009da68a3c02dfe47c2f785690. The artifact has 163 actor-review screenshots and 21 film-related screenshots.

## Visual review: not accepted

Actual exported frames at 3 and 10 seconds and actual model-review screenshots (brown stubble, swept hair, sweater on both models) were compared side by side.
- Source-fitted hair alters the contour only slightly; the opaque cap still looks helmet-like, and the front edge remains polygonal.
- Brown stubble is barely discernible despite higher pigment settings. No shell-like beard patches returned in the reviewed frames.
- The waist gap is reduced on actor-02, but visibly persists on both models. Neckline remains jagged. Added underlay and expanded coverage are not sufficient to solve garment topology.
- Still frames cannot establish convincing motion; complete moving-picture and listening acceptance remain outstanding.
- Export timing: 126.79 s in RC18 vs 208.63 s in RC17, on separate CI runs; not a controlled performance comparison.

## RC19 priorities

Stop increasing parameter-sample counts as a proxy for visual quality. First repair the actual lower-torso coverage: identify waist triangles that remain exposed, derive an anatomically bounded pelvis/waist underlayer, and verify coverage in rest and animated poses with rendered images. Then evaluate a different hair representation (source hair asset if suitable or directional layered strands) rather than another small cap-offset adjustment. Test visible stubble against clean-shaven control under fixed lighting. Preserve the verified RC18 export and speech timeline as the technical baseline.

Validation-only candidate; not approved for merge or production deployment. Draft PR #1135 remains separate.
