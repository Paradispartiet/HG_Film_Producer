# FilmWork 5.0 — release candidate

## Scope
- Learning bridges from film history, courses and workshops to personal projects.
- Studio overview, script and schematic storyboard, production schedule, budget, edit and sound plan, inspiration, learning, and exports.
- Project library, local poster creation and PNG download, pitch and text credits.
- Four interface languages. Local storage; no cloud synchronization or actual video rendering.

## Verified predecessor evidence
- 4.8.1–4.9.1: nine release branches, each 17 successful required jobs; production deployment skipped.
- 4.9.2–4.9.5: build workflow blocked on duplicate declaration `timeline` in focused browser QA. Corrected in this candidate; previous passing results are not evidence that these later changes pass.

## Release gates (pending for 5.0)
- [ ] Syntax check, choice-only audit, TypeScript checks, all core tests, production build.
- [ ] All Chromium and WebKit shards in Norwegian, English, French and Portuguese.
- [ ] Focused academy QA: navigation, scene/shot/order, schedule, budget, timeline, library, poster import/download, presentation download, project isolation and reload.
- [ ] Default export excludes private title, notes, schedule, budget, edit notes, poster image and presentation; explicit opt-ins do not persist across project changes/reload.
- [ ] Physical iPad: portrait/landscape, touch, scrolling, image picker, local download, Safari storage failure message, return from workshop.
- [ ] Verify main remains compatible and review consolidated diff. Release approval before merge to main.
- [ ] After approved merge, verify production deployment and smoke test. If needed, use a reviewed revert; do not delete personal storage.

## Limitations
Poster source images are locally compressed; PNG export is 1200 x 1800, not a guarantee of source resolution. Credits are text. Timeline is planning only, not a media player. Local data depends on browser storage and must not be treated as a durable backup. No publish action performed by this candidate.
