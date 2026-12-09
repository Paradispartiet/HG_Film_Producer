import assert from "node:assert/strict";
import test from "node:test";
import {addFilmProject,updateFilmProject} from "./filmPersonalProjects.js";
import {projectLibraryRows} from "./filmProjectLibrary.js";
import {addProjectScene,updateProjectScene} from "./filmProjectScenes.js";
import {addProjectShot} from "./filmProjectShots.js";
import {addShootingDay,updateShootingDay} from "./filmProjectShootingSchedule.js";
test("library filters local titles, formats and phases without changing original projects",()=>{
 const original=addFilmProject(addFilmProject([],"a","short"),"b","feature");
 const projects=updateFilmProject(original,"b",{phase:"planning",identity:{title:"Été",description:"private"}});
 assert.deepEqual(projectLibraryRows(projects,{query:"ete",format:"all",phase:"all"}).map(r=>r.id),["b"]);
 assert.equal(projectLibraryRows(projects,{query:"ete",format:"short",phase:"all"}).length,0);
 assert.equal(projectLibraryRows(projects,{query:"",format:"all",phase:"idea"})[0]?.index,0);
 assert.equal(original[1]?.identity,undefined);
 assert.deepEqual(projectLibraryRows(projects,{query:"private",format:"all",phase:"all"}),[]);
});
test("library metrics derive from project data, not production phase or private budget",()=>{
 const scenes=updateProjectScene(addProjectScene([],"s"),"s",{shots:addProjectShot([],"shot",0)});
 const shootingDays=updateShootingDay(addShootingDay([],"day"),"day",{sceneIds:["s"]},scenes);
 const projects=updateFilmProject(addFilmProject([],"p","documentary"),"p",{scenes,shootingDays,productionTasks:["premise","audience","scope"]});
 const row=projectLibraryRows(projects,{query:"",format:"all",phase:"all"})[0]!;
 assert.equal(row.phase,"idea");assert.equal(row.scenes,1);assert.equal(row.shots,1);assert.equal(row.scheduled,1);assert.equal(row.completed,3);assert.equal(row.milestones,1);
 assert.equal("identity" in row,false);assert.equal("budget" in row,false);
});
