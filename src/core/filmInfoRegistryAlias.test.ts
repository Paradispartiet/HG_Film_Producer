import assert from "node:assert/strict";
import test from "node:test";
import { canonicalFilmInfoId, registeredOffers } from "./filmInfoRegistry.js";

test("Tree of Life legacy ID resolves to canonical registered provider pages", () => {
  const canonical = "scenario_tree_of_life_2011";
  assert.equal(canonicalFilmInfoId("scenario_the_tree_of_life_2011"), canonical);
  assert.equal(canonicalFilmInfoId(canonical), canonical);
  assert.equal(canonicalFilmInfoId("scenario_the_matrix_1999"), "scenario_the_matrix_1999");
  assert.deepEqual(registeredOffers.filter(r => r.filmId === canonical).map(r => r.partner).sort(), ["apple", "sf-anytime"]);
  assert.equal(registeredOffers.some(r => r.filmId === "scenario_the_tree_of_life_2011"), false);
});
