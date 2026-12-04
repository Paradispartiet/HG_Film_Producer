import assert from "node:assert/strict";
import test from "node:test";
import {archiveStudyPlan,parseStudyJournal,summarizeJournal,exportStudyJournal,JOURNAL_LIMIT,REFLECTION_LIMIT} from "./filmAcademyJournal.js";
import {parseStudyPlan,type StudyPlan,type StudyPlanRow} from "./filmAcademyStudyPlan.js";
const plan:StudyPlan={week:"2026-11-30",focus:"all",target:3,workshopIds:["one","two"]};
const rows:StudyPlanRow[]=[{id:"a",workshopId:"one",title:"One",year:1930,questions:[{id:"q",area:"camera",options:[{id:"a"}]},{id:"r",area:"sound",options:[{id:"b"}]}],answers:{q:"a",r:"b"}},{id:"b",workshopId:"two",title:"Two",year:1940,questions:[{id:"q",area:"editing",options:[{id:"a"}]}]}];
const now=new Date("2026-12-04T10:00:00Z");
const initial={entries:[],reflection:"I learned about sound."};
test("legacy plans parse without a journal and combined storage remains compatible",()=>{
 assert.deepEqual(parseStudyJournal(JSON.stringify(plan)),{entries:[],reflection:""});
 const journal=archiveStudyPlan(initial,plan,rows,now);
 const raw=JSON.stringify({...plan,journal});
 assert.deepEqual(parseStudyPlan(raw),plan);assert.deepEqual(parseStudyJournal(raw),journal);
});
test("archive freezes actual completion, craft overlap and reflection",()=>{
 const journal=archiveStudyPlan(initial,plan,rows,now);
 const entry=journal.entries[0]!;
 assert.deepEqual(entry.completedIds,["one"]);assert.deepEqual(entry.craftIds.camera,["one"]);assert.deepEqual(entry.craftIds.sound,["one"]);assert.deepEqual(entry.craftIds.editing,[]);
 assert.equal(entry.reflection,initial.reflection);assert.equal(journal.reflection,"");
 assert.equal(summarizeJournal(journal.entries).completed,1);
});
test("same workshop is counted once in each period and total, plans remain distinct",()=>{
 const j=archiveStudyPlan(archiveStudyPlan(initial,plan,rows,now),plan,rows,now);
 const s=summarizeJournal(j.entries);
 assert.equal(s.completed,1);assert.equal(s.plans,2);assert.deepEqual(s.weeks,[{period:"2026-11-30",plans:2,completed:1}]);assert.deepEqual(s.months,[{period:"2026-11",plans:2,completed:1}]);
});
test("invalid entries and foreign ids are removed and text is bounded",()=>{
 const j=archiveStudyPlan(initial,plan,rows,now);
 const entry=j.entries[0]!;
 const parsed=parseStudyJournal(JSON.stringify({journal:{reflection:"x".repeat(3000),entries:[{...entry,completedIds:["one","alien"],craftIds:{camera:["one","two","alien"]}},{...entry,archivedAt:"invalid"}]}}));
 assert.equal(parsed.reflection.length,REFLECTION_LIMIT);assert.equal(parsed.entries.length,1);assert.deepEqual(parsed.entries[0]!.completedIds,["one"]);assert.deepEqual(parsed.entries[0]!.craftIds.camera,["one"]);
 assert.deepEqual(parseStudyJournal("{"),{entries:[],reflection:""});
});
test("history is bounded newest first and export includes active plan",()=>{
 let j=initial as ReturnType<typeof parseStudyJournal>;
 for(let i=0;i<JOURNAL_LIMIT+2;i++)j=archiveStudyPlan(j,plan,rows,new Date(now.getTime()+i*1000));
 assert.equal(j.entries.length,JOURNAL_LIMIT);assert.equal(j.entries[0]!.archivedAt,new Date(now.getTime()+(JOURNAL_LIMIT+1)*1000).toISOString());
 const out=JSON.parse(exportStudyJournal(j,plan));assert.equal(out.version,1);assert.deepEqual(out.activePlan,plan);assert.equal(out.journal.entries.length,JOURNAL_LIMIT);
});
