import assert from "node:assert/strict";
import test from "node:test";
import {parseLearningGoals,updateLearningGoal,resolveLearningGoals} from "./filmAcademyGoals.js";
import {buildLearningReport} from "./filmAcademyReport.js";
import type {ReviewRow} from "./filmAcademyReview.js";
import type {FilmProject} from "./filmPersonalProjects.js";
const q={id:"q",area:"camera",bestSupportedOptionId:"a",options:[{id:"a"},{id:"b"}]};
const row:ReviewRow={id:"film",workshopId:"film",title:"Film",year:1950,questions:[q],answers:{q:"b"}};
const project:FilmProject={id:"project",format:"short",phase:"finished",areas:[],references:[]};
const journal={entries:[],reflection:""};
test("valid predefined goals only, malformed storage rejected",()=>{
 assert.deepEqual(parseLearningGoals('{"workshops":10,"exercises":-1,"decades":"3","projects":1,"extra":50}'),{workshops:10,projects:1});
 assert.deepEqual(parseLearningGoals("[]"),{});assert.deepEqual(parseLearningGoals("{"),{});
});
test("goals can be set, changed or removed without changing other goals",()=>{
 const goals=updateLearningGoal({workshops:5},"projects",1);
 assert.deepEqual(updateLearningGoal(goals,"workshops",25),{workshops:25,projects:1});
 assert.deepEqual(updateLearningGoal(goals,"workshops",0),{projects:1});
 assert.equal(updateLearningGoal(goals,"projects",999),goals);
});
test("current canonical activity and finished projects count without double counting",()=>{
 const report=buildLearningReport([row,row],{},journal,[project,project]);
 const items=resolveLearningGoals({workshops:5,exercises:10,decades:3,projects:1},report);
 assert.deepEqual(items.map(i=>i.current),[1,1,1,1]);assert.equal(items[3]?.done,true);
 assert.equal(items[0]?.remaining,4);assert.equal(items[0]?.available,false);
});
test("reset current answers updates goals; no invented archived activity",()=>{
 const report=buildLearningReport([{...row,answers:{}}],{},journal,[]);
 const items=resolveLearningGoals({workshops:5},report);
 assert.equal(items[0]?.current,0);assert.equal(items[0]?.remaining,5);assert.equal(items[1]?.done,false);
});
