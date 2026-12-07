# FilmWork — path to 5.0

Status at 2026-12-05: 4.4 merged after 17/17 verification jobs passed, with exact tested tree preserved. Main production workflow 47542240056 is outstanding. The 4.5 candidate adds optional goals and shares its aggregate with the learning report. Its 18 previously reported local core checks are not a substitute for full release CI.

## Release sequence

1. Finish 4.4 publication and verify the Pages deployment.
2. Verify 4.5 on the current main base. Require core checks, all Chromium and WebKit shards, four languages, goal persistence, independent weekly plan/notes/project storage, report export privacy and unchanged game behavior. Merge only the tested commit; verify the production deployment separately.
3. Conduct a practical physical iPad review: navigation, touch targets, scrolling, resume, language switching, goal edits, film links, download and returning to the workshop. Record actual device results separately from emulated WebKit.

## Proposed 4.6 — experience and release reliability

Improve the existing academy navigation and overview, rather than add a new module. Keep the history book, Film School, Atlas, workshop answers, portfolio, journal, calendar, library and studio accessible. Test task completion on tablet and desktop, check keyboard and screen-reader labels, eliminate repeated catalogue calculations where profiling demonstrates a benefit, and verify that all previously stored data remain readable. Review CI shard balance and runtime using actual job logs. Any optimization must preserve complete coverage and the release gate; no bypass of failed checks.

## Proposed 5.0 — a coherent film education journey

Reuse the existing learning paths, study plan, competence map, review room, learning report, personal goals, film timeline, studio projects and capstone. Provide a coherent entry point: learn film history and craft, choose a real workshop, see consequences of production choices, revisit the choice, and apply it to a personal project. Recommend next steps using existing evidence, with clear explanations and direct navigation rather than duplicate lessons or a new progress model.

- 5.0 acceptance: a new learner and returning learner can complete the full journey in each of the four existing languages, including a physical tablet review.
- Keep personal notes and projects local unless a separate, explicit account synchronization design is approved. No automatic upload, invented viewing history, grades, or formal qualification claims.
- FilmInfo and cover/source rights work continue independently; preserve their latest data and distinguish registered provider links from verified availability.
- Preserve Studio Career and the choice-only game boundary. Keep current canonical workshop IDs and storage compatibility.
- Before public release: verify data migrations (if any), accessibility, browser coverage, privacy, regression, deployed commit/tree, and direct public smoke. No expansion into new modules until the experience review identifies a concrete need.

The 4.6 and 5.0 scopes are proposals, not implemented features or promised release dates.
