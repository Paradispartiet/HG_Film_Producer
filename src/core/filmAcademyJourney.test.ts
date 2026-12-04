import assert from "node:assert/strict";
import test from "node:test";
import {buildAcademyJourney,nextJourneyStep,parseJourneyCheckins} from "./filmAcademyJourney.js";
import type {PortfolioRow} from "./filmWorkshopPortfolio.js";
import type {FilmProject} from "./filmPersonalProjects.js";
const question={id:"q",options:[{id:"a"},{id:"b"}],bestSupportedOptionId:"a"};
const rows:PortfolioRow[]=["one","two","three"].map(id=>({id,workshopId:id,title:id,year:2000,questions:[question]}));
const project:FilmProject={id:"p",format:"short",phase:"idea",areas:["camera"],references:["one"]};
test("check-ins are bounded, unique and recover from corrupt storage",()=>{
 assert.deepEqual(parseJourneyCheckins('["history","foundation","history","other"]'),["foundation","history"]);
 assert.deepEqual(parseJourneyCheckins("{"),[]);
 assert.deepEqual(parseJourneyCheckins('{"foundation":true}'),[]);
});
test("journey uses real current activity, not stale or duplicate records",()=>{
 const steps=buildAcademyJourney([...rows,...rows],{one:{q:"b"},two:{q:"a"},three:{q:"bad"},old:{q:"a"}},{old:"stale",one:" "},[{...project,references:["old"]}],["foundation","history"]);
 assert.deepEqual(steps.map(s=>[s.id,s.count,s.done]),[["foundation",1,true],["history",1,true],["practice",2,false],["reflection",0,false],["project",0,false]]);
 assert.equal(nextJourneyStep(steps)?.id,"practice");
});
test("all milestones can be reached in any order and reset when evidence is removed",()=>{
 const progress={one:{q:"a"},two:{q:"b"},three:{q:"a"}};
 const steps=buildAcademyJourney(rows,progress,{two:"Reflection"},[project],["foundation","history"]);
 assert.ok(steps.every(s=>s.done));assert.equal(nextJourneyStep(steps),undefined);
 const reset=buildAcademyJourney(rows,progress,{},[],["foundation","history"]);
 assert.equal(nextJourneyStep(reset)?.id,"reflection");assert.equal(reset[4]?.done,false);
});
