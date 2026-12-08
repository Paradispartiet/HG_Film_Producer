import assert from "node:assert/strict";
import test from "node:test";
import {PROJECT_FORMATS,PROJECT_PHASES} from "./filmPersonalProjects.js";
import {productionFormatGuidance} from "./filmProductionFormatGuidance.js";
test("every film format has distinct actionable guidance for all six phases in four languages",()=>{
 for(const language of ["nb","en","fr","pt"] as const){
  const values=PROJECT_FORMATS.flatMap(format=>PROJECT_PHASES.map(phase=>productionFormatGuidance(language,format,phase)));
  assert.equal(values.length,24);
  assert.equal(new Set(values).size,24);
  assert.ok(values.every(value=>value.trim().length>=30));
 }
});
