import assert from "node:assert/strict";
import test from "node:test";
import {MAX_SHOOTING_DAYS,parseShootingDays,addShootingDay,updateShootingDay,shootingCoverage,shootingDaysForExport} from "./filmProjectShootingSchedule.js";
import {addFilmProject,updateFilmProject,parseFilmProjects} from "./filmPersonalProjects.js";
import {addProjectScene,moveProjectScene} from "./filmProjectScenes.js";
test("schedule validates dates, lengths, unique days and known scene references",()=>{
 const days=parseShootingDays([{id:"a",date:"2027-02-29",sceneIds:["s","s","missing"],location:"x".repeat(200)},{id:"a"},{id:"b",date:"2028-02-29"},...Array.from({length:MAX_SHOOTING_DAYS},(_,i)=>({id:"d"+i}))],[{id:"s"}]);
 assert.equal(days.length,MAX_SHOOTING_DAYS);assert.equal(days[0]?.date,"");assert.equal(days[1]?.date,"2028-02-29");
 assert.equal(days[0]?.location.length,160);assert.deepEqual(days[0]?.sceneIds,["s"]);assert.equal(addShootingDay(days,"overflow"),days);
});
test("scene assignments remain stable on reorder, prune on deletion, and count distinct scenes",()=>{
 const scenes=addProjectScene(addProjectScene([],"s1"),"s2");
 let days=addShootingDay(addShootingDay([],"d1"),"d2");
 days=updateShootingDay(days,"d1",{sceneIds:["s1"],cast:"Private cast"},scenes);
 days=updateShootingDay(days,"d2",{sceneIds:["s1","s2"]},scenes);
 assert.deepEqual(shootingCoverage(days,scenes),{scheduled:2,total:2,unscheduled:[]});
 const original=addFilmProject(addFilmProject([],"a","short"),"b","feature");
 const p=updateFilmProject(original,"b",{scenes,shootingDays:days});
 assert.equal(p[0],original[0]);assert.deepEqual(parseFilmProjects(JSON.stringify(p)),p);
 const moved=updateFilmProject(p,"b",{scenes:moveProjectScene(scenes,"s2",-1)});
 assert.deepEqual(moved[1]?.shootingDays,days);
 const removed=updateFilmProject(moved,"b",{scenes:scenes.filter(s=>s.id!=="s1")});
 assert.deepEqual(removed[1]?.shootingDays?.map(d=>d.sceneIds),[[],["s2"]]);
 assert.equal(shootingDaysForExport(days,scenes,false),undefined);assert.deepEqual(shootingDaysForExport(days,scenes,true),days);
 assert.deepEqual(parseFilmProjects(JSON.stringify(original)),original);
});
