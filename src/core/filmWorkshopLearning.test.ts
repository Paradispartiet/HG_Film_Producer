import assert from "node:assert/strict";
import test from "node:test";
import { buildWorkshopLearningPaths, parseWorkshopInterests, recommendWorkshops, type WorkshopLearningRow } from "./filmWorkshopLearning.js";
const q = (id: string, area: string) => ({ id, area, options: [{ id: "a" }, { id: "b" }] });
const rows: WorkshopLearningRow[] = [
  { id: "old", title: "Old film", year: 1927, questions: [q("q1","camera"), q("q2","editing")] },
  { id: "done", title: "Done", year: 1960, questions: [q("q1","camera")], answers: { q1: "a" } },
  { id: "resume", title: "Resume", year: 1998, questions: [q("q1","sound"), q("q2","editing")], answers: { q1: "b" } },
  { id: "recent", title: "Recent", year: 2015, questions: [q("q1","camera"), q("q2","camera")] },
  { id: "other", title: "Other", year: 2000, questions: [q("q1","animation")] }
];
test("recommendations resume incomplete films, prefer selected areas and exclude completed films", () => {
  assert.deepEqual(recommendWorkshops(rows, ["camera"]).map(x => x.row.id), ["resume","recent","old"]);
  assert.equal(recommendWorkshops(rows, [], 1)[0]?.row.id, "resume");
  assert.deepEqual(recommendWorkshops(rows, [], 0), []);
  assert.deepEqual(recommendWorkshops(rows.filter(row => row.id === "done"), ["camera"]), []);
});
test("paths count answered craft questions without claiming mastery", () => {
  assert.deepEqual(buildWorkshopLearningPaths(rows).find(x => x.area === "camera"), { area: "camera", answered: 1, total: 4, completed: 1, films: 3 });
  assert.equal(buildWorkshopLearningPaths(rows).find(x => x.area === "sound")?.answered, 1);
  assert.deepEqual(parseWorkshopInterests('["camera","camera","invalid","sound"]'), ["camera","sound"]);
  assert.deepEqual(parseWorkshopInterests("broken"), []);
});
