# FilmMaker AI 4.0 — verified integration candidate (RC7.1)

## Release boundary
- Tested head: f63d66f1012f698f440bfe48bdc881b366151ac2.
- Host baseline: 79f73adec7d81419fe19939b3361b2a6b2413ea2.
- [Full CI](https://github.com/Paradispartiet/HG_Film_Producer/actions/runs/49314153544): 127/127 Node tests, all 15 named integration checkpoints in each of Chromium and WebKit.
- AI-only delta against host baseline: 98 commits, 31 files (24 added, 7 modified), 1,853 added and 52 removed lines before this documentation update.
- Main at inspection: 396914bba8e9da05534118a7b82268aeb369385e. Main and the candidate have diverged (298 ahead / 143 behind). The seven modified host files and three checked prerequisite files returned 404 at this main SHA. Do not treat the entire candidate branch as an AI-only PR to main. Integrate the AI-only delta onto the compatible FilmWork host after host integration, then run full CI there. Do not merge the FilmWork 12 release in this task.

## Verified shared AHA AI dependency
The four imported modules under public/aha-film-ai/ exactly match prototypes/action-engine/ at AHA-EchoNet/AHA-AI commit 637a0015e1034205cdce468abd9030adf9fa1340. The matching Git blob IDs are:
| Module | Blob |
| --- | --- |
| film-character-dynamics.mjs | dafb109d0db26b242596c93182fe4b977d28bad7 |
| film-dialogue-dramaturgy.mjs | c74ab18e1401c462e941cae1251028f6ba113ccd |
| film-scene-performance.mjs | 5f64ab3c6074c27459896539257c9bc05d362810 |
| film-scene-team.mjs | 5bbb3fe949e9e1540c746fe6303f0f6b95cabc12 |
This is a pinned shared rule-based engine, not a live cloud model or general-purpose language-model integration.

## Verified gates
- Actual 3D scene: read-only review, camera change, preview/apply/undo/discard, no implicit save.
- Scene checkpoints, reopening, exact source identity; registered production revisions, task handoff, explicit follow-up and overview.
- Separate URL-bound film workspaces with independent scene, takes, timeline, mix, AI register, archive and dialogue; legacy data unchanged.
- Portrait tablet / narrow phone dashboard and concurrent production-register tabs.
- Actual cinema screening, private portfolio delivery and archived playback in two projects.
- File download and restore as a new workspace; original and AI history unchanged; fresh screening required.
- WAV import, buffer-backed IndexedDB persistence, portable dialogue-inclusive project copy and restored audio metadata.
- All-or-nothing audio batch insertion with duplicate preflight and competing database connections.

## Remaining release gates
1. Compatible host integration and full regression suite on the actual target SHA; independent code review.
2. Physical iPad: use touch and Apple Pencil where applicable; check navigation, controls, audio file picker, actual playback and download/upload through Files; no simulated-browser result substitutes for this.
3. Real device storage pressure, interruption and recovery: localStorage + IndexedDB are separate stores. Media batches are transactional; project-directory registration and audio restoration use staged publication and best-effort cleanup, not a cross-store transaction.
4. Explicit decision on local private pilot vs cloud product. No accounts, cloud synchronization, encrypted backups, or multi-user authorization in this package. Backups are plaintext; dialogue is opt-in, limited to 20 MiB total for current timeline and archived films. Exported videos and old unused timeline audio are excluded.
5. Review of actual media, whole-film manuscript identity, creative quality, and actual sync are not established by the metadata rule engine. No automatic claim of film readiness.
6. Production deployment only after the host and physical-device gates. No production release performed.

## Physical iPad acceptance checklist
Use a disposable test workspace, never a real private film.
- Create A and B. Capture different scenes; edit, mix, and reload; check A/B identity and previous legacy project.
- Open AI in director; review dialogue, preview a scene direction change, apply, undo; save explicitly.
- Open production task, return to correct workspace; verify revision history after reload.
- Import a short non-private WAV in cinema; save, play, screen, deliver a private archive, reopen it.
- Download backup with dialogue; open from Files, restore into a new ID, verify original, playback, and fresh screening requirement.
- Repeat in portrait and landscape; verify touch hit targets and no clipped controls.
- Record device/iPadOS/Safari version, observations and pass/fail for each. Any lost data or wrong workspace blocks release.
