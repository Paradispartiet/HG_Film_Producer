import { test } from "node:test";
import assert from "node:assert/strict";
import { readFilmAvailability, isCurrentFilmAvailability, isCurrentlyUnavailable, FILM_AVAILABILITY_SNAPSHOT, type FilmOfferIdentity } from "./filmAvailability.js";

const now = Date.parse("2026-11-29T08:00:00Z");
const offer: FilmOfferIdentity = {
  filmId: "test-fixture", market: "no", partner: "viaplay",
  url: "https://example.com/film/test-fixture",
};
const row = {
  ...offer, status: "available", evidenceMarket: "no", evidenceSource: "licensed-feed",
  evidenceUrl: "https://example.com/film/test-fixture",
  checkedOn: "2026-11-29T07:00:00Z", currency: "NOK",
  rentAvailable: true, buyAvailable: true, rentPriceNok: 49, buyPriceNok: 99,
};
test("empty production snapshot never establishes availability", () => {
  assert.equal(FILM_AVAILABILITY_SNAPSHOT.length, 0);
  assert.equal(readFilmAvailability([], offer, now), undefined);
});
test("fresh matching Norwegian offer keeps separate prices and unknown subtitles", () => {
  const result = readFilmAvailability([row], offer, now);
  assert.equal(isCurrentFilmAvailability(result, "no", now), true);
  assert.equal(result?.rentPriceNok, 49);
  assert.equal(result?.buyPriceNok, 99);
  assert.equal(result?.norwegianSubtitles, undefined);
});
test("wrong market, film, provider, URL or edition cannot activate a link", () => {
  for (const patch of [{ market: "uk" }, { evidenceMarket: "uk" }, { filmId: "another" }, { partner: "sf-anytime" }, { url: "https://example.com/other" }, { edition: "extended" }]) {
    assert.equal(readFilmAvailability([{ ...row, ...patch }], offer, now), undefined);
  }
});
test("stale, future, undated and unlicensed evidence rejected", () => {
  for (const patch of [{ checkedOn: "2026-11-26T08:00:00Z" }, { checkedOn: "2026-11-30T08:00:00Z" }, { checkedOn: "2026-11-29" }, { evidenceSource: "search-cache" }, { evidenceUrl: "https://example.com/?secret=fixture" }]) {
    assert.equal(readFilmAvailability([{ ...row, ...patch }], offer, now), undefined);
  }
});
test("duplicate data is not trusted", () => {
  assert.equal(readFilmAvailability([row, row], offer, now), undefined);
});
test("explicit unavailability hides offer only while evidence is fresh", () => {
  const result = readFilmAvailability([{ ...row, status: "unavailable", rentAvailable: false, buyAvailable: false }], offer, now);
  assert.equal(isCurrentlyUnavailable(result, "no", now), true);
  assert.equal(isCurrentlyUnavailable(result, "no", now + 49 * 60 * 60 * 1000), false);
  assert.equal(readFilmAvailability([{ ...row, status: "unavailable", rentAvailable: false, buyAvailable: undefined }], offer, now), undefined);
});
test("unknown prices, unsupported modes and non-NOK prices are omitted", () => {
  const result = readFilmAvailability([{ ...row, rentAvailable: false, buyPriceNok: -1, norwegianSubtitles: false }], offer, now);
  assert.equal(result?.rentPriceNok, undefined);
  assert.equal(result?.buyPriceNok, undefined);
  assert.equal(result?.norwegianSubtitles, false);
  assert.equal(readFilmAvailability([{ ...row, currency: "SEK" }], offer, now)?.rentPriceNok, undefined);
});
