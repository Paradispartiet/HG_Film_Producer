import assert from "node:assert/strict";
import test from "node:test";
import {buildHistoryTimeline,filterHistoryTimeline} from "./filmAcademyTimeline.js";
import type {StudyPlanRow} from "./filmAcademyStudyPlan.js";
import type {StudyJournal} from "./filmAcademyJournal.js";
import type {FilmProject} from "./filmPersonalProjects.js";
const q={id:"q",area:"camera",options:[{id:"a"},{id:"b"}]};
const rows:StudyPlanRow[]=[
 {id:"later",workshopId:"later",title:"Later",year:1977,questions:[q],answers:{q:"a"}},
 {id:"early",workshopId:"early",title:"Early",year:1925,questions:[q,{...q,id:"r"}],answers:{q:"b"}},
 {id:"untouched",workshopId:"untouched",title:"Untouched",year:1931,questions:[q],answers:{q:"invalid"}},
 {id:"old",workshopId:"old",title:"Old",year:1920,questions:[q]}
];
const blank:StudyJournal={entries:[],reflection:""};
test("canonical film order and decade counts distinguish valid answers from untouched films",()=>{
 const t=buildHistoryTimeline([...rows,rows[0]!],{},blank,[]);
 assert.deepEqual(t.films.map(f=>f.id),["old","early","untouched","later"]);
 assert.deepEqual(filterHistoryTimeline(t,"all","all").map(f=>f.id),["early","later"]);
 assert.deepEqual(filterHistoryTimeline(t,1920,"active").map(f=>f.id),["early"]);
 assert.equal(t.decades[0]?.available,2);
 assert.equal(t.decades[0]?.active,1);
});
test("archive and project links survive reset and remain distinct from current completion",()=>{
 const journal:StudyJournal={...blank,entries:[{plan:{week:"2026-11-30",focus:"all",target:1,workshopIds:["old"]},archivedAt:"2026-12-04T00:00:00.000Z",completedIds:["old"],craftIds:{camera:["old"],editing:[],sound:[],animation:[],research:[]},reflection:"private"}]};
 const p:FilmProject={id:"p",format:"short",phase:"idea",areas:["camera"],references:["untouched","missing"]};
 const t=buildHistoryTimeline(rows,{old:"private",missing:"private"},journal,[p]);
 assert.deepEqual(filterHistoryTimeline(t,"all","archived").map(f=>f.id),["old"]);
 assert.deepEqual(filterHistoryTimeline(t,"all","completed").map(f=>f.id),["later"]);
 assert.deepEqual(filterHistoryTimeline(t,"all","project").map(f=>f.id),["untouched"]);
 assert.equal(t.missing,1);
 assert.ok(!JSON.stringify(t).includes("private"));
});
test("empty filters are safe",()=>{const t=buildHistoryTimeline([],{},blank,[]);assert.deepEqual(filterHistoryTimeline(t,"all","all"),[]);assert.deepEqual(t.decades,[]);});
