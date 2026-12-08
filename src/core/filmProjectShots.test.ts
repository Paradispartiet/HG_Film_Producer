import assert from "node:assert/strict";
import test from "node:test";
import {MAX_PROJECT_SHOTS,MAX_SCENE_SHOTS,SHOT_NOTE_LIMIT,parseProjectShots,countProjectShots,addProjectShot,updateProjectShot,moveProjectShot} from "./filmProjectShots.js";
import {parseProjectScenes,addProjectScene,updateProjectScene,moveProjectScene,sceneOutlineForExport} from "./filmProjectScenes.js";
import {addFilmProject,updateFilmProject,parseFilmProjects} from "./filmPersonalProjects.js";
test("shot lists validate ids, options, text and storage limits",()=>{
 const shots=parseProjectShots([{id:"__proto__"},{id:"a",framing:"bad",angle:"bad",movement:"bad",note:"x".repeat(300)},{id:"a"},...Array.from({length:20},(_,i)=>({id:"s"+i}))]);
 assert.equal(shots.length,MAX_SCENE_SHOTS);
 assert.deepEqual(shots[0],{id:"a",framing:"medium",angle:"eye",movement:"static",note:"x".repeat(SHOT_NOTE_LIMIT)});
 const scenes=parseProjectScenes(Array.from({length:30},(_,i)=>({id:"scene"+i,shots})));
 assert.equal(countProjectShots(scenes),MAX_PROJECT_SHOTS);
 assert.equal(addProjectShot([],"extra",MAX_PROJECT_SHOTS).length,0);
});
test("shot ordering, scene movement, project persistence and opt-in export preserve content",()=>{
 let shots=addProjectShot(addProjectShot([],"one",0),"two",1);
 shots=updateProjectShot(shots,"one",{framing:"close",angle:"low",movement:"track",note:"Private shot"});
 shots=moveProjectShot(shots,"two",-1);
 let scenes=addProjectScene(addProjectScene([],"s1"),"s2");
 scenes=updateProjectScene(scenes,"s1",{shots});
 scenes=moveProjectScene(scenes,"s1",1);
 assert.equal(scenes[0]?.shots,undefined);assert.deepEqual(scenes[1]?.shots,shots);
 const p=updateFilmProject(addFilmProject([],"p","short"),"p",{scenes});
 assert.deepEqual(parseFilmProjects(JSON.stringify(p)),p);
 assert.equal(sceneOutlineForExport(scenes,false),undefined);
 assert.deepEqual(sceneOutlineForExport(scenes,true)?.[1]?.shots,shots);
 assert.equal(countProjectShots(scenes.filter(s=>s.id!=="s1")),0);
 assert.deepEqual(parseProjectScenes([{id:"legacy",title:"",description:"",beat:"unassigned"}]),[{id:"legacy",title:"",description:"",beat:"unassigned"}]);
});
