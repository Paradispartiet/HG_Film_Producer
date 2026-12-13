# FilmInfo 9.22 — coverage audit (Norwegian market)

Static snapshot of commit dac151c42f57136d881bf91a374c0e5f1b63ca57, 2026-12-09. Exact registered film IDs, year inferred from the audited-core ID suffix and explicit Norwegian definition year; provider alias applied. All 646 IDs unique. This is not a live availability or rights check. The two title-only archival records (The Kiss and A Corner in Wheat) are excluded from the static exact-ID snapshot; the new runtime audit includes the actual title/year fallback. The runtime audit has not yet been executed.

| Metric | Audited core | Norwegian expansion | Total |
|---|---:|---:|---:|
| Films | 614 | 32 | 646 |
| Registered source or provider page | 436 | 32 | 468 |
| Registered free route | 176 | 18 | 194 |
| Registered provider page | 341 | 0 | 341 |
| Norwegian subtitles listed on qualifying source/provider | 303 | 0 | 303 |
| Free route itself lists Norwegian subtitles | 2 | 0 | 2 |
| Other sources only | 37 | 14 | 51 |
| No registered source or provider page | 178 | 0 | 178 |

Registry totals (all entries, including candidates and outside-scope IDs): 325 viewing-source rows and 505 provider rows. These are not counts of unique films. No source-year mismatches were found among exact matched IDs. The current availability snapshot is empty.

## Priorities

1. Investigate 178 films with no registered source.
2. Investigate subtitle evidence on 192 films with registered free routes but no same-source Norwegian subtitle evidence.
3. Investigate the 14 Norwegian expansion films without a qualifying free route. Do not turn cinema screenings, catalogue listings or excerpts into free playback offers.

Run `node scripts/film-info-runtime-coverage-audit.mjs --summary` after installing the existing project dependencies, or omit `--summary` to obtain prioritized film IDs, titles and years. Uses the same core/UI functions as Filmguide and the real runtime catalogue (including its title fallback and provider availability handling). No network requests, source mutations, or publication. Coverage metrics overlap and are not proof of present availability.
