import assert from "node:assert/strict";
import test from "node:test";
import { filmHistoryBookChapters } from "./filmHistoryBook.js";
import { mergeNorwegianCanonExpansion, norwegianCanonExpansionDefinitions } from "./norwegianCanonExpansion.js";
import { getNorwegianCanonChapterStudies, norwegianCanonHistoryPlacements } from "./norwegianCanonHistoryStudies.js";

test("all Norwegian canon films have one comparative placement in an existing textbook chapter", () => {
  assert.equal(norwegianCanonHistoryPlacements.length, 32);
  assert.deepEqual(norwegianCanonHistoryPlacements.map(p => p.scenarioId).sort(), norwegianCanonExpansionDefinitions.map(d => d.id).sort());
  const scenarios = mergeNorwegianCanonExpansion([]);
  const studies = filmHistoryBookChapters.flatMap(chapter => getNorwegianCanonChapterStudies(chapter.number, scenarios));
  assert.equal(studies.length, 32);
  for (const study of studies) {
    assert.ok(study.scenario, study.title);
    assert.equal(study.scenario.id, study.scenarioId);
    assert.equal(study.scenario.film.year, study.year);
    assert.ok(study.note.length > 40);
  }
  assert.equal(getNorwegianCanonChapterStudies(1, scenarios).length, 0);
});

test("comparative study preserves the existing matched atlas identity", () => {
  const original = mergeNorwegianCanonExpansion([]).find(s => s.id === "scenario_pathfinder_1987")!;
  const existing = { ...original, id: "existing_pathfinder", film: { ...original.film, title: "Pathfinder" } };
  const study = getNorwegianCanonChapterStudies(25, [existing]).find(s => s.scenarioId === original.id);
  assert.equal(study?.scenario, existing);
});
