import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveFilmAffiliateLink, type FilmAffiliateAgreement, type FilmAffiliateLink } from "./filmInfoAffiliate.js";

const destination = "https://www.sfanytime.com/no/movie/example";
const trackingUrl = "https://tracking.example/film";
const agreement: FilmAffiliateAgreement = { partner: "sf-anytime", market: "no", status: "approved", approvedOn: "2026-11-29" };
const link: FilmAffiliateLink = { filmId: "film-1", partner: "sf-anytime", market: "no", destination, trackingUrl };
const fallback = { url: destination, affiliate: false };

test("FilmInfo defaults to ordinary links", () => {
  assert.deepEqual(resolveFilmAffiliateLink("film-1", "sf-anytime", "no", destination), fallback);
});
test("FilmInfo requires a dated market-specific approval and exact film link", () => {
  assert.deepEqual(resolveFilmAffiliateLink("film-1", "sf-anytime", "no", destination, [agreement], [link]), { url: trackingUrl, affiliate: true });
  for (const status of ["pending", "paused"] as const) {
    assert.deepEqual(resolveFilmAffiliateLink("film-1", "sf-anytime", "no", destination, [{ ...agreement, status }], [link]), fallback);
  }
  assert.deepEqual(resolveFilmAffiliateLink("film-1", "sf-anytime", "no", destination, [{ partner: "sf-anytime", market: "no", status: "approved" }], [link]), fallback);
  assert.deepEqual(resolveFilmAffiliateLink("film-2", "sf-anytime", "no", destination, [agreement], [link]), fallback);
  assert.deepEqual(resolveFilmAffiliateLink("film-1", "sf-anytime", "fr", destination, [agreement], [link]), fallback);
  assert.deepEqual(resolveFilmAffiliateLink("film-1", "apple", "no", destination, [agreement], [link]), fallback);
});
test("FilmInfo rejects unsafe and unchanged tracking URLs", () => {
  for (const url of ["http://tracking.example", "javascript:alert(1)", "https://user:pass@tracking.example", destination]) {
    assert.deepEqual(resolveFilmAffiliateLink("film-1", "sf-anytime", "no", destination, [agreement], [{ ...link, trackingUrl: url }]), fallback);
  }
});
