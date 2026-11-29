import assert from "node:assert/strict";
import test from "node:test";
import { parseWorkshopProgress, recordWorkshopAnswer, resetWorkshopAnswers, getWorkshopProgress, validWorkshopAnswers } from "./filmWorkshopProgress.js";
const questions = [{ id: "q1", options: [{ id: "a" }, { id: "b" }] }, { id: "q2", options: [{ id: "a" }] }];
test("progress counts valid answers, not attempts or correct choices", () => {
  const first = recordWorkshopAnswer({}, "film", questions, "q1", "b");
  assert.deepEqual(getWorkshopProgress(first.film, questions), { answered: 1, total: 2, status: "started" });
  const second = recordWorkshopAnswer(first, "film", questions, "q1", "a");
  assert.equal(getWorkshopProgress(second.film, questions).answered, 1);
  const complete = recordWorkshopAnswer(second, "film", questions, "q2", "a");
  assert.equal(getWorkshopProgress(complete.film, questions).status, "completed");
  assert.deepEqual(parseWorkshopProgress(JSON.stringify(complete)), complete);
  assert.equal(recordWorkshopAnswer(complete, "film", questions, "q2", "invalid"), complete);
  assert.deepEqual(resetWorkshopAnswers({ ...complete, another: { q1: "b" } }, "film"), { another: { q1: "b" } });
});
test("invalid storage and stale option IDs do not create progress", () => {
  assert.deepEqual(parseWorkshopProgress("broken"), {});
  assert.deepEqual(parseWorkshopProgress('{"film":{"q1":3,"q2":"a"},"__proto__":{"q1":"a"}}'), { film: { q2: "a" } });
  assert.deepEqual(validWorkshopAnswers({ q1: "invalid", q2: "a", old: "b" }, questions), { q2: "a" });
  assert.equal(getWorkshopProgress(undefined, questions).status, "new");
});
