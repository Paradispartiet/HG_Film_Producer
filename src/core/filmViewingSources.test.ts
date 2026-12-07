import assert from "node:assert/strict";
import test from "node:test";
import { filmViewingSources, getViewingEntries, getFreeFilmEntries, isFullFilm } from "./filmViewingSources.js";

test("registered viewing sources have distinct HTTPS URLs", () => {
  const urls = filmViewingSources.map(film => film.url);
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.every(url => new URL(url).protocol === "https:"));
});

test("paid, institutional and cinema sources cannot count as free even without catalogue flag", () => {
  for (const access of ["paid", "institution", "screening", "cinema"] as const) {
    assert.equal(isFullFilm({ title: "Fixture", year: 2000, provider: "Fixture", url: "https://example.com", kind: "official", access }), false);
  }
  for (const [id, title, year] of [
    ["scenario_hunger_1966", "Sult", 1966],
    ["scenario_pinchcliffe_grand_prix_1975", "Flåklypa Grand Prix", 1975],
    ["scenario_farewell_solidarity_1985", "Adjø solidaritet", 1985],
    ["scenario_x_1986", "X", 1986],
    ["scenario_reprise_2006", "Reprise", 2006],
  ] as const) {
    const entries = getViewingEntries(id, title, year, "no");
    assert.ok(entries.some(film => film.access && !isFullFilm(film)), id);
  }
});

test("catalogue entries, excerpts and unconfirmed copies do not count as free", () => {
  const base = { title: "Fixture", year: 2000, provider: "Fixture", url: "https://example.com" };
  assert.equal(isFullFilm({ ...base, kind: "library", catalogueOnly: true }), false);
  assert.equal(isFullFilm({ ...base, kind: "excerpt" }), false);
  assert.equal(isFullFilm({ ...base, kind: "unconfirmed" }), false);
  assert.equal(isFullFilm({ ...base, kind: "library" }), true);
  assert.equal(isFullFilm({ ...base, kind: "archive" }), true);
  assert.equal(isFullFilm({ ...base, kind: "official" }), true);
});

test("Norwegian library sources respect market, film ID and year", () => {
  const id = "scenario_ninjababy_2021";
  assert.ok(getFreeFilmEntries(id, "Ninjababy", 2021, "no").some(film => film.provider === "Filmoteket"));
  assert.ok(!getFreeFilmEntries(id, "Ninjababy", 2021, "uk").some(film => film.provider === "Filmoteket"));
  assert.equal(getFreeFilmEntries("wrong_id", "Ninjababy", 2021, "no").length, 0);
  assert.equal(getFreeFilmEntries(id, "Ninjababy", 2020, "no").length, 0);
});

test("mixed archive sources keep unconfirmed copies out of the free filter", () => {
  const args = ["scenario_rescued_by_rover_1905", "Rescued by Rover", 1905, "no"] as const;
  assert.ok(getViewingEntries(...args).some(film => film.kind === "unconfirmed"));
  const free = getFreeFilmEntries(...args);
  assert.ok(free.some(film => film.provider === "Elmbridge Museum"));
  assert.ok(free.every(isFullFilm));
});

test("only actual scenario IDs contribute to the registered free-route milestone", () => {
  const free = filmViewingSources.filter(film => film.id?.startsWith("scenario_") && isFullFilm(film));
  assert.ok(free.length >= 200);
  assert.ok(filmViewingSources.filter(film => film.id?.startsWith("candidate_")).every(film => !isFullFilm(film)));
});
