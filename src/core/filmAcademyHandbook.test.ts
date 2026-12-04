import assert from "node:assert/strict";
import test from "node:test";
import {parseHandbook,addHandbookEntry,updateHandbookNote,resolveHandbook,searchHandbook,exportHandbook,HANDBOOK_LIMIT,HANDBOOK_NOTE_LIMIT,type HandbookEntry,type HandbookSource} from "./filmAcademyHandbook.js";
const personal:HandbookEntry={id:"p1",kind:"personal",title:"Lys fra vindu",area:"camera",note:"Privat erfaring"};
const ref:HandbookEntry={id:"r1",kind:"reference",workshopId:"film",questionId:"q1",area:"sound",note:"Privat refleksjon"};
const sources:HandbookSource[]=[{workshopId:"film",questionId:"q1",area:"sound",title:"Film",text:"Lyd og miljø"}];
test("validates records, deduplicates IDs and canonical question references",()=>{
 assert.deepEqual(parseHandbook(JSON.stringify([personal,ref,{...ref,id:"r2"},{...personal,id:"__proto__"},{...personal,id:"p2",area:"invalid"}])),[personal,ref]);
 assert.deepEqual(parseHandbook("{"),[]);
 assert.equal(addHandbookEntry([ref],{...ref,id:"r2"}).length,1);
});
test("notes are bounded and adding personal methods preserves other records",()=>{
 const e=addHandbookEntry([ref],personal);
 assert.equal(e.length,2);assert.equal(e[0]?.id,"p1");
 const n=updateHandbookNote(e,"p1","x".repeat(3000));
 assert.equal(n[0]?.note.length,HANDBOOK_NOTE_LIMIT);assert.equal(n[1],ref);
});
test("reference resolution updates source text and retains unavailable entries",()=>{
 assert.equal(resolveHandbook([ref],sources)[0]?.source?.text,"Lyd og miljø");
 assert.equal(resolveHandbook([ref],[])[0]?.entry.id,"r1");
 assert.equal(resolveHandbook([ref],[])[0]?.source,undefined);
});
test("search combines craft and accent-insensitive title, source text and notes",()=>{
 assert.equal(searchHandbook([ref,personal],sources,"sound","miljo").length,1);
 assert.equal(searchHandbook([ref,personal],sources,"camera","vindu erfaring").length,1);
 assert.equal(searchHandbook([ref,personal],sources,"camera","miljo").length,0);
});
test("capacity and private export are enforced",()=>{
 const many=Array.from({length:HANDBOOK_LIMIT},(_,i)=>({...personal,id:"p"+i}));
 assert.equal(addHandbookEntry(many,ref).length,HANDBOOK_LIMIT);
 const safe=exportHandbook([personal,ref],false),full=exportHandbook([personal,ref],true);
 assert.ok(!safe.includes("Privat"));assert.ok(!safe.includes("Lys fra vindu"));assert.ok(full.includes("Privat erfaring"));assert.ok(full.includes("Privat refleksjon"));
});
