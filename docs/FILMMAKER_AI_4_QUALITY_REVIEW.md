# FilmMaker AI 4.0 — integration quality review

Scope: the separate FilmMaker AI development branch. No publication or merge of FilmWork 12 is authorized by this review.

## Verified baseline

The 3.9 workflow at 9c03dd93a718723733f04c948dcd712a64fbf990 passed 83 model tests and the Chromium workflow covering live director rendering, exact undo, local scene journal, capture, editing, sound settings, production register, revision planning, task navigation, follow-up, and overview.

## Strengthened in 4.0 RC1

- Each newly registered source includes the exact normalized take content stamp. Same ID, duration and analysis findings alone do not establish identical source content.
- A subsequent checkpoint rejects changed content under an already stamped take ID. Create a new take instead.
- Older saved checkpoints remain readable, but cannot establish current source identity. Explicitly register a new checkpoint; this does not rewrite old history or retrospectively establish source identity.
- A technical finding disappearing from a subsequent review cannot count as comparable when exact source stamps are unavailable or differ.
- Existing data are not migrated automatically. The additional source stamp contains the serialized local take recipe, including scene data; it increases local storage usage. The existing 500,000-character register cap remains, with an explicit failure rather than partial save.

## Release gates

| Gate | Status |
| --- | --- |
| Shared analysis and local FilmWork preview/apply/undo | Verified on 3.9 branch |
| Production register and saved task follow-up | Verified on 3.9 branch |
| Source content identity regressions | New 4.0 tests; verify CI result |
| Actual iPad hardware, Safari/WebKit for integrated FilmWork | Not verified by Chromium |
| Real production-wide isolated editing storage | Not implemented: existing active room keys remain shared |
| Concurrent tabs and storage transactions | LocalStorage compare-before-write is best effort, not atomic cross-tab CAS |
| Cloud authentication, backups, recovery and retention | Not implemented |
| Actual image/audio quality, dialogue sync, whole-film manuscript identity | Not assessed |
| Full FilmWork release integration, deployment and user approval | Not performed |

Do not use the revision dashboard as a film quality score or as proof of media analysis. Task navigation checks saved state, not unsaved in-memory edits. The browser does not implicitly switch the active project or apply an AI change.

Next gate: run the new regression suite, exercise source mismatch via the real browser workflow, test responsive WebKit and actual iPad interaction, and resolve active-project isolation before public release.
