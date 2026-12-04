import assert from "node:assert/strict";
import test from "node:test";
import {buildLearningReport,exportLearningReport} from "./filmAcademyReport.js";
import type {ReviewRow} from "./filmAcademyReview.js";
import type {StudyJournal} from "./filmAcademyJournal.js";
import type {FilmProject} from "./filmPersonalProjects.js";
const blank:StudyJournal={entries:[],reflection:"SECRET_REFLECTION"};
const q={id:"q",area:"camera",bestSupportedOptionId:"a",options:[{id:"a"},{id:"b"}]};
const rows:ReviewRow[]=[{id:"film1",workshopId:"one",title:"A",year:1935,questions:[q],answers:{q:"b"}},{id:"film2",workshopId:"two",title:"B",year:2001,questions:[q],answers:{q:"invalid"}}];
test("counts only valid current practice, deduplicates canonical films and groups decades",()=>{
 const r=buildLearningReport([...rows,rows[0]!],{one:"SECRET_NOTE",two:" ",missing:"OLD"},blank,[]);
 assert.deepEqual(r.current,{answered:1,total:2,completed:1,explored:1,available:2,noted:1,review:1});
 assert.deepEqual(r.decades,[{decade:1930,available:1,explored:1,completed:1},{decade:2000,available:1,explored:0,completed:0}]);
 assert.equal(r.crafts[0]?.answered,1);
});
test("archive remains separate after current answers are reset",()=>{
 const entry:StudyJournal["entries"][number]={plan:{week:"2026-11-30",focus:"camera",target:1,workshopIds:["one"]},archivedAt:"2026-12-04T00:00:00.000Z",completedIds:["one"],craftIds:{camera:["one"],editing:[],sound:[],animation:[],research:[]},reflection:"SECRET_ARCHIVE"};
 const r=buildLearningReport(rows.map(x=>({...x,answers:{}})),{}, {...blank,entries:[entry,entry]},[]);
 assert.equal(r.current.completed,0);assert.equal(r.archive.completed,1);assert.equal(r.archive.plans,2);assert.equal(r.crafts[0]?.archived,1);
});
test("project counts and aggregate export exclude personal text and identifiers",()=>{
 const p:FilmProject={id:"SECRET_ID",format:"short",phase:"production",areas:["camera"],references:["one"],capstone:{title:"SECRET_TITLE",steps:{concept:{done:true,note:"SECRET_CAPSTONE"}}}};
 const r=buildLearningReport(rows,{one:"SECRET_NOTE"},blank,[p,p]);
 assert.equal(r.projects.total,1);assert.equal(r.projects.capstones,1);assert.equal(r.projects.stepsCompleted,1);assert.equal(r.projects.stepsTotal,7);
 const json=exportLearningReport(r);assert.ok(!json.includes("SECRET"));assert.equal(JSON.parse(json).version,1);
});
test("empty report is finite and contains no invented history",()=>{
 const r=buildLearningReport([],{},blank,[]);
 assert.equal(r.current.total,0);assert.equal(r.decades.length,0);assert.equal(r.projects.total,0);assert.equal(r.archive.completed,0);
});
