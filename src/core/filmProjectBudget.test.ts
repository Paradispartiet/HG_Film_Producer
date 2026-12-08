import assert from "node:assert/strict";
import test from "node:test";
import {parseBudgetAmount,parseProjectBudget,addBudgetItem,updateBudgetItem,budgetSummary,budgetForExport,MAX_BUDGET_ITEMS} from "./filmProjectBudget.js";
import {addFilmProject,updateFilmProject,parseFilmProjects,attachWorkshopReference} from "./filmPersonalProjects.js";
test("currency parsing is exact, bounded and rejects negative or malformed values",()=>{
 assert.equal(parseBudgetAmount("0.10"),10);assert.equal(parseBudgetAmount("12,34"),1234);
 assert.equal(parseBudgetAmount("1000000"),100000000);
 for(const value of ["","-1","1.001","1e4","1000000.01","1,000.00"])assert.equal(parseBudgetAmount(value),null);
});
test("budget preserves unknown actual values, zero actual values and negative remaining amounts",()=>{
 let budget=addBudgetItem(addBudgetItem({currency:"NOK",items:[]},"a"),"b");
 budget=updateBudgetItem(budget,"a",{planned:1000,actual:1200,category:"crew"});
 budget=updateBudgetItem(budget,"b",{planned:100,actual:null});
 const s=budgetSummary(budget);assert.equal(s.planned,1100);assert.equal(s.actual,1200);assert.equal(s.remaining,-100);assert.equal(s.recorded,1);
 budget=updateBudgetItem(budget,"b",{actual:0});
 assert.equal(budgetSummary(budget).recorded,2);assert.equal(budgetSummary(budget).actual,1200);
});
test("budget storage is bounded, isolated, backwards compatible and omitted unless export is enabled",()=>{
 assert.equal(parseProjectBudget({currency:"XXX",items:[]}),undefined);
 const budget=parseProjectBudget({currency:"EUR",items:Array.from({length:MAX_BUDGET_ITEMS+3},(_,i)=>({id:"r"+i,category:"equipment",planned:10,actual:null,label:"x".repeat(200)}))})!;
 assert.equal(budget.items.length,MAX_BUDGET_ITEMS);assert.equal(budget.items[0]?.label.length,120);
 assert.equal(addBudgetItem(budget,"extra"),budget);
 const old=addFilmProject(addFilmProject([],"a","short"),"b","feature");
 const p=updateFilmProject(old,"b",{budget});
 assert.equal(p[0],old[0]);assert.deepEqual(parseFilmProjects(JSON.stringify(p)),p);assert.deepEqual(attachWorkshopReference(p,"b","ref")[1]?.budget,budget);
 assert.equal(budgetForExport(budget,false),undefined);assert.deepEqual(budgetForExport(budget,true),budget);assert.deepEqual(parseFilmProjects(JSON.stringify(old)),old);
});
