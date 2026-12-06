# FilmWork 4.5 — Personal learning goals

Optional long-term absolute targets for completed workshops, valid answered exercises, explored release decades and finished personal projects. Preset targets, no free text; local Atlas-only storage; live progress from canonical current data. Independent of weekly plan, no invented time or historical credits, no grades. Warn if a catalogue-based target exceeds available material. No default imposed goals or game changes. Four languages, four focused core tests. Based on the 4.4 release candidate; tests and publication outstanding. No additional CI started.

## Focused local verification

On 2026-12-04, 16 exact GitHub source/test blobs from the 4.5 branch were reproduced in an isolated local environment and individually matched by Git blob SHA. Compiled with TypeScript using the repository's strict ES2022/NodeNext, noUncheckedIndexedAccess and exactOptionalPropertyTypes options. Node's test runner passed all 15 tests: review room 4, learning report 4, history timeline 3, learning goals 4. This is core-only evidence, not a full application build or browser run. The shared four-language Chromium/WebKit smoke now also exercises optional goal creation, real workshop completion, live progress, persisted targets after reload and independent goal deletion. Browser execution remains pending.

## Browser runner capacity

4.4 run 47402844893, WebKit shard 5 (job 145298444192), logged 281 successful journeys of 307 expected and zero logged test failures before cancellation approximately 60 minutes after the job began. The existing 60-minute limit is the likely cause. The 4.5 candidate increases both browser job limits to 120 minutes while keeping all eight shards per engine, the same four-language coverage, and the existing deployment gate. No new workflow run is started by this feature-branch commit. Rechecked the 16 local source and test blob hashes against the feature branch and compiled with local TypeScript 5.8.3 and Node 22.16.0: 15/15 core tests passed, zero failures. Full browser verification remains outstanding.

## Catalogue-scale regression

Three additional automated tests use 614 synthetic canonical workshops, 1,842 questions and 13 decades. The tests exercise duplicate workshop rows, repeated valid answers, invalid choices, reset of a completed workshop, unique finished-project counts, private-text exclusion and optional goal storage round trips. Strict TypeScript compilation and the complete focused core suite passed locally: 18/18, with zero failures. The new test blob was locally hashed as `df9d7e3b9ea14d4ea4f3591ee6df0209f909f300`. This does not represent a live browser test of the real catalogue.

## Shared aggregate and goal accessibility

The Atlas catalogue now computes one memoized learning report for both the report view and goals, instead of running the same catalogue-wide aggregation twice. It skips the aggregate entirely outside notebook mode or while a workshop is open. Goal selectors have distinct localized accessible names. Browser regression coverage additionally checks that goal changes leave weekly-plan, project and notes storage unchanged, and verifies that the exported report agrees with goal progress after real workshop completion. Full UI typecheck and browser execution remain pending.

## Release CI correction

Run 47542402194: 15 verification jobs passed; Chromium and WebKit shard zero failed before the focused academy smoke could execute because `values` was declared twice in one scope. The earlier ordinary browser journeys reported 48/48 Chromium and 56/56 WebKit passes. Renamed the goal helper to `goalValues`, reproduced the duplicate declaration in a JavaScript parser and verified the corrected script body parses. Added a Node syntax check to the initial verification job before any browser shard starts. All browser assertions and release gates remain intact. A new CI run must verify the corrected release.
