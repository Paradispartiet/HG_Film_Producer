# FilmWork 4.8.1 — personal production planning

Six production phases, three concrete tasks per phase, four interface languages. Tasks are optional, reversible and self-reported. Existing projects remain compatible, with an optional validated productionTasks field in the original storage key. The project plan text export includes the checklist without private notes. No career gameplay, scoring, automatic phase changes, or remote sync changes. The implementation builds on the tested 4.7.5 source in a separate stacked draft PR; do not merge before its parent release and all checks are satisfied.

## 4.8.2 — format-specific guidance
All six phases now include tailored instructions for short films, features, documentaries and animation in Norwegian, English, French and Portuguese (96 new texts). The 18 task IDs remain stable; this preserves any completed tasks. The guidance is also included in text exports. One unit test checks full coverage and a focused browser regression checks project selection, persistence, phase isolation and reversible tasks. Staged separately while 4.8.1 verification continues; no release or automated validation is claimed yet.
