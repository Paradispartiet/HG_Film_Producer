import assert from "node:assert/strict";
import test from "node:test";
import { buildWorkshopPortfolio, createWorkshopPortfolioBackup, previewWorkshopPortfolioBackup, mergeWorkshopPortfolioBackup, PORTFOLIO_SCHEMA, type PortfolioRow } from "./filmWorkshopPortfolio.js";

const q = (id: string) => ({ id, bestSupportedOptionId: "a", options: [{ id: "a" }, { id: "b" }] });
const rows: PortfolioRow[] = [
  { id: "one", workshopId: "film-one", title: "One", year: 1927, questions: [q("q1"), q("q2")] },
  { id: "two", workshopId: "film-two", title: "Two", year: 2000, questions: [q("q1")] },
  { id: "three", workshopId: "film-three", title: "Three", year: 2010, questions: [q("q1")] }
];
test("portfolio lists only explored films, prioritizes review and ignores invalid answers", () => {
  const items = buildWorkshopPortfolio(rows, { "film-one": { q1: "b", q2: "a" }, "film-two": { q1: "a" }, "film-three": { q1: "stale" } });
  assert.deepEqual(items.map(x => [x.row.id, x.answered, x.revisit, x.completed]), [["one",2,1,true],["two",1,0,true]]);
});
test("portable portfolio round-trip contains only valid catalogue answers", () => {
  const raw = createWorkshopPortfolioBackup(rows, { "film-one": { q1: "b", q2: "invalid" }, unknown: { q1: "a" } });
  assert.deepEqual(previewWorkshopPortfolioBackup(raw, rows), { ok: true, progress: { "film-one": { q1: "b" } }, count: 1, skipped: 0 });
});
test("import rejects unrelated or malformed backups and ignores stale ids", () => {
  assert.deepEqual(previewWorkshopPortfolioBackup("{}", rows), { ok: false });
  assert.deepEqual(previewWorkshopPortfolioBackup(JSON.stringify({ schema: PORTFOLIO_SCHEMA, answers: { "film-one": { q1: 4 } } }), rows), { ok: false });
  assert.deepEqual(previewWorkshopPortfolioBackup(JSON.stringify({ schema: PORTFOLIO_SCHEMA, answers: { "film-one": { q1: "b", stale: "a" }, unknown: { q1: "a" } } }), rows), { ok: true, progress: { "film-one": { q1: "b" } }, count: 1, skipped: 2 });
});
test("import fills gaps without overwriting local answers or unrelated progress", () => {
  const result = mergeWorkshopPortfolioBackup({ "film-one": { q1: "a" }, unknown: { q1: "b" } }, { "film-one": { q1: "b", q2: "a" }, "film-two": { q1: "a" } }, rows);
  assert.deepEqual(result, { progress: { "film-one": { q1: "a", q2: "a" }, "film-two": { q1: "a" }, unknown: { q1: "b" } }, added: 2, preserved: 1 });
});
