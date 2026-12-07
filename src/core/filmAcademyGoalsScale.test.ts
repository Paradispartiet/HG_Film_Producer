import assert from "node:assert/strict";
import test from "node:test";
import {buildLearningReport,exportLearningReport} from "./filmAcademyReport.js";
import {parseLearningGoals,resolveLearningGoals,updateLearningGoal} from "./filmAcademyGoals.js";
import {recordWorkshopAnswer,resetWorkshopAnswers,type WorkshopProgress} from "./filmWorkshopProgress.js";
import {WORKSHOP_AREAS} from "./filmWorkshopLearning.js";
import type {ReviewRow} from "./filmAcademyReview.js";
import type {FilmProject} from "./filmPersonalProjects.js";
const catalogue:ReviewRow[]=Array.from({length:614},(_,i)=>({
 id:`scenario_${i}`,workshopId:`workshop_${i}`,title:`Film ${i}`,year:1900+(i%13)*10,
 questions:Array.from({length:3},(_,j)=>({id:`q${j}`,area:WORKSHOP_AREAS[(i+j)%5]!,bestSupportedOptionId:"a",options:[{id:"a"},{id:"b"}]}))
}));
const journal={entries:[],reflection:"PRIVATE"};
const goals={workshops:100,exercises:250,decades:10,projects:3};
function rows(progress:WorkshopProgress){return catalogue.map(row=>({...row,answers:progress[row.workshopId]}));}
test("catalogue-scale practice updates goals without counting repeated choices or duplicate workshops",()=>{
 let progress:WorkshopProgress={};
 for(const row of catalogue.slice(0,100))for(const q of row.questions){
  progress=recordWorkshopAnswer(progress,row.workshopId,row.questions,q.id,"a");
  progress=recordWorkshopAnswer(progress,row.workshopId,row.questions,q.id,"a");
 }
 const first=catalogue[0]!;
 const before=progress;
 progress=recordWorkshopAnswer(progress,first.workshopId,first.questions,"q0","invalid");
 assert.equal(progress,before);
 const active=rows(progress);
 const report=buildLearningReport([...active,...active],{},journal,[]);
 assert.equal(report.current.available,614);
 assert.equal(report.current.total,1842);
 assert.equal(report.current.answered,300);
 assert.equal(report.current.completed,100);
 assert.equal(report.crafts.reduce((n,c)=>n+c.answered,0),300);
 assert.deepEqual(resolveLearningGoals(goals,report).map(g=>[g.current,g.done]),[[100,true],[300,true],[13,true],[0,false]]);
 progress=resetWorkshopAnswers(progress,first.workshopId);
 const reset=resolveLearningGoals(goals,buildLearningReport(rows(progress),{},journal,[]));
 assert.equal(reset[0]?.current,99);
 assert.equal(reset[0]?.done,false);
 assert.equal(reset[0]?.remaining,1);
 assert.equal(reset[1]?.current,297);
});
test("project goals count only unique projects explicitly marked finished",()=>{
 const base:FilmProject={id:"PRIVATE_ONE",format:"short",phase:"finished",areas:[],references:[],capstone:{title:"PRIVATE_TITLE",steps:{}}};
 const projects:FilmProject[]=[base,base,{...base,id:"PRIVATE_TWO",phase:"production"},{...base,id:"PRIVATE_THREE",phase:"finished"},{...base,id:"PRIVATE_FOUR",phase:"finished"}];
 const report=buildLearningReport(catalogue,{},journal,projects);
 const target=resolveLearningGoals(goals,report).find(g=>g.kind==="projects");
 assert.equal(target?.current,3);
 assert.equal(target?.done,true);
 assert.equal(report.projects.total,4);
 assert.ok(!exportLearningReport(report).includes("PRIVATE"));
});
test("goal storage round trips only supported targets and never forces defaults",()=>{
 let saved=parseLearningGoals(null);
 assert.deepEqual(saved,{});
 for(const kind of ["workshops","exercises","decades","projects"] as const)saved=updateLearningGoal(saved,kind,goals[kind]);
 assert.deepEqual(parseLearningGoals(JSON.stringify(saved)),goals);
 for(const kind of ["workshops","exercises","decades","projects"] as const)saved=updateLearningGoal(saved,kind,0);
 assert.deepEqual(parseLearningGoals(JSON.stringify(saved)),{});
 assert.ok(resolveLearningGoals(saved,buildLearningReport(catalogue,{},journal,[])).every(g=>g.target===0&&!g.done));
});
