import assert from "node:assert/strict";
import test from "node:test";
import {quoteContract,contractPremium} from "./studioCareerContracts.js";
const person={id:"p",name:"Person",fee:10000};
test("legacy or neutral collaborators accept standard terms with no extra cost",()=>{const q=quoteContract(person);assert.equal(q.accepts,true);assert.equal(q.totalFee,10000);assert.equal(contractPremium([q]),0);});
test("low trust declines standard terms, enhanced terms are a real additional expense",()=>{const p={...person,studioTrust:29};assert.throws(()=>contractPremium([quoteContract(p)]));const q=quoteContract(p,"enhanced");assert.equal(q.accepts,true);assert.equal(q.premium,1500);assert.equal(contractPremium([q]),1500);});
test("loyalty changes premium; duplicate agreements cannot be counted twice",()=>{const q=quoteContract({...person,studioTrust:80},"enhanced");assert.equal(q.premium,500);assert.throws(()=>contractPremium([q,q]));assert.equal(quoteContract(person,"enhanced").premium,1000);});
