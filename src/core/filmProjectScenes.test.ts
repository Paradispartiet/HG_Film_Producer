import assert from "node:assert/strict";
import test from "node:test";
import {MAX_PROJECT_SCENES,SCENE_TITLE_LIMIT,SCENE_DESCRIPTION_LIMIT,parseProjectScenes,addProjectScene,updateProjectScene,moveProjectScene,sceneOutlineForExport} from "./filmProjectScenes.js";
import {addFilmProject,updateFilmProject,parseFilmProjects,attachWorkshopReference} from "./filmPersonalProjects.js";
test("scene parser validates unique IDs, text bounds, beat and count",()=>{
 const parsed=parseProjectScenes([{id:"__proto__"},{id:"a",title:"x".repeat(200),description:"y".repeat(900),beat:"invalid"},{id:"a"},...Array.from({length:MAX_PROJECT_SCENES},(_,i)=>({id:"s"+i}))]);
 assert.equal(parsed.length,MAX_PROJECT_SCENES);assert.equal(parsed[0]?.title.length,SCENE_TITLE_LIMIT);assert.equal(parsed[0]?.description.length,SCENE_DESCRIPTION_LIMIT);assert.equal(parsed[0]?.beat,"unassigned");
 assert.equal(addProjectScene(parsed,"new"),parsed);assert.deepEqual(parseProjectScenes(null),[]);
});
test("scene order, edits and removal preserve separate projects and references",()=>{
 const legacy=addFilmProject(addFilmProject([],"a","short"),"b","feature");
 let scenes=addProjectScene(addProjectScene([],"s1"),"s2");
 scenes=updateProjectScene(scenes,"s1",{title:"Arrival",description:"Private",beat:"setup"});
 assert.equal(moveProjectScene(scenes,"s1",-1),scenes);
 scenes=moveProjectScene(scenes,"s2",-1);
 assert.deepEqual(scenes.map(s=>s.id),["s2","s1"]);
 const next=updateFilmProject(legacy,"b",{scenes});
 assert.equal(next[0],legacy[0]);assert.deepEqual(parseFilmProjects(JSON.stringify(next)),next);
 assert.deepEqual(attachWorkshopReference(next,"b","ref")[1]?.scenes,scenes);
 assert.deepEqual(updateFilmProject(next,"b",{scenes:scenes.filter(s=>s.id!=="s2")})[1]?.scenes?.map(s=>s.id),["s1"]);
 assert.deepEqual(parseFilmProjects(JSON.stringify(legacy)),legacy);
 assert.equal(sceneOutlineForExport(scenes,false),undefined);assert.deepEqual(sceneOutlineForExport(scenes,true),scenes);
});
