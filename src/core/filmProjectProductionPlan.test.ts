import assert from "node:assert/strict";
import test from "node:test";
import {addFilmProject,parseFilmProjects,updateFilmProject} from "./filmPersonalProjects.js";
import {PRODUCTION_TASKS,PRODUCTION_PLAN,parseProductionTasks,productionProgress,toggleProductionTask} from "./filmProjectProductionPlan.js";
test("production roadmap has six phases and 18 unique tasks",()=>{
 assert.equal(PRODUCTION_PLAN.length,6);
 assert.equal(new Set(PRODUCTION_TASKS).size,18);
 assert.equal(PRODUCTION_TASKS.length,18);
});
test("production task parser rejects unknown values and normalizes ordering",()=>{
 assert.deepEqual(parseProductionTasks(["archive","invalid","premise","premise",null]),["premise","archive"]);
 assert.deepEqual(parseProductionTasks({premise:true}),[]);
});
test("production task progress is reversible and stays isolated from other projects and phase",()=>{
 const projects=addFilmProject(addFilmProject([],"a","short"),"b","animation");
 const first=projects[0]!;
 const next=updateFilmProject(projects,"a",{productionTasks:toggleProductionTask(first,"premise",true)});
 assert.equal(next[1],projects[1]);
 assert.equal(next[0]?.phase,"idea");
 assert.deepEqual(productionProgress(next[0]!).map(r=>r.completed),[1,0,0,0,0,0]);
 assert.deepEqual(parseFilmProjects(JSON.stringify(next)),next);
 assert.deepEqual(toggleProductionTask(next[0]!,"premise",false),[]);
 assert.deepEqual(parseFilmProjects(JSON.stringify(projects)),projects);
});
