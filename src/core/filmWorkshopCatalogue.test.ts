import assert from "node:assert/strict";
import test from "node:test";
import { filterWorkshopCatalogue, workshopDecade } from "./filmWorkshopCatalogue.js";

const films = [
  { id: "a", title: "Cléo de 5 à 7", original: "Cléo de 5 à 7", year: 1962, directors: ["Agnès Varda"], areas: ["camera", "editing"], introduction: "Paris" },
  { id: "b", title: "The Gleaners and I", original: "Les Glaneurs et la Glaneuse", year: 2000, directors: ["Agnès Varda"], areas: ["camera"], introduction: "Digital documentary" },
  { id: "c", title: "Waltz with Bashir", original: "Vals im Bashir", year: 2008, directors: ["Ari Folman"], areas: ["animation", "sound"], introduction: "Memory" },
];
const all = { query: "", decade: "all", area: "all", director: "all" };
const ids = (filters = all) => filterWorkshopCatalogue(films, filters).map(f => f.id);
test("workshop search ignores accents and finds original titles, directors and topics", () => {
  assert.deepEqual(ids({ ...all, query: "agnes cleo" }), ["a"]);
  assert.deepEqual(ids({ ...all, query: "glaneurs" }), ["b"]);
  assert.deepEqual(ids({ ...all, query: "digital documentary" }), ["b"]);
  assert.deepEqual(ids({ ...all, query: "2008" }), ["c"]);
});
test("workshop filters combine, reset and return an empty result", () => {
  assert.equal(workshopDecade(1962), "1960");
  assert.deepEqual(ids({ ...all, director: "Agnès Varda", area: "camera", decade: "2000" }), ["b"]);
  assert.deepEqual(ids({ ...all, area: "editing", decade: "2000" }), []);
  assert.deepEqual(ids(), ["a", "b", "c"]);
});
