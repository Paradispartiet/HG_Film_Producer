# FilmWork 4.2 — My review room

Atlas learning view gains a filterable queue of current valid choices that differ from the existing source-supported option. Canonical workshop IDs are deduplicated; missing reference options, invalid answers and unanswered tasks are excluded. The queue is derived live, grouped by workshop and sorted by number of selected review choices, then year and ID. Four languages; pages of 12 workshops; opens the existing workshop and its source explanations. No forced correction, grade, score, new facts, persistence, game or FilmInfo change. Four focused core tests. Branched from 4.1; no PR or additional CI until the preceding release is settled. Verification outstanding.

Dedicated navigation in all four languages, version label 4.2, memoized review rows and a separate navigation regression test.

Focused browser regression script: scripts/film-academy-review-browser-smoke.mjs. Run against local Vite preview in Chromium and --webkit; checks all four languages, craft filters, changing an existing choice, removal from review and persistence after reload. Script authored but not executed; no additional CI job started.
