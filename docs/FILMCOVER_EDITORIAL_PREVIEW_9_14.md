# FilmCover 9.14 — Norwegian editorial preview

Three existing FilmWork vector illustrations from the FilmCover archive are now linked to their Norwegian canon definition IDs on main at a75f6a2c. These are editorial illustrations, not authentic original posters. WebP derivatives and full original archive remain in the private Drive working library.

Preview is disabled by default. Run `VITE_FILMCOVER_EDITORIAL_PREVIEW=1 npm run build:ui` in an isolated test environment. Do not enable it on a production deployment until editorial approval and integration review. No private Drive identifiers, access links or credentials are stored in the public repository.

The pilot uses exact ID and year checks, excludes editorial candidates, and leaves the existing title, search, filters and navigation unchanged. Images that fail to load disappear without a placeholder. Original poster registry work on filmcover/poster-sources-next remains separate and unmodified. The remaining Drive records need reconciliation against the current complete canon and cover registry.

Validation: core tests cover the three identities and negative cases. Full typecheck, browser/Safari checks and CI are required before merge.
