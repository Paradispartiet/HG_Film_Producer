// Versioned, explicit screenplay/scene planning before the first take, scoped to one workspace.
import {normalizeScene} from "./filmwork-director-timeline.mjs";
export const PREPRODUCTION_KEY="filmwork-ai-preproduction-v1";
export const PREPRODUCTION_LOCK="filmwork-ai-preproduction-write";
export const MAX_PLANNED_SCENES=12;
const copy=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const fields=["director","camera","lighting","scenery","editing","sound"];
const id=v=>typeof v==="string"&&/^[a-zA-Z0-9_-]{1,64}$/.test(v);
const character=v=>typeof v==="string"&&/^[\p{L}\p{N}][\p{L}\p{N}_-]{0,39}$/u.test(v)&&v===v.normalize("NFC");
const str=(v,max,required=false)=>typeof v==="string"&&v.length<=max&&(!required||!!v.trim());
const shape=(o,keys)=>o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
const validDuration=v=>Number.isFinite(v)&&v>=2&&v<=10&&v*2===Math.round(v*2);
export function newPlannedScene(sceneId){
 if(!id(sceneId))throw Error("Ugyldig scene-ID.");
 return {id:sceneId,title:"",purpose:"",roles:{A:"",B:""},environment:0,lines:[{role:"A",text:"",duration:4}],notes:Object.fromEntries(fields.map(k=>[k,""]))};
}
export function validatePreproductionPlan(p){
 if(!shape(p,["title","logline","scenes"])||!str(p.title,100,true)||!str(p.logline,600)||!Array.isArray(p.scenes)||p.scenes.length<1||p.scenes.length>MAX_PLANNED_SCENES||new Set(p.scenes.map(s=>s?.id)).size!==p.scenes.length)throw Error("Gi filmen et navn og velg mellom én og tolv unike scener.");
 for(const s of p.scenes){
  if(!shape(s,["id","title","purpose","roles","environment","lines","notes"])||!id(s.id)||!str(s.title,100,true)||!str(s.purpose,500)||![0,1,2].includes(s.environment)||!shape(s.roles,["A","B"])||!shape(s.notes,fields)||!fields.every(k=>str(s.notes[k],500))||!Array.isArray(s.lines)||s.lines.length<1||s.lines.length>8)throw Error("Ugyldig sceneplan.");
  if(!["A","B"].every(r=>s.roles[r]===""||character(s.roles[r]))||(s.roles.A&&s.roles.A===s.roles.B))throw Error("Bruk ulike, gyldige karakter-ID-er for rollene i scenen.");
  if(s.lines.some(l=>!shape(l,["role","text","duration"])||!["A","B"].includes(l.role)||!character(s.roles[l.role])||!str(l.text,240)||!validDuration(l.duration)))throw Error("Velg karakter-ID, replikk og varighet på 2–10 sekunder for hvert segment.");
 }
 return copy(p);
}
const scriptLines=lines=>lines.map(l=>({role:l.role,text:l.text,duration:l.duration}));
const scriptMatches=(s,t)=>t?.director?.version===1&&t.director.scene?.version===1&&Array.isArray(t.director.scene.lines)&&same(scriptLines(s.lines),scriptLines(t.director.scene.lines))&&t.director.duration===s.lines.reduce((n,l)=>n+l.duration,0);
const sameIdentity=(a,b)=>a&&b&&same(a.roles,b.roles)&&same(a.lines,b.lines);
export function compilePlannedScene(plan,sceneId){
 const p=validatePreproductionPlan(plan),s=p.scenes.find(s=>s.id===sceneId);if(!s)throw Error("Scenen finnes ikke i manusplanen.");
 const scene=normalizeScene({title:s.title,environment:s.environment,lines:s.lines.map(l=>({...l,camera:"wide",direction:"inherit"}))});
 if(!same(scriptLines(scene.lines),s.lines)||scene.title!==s.title||scene.environment!==s.environment)throw Error("Scenen kan ikke overføres uten endring av manusgrunnlaget.");
 return {scene,roles:copy(s.roles),purpose:s.purpose,notes:copy(s.notes)};
}
function validateBindings(plan,rows){
 if(!Array.isArray(rows)||rows.length>plan.scenes.length||new Set(rows.map(r=>r?.sceneId)).size!==rows.length||new Set(rows.map(r=>r?.takeId)).size!==rows.length)throw Error("Ugyldige opptakskoblinger.");
 for(const b of rows){
  const s=plan.scenes.find(s=>s.id===b?.sceneId);
  if(!shape(b,["sceneId","takeId","sourceStamp"])||!s||typeof b.takeId!=="string"||!/^take-[a-z0-9-]{1,70}$/.test(b.takeId)||typeof b.sourceStamp!=="string"||b.sourceStamp.length>50000)throw Error("Ugyldig opptakskobling.");
  const t=JSON.parse(b.sourceStamp);if(t?.id!==b.takeId||!scriptMatches(s,t))throw Error("Opptakets manusgrunnlag samsvarer ikke med sceneplanen.");
 }
 return plan.scenes.flatMap(s=>rows.filter(r=>r.sceneId===s.id)).map(copy);
}
export function readPreproduction(storage){
 const raw=storage.getItem(PREPRODUCTION_KEY);
 if(raw===null)return {raw,revisions:[]};
 if(raw.length>350000)throw Error("Manusregisteret er for stort.");
 const data=JSON.parse(raw);
 if(!shape(data,["version","revisions"])||data.version!==1||!Array.isArray(data.revisions)||data.revisions.length<1||data.revisions.length>20)throw Error("Ugyldig manusregister.");
 for(const [i,r] of data.revisions.entries()){
  if(!shape(r,["number","at","plan","bindings"])||r.number!==i+1||!str(r.at,100,true))throw Error("Ugyldig manusrevisjon.");
  validatePreproductionPlan(r.plan);validateBindings(r.plan,r.bindings);
 }
 return {raw,revisions:copy(data.revisions)};
}
export function createPreproduction({storage,readTakes=()=>[],now=()=>new Date().toISOString()}){
 const current=()=>readPreproduction(storage).revisions.at(-1)||null;
 function start(expectedRevision){
  const s=readPreproduction(storage),previous=s.revisions.at(-1)||null;
  if(!Number.isSafeInteger(expectedRevision)||(previous?.number??0)!==expectedRevision){const e=Error("Manusplanen er endret. Åpne siste revisjon før du lagrer.");e.code="STALE_PREPRODUCTION";throw e;}
  return {s,previous};
 }
 function commit(s,plan,bindings){
  if(s.revisions.length>=20)throw Error("Maksimalt 20 manusrevisjoner i piloten.");
  const row={number:s.revisions.length+1,at:now(),plan:validatePreproductionPlan(plan),bindings:validateBindings(plan,bindings)};
  if(!str(row.at,100,true))throw Error("Ugyldig revisjonstid.");
  const raw=JSON.stringify({version:1,revisions:[...s.revisions,row]});
  if(raw.length>350000)throw Error("Manusregisteret er fullt.");
  if(storage.getItem(PREPRODUCTION_KEY)!==s.raw)throw Error("Manusregisteret er endret i en annen fane.");
  storage.setItem(PREPRODUCTION_KEY,raw);return {status:"recorded",revision:copy(row)};
 }
 function save({expectedRevision,plan}){
  const {s,previous}=start(expectedRevision),next=validatePreproductionPlan(plan);
  if(previous&&same(previous.plan,next))return {status:"no-change",revision:copy(previous)};
  const bindings=(previous?.bindings||[]).filter(b=>sameIdentity(previous.plan.scenes.find(x=>x.id===b.sceneId),next.scenes.find(x=>x.id===b.sceneId)));
  return commit(s,next,bindings);
 }
 function bindTake({expectedRevision,sceneId,takeId}){
  const {s,previous}=start(expectedRevision),scene=previous?.plan.scenes.find(x=>x.id===sceneId);
  if(!scene)throw Error("Lagre scenen før du kobler opptak.");
  const bindings=previous.bindings.filter(b=>b.sceneId!==sceneId);
  if(takeId!==null){
   if(bindings.some(b=>b.takeId===takeId))throw Error("Opptaket er allerede koblet til en annen scene.");
   const matches=readTakes().filter(t=>t.id===takeId);
   if(matches.length!==1||!scriptMatches(scene,matches[0]))throw Error("Opptaket samsvarer ikke nøyaktig med scenens roller, replikker og varighet.");
   bindings.push({sceneId,takeId,sourceStamp:JSON.stringify(matches[0])});
  }
  const canonical=validateBindings(previous.plan,bindings);
  if(same(canonical,previous.bindings))return {status:"no-change",revision:copy(previous)};
  return commit(s,previous.plan,canonical);
 }
 return {current,history:()=>readPreproduction(storage).revisions,save,bindTake};
}
export function inspectPreproduction(revision,takes,clips=[]){
 const plan=validatePreproductionPlan(revision.plan),bindings=validateBindings(plan,revision.bindings),counts=new Map();
 for(const t of takes)counts.set(t.id,(counts.get(t.id)||0)+1);
 return {revision:revision.number,readOnly:true,scenes:plan.scenes.map(s=>{
  const candidates=takes.filter(t=>counts.get(t.id)===1&&scriptMatches(s,t)).map(t=>({takeId:t.id,label:t.label||t.id,alreadyBound:bindings.some(b=>b.sceneId!==s.id&&b.takeId===t.id)}));
  const b=bindings.find(b=>b.sceneId===s.id),t=b&&takes.find(t=>counts.get(t.id)===1&&t.id===b.takeId);
  const exact=!!t&&JSON.stringify(t)===b.sourceStamp;
  const used=exact?clips.filter(c=>c.source===b.takeId&&Number.isFinite(c.start)&&Number.isFinite(c.end)&&c.start>=0&&c.end>c.start&&c.end<=t.director.duration):[];
  return {sceneId:s.id,title:s.title,duration:s.lines.reduce((n,l)=>n+l.duration,0),candidates,binding:b?{takeId:b.takeId,status:exact?"exact-match":"missing-or-changed"}:null,usedClips:used.map(c=>c.id),editedSeconds:used.reduce((n,c)=>n+c.end-c.start,0)};
 }),limitations:["Kandidat betyr nøyaktig samsvar i rolle, replikk og varighet, ikke bekreftet sceneidentitet. Velg opptaket selv.","Koblingen bekrefter lagrede opplysninger, ikke faktisk dialogopptak eller ferdig film."]};
}
export function readPlannedSceneRequest(search){
 const q=new URLSearchParams(search);
 if(!q.has("planScene")&&!q.has("planRevision"))return null;
 const sceneId=q.get("planScene"),raw=q.get("planRevision"),revision=Number(raw);
 if(q.getAll("planScene").length!==1||q.getAll("planRevision").length!==1||!id(sceneId)||!/^\d+$/.test(raw||"")||!Number.isSafeInteger(revision)||revision<1)return {invalid:true};
 return {sceneId,revision};
}
export function resolvePlannedScene({context,request}){
 if(!context.id||!request||request.invalid)throw Error("Ugyldig eller uisolert manusreferanse.");
 const r=readPreproduction(context.storage).revisions.at(-1);
 if(!r||r.number!==request.revision)throw Error("Manusreferansen er utdatert. Åpne scenen fra siste manusplan.");
 return {...compilePlannedScene(r.plan,request.sceneId),revision:r.number,sceneId:request.sceneId};
}
