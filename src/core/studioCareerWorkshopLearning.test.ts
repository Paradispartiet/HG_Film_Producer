import assert from "node:assert/strict";
import test from "node:test";
import { getCareerWorkshopAreas } from "./studioCareerWorkshopLearning.js";
import { WORKSHOP_AREAS } from "./filmWorkshopLearning.js";
import type { StudioCareerActivePhase } from "./studioCareerFlow.js";

test("studio study suggestions follow all six career phases without inventing craft areas", () => {
  const phases: readonly StudioCareerActivePhase[] = ["development", "pre-production", "shoot", "post-production", "release", "career-application"];
  for (const phase of phases) {
    const areas = getCareerWorkshopAreas(phase);
    assert.ok(areas.length > 0);
    assert.equal(new Set(areas).size, areas.length);
    assert.ok(areas.every(area => WORKSHOP_AREAS.includes(area)));
  }
  assert.deepEqual(getCareerWorkshopAreas("development"), ["research"]);
  assert.deepEqual(getCareerWorkshopAreas("shoot"), ["camera", "sound", "animation"]);
  assert.deepEqual(getCareerWorkshopAreas("post-production"), ["editing", "sound", "animation"]);
});
