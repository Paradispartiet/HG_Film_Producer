import assert from "node:assert/strict";
import test from "node:test";
import {parseCapstone,updateCapstone,capstoneProgress,exportCapstone,CAPSTONE_STEPS,CAPSTONE_NOTE_LIMIT,CAPSTONE_TITLE_LIMIT} from "./filmAcademyCapstone.js";
import {parseFilmProjects,updateFilmProject,type FilmProject} from "./filmPersonalProjects.js";
import {buildLearningPortfolio,exportLearningPortfolio} from "./filmAcademyPortfolio.js";
const project:FilmProject={id:"p1",format:"short",phase:"idea",areas:["camera"],references:["film1"]};
test("legacy projects remain unchanged and capstone is optional",()=>{
 assert.deepEqual(parseFilmProjects(JSON.stringify([project])),[project]);
 assert.equal(capstoneProgress(undefined).completed,0);
 assert.equal(capstoneProgress(undefined).total,7);
});
test("validated capstone only keeps known steps and bounded text",()=>{
 const c=parseCapstone({title:"a".repeat(200),steps:{concept:{done:"true",note:"x".repeat(3000)},other:{done:true}}});
 assert.equal(c?.title?.length,CAPSTONE_TITLE_LIMIT);
 assert.equal(c?.steps.concept?.note.length,CAPSTONE_NOTE_LIMIT);
 assert.equal(c?.steps.concept?.done,false);
 assert.deepEqual(Object.keys(c?.steps??{}),["concept"]);
 assert.equal(parseCapstone({steps:[]}),undefined);
});
test("step progress reversible and independent of project phase",()=>{
 let c=updateCapstone(undefined,"concept",{note:"Private",done:true});
 c=updateCapstone(c,"research",{done:true});
 assert.equal(capstoneProgress(c).completed,2);
 assert.equal(capstoneProgress(c).next,"direction");
 c=updateCapstone(c,"concept",{done:false});
 assert.equal(c.steps.concept?.note,"Private");
 const next=updateFilmProject([project],project.id,{capstone:c});
 assert.equal(next[0]?.phase,"idea");
 assert.deepEqual(parseFilmProjects(JSON.stringify(next)),next);
});
test("all seven steps can be self-marked without awarding qualification",()=>{
 let c=parseCapstone({steps:{}})!;
 for(const id of CAPSTONE_STEPS)c=updateCapstone(c,id,{done:true});
 assert.equal(capstoneProgress(c).completed,7);assert.equal(capstoneProgress(c).next,undefined);
});
test("private capstone title and text require explicit capstone export opt-in",()=>{
 const p={...project,capstone:{...updateCapstone(undefined,"concept",{note:"Secret text",done:true}),title:"Secret title"}};
 const safe=exportCapstone(p,false),full=exportCapstone(p,true);
 assert.ok(!safe.includes("Secret"));assert.ok(full.includes("Secret text"));assert.ok(full.includes("Secret title"));
 const portfolio=buildLearningPortfolio([],{},[p],{entries:[],reflection:""});
 assert.ok(!exportLearningPortfolio(portfolio,"camera",false).includes("Secret"));
 assert.ok(!exportLearningPortfolio(portfolio,"camera",true).includes("Secret"));
});
