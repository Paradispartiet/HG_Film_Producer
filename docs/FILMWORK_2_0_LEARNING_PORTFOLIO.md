# FilmWork 2.0 — Learning portfolio

The portfolio reuses canonical workshop IDs and existing device-local workshop answers. Atlas and the Studio Career workshop catalogue show explored, started, completed and further-study films. Further study means the latest valid answer differs from the source-supported option; it is not a qualification or grade.

A versioned JSON backup contains valid workshop choices only. Import validates against the current catalogue, previews new/preserved/skipped answers, requires an explicit action and adds missing answers without replacing existing valid local choices. Studio Career saves, budgets, reputation, account data and editorial approval are unaffected. No remote storage or account synchronization is introduced. The backup is not encrypted; users should store it privately.

All UI labels are available in NB, EN, FR and PT. Existing workshop question content is unchanged. Focused tests cover portfolio status, round-trip, validation and conflict-safe import.
