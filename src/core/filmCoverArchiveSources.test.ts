import test from "node:test";
import assert from "node:assert/strict";
import { filmCoverArchiveSources, getFilmCoverArchiveSource } from "./filmCoverArchiveSources.js";
import { getFilmCover } from "./filmCoverRegistry.js";

test("external archival poster records preserve exact film IDs without duplicating cover records", () => {
  assert.equal(filmCoverArchiveSources.length, 6);
  assert.equal(new Set(filmCoverArchiveSources.map(source => source.filmId)).size, 6);
  for (const source of filmCoverArchiveSources) {
    assert.equal(getFilmCoverArchiveSource(source.filmId), source);
    assert.equal(getFilmCover(source.filmId), undefined);
    assert.equal(new URL(source.url).protocol, "https:");
    assert.ok(source.provider && source.edition && source.credit && source.evidence);
    assert.ok(["restricted", "unverified"].includes(source.rights));
    assert.equal("imageUrl" in source, false);
  }
  assert.equal(getFilmCoverArchiveSource("scenario_m_1951"), undefined);
  assert.equal(getFilmCoverArchiveSource("scenario_black_girl_2024"), undefined);
});

test("protected archive material is never classified as cleared", () => {
  assert.equal(getFilmCoverArchiveSource("scenario_m_1931")?.rights, "restricted");
  assert.equal(getFilmCoverArchiveSource("scenario_the_firemens_ball_1967")?.rights, "restricted");
  assert.equal(getFilmCoverArchiveSource("scenario_brief_encounter_1945")?.edition, "1956 German rerelease, Begegnung");
});
