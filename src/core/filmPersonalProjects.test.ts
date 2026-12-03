import assert from "node:assert/strict";
import test from "node:test";
import {addFilmProject,updateFilmProject,parseFilmProjects,recommendProjectReferences,MAX_PROJECTS,MAX_REFERENCES} from "./filmPersonalProjects.js";
test("projects are separate choice-only plans with unique ids",()=>{
 const p=addFilmProject([],"p1","short");
 assert.deepEqual(p,[{id:"p1",format:"short",phase:"idea",areas:[],references:[]}]);
 assert.equal(addFilmProject(p,"p1","short"),p);
 assert.equal(addFilmProject(p,"__proto__","short"),p);
 assert.deepEqual(parseFilmProjects(JSON.stringify(p)),p);
});
test("project updates deduplicate references, enforce limits, and preserve other projects",()=>{
 const p=addFilmProject(addFilmProject([],"p1","short"),"p2","feature");
 const next=updateFilmProject(p,"p1",{phase:"planning",areas:["camera","camera"],references:["a","a","__proto__",...Array.from({length:30},(_,i)=>"ref"+i)]});
 assert.equal(next[0]?.phase,"planning");
 assert.deepEqual(next[0]?.areas,["camera"]);
 assert.equal(next[0]?.references.length,MAX_REFERENCES);
 assert.equal(next[1],p[1]);
});
test("malformed storage is rejected and project count is bounded",()=>{
 assert.deepEqual(parseFilmProjects("{"),[]);
 const p=Array.from({length:MAX_PROJECTS+5},(_,i)=>({id:"p"+i,format:"short",phase:"idea",areas:["invalid","editing"],references:["a","a",7]}));
 const result=parseFilmProjects(JSON.stringify(p));
 assert.equal(result.length,MAX_PROJECTS);
 assert.deepEqual(result[0]?.areas,["editing"]);
 assert.deepEqual(result[0]?.references,["a"]);
 assert.equal(addFilmProject(result,"extra","short"),result);
});
test("reference suggestions match selected craft and exclude attached films",()=>{
 const p={id:"p",format:"short",phase:"idea",areas:["camera","sound"],references:["used"]} as const;
 const films=[{id:"a",workshopId:"used",title:"A",year:1920,areas:["camera","sound"]},{id:"b",workshopId:"b",title:"B",year:2000,areas:["camera"]},{id:"c",workshopId:"c",title:"C",year:2020,areas:["camera","sound"]},{id:"d",workshopId:"d",title:"D",year:1900,areas:["editing"]}];
 assert.deepEqual(recommendProjectReferences(p,films).map(f=>f.id),["c","b"]);
 assert.deepEqual(recommendProjectReferences({...p,areas:[]},films),[]);
});
