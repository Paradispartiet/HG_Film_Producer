# FilmWork RC20.5 — interim visual review and RC20.6 corrective candidate

RC20.3 source commit: 669f31b48102ae16cbebcf33064d15b7ab6dddf4
Completed workflow: https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49220561985
Artifact: https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49220561985/artifacts/16720209430
RC20.4 workflow https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49222295801 was still running at review time. Do not label RC20.3 footage RC20.5.

## Technical review

Independent FFprobe inspection: VP8 1280x720, 24 fps, 336 decoded video frames, duration 14 seconds, 701 Opus packets, zero non-increasing PTS or DTS. Film size 6,806,752 bytes. SHA256 96526d0e0b7c9af67c481fd841f750e88a10c1afebca3bb663431d4c071b245c.
202 PNGs including 181 actor-review screenshots. Six independently matched synthesized speech windows passed; export took 132.94 seconds in this CI run.

## Visual review

Actual frames at 3 and 10 seconds were compared with RC18.5 and RC19.3. The opaque hairline is visibly softer, but the dither band is excessively wide and speckled, especially above the forehead. This is also visible in the actor-02 swept-hair review. The sweater neckline remains visibly angular in the film. The material change is technically verified, but lighting/material realism has not been approved in an isolated visual comparison. Stubble contrast remains approximately stable (943 and 983 pixels with maximum channel difference >=20).
No listening or full moving-picture assessment performed.

## Corrective work

RC20.6 commit b0166e308d4bc2ca4d4c0c17f23245311ef1a35d: preserve the existing four-ring geometric taper, but restrict reduced coverage to the outer two rings (128 rather than up to 256 vertices per hairstyle). Geometry and strand layers unchanged. New regression assertions in the geometry and browser tests. Visual acceptance requires a fresh render; do not describe the intended correction as verified.
The neckline still requires a different construction beyond small boundary smoothing. No merge/deployment approval.
