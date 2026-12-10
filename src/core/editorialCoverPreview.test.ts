import assert from "node:assert/strict";
import test from "node:test";
import { editorialCoverPreview, getEditorialCoverPreview } from "./editorialCoverPreview.js";
import { mergeNorwegianCanonExpansion } from "./norwegianCanonExpansion.js";

test("Norwegian pilot identities match the canon; all preview IDs and assets are unique", () => {
  const canon = mergeNorwegianCanonExpansion([]);
  assert.equal(editorialCoverPreview.length, 50);
  assert.equal(new Set(editorialCoverPreview.map(c => c.filmId)).size, 50);
  assert.equal(new Set(editorialCoverPreview.map(c => c.asset)).size, 50);
  const norwegianIds = new Set(["scenario_reprise_2006", "scenario_thelma_2017", "scenario_the_innocents_2021"]);
  assert.equal(editorialCoverPreview.filter(c => norwegianIds.has(c.filmId)).length, 3);
  for (const cover of editorialCoverPreview) {
    if (norwegianIds.has(cover.filmId)) assert.equal(canon.filter(f => f.id === cover.filmId && f.film.year === cover.year).length, 1);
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
