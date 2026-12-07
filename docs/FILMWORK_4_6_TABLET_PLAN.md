# FilmWork 4.6 — tablet experience implementation plan

2026-12-06. Baseline: 4.5 merge d53196998c638011faaf6a4ed400bb821f9d9872; all 17 PR verification jobs passed, production workflow 47649715710 pending. This is a planning-only branch, not an implemented or device-tested release.

## Findings in the 4.5 source

- FilmAcademyDashboard maps 12 internal view IDs into one undifferentiated auto-fit grid (175px minimum tracks), then appends optional history and school links.
- academyShows currently includes all modules on overview. FilmWorkshopCatalogue keeps hidden modules mounted with CSS; the workshop heading and counts appear even for non-workshop views.
- The overview also owns the weekly study plan, journal and journey. These must remain reachable if the overview is condensed.
- Existing focused browser smoke uses positional navigation selectors (nth(8), nth(9), nth(10), nth(11)); regrouping can break tests without breaking the app. Replace selectors with stable view IDs while retaining all assertions.
- Existing local storage, selected workshop handling and game/notebook boundary must be preserved. Rendering costs are a hypothesis, not measured performance results.

## Proposed information architecture

Home / Overview remains a separate one-tap destination with resume action, summary and the existing weekly plan, journal and journey. Six groups expose all remaining destinations:

| Group | Existing destinations |
| --- | --- |
| Film history | Film history book (external callback), timeline |
| Film school | Film school (external callback), learning |
| Film workshops | workshops, review |
| My film studio | studio |
| My film library | library, study, calendar |
| My development | portfolio, report, goals |

All 12 internal IDs remain unchanged: overview, workshops, portfolio, learning, study, studio, library, calendar, review, report, timeline, goals. The two optional external callbacks are not replaced with new routes. If a callback is absent its action must not render as an inert control.

## Implementation sequence (after 4.5 production deployment)

1. Define typed groups and translated labels in all four languages. Add pure tests for complete, nonduplicated coverage of the existing view IDs; do not modify academyShows semantics yet.
2. Add grouped responsive navigation, active destination indication, visible keyboard focus, and stable data-academy-view selectors. Group disclosure must work with touch and keyboard, not hover. All destinations must remain reachable; preserve focus on returning from workshops and maintain cross-view navigation from portfolio, calendar and learning paths.
3. Separate the workshop-only heading/counts from other destinations. Keep the weekly plan, journal, journey, summary and resume action accessible. If simplifying the overview requires changing academyShows, update its contract explicitly and prove all modules remain reachable before changing mount strategy.
4. Measure initial render and view switching before proposing performance changes. No blanket unmounting of modules containing unsaved inputs. Keep local storage keys and canonical IDs unchanged. No changes to film data, provider links, game mechanics, report privacy or backup schema.
5. Re-run complete existing production and browser checks. Add targeted navigation and layout tests; do not replace existing assertions with weaker ones.

## Acceptance checks

- For nb/en/fr/pt, visit every internal view by its stable ID; verify its intended content is visible and unrelated modules do not obscure it. Verify both external callbacks where provided, plus return to academy.
- Validate overview, resume, weekly plan and journal, direct workshop links, portfolio-to-studio, calendar-to-studio, craft filter-to-catalogue, timeline-to-workshop and workshop return.
- At 360x800, 768x1024, 1024x768 and 1440x900, check no document horizontal overflow, readable wrapped labels, minimum 44 CSS px primary navigation touch targets, visible current destination and no reliance on hover.
- Keyboard: Tab/Shift+Tab, Enter/Space and visible focus; use semantic buttons and appropriate expanded/pressed state. Screen reader: meaningful accessible names; verify on real device separately.
- Seed representative saved answers, notes, goals, weekly plan/journal, library/calendar and projects. Switch views, return, reload and compare persisted data; report export still excludes private text.
- Keep all existing Chromium and WebKit workshop shards and focused review/report/timeline/goals smoke. Exercise the choice-only game independently.
- On physical iPad: portrait/landscape, touch targets, Safari scrolling, workshop return, four-language switching, report download, accessibility and reload. Record measured device results separately from emulated browser results.

No release date is promised. No new runtime implementation or production change is authorized by this planning note alone.
