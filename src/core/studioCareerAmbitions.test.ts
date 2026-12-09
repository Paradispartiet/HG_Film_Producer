import assert from "node:assert/strict";
import test from "node:test";
import {PERSON_AMBITIONS,personAmbition,evaluateAmbition} from "./studioCareerAmbitions.js";
const film={audienceAppeal:85,criticalAppeal:55};
test("authored ambitions cover all 18 playable people and distinguish collaborators",()=>{assert.equal(Object.keys(PERSON_AMBITIONS).length,18);assert.notEqual(personAmbition("crew_nora_quill"),personAmbition("crew_felix_march"));assert.equal(personAmbition("unknown"),undefined);assert.equal(personAmbition("toString"),undefined);});
test("same film satisfies one ambition but not another",()=>{assert.equal(evaluateAmbition("audience",[],film).trustDelta,3);assert.equal(evaluateAmbition("critical",[],film).trustDelta,-3);assert.equal(evaluateAmbition("craft",[],film).trustDelta,0);});
test("missing or interrupted evidence does not create performance penalties",()=>{assert.equal(evaluateAmbition("performance",[{producerPrioritySummary:{id:"story_clarity",recommendedId:"performance_trust",approachFits:false,interrupted:true,takeQualityDelta:0}}],film).value,null);assert.equal(evaluateAmbition("performance",[{producerPrioritySummary:{id:"performance_trust",recommendedId:"performance_trust",approachFits:true,interrupted:false,takeQualityDelta:8}}],film).trustDelta,3);});
test("actual footage and schedule produce distinct objectives",()=>{const days=[{shootDayResult:{takeQuality:90,completedSceneIds:["s"],scheduleDeltaDays:1}}];assert.equal(evaluateAmbition("craft",days,film).trustDelta,3);assert.equal(evaluateAmbition("schedule",days,film).trustDelta,-3);});
