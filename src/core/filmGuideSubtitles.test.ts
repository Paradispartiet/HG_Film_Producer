import assert from "node:assert/strict";
import test from "node:test";
import { getFilmGuideSubtitleFlags, getFreeSubtitleEvidence } from "./filmGuideSubtitles.js";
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

test("Filmoteket provider policy is separate from title-specific evidence", () => {
  const library: ArchiveFilm = { ...source, provider: "Filmoteket", market: "no", url: "https://filmoteket.no/film/123" };
  assert.equal(getFreeSubtitleEvidence(library), "provider-policy");
  assert.equal(getFreeSubtitleEvidence({ ...library, norwegianSubtitlesListed: true }), "title");
  assert.deepEqual(getFilmGuideSubtitleFlags([library], []), { freeSubtitles: true, subtitles: true });
  for (const excluded of [
    { norwegianSubtitlesListed: false }, { catalogueOnly: true }, { access: "paid" as const },
    { kind: "excerpt" as const }, { market: "uk" as const }, { url: "https://example.com/film/123" },
    { url: "https://filmoteket.no/" }, { url: "https://filmoteket.no.evil.example/film/123" },
  ]) assert.equal(getFreeSubtitleEvidence({ ...library, ...excluded }), undefined);
});

test("subscription subtitles are searchable but never satisfy the free subtitle filter", () => {
  const subscription: ArchiveFilm = { ...source, kind: "official", access: "subscription", norwegianSubtitlesListed: true };
  assert.deepEqual(getFilmGuideSubtitleFlags([subscription], []), { freeSubtitles: false, subtitles: true });
  assert.deepEqual(getFilmGuideSubtitleFlags([source, subscription], []), { freeSubtitles: false, subtitles: true });
  assert.deepEqual(getFilmGuideSubtitleFlags([{ ...subscription, catalogueOnly: true }], []), { freeSubtitles: false, subtitles: false });
});
