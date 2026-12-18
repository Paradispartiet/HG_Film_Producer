import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { filmReviews, reviewsForFilm, reviewSources, reviewDiscoveryUrl } from "./filmReviews.js";
test("English reviews stay available in each supported language without duplication", () => {
  assert.equal(reviewsForFilm("The Machinist",2004,"en").regional.length,2);
  assert.equal(reviewsForFilm("The Machinist",2004,"en").english.length,0);
  for (const language of ["nb","fr","pt"] as const) assert.equal(reviewsForFilm("The Machinist",2004,language).english.length,2);
});
test("review identity includes year and title", () => {
  assert.equal(reviewsForFilm("The Machinist",2005,"en").regional.length,0);
  assert.equal(reviewsForFilm("Another film",2004,"en").regional.length,0);
  assert.equal(reviewsForFilm(" the machinist ",2004,"en").regional.length,2);
});
test("verified article URLs are separate from discovery queries", () => {
  assert.equal(new Set(filmReviews.map(r=>r.url)).size,filmReviews.length);
  for(const r of filmReviews) {
    assert.equal(new URL(r.url).protocol,"https:");
    assert.ok(r.englishSummary.length > 20);
    assert.ok(!r.url.includes("google.com/search"));
  }
  for(const [language,sources] of Object.entries(reviewSources)) {
    assert.ok(sources.length >= 6);
    for(const source of sources) assert.match(reviewDiscoveryUrl(source,"A & B",2000,language as keyof typeof reviewSources),/^https:\/\/www\.google\.com\/search\?q=/);
  }
});
test("Atlas has no candidate button wall and shared film info includes reviews", () => {
  const atlas = readFileSync("src/ui/components/FilmAtlasExperience.tsx","utf8");
  assert.doesNotMatch(atlas,/film-study-candidate-link/);
  assert.match(atlas,/<FilmStudyCandidatePage key=/);
  assert.match(atlas,/<FilmInfoCatalogue/);
  assert.match(readFileSync("src/ui/components/FilmInfoPanel.tsx","utf8"),/<FilmReviewsPanel title=\{title\} year=\{year\} language=\{language\}/);
});

test("regional reviews remain separate from English and candidate films are included", () => {
  assert.equal(reviewsForFilm("The Machinist",2004,"nb").regional.length,1);
  assert.equal(reviewsForFilm("The Machinist",2004,"fr").regional.length,1);
  assert.equal(reviewsForFilm("The Machinist",2004,"pt").regional.length,0);
  assert.equal(reviewsForFilm("Searching",2018,"en").regional.length,3);
  assert.equal(reviewsForFilm("Searching",2018,"nb").english.length,3);
  assert.equal(reviewsForFilm("Searching",2019,"en").regional.length,0);
});

test("festival-year identity is retained for Unfriended and new regional data is visible", () => {
  assert.equal(reviewsForFilm("Unfriended",2014,"en").regional.length,3);
  assert.equal(reviewsForFilm("Unfriended",2015,"en").regional.length,0);
  assert.equal(reviewsForFilm("Host",2020,"pt").english.length,2);
  assert.equal(reviewsForFilm("Searching",2018,"fr").regional.length,1);
  assert.equal(reviewsForFilm("Searching",2018,"fr").english.length,3);
});

test("release dates do not replace the Atlas film identity", () => {
  assert.equal(reviewsForFilm("Pulse",2001,"en").regional.length,1);
  assert.equal(reviewsForFilm("Pulse",2005,"en").regional.length,0);
  assert.equal(reviewsForFilm("Profile",2018,"en").regional.length,1);
  assert.equal(reviewsForFilm("Profile",2021,"en").regional.length,0);
  assert.equal(reviewsForFilm("Timecode",2000,"en").regional.length,1);
  assert.equal(reviewsForFilm("Waking Life",2001,"en").regional.length,1);
});
