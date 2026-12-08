import assert from "node:assert/strict";
import test from "node:test";
import { ACADEMY_VIEWS,ACADEMY_GROUPS,academyGroupFor,academyShows,buildAcademySummary } from "./filmAcademy.js";
import type { PortfolioRow } from "./filmWorkshopPortfolio.js";
const q = {id:"q",options:[{id:"a"},{id:"b"}],bestSupportedOptionId:"a"};
const rows: PortfolioRow[] = [{id:"one",workshopId:"one",title:"One",year:1930,questions:[q]},{id:"two",workshopId:"two",title:"Two",year:2000,questions:[q,{...q,id:"r"}]}];
test("academy summary counts canonical workshops and valid current answers only",()=>{
 assert.deepEqual(buildAcademySummary([...rows,...rows],{one:{q:"b"},two:{q:"a",r:"invalid"},stale:{q:"a"}},{one:"Note",two:" ",stale:"Old"}),{workshops:2,total:3,answered:2,completed:1,started:1,review:1,noted:1});
});
test("empty academy is safe and overview displays all modules",()=>{
 assert.deepEqual(buildAcademySummary([],{},{}),{workshops:0,total:0,answered:0,completed:0,started:0,review:0,noted:0});
 for(const view of ACADEMY_VIEWS){if(view!=="overview"){assert.equal(academyShows("overview",view),true);assert.equal(academyShows(view,view),true);assert.equal(academyShows(view,view==="studio"?"study":"studio"),false);}}
});

test("review room is a distinct academy view available from overview",()=>{
 assert.ok(ACADEMY_VIEWS.includes("review"));
 assert.equal(academyShows("overview","review"),true);
 assert.equal(academyShows("review","review"),true);
 assert.equal(academyShows("learning","review"),false);
 assert.equal(academyShows("review","workshops"),false);
});

test("six navigation groups cover every non-overview view exactly once",()=>{
 const destinations=ACADEMY_GROUPS.flatMap(group=>[...group.views] as string[]);
 assert.equal(ACADEMY_GROUPS.length,6);
 assert.equal(new Set(ACADEMY_GROUPS.map(group=>group.id)).size,6);
 assert.equal(destinations.length,new Set(destinations).size);
 assert.deepEqual([...destinations].sort(),ACADEMY_VIEWS.filter(v=>v!=="overview").sort());
 assert.equal(academyGroupFor("overview"),null);
 for(const group of ACADEMY_GROUPS)for(const view of group.views)assert.equal(academyGroupFor(view),group.id);
});
