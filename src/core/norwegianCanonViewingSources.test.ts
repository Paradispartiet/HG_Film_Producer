import assert from "node:assert/strict";
import test from "node:test";
import { mergeNorwegianCanonExpansion, norwegianCanonExpansionDefinitions } from "./norwegianCanonExpansion.js";
import { filmViewingSources, getViewingEntries, getFreeFilmEntries, isFullFilm } from "./filmViewingSources.js";

test("all Norwegian canon scenarios resolve Norwegian viewing sources by exact identity and year", () => {
  const scenarios = mergeNorwegianCanonExpansion([]);
  assert.equal(scenarios.length, norwegianCanonExpansionDefinitions.length);
  for (const scenario of scenarios) {
    const entries = getViewingEntries(scenario.id, scenario.film.title, scenario.film.year, "no");
    assert.ok(entries.some(entry => entry.id === scenario.id), scenario.id);
    assert.ok(entries.every(entry => entry.year === scenario.film.year), scenario.id);
    assert.ok(filmViewingSources.filter(entry => entry.id === scenario.id).every(entry => entry.year === scenario.film.year), scenario.id);
    assert.equal(getViewingEntries(scenario.id, scenario.film.title, scenario.film.year + 1, "no").filter(entry => entry.id === scenario.id).length, 0, scenario.id);
  }
});

test("Norwegian canon free-route filter excludes catalogue-only and paid entries", () => {
  const scenarios = mergeNorwegianCanonExpansion([]);
  for (const scenario of scenarios) {
    const entries = getViewingEntries(scenario.id, scenario.film.title, scenario.film.year, "no");
    const free = getFreeFilmEntries(scenario.id, scenario.film.title, scenario.film.year, "no");
    assert.deepEqual(free, entries.filter(isFullFilm), scenario.id);
    assert.ok(free.every(entry => !entry.access && !entry.catalogueOnly && entry.kind !== "excerpt" && entry.kind !== "unconfirmed"), scenario.id);
  }
  // Do not pin the current free count: evidence-based availability reviews may change it.
});
