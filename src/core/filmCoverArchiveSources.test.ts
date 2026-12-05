import test from "node:test";
import assert from "node:assert/strict";
import { filmCoverArchiveSources, getFilmCoverArchiveSource } from "./filmCoverArchiveSources.js";
import { getFilmCover } from "./filmCoverRegistry.js";

test("external archival poster records preserve exact film IDs without duplicating cover records", () => {
  assert.equal(filmCoverArchiveSources.length, 13);
  assert.equal(new Set(filmCoverArchiveSources.map(source => source.filmId)).size, 13);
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

test("new archive records distinguish editions and restricted reuse", () => {
  assert.equal(getFilmCoverArchiveSource("scenario_de_dodes_tjern_1958")?.rights, "restricted");
  assert.equal(getFilmCoverArchiveSource("scenario_gategutter_1949")?.rights, "restricted");
  assert.equal(getFilmCoverArchiveSource("scenario_l_atalante_1934")?.rights, "restricted");
  assert.equal(getFilmCoverArchiveSource("scenario_the_seventh_seal_1957")?.edition, "1968 Swedish rerelease; A05860");
  assert.equal(getFilmCoverArchiveSource("scenario_sous_les_toits_de_paris_1930")?.edition, "2022 theatrical rerelease poster");
  assert.equal(getFilmCoverArchiveSource("scenario_de_dodes_tjern_2019"), undefined);
});
