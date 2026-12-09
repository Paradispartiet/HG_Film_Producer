import assert from "node:assert/strict";
import test from "node:test";
import {buildLearningPortfolio,filterLearningEvidence,exportLearningPortfolio} from "./filmAcademyPortfolio.js";
import {archiveStudyPlan} from "./filmAcademyJournal.js";
import type {StudyPlanRow,StudyPlan} from "./filmAcademyStudyPlan.js";
import type {FilmProject} from "./filmPersonalProjects.js";
const q=(id:string,area:string)=>({id,area,options:[{id:"a"}]});
const rows:StudyPlanRow[]=[{id:"a",workshopId:"one",title:"One",year:1930,questions:[q("q","camera"),q("r","sound")],answers:{q:"a",r:"a"}},{id:"b",workshopId:"two",title:"Two",year:1950,questions:[q("q","editing")],answers:{q:"invalid"}},{id:"c",workshopId:"three",title:"Three",year:1960,questions:[q("q","research")]}];
const plan:StudyPlan={week:"2026-11-30",focus:"all",target:3,workshopIds:["one","two"]};
const journal=archiveStudyPlan({entries:[],reflection:"Private reflection"},plan,rows,new Date("2026-12-04T10:00:00Z"));
const projects:FilmProject[]=[{id:"project",format:"short",phase:"idea",areas:["editing"],references:["two","missing","two"]}];
const notes={two:"Private film note",unknown:"Unavailable note"};
test("combines unique canonical evidence without counting invalid answers",()=>{
 const p=buildLearningPortfolio([...rows,rows[0]!],notes,projects,journal);
 assert.equal(p.evidence.length,2);assert.equal(p.completed,1);assert.equal(p.noted,1);assert.equal(p.linked,1);assert.deepEqual(p.unavailable.sort(),["missing","unknown"]);
 assert.deepEqual(p.evidence.find(e=>e.workshopId==="two")?.projectIds,["project"]);
});
test("current answers and frozen historical evidence remain distinct",()=>{
 const changed=rows.map(r=>r.workshopId==="one"?{...r,answers:{}}:r);
 const p=buildLearningPortfolio(changed,notes,projects,journal);
 assert.equal(p.completed,0);assert.equal(p.archived,1);assert.equal(filterLearningEvidence(p,"camera","archived").length,1);assert.equal(filterLearningEvidence(p,"camera","completed").length,0);
});
test("craft filter uses actual catalogue craft, project links and note evidence",()=>{
 const p=buildLearningPortfolio(rows,notes,projects,journal);
 assert.equal(filterLearningEvidence(p,"editing","project").length,1);assert.equal(filterLearningEvidence(p,"sound","noted").length,0);
 assert.equal(p.craft.find(c=>c.area==="sound")?.completed,1);
});
test("export omits private text by default and includes it only when requested",()=>{
 const p=buildLearningPortfolio(rows,notes,projects,{...journal,reflection:"Active secret"});
 const safe=exportLearningPortfolio(p,"camera",false),full=exportLearningPortfolio(p,"camera",true);
 assert.ok(!safe.includes("Private film note"));assert.ok(!safe.includes("Private reflection"));assert.ok(!safe.includes("Active secret"));assert.ok(full.includes("Private film note"));assert.ok(full.includes("Private reflection"));assert.ok(full.includes("Active secret"));
});
test("empty portfolio does not create evidence or alter source data",()=>{
 const p=buildLearningPortfolio([],{},[],{entries:[],reflection:""});
 assert.equal(p.completed,0);assert.equal(p.evidence.length,0);assert.equal(p.craft.length,5);assert.equal(p.projects.length,0);
});

test("portfolio derives production counts without publishing private project notes or changing legacy data",()=>{
 const legacy=projects[0]!;
 const project:FilmProject={...legacy,productionTasks:["premise","audience","scope","schedule"],capstone:{title:"PRIVATE TITLE",steps:{concept:{done:true,note:"PRIVATE CAPSTONE"}}}};
 const p=buildLearningPortfolio(rows,notes,[legacy, {...project,id:"second"}],journal);
 assert.equal(p.projects[0]?.productionSummary.completed,0);
 assert.equal(p.projects[1]?.productionSummary.completed,4);
 assert.equal(p.projects[1]?.productionSummary.milestones,1);
 const exported=JSON.parse(exportLearningPortfolio(p,"camera",false));
 assert.equal(exported.projects[1].productionSummary.nextPhase,"research");
 assert.ok(!JSON.stringify(exported).includes("PRIVATE TITLE"));
 assert.ok(!JSON.stringify(exported).includes("PRIVATE CAPSTONE"));
 assert.equal(legacy.productionTasks,undefined);
});

test("portfolio export requires explicit consent to include private project identity",()=>{
 const p=buildLearningPortfolio(rows,notes,[{...projects[0]!,identity:{title:"PRIVATE WORKING TITLE",description:"PRIVATE PROJECT DESCRIPTION"}}],journal);
 const safe=exportLearningPortfolio(p,"camera",false),full=exportLearningPortfolio(p,"camera",true);
 assert.ok(!safe.includes("PRIVATE WORKING TITLE"));assert.ok(!safe.includes("PRIVATE PROJECT DESCRIPTION"));
 assert.ok(full.includes("PRIVATE WORKING TITLE"));assert.ok(full.includes("PRIVATE PROJECT DESCRIPTION"));
});
