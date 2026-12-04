import assert from "node:assert/strict";
import test from "node:test";
import {buildCompetenceMap} from "./filmAcademyCompetence.js";
import type {StudyPlanRow} from "./filmAcademyStudyPlan.js";
import type {StudyJournal} from "./filmAcademyJournal.js";
const blank:StudyJournal={entries:[],reflection:""};
const q=(id:string,area:string)=>({id,area,options:[{id:"a"}]});
const rows:StudyPlanRow[]=[
 {id:"film-a",workshopId:"a",title:"A",year:2000,questions:[q("1","camera"),q("2","camera"),q("3","sound")],answers:{1:"a",2:"invalid",3:"a"}},
 {id:"film-b",workshopId:"b",title:"B",year:1920,questions:[q("1","camera")]},
];
test("map covers five crafts, counts canonical workshops once and validates answers",()=>{
 const map=buildCompetenceMap([...rows,rows[0]!],blank);
 assert.equal(map.length,5);
 const c=map[0]!;
 assert.deepEqual([c.answered,c.total,c.completed,c.started,c.available],[1,3,0,1,2]);
 assert.equal(c.next?.id,"film-a");
 assert.equal(map.find(x=>x.area==="sound")?.completed,1);
 assert.equal(map.find(x=>x.area==="animation")?.total,0);
});
test("reset updates current progress; completed craft has no next lesson",()=>{
 const reset=rows.map(r=>({...r,answers:{}}));
 assert.equal(buildCompetenceMap(reset,blank)[0]?.next?.id,"film-b");
 const done=rows.map(r=>({...r,answers:{1:"a",2:"a",3:"a"}}));
 assert.equal(buildCompetenceMap(done,blank)[0]?.next,undefined);
});
test("archived evidence stays separate and is deduplicated",()=>{
 const entry:StudyJournal["entries"][number]={
  plan:{week:"2026-11-30",focus:"camera",target:1,workshopIds:["a"]},
  archivedAt:"2026-12-04T00:00:00.000Z",completedIds:["a"],
  craftIds:{camera:["a"],editing:[],sound:["a"],animation:[],research:[]},reflection:""
 };
 const c=buildCompetenceMap([], {entries:[entry,entry],reflection:""})[0]!;
 assert.equal(c.archived,1);assert.equal(c.answered,0);assert.equal(c.total,0);
});
