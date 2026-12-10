import assert from "node:assert/strict";
import test from "node:test";
import {calculateProductionFinance} from "./studioCareerProductionFinance.js";
import {quoteFinancing,settleFinancing,applyFinancingSettlement} from "./studioCareerFinancing.js";
import type {RevenueResult} from "../domain/release.js";
const finance=calculateProductionFinance({startingCash:100000,baseBudget:150000,shootCost:150000,marketingCost:10000});
function revenue(gross:number,distributionCost:number):RevenueResult{const netRevenue=gross-distributionCost-finance.fundingRequired;return {grossRevenue:gross,distributionCost,marketingSpend:10000,netRevenue,breakEven:netRevenue>=0,roi:0,notes:[]};}
test("bridge covers the gap, repays principal once and reduces net only by fee",()=>{const r=revenue(300000,30000);const s=settleFinancing(finance,r,"bridge");assert.equal(s.advance,60000);assert.equal(s.loanFee,7200);assert.equal(s.repayment,67200);assert.equal(s.studioNet,r.netRevenue-7200);assert.equal(applyFinancingSettlement(r,s).netRevenue,s.studioNet);assert.equal(s.cashAfterRelease,finance.startingCash+s.studioNet);});
test("investor takes a share of success and absorbs unrecovered principal on failure",()=>{const r=revenue(300000,30000);const s=settleFinancing(finance,r,"investor");assert.equal(s.profitShare,27500);assert.equal(s.studioNet,r.netRevenue-27500);const loss=revenue(20000,2000);const i=settleFinancing(finance,loss,"investor");assert.equal(i.repayment,18000);assert.equal(i.profitShare,0);assert.equal(i.cashAfterRelease,0);assert.ok(settleFinancing(finance,loss,"bridge").cashAfterRelease<0);});
test("no gap creates no funding cost or profit share",()=>{const funded=calculateProductionFinance({startingCash:200000,baseBudget:150000,shootCost:150000,marketingCost:10000});const r=revenue(300000,30000);for(const choice of ["bridge","investor"] as const){assert.equal(quoteFinancing(funded,choice).advance,0);assert.equal(settleFinancing(funded,r,choice).studioNet,r.netRevenue);}});
