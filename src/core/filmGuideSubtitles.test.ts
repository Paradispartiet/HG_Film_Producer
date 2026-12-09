import assert from "node:assert/strict";
import test from "node:test";
import { getFilmGuideSubtitleFlags } from "./filmGuideSubtitles.js";
import type { ArchiveFilm } from "./filmViewingSources.js";

const source: ArchiveFilm = { title: "Example", year: 2000, url: "https://example.com/film", provider: "Example", kind: "library" };
test("a free source must itself list Norwegian subtitles", () => {
  assert.deepEqual(getFilmGuideSubtitleFlags([source], [{ confirmed: false, norwegianSubtitlesCatalogRetrievedOn: "2026-12-04" }]), { freeSubtitles: false, subtitles: true });
  assert.deepEqual(getFilmGuideSubtitleFlags([{ ...source, norwegianSubtitlesListed: true }], []), { freeSubtitles: true, subtitles: true });
});
test("catalogue-only, paid, excerpt and unconfirmed sources cannot qualify as free subtitled films", () => {
  for (const excluded of [{ catalogueOnly: true }, { access: "paid" as const }, { kind: "excerpt" as const }, { kind: "unconfirmed" as const }]) {
    assert.deepEqual(getFilmGuideSubtitleFlags([{ ...source, ...excluded, norwegianSubtitlesListed: true }], []), { freeSubtitles: false, subtitles: false });
  }
});
test("current explicit negative overrides historical positive; unknown is not positive", () => {
  assert.deepEqual(getFilmGuideSubtitleFlags([], [{ confirmed: true, availability: { norwegianSubtitles: false }, norwegianSubtitlesCatalogRetrievedOn: "2026-12-04" }]), { freeSubtitles: false, subtitles: false });
  assert.deepEqual(getFilmGuideSubtitleFlags([], [{ confirmed: true, availability: { norwegianSubtitles: true } }]), { freeSubtitles: false, subtitles: true });
  assert.deepEqual(getFilmGuideSubtitleFlags([source], [{ confirmed: false }]), { freeSubtitles: false, subtitles: false });
});
