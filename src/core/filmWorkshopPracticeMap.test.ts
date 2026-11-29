import assert from "node:assert/strict";
import test from "node:test";
import { buildWorkshopPracticeMap, type WorkshopPracticeRow } from "./filmWorkshopPracticeMap.js";
const q = (id: string, area: string) => ({ id, area, bestSupportedOptionId: "a", options: [{ id: "a" }, { id: "b" }] });
const rows: WorkshopPracticeRow[] = [
  { id: "old", title: "Old", year: 1927, questions: [q("q1","camera"),q("q2","editing")], answers: { q1: "a", q2: "b", stale: "a" } },
  { id: "new", title: "New", year: 2015, questions: [q("q1","camera"),q("q2","sound")], answers: { q1: "invalid" } },
  { id: "other", title: "Other", year: 1928, questions: [q("q1","camera")] }
];
test("practice map separates evidence-supported last answers, review and unanswered questions", () => {
  const map = buildWorkshopPracticeMap(rows);
  assert.deepEqual(map.areas.find(a => a.area === "camera"), { area: "camera", total: 3, answered: 1, supported: 1, revisit: 0, remaining: 2, decades: 1 });
  assert.deepEqual(map.areas.find(a => a.area === "editing"), { area: "editing", total: 1, answered: 1, supported: 0, revisit: 1, remaining: 0, decades: 1 });
  assert.deepEqual(map.decades, [{ decade: 1920, explored: 1, total: 2 }, { decade: 2010, explored: 0, total: 1 }]);
  assert.equal(map.exploredDecades, 1);
});
test("empty practice map does not invent scores or explored decades", () => {
  const map = buildWorkshopPracticeMap([]);
  assert.equal(map.exploredDecades, 0);
  assert.ok(map.areas.every(a => a.total === 0 && a.answered === 0 && a.supported === 0));
});
