# FilmWork RC19 — interim visual acceptance

RC19.3 tested commit: 7bf9f7613c324b4367b893933d7043203d9c17f6
Completed workflow: https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49161023832
Artifact: https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49161023832/artifacts/16696501490

RC19.4 commit 7f518f48d4cb6e5f649d921a99935ccafac16658: geometry, gesture and UI build steps passed; full film production still running in workflow https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49168082435 at review time. Do not label RC19.3 footage RC19.5.

## Independently inspected RC19.3 media

VP8 1280x720, 24 fps, 336 decoded frames, duration 14.000 seconds, 701 Opus packets with zero non-increasing PTS or DTS.
Film size: 5,869,622 bytes. SHA256: 680702c412e7145a555715774cf067ed8c6fae9ddc9c386e22552ecbd356ca05.

## Actual visual review

Compared RC18.5 and RC19.3 frames at seconds 3 and 10 and model-review crops for both actors, swept hair, brown stubble and sweater with default trousers.
- Waist: exposed skin at both hips is no longer visible on either actor in the front-facing rest-pose sweater review. RC19.1 recovered 100 and 96 previously exposed triangles. This is a concrete improvement, but other outfits and moving poses still need visual review.
- Beard: actual browser canvas contrast increased; actor-02 has 946 and actor-03 has 987 pixels with a maximum RGB channel difference >=20 from clean-shaven. Mean maximum channel difference among changed pixels is approximately 9.34 for both. Stubble remains subtle in the film shots.
- Hair: thin strand marks are visible in the enlarged actor-review images, but the opaque cap and angular forehead edge remain. No visual approval.
- Neckline: the green sweater opening is visibly jagged in the RC19.3 sample. RC19.4 adds shoulder coverage and clavicle coordination; its final film is not yet available.
- Audio and moving-picture listening/performance acceptance have not been conducted.

## Priority after complete RC19.4 render
Verify neckline and movement in actual new footage. Next hair iteration should address the cap silhouette and forehead edge rather than adding more triangles. Keep waist correction and native speech timeline as regressions. No merge or deployment approval.
