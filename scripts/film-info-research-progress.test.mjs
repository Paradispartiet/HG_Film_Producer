import test from "node:test";
import assert from "node:assert/strict";
import { buildResearchProgress, buildFreeResearchProgress } from "./film-info-research-progress.mjs";
const rows = [
  {
    "id": "a",
    "title": "A",
    "year": 1900,
    "hasRoute": false
  },
  {
    "id": "b",
    "title": "B",
    "year": 1901,
    "hasRoute": true,
    "hasProvider": true
  },
  {
    "id": "c",
    "title": "C",
    "year": 1902,
    "hasRoute": false
  },
  {
    "id": "d",
    "title": "D",
    "year": 1903,
    "hasRoute": true,
    "hasFree": true,
    "freeSubtitles": true
  },
  {
    "id": "e",
    "title": "E",
    "year": 1904,
    "hasRoute": false
  },
  {
    "id": "f",
    "title": "F",
    "year": 1905,
    "hasRoute": true,
    "hasFree": true,
    "freeSubtitles": false
  }
];
const entries = [
  {
    "id": "a",
    "outcome": "negative",
    "reviewedOn": "2026-12-10"
  },
  {
    "id": "b",
    "outcome": "paid",
    "reviewedOn": "2026-12-10"
  },
  {
    "id": "c",
    "outcome": "free",
    "reviewedOn": "2026-12-10"
  },
  {
    "id": "d",
    "outcome": "free",
    "reviewedOn": "2026-12-10"
  },
  {
    "id": "d",
    "outcome": "lead",
    "reviewedOn": "2026-12-09"
  },
  {
    "id": "f",
    "outcome": "inconclusive",
    "reviewedOn": "2026-12-10"
  }
];
test("all canon rows count, including already registered titles", () => {
 const result = buildResearchProgress(rows, entries);
 assert.deepEqual(result.summary, {total:6, reviewed:3, unreviewed:1, unresolved:1, routeMismatch:1, remaining:3, reviewedWithoutRoute:1});
 assert.deepEqual(result.pending.map(x=>x.id), ["e","c","f"]);
 assert.deepEqual(result.revisit.map(x=>x.id), ["a","b"]);
});
test("latest same-day attempt takes precedence; older entry cannot overwrite newer", () => {
 const result = buildResearchProgress(rows,[...entries,{id:"d",outcome:"conflict",reviewedOn:"2026-12-10"},{id:"d",outcome:"free",reviewedOn:"2026-12-09"}]);
 assert.equal(result.pending.find(x=>x.id==="d").status,"unresolved");
});
test("negative is a recorded review, not a route; positive requires matching runtime classification", () => {
 const result=buildResearchProgress(rows,entries);
 assert.equal(result.revisit.find(x=>x.id==="a").outcome,"negative");
 assert.equal(result.pending.find(x=>x.id==="c").status,"route-mismatch");
});
test("batch is unique and bounded to forty, missing routes first", () => {
 const many=Array.from({length:60},(_,i)=>({id:String(i).padStart(2,"0"),title:"Film",year:2000,hasRoute:i<20,hasFree:false}));
 const result=buildResearchProgress(many,[]);
 assert.equal(result.nextBatch.length,40);
 assert.equal(new Set(result.nextBatch.map(x=>x.id)).size,40);
 assert.ok(result.nextBatch.every(x=>x.priority==="missing-route"));
});

test("unresolved missing routes cannot starve first-pass coverage of the entire canon", () => {
 const leads = Array.from({length:45},(_,i)=>({id:"lead"+i,title:"Lead",year:1900,hasRoute:false}));
 const fresh = [{id:"new-missing",title:"New missing",year:2000,hasRoute:false},{id:"new-paid",title:"New paid",year:2000,hasRoute:true,hasProvider:true},{id:"new-free",title:"New free",year:2000,hasRoute:true,hasFree:true,freeSubtitles:true}];
 const reviews = leads.map(r=>({id:r.id,outcome:"lead",reviewedOn:"2026-12-10"}));
 const result=buildResearchProgress([...leads,...fresh],reviews);
 assert.deepEqual(result.nextBatch.slice(0,3).map(r=>r.id),["new-missing","new-paid","new-free"]);
 assert.equal(result.nextBatch.length,40);
 assert.equal(result.summary.unreviewed,3);
 assert.equal(result.summary.unresolved,45);
});
test("after first pass, missing-route retries retain priority", () => {
 const rows=[{id:"paid",title:"Paid",year:1900,hasRoute:true,hasProvider:true},{id:"missing",title:"Missing",year:2000,hasRoute:false}];
 const entries=rows.map(r=>({id:r.id,outcome:"lead",reviewedOn:"2026-12-10"}));
 assert.deepEqual(buildResearchProgress(rows,entries).nextBatch.map(r=>r.id),["missing","paid"]);
});

test("free-route review is independent of paid or general research", () => {
 const rows=[{id:"paid",year:1900,hasRoute:true,hasFree:false},{id:"missing",year:1920,hasRoute:false,hasFree:false},{id:"free",year:1930,hasRoute:true,hasFree:true}];
 const entries=[{id:"paid",outcome:"paid",reviewedOn:"2026-12-12"},{id:"missing",outcome:"negative",freeReview:"not-found",reviewedOn:"2026-12-12"}];
 const r=buildFreeResearchProgress(rows,entries);
 assert.deepEqual(r.summary,{total:3,withFree:1,withoutFree:2,researchedWithoutFree:1,unreviewed:1,leads:0,conflicts:0,notFound:1,routeMismatch:0});
 assert.deepEqual(r.nextBatch.map(x=>x.id),["paid","missing"]);
});
test("free-route queue uses latest explicitly targeted review, not later general entries", () => {
 const rows=[{id:"a",year:1920,hasRoute:false,hasFree:false},{id:"b",year:1920,hasRoute:true,hasFree:false}];
 const entries=[{id:"a",freeReview:"not-found",reviewedOn:"2026-12-10"},{id:"a",freeReview:"lead",reviewedOn:"2026-12-11"},{id:"a",outcome:"negative",reviewedOn:"2026-12-12"},{id:"b",freeReview:"registered",reviewedOn:"2026-12-12"}];
 const r=buildFreeResearchProgress(rows,entries);
 assert.equal(r.summary.leads,1);assert.equal(r.summary.routeMismatch,1);
 assert.deepEqual(r.nextBatch.map(x=>x.id),["b","a"]);
});
test("free-route batch is bounded and prioritizes unreviewed titles without a route", () => {
 const rows=Array.from({length:60},(_,i)=>({id:String(i).padStart(2,"0"),year:2000,hasRoute:i<20,hasFree:false}));
 const r=buildFreeResearchProgress(rows,[]);
 assert.equal(r.nextBatch.length,40);
 assert.equal(new Set(r.nextBatch.map(x=>x.id)).size,40);
 assert.ok(r.nextBatch.every(x=>!x.hasRoute));
});
