import assert from "node:assert/strict";
import test from "node:test";
import {MAX_EDIT_CLIPS,EDIT_NOTE_LIMIT,parseEditClips,editSources,addEditClip,updateEditClip,moveEditClip,editPlanSummary,editClipsForExport,editTimeline} from "./filmProjectEditPlan.js";
import {addFilmProject,parseFilmProjects,updateFilmProject} from "./filmPersonalProjects.js";
import {addProjectScene,updateProjectScene,moveProjectScene} from "./filmProjectScenes.js";
import {addProjectShot} from "./filmProjectShots.js";
test("editing plan validates bounds, options and duplicate IDs",()=>{
 const clips=parseEditClips([{id:"bad",source:"a:b:c",seconds:-1,transition:"bad",audio:"bad",note:"x".repeat(300)},{id:"bad"},...Array.from({length:MAX_EDIT_CLIPS},(_,i)=>({id:"clip"+i}))]);
 assert.equal(clips.length,MAX_EDIT_CLIPS);assert.deepEqual(clips[0],{id:"bad",source:"",seconds:0,transition:"cut",audio:"original",note:"x".repeat(EDIT_NOTE_LIMIT)});assert.equal(addEditClip(clips,"more",""),clips);
});
test("edit order is independent of script order and missing sources preserve creative notes",()=>{
 let scenes=addProjectScene(addProjectScene([],"s1"),"s2");
 scenes=updateProjectScene(scenes,"s1",{shots:addProjectShot([],"shot1",0)});
 assert.deepEqual(editSources(scenes).map(s=>s.value),["s1","s1:shot1","s2"]);
 let clips=addEditClip(addEditClip([],"c1","s1:shot1"),"c2","s2");
 clips=updateEditClip(clips,"c1",{seconds:15,note:"private",audio:"music"});
 clips=moveEditClip(clips,"c2",-1);
 assert.deepEqual(clips.map(c=>c.source),["s2","s1:shot1"]);
 assert.deepEqual(editPlanSummary(clips,moveProjectScene(scenes,"s2",-1)),{seconds:15,timed:1,total:2,missing:0});
 assert.equal(editPlanSummary(clips,scenes.filter(s=>s.id==="s2")).missing,1);
 const old=addFilmProject(addFilmProject([],"a","short"),"b","feature");
 const p=updateFilmProject(old,"b",{scenes,editClips:clips});
 assert.equal(p[0],old[0]);assert.deepEqual(parseFilmProjects(JSON.stringify(p)),p);
 assert.deepEqual(updateFilmProject(p,"b",{scenes:[]})[1]?.editClips,clips);
 assert.equal(editClipsForExport(clips,false),undefined);assert.deepEqual(editClipsForExport(clips,true),clips);
});

test("timeline preserves clip order and does not invent start times after unknown lengths",()=>{
 let clips=addEditClip(addEditClip(addEditClip([],"a","s1"),"b","s2"),"c","s3");
 clips=updateEditClip(clips,"a",{seconds:15});clips=updateEditClip(clips,"c",{seconds:9});
 assert.deepEqual(editTimeline(clips),[{id:"a",index:0,knownStart:0,seconds:15},{id:"b",index:1,knownStart:15,seconds:null},{id:"c",index:2,knownStart:null,seconds:9}]);
 assert.deepEqual(editTimeline(moveEditClip(clips,"c",-1)).map(r=>[r.id,r.knownStart]),[["a",0],["c",15],["b",24]]);
 assert.deepEqual(editTimeline([]),[]);
});
