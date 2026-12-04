import { test } from "node:test";
import assert from "node:assert/strict";
import { coverImage, coverSource, filmCovers, getFilmCover } from "./filmCoverRegistry.js";

test("pilot covers use unique canonical IDs and preserve source provenance", () => {
  assert.equal(filmCovers.length, 4);
  assert.equal(new Set(filmCovers.map(cover => cover.filmId)).size, filmCovers.length);
  for (const cover of filmCovers) {
    assert.equal(getFilmCover(cover.filmId), cover);
    assert.equal(cover.status, "source-reviewed-public-domain");
    assert.ok(cover.lastAuthorDeath <= 1955);
    assert.ok(cover.width > 0 && cover.height > 0);
    assert.ok(cover.credit && cover.evidence && cover.reviewedOn);
    assert.equal(new URL(coverImage(cover)).hostname, "commons.wikimedia.org");
    assert.equal(decodeURIComponent(new URL(coverSource(cover)).pathname), "/wiki/File:" + cover.file);
  }
});
test("unreviewed or different editions never inherit a poster", () => {
  assert.equal(getFilmCover("scenario_frankenstein_2025"), undefined);
  assert.equal(getFilmCover("scenario_psycho_1960"), undefined);
  assert.equal(getFilmCover(""), undefined);
});
