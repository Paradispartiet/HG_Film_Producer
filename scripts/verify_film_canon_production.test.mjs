import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {CANON_STARTER_IDS,canonStarter,canonProjectBackup,createCanonProject} from "../public/filmwork-canon-production.mjs";
import {normalizeScene,compileScene,STORAGE_KEY} from "../public/filmwork-director-timeline.mjs";
test("32 unique original scenes compile and produce a scene-only backup",()=>{
 assert.equal(CANON_STARTER_IDS.length,32);
 const titles=new Set();
 for(const id of CANON_STARTER_IDS){
  const s=canonStarter(id);titles.add(s.title);assert.deepEqual(normalizeScene(s.scene),s.scene);
  assert.equal(s.scene.lines.length,4);assert.ok(compileScene(s.scene).duration>=12);
  const backup=JSON.parse(canonProjectBackup(id));assert.deepEqual(Object.keys(backup.data),[STORAGE_KEY]);
  assert.equal(backup.media,"excluded");assert.deepEqual(JSON.parse(backup.data[STORAGE_KEY]),s.scene);
 }
 assert.equal(titles.size,32);
});
test("invalid identifiers cannot create a project or mutate storage",async()=>{
 assert.equal(canonStarter("__proto__"),null);assert.equal(canonStarter(""),null);
 await assert.rejects(createCanonProject({id:"unknown",storage:{setItem(){throw Error("unexpected write")}}}),/Ukjent kanonøvelse/);
});
test("all 32 exact canon identities match the workshop registry",()=>{
 const src=readFileSync(new URL("../src/ui/data/scenarioProductionSourceWorkshopsNorwegianCanon.ts",import.meta.url),"utf8");
 const expected=[...src.matchAll(/"scenarioId":\s*"([^"]+)"/g)].map(m=>m[1]);
 assert.equal(expected.length,32);assert.deepEqual([...CANON_STARTER_IDS].sort(),expected.sort());
 const component=readFileSync(new URL("../src/ui/components/ScenarioProductionSourceWorkshop.tsx",import.meta.url),"utf8");
 assert.ok(component.includes('isNorwegianDraft && (')&&component.includes('canon-production.html?canon='));
});

import "../public/filmwork-takes.js";
import "../public/filmwork-editing.js";
import "../public/filmwork-sound.js";
import "../public/filmwork-portfolio.js";
import {listWorkspaces,createWorkspace,selectWorkspace} from "../public/filmwork-isolated-workspace.mjs";
const models={takes:globalThis.FilmWorkTakes,editing:globalThis.FilmWorkEditing,sound:globalThis.FilmWorkSound,portfolio:globalThis.FilmWorkPortfolio};
const locks={request:async(name,options,fn)=>{assert.equal(name,"filmwork-isolated-workspaces-directory");assert.equal(options.mode,"exclusive");return fn();}};
function fixture(){
 const data=new Map(),storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
 storage.setItem(STORAGE_KEY,"existing legacy scene");
 const existing=createWorkspace(storage,{id:"fw-existing-1234",title:"Min film"});
 const old=selectWorkspace(storage,"?workspace="+existing.id).storage;
 old.setItem(STORAGE_KEY,"existing isolated scene");old.setItem("filmwork-portfolio-v1","existing archive");
 return {storage,old,data};
}
test("explicit launch creates only a new scene in an isolated workspace",async()=>{
 const {storage,old}=fixture();
 const result=await createCanonProject({id:CANON_STARTER_IDS[0],storage,models,locks,makeId:()=>"fw-canon-new-1234"});
 const opened=selectWorkspace(storage,"?workspace="+result.row.id).storage;
 assert.deepEqual(JSON.parse(opened.getItem(STORAGE_KEY)),canonStarter(CANON_STARTER_IDS[0]).scene);
 assert.equal(opened.getItem("filmwork-portfolio-v1"),null);assert.equal(opened.getItem("filmwork-takes-v1"),null);
 assert.equal(old.getItem(STORAGE_KEY),"existing isolated scene");assert.equal(old.getItem("filmwork-portfolio-v1"),"existing archive");
 assert.equal(storage.getItem(STORAGE_KEY),"existing legacy scene");assert.equal(listWorkspaces(storage).length,2);
});
test("missing lock and duplicate id do not change existing film projects",async()=>{
 const {storage,data}=fixture(),before=[...data];
 for(const options of [{locks:null,makeId:()=>"fw-canon-new-1234"},{locks,makeId:()=>"fw-existing-1234"}]){
  await assert.rejects(createCanonProject({id:CANON_STARTER_IDS[0],storage,models,...options}));
  assert.deepEqual([...data],before);
 }
});

test("every canon scene can be created in a separate fresh workspace without copying existing media",async()=>{
 for(const id of CANON_STARTER_IDS){
  const {storage,old}=fixture();
  const result=await createCanonProject({id,storage,models,locks,makeId:()=>"fw-canon-new-1234"});
  const opened=selectWorkspace(storage,"?workspace="+result.row.id).storage;
  assert.deepEqual(JSON.parse(opened.getItem(STORAGE_KEY)),canonStarter(id).scene,id);
  assert.equal(opened.getItem("filmwork-portfolio-v1"),null);
  assert.equal(old.getItem("filmwork-portfolio-v1"),"existing archive");
 }
});
test("silent film and scene variants retain distinctive model settings",()=>{
 assert.ok(canonStarter("scenario_laila_1929").scene.lines.every(l=>l.text===""));
 const scenes=CANON_STARTER_IDS.map(id=>canonStarter(id).scene);
 assert.equal(new Set(scenes.map(s=>s.environment)).size,3);
 assert.equal(new Set(scenes.map(s=>s.light)).size,3);
 assert.equal(new Set(scenes.map(s=>s.blocking)).size,3);
 assert.equal(new Set(scenes.map(s=>JSON.stringify(s.lines))).size,32);
});
