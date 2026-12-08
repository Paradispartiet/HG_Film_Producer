# FilmWork 4.7 — learning bridges (first iteration)

Connect existing film analysis to the history book, film school and the exact available workshop. Canonical workshops open in the existing notebook-enabled catalogue; saved choices, notes and projects retain their original keys. Candidate workshops remain editorial practice and are not promoted to canonical cases. Films without workshops have no practice button. History and school currently open their general entry pages; contextual chapter/course selection is a later iteration. The in-page workshop transition is not a new permanent URL.

The existing four-language Chromium/WebKit regression is extended with film → workshop → film round trips, saved-answer preservation, and navigation to school and history. All existing release checks remain required. Physical iPad review remains outstanding.

## 4.7.2
Separate the new bridge button class from existing production-case actions to preserve the fresh Studio Career test's selector. Explicit history chapter links use existing references; school course links use camera/editing/sound question areas only, with general fallback for unsupported areas. Candidate chapter metadata is reused. New chapter/course hashes preserve plain section URLs. No storage or scoring changes. CI and physical iPad validation still required.

## 4.7.3 — workshop to personal project
Notebook-enabled canonical workshop pages offer an explicit project picker and transfer action. The existing reference ID is attached only to the chosen project and opens that project in My film studio. Already attached and full projects are disabled; no project is created implicitly. The existing portfolio reflects the reference automatically. No automatic craft changes, no scoring changes, no new storage key, and no copy of private reflections. Local storage failures are shown in the studio. Two focused unit cases and an extended four-language Chromium/WebKit transfer/reload regression are included; CI and physical iPad verification remain required.

## 4.7.4 — personal practical filmmaking exercises
Five craft exercises combine with four format-specific contexts (20 combinations, four languages). Focus and canonical references prioritize relevant exercises; all five remain available. Reversible self-reported completion is saved in an optional validated project field and shown in the portfolio. No new local storage key, typed gameplay answers, scoring or media uploads. Four focused unit tests and an extended four-language browser regression cover isolation, reload and portfolio display. CI and physical iPad validation remain required.

## 4.7.5 — release quality review
The 4.7.4 revision passed full verification (1,351 core tests, production build and Studio Career lifecycle). Prior 4.7.3 Chromium and WebKit focused regressions stopped on a broad selector matching two workshop panels, not a failed craft answer assertion. Scope the focused regression to the explicitly identified active catalogue workshop; verify the actual portfolio reference and preserve active project selection on a studio → workshop → studio round trip. No deployment or changes to gameplay. All latest-revision CI checks and physical iPad review are still required before merge.

### 4.7.5 follow-up — duplicate mounted panels
Both shard-zero browser runs on 2d4e0df still reported two production workshop panels inside the active catalogue. The selected notebook, questions and project bridge were using duplicate sibling React keys whenever the scenario ID equalled the canonical workshop ID. Namespace keys by component role and distinguish the catalogue and selected-workshop roots. Keep strict regression assertions for exactly one mounted workshop and project bridge, with canonical ID verification on every opening. This addresses a concrete reconciliation risk rather than selecting the first duplicate; browser confirmation remains required.
