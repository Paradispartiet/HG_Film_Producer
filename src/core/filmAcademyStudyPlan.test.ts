import assert from "node:assert/strict";
import test from "node:test";
import {createStudyPlan,localStudyWeek,parseStudyPlan,resolveStudyPlan,type StudyPlanRow} from "./filmAcademyStudyPlan.js";
const q=(id:string,area:string)=>({id,area,options:[{id:"a"},{id:"b"}]});
const date=new Date(2026,11,4,12);
const rows:StudyPlanRow[]=[
 {id:"a",workshopId:"one",title:"One",year:1930,questions:[q("q","camera"),q("r","sound")],answers:{q:"a"}},
 {id:"b",workshopId:"two",title:"Two",year:1960,questions:[q("q","camera")]},
 {id:"c",workshopId:"three",title:"Three",year:2000,questions:[q("q","sound")]},
 {id:"d",workshopId:"four",title:"Four",year:2010,questions:[q("q","camera")],answers:{q:"a"}}
];
test("local Monday is stable across Sunday and year boundaries",()=>{
 assert.equal(localStudyWeek(date),"2026-11-30");
 assert.equal(localStudyWeek(new Date(2027,0,3,23)),"2026-12-28");
 assert.equal(localStudyWeek(new Date(2027,0,4,0)),"2027-01-04");
});
test("plan prioritizes unfinished work, filters craft and avoids canonical duplicates",()=>{
 const plan=createStudyPlan([...rows,rows[1]!],"camera",5,date);
 assert.deepEqual(plan.workshopIds,["one","two"]);
 assert.equal(plan.target,5);
 assert.equal(createStudyPlan(rows,"animation",1,date).workshopIds.length,0);
});
test("saved plan does not refill when answers change, handles missing catalogue records and resets",()=>{
 const plan=createStudyPlan(rows,"camera",3,date);
 const done=rows.map(row=>row.workshopId==="one"?{...row,answers:{q:"a",r:"b"}}:row);
 const result=resolveStudyPlan(plan,done);
 assert.equal(result.completed,1);assert.equal(result.next?.workshopId,"two");
 assert.equal(resolveStudyPlan(plan,rows.filter(row=>row.workshopId!=="two")).missing,1);
 assert.equal(resolveStudyPlan(plan,rows).completed,0);
 assert.deepEqual(plan.workshopIds,["one","two"]);
});
test("storage validates dates, bounded unique IDs and allowed settings",()=>{
 const plan=createStudyPlan(rows,"all",3,date);
 assert.deepEqual(parseStudyPlan(JSON.stringify(plan)),plan);
 assert.equal(parseStudyPlan('{"week":"2026-12-01","focus":"all","target":3,"workshopIds":[]}'),null);
 assert.equal(parseStudyPlan(JSON.stringify({...plan,target:100})),null);
 assert.equal(parseStudyPlan("{"),null);
 assert.deepEqual(parseStudyPlan(JSON.stringify({...plan,target:1,workshopIds:["__proto__","one","one","two"]}))?.workshopIds,["one"]);
});
