# FilmWork 5.2 — game focus, first implementation

## Findings from existing source
- Development chains the latest film project state into the next chosen action. Development can finish after one or more distinct mentor, scouting or script actions. The last result is passed to pre-production, which attaches a location, crew and actors and evaluates the team and budget priority.
- Career flow has six gated phases; completed films become history, and the latest completed film unlocks the next film. Production debrief reports recorded outcomes and cash/reputation/prestige changes. It deliberately does not isolate a causal effect from a single score.
- The existing view combines a hero, optional workshops, carryover reports, prior phase summaries, current decision and an entire run-summary panel. This is an information architecture problem, not evidence that the underlying simulation is invalid.
- Remaining design question: do competing choices produce meaningful tradeoffs, not merely an obvious optimal option? Audit real paired simulations with identical initial state, downstream results and resource constraints before altering scoring. No claim yet of balanced gameplay or genuine player engagement.

## This change
Separate Play and Studio overview screens, default to Play, collapse optional workshop support and logline context. Preserve saved state and the existing phase mechanics. Improve touch targets, text sizes and mobile hero. Existing historical panels remain reachable; no claim of a complete single-screen redesign. Add browser checks for screen isolation and unchanged save. Four languages. No production release. Further redesign must address the actual decision screens and consequences, not only navigation.
