import assert from "node:assert/strict";
import test from "node:test";
import { editorialCoverPreview, getEditorialCoverPreview } from "./editorialCoverPreview.js";
import { mergeNorwegianCanonExpansion } from "./norwegianCanonExpansion.js";

test("each preview has exactly one matching Norwegian canon identity", () => {
  const canon = mergeNorwegianCanonExpansion([]);
  assert.equal(new Set(editorialCoverPreview.map(c => c.filmId)).size, 3);
  for (const cover of editorialCoverPreview) {
    assert.equal(canon.filter(f => f.id === cover.filmId && f.film.year === cover.year).length, 1);
    assert.equal(getEditorialCoverPreview(cover.filmId, cover.year, false, true), cover);
    assert.equal(cover.kind, "editorial-illustration");
  }
});
test("disabled by default and excludes redaction candidates, wrong years and unknown IDs", () => {
  for (const cover of editorialCoverPreview) {
    assert.equal(getEditorialCoverPreview(cover.filmId, cover.year, false), undefined);
    assert.equal(getEditorialCoverPreview(cover.filmId, cover.year, true, true), undefined);
    assert.equal(getEditorialCoverPreview(cover.filmId, cover.year + 1, false, true), undefined);
  }
  assert.equal(getEditorialCoverPreview("unknown", 2021, false, true), undefined);
});
