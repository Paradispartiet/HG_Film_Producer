// Device-local, explicit provenance of approved variants. Hashes detect changes, not authenticity.
import {PREPRODUCTION_KEY,readPreproduction} from "./filmwork-ai-preproduction.mjs";
import {readPostproductionInputs} from "./filmwork-ai-postproduction-plan.mjs";
import {listWorkspaces,WORKSPACE_DIRECTORY_KEY} from "./filmwork-isolated-workspace.mjs";
export const REVISION_RECEIPT_KEY="filmwork-ai-revision-receipt-v1";
export const RECIPE_KEYS=Object.freeze([PREPRODUCTION_KEY,"filmwork-takes-v1","filmwork-editing-pilot-v1","filmwork-sound-pilot-v1"]);
const prefix=id=>"filmwork-workspace:"+id+":";
const validId=id=>typeof id==="string"&&/^fw-[a-z0-9-]{8,80}$/.test(id);
const text=(v,n)=>typeof v==="string"&&v.length>0&&v.length<=n;
const shape=(v,keys)=>v&&typeof v==="object"&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const hash=v=>typeof v==="string"&&/^[0-9a-f]{64}$/.test(v);
const count=(v,max)=>Number.isSafeInteger(v)&&v>=0&&v<=max;
const number=(v,min,max)=>Number.isFinite(v)&&v>=min&&v<=max;
const kinds=["production","targeted","dramaturgic","artistic"];
const rawFor=(storage,id)=>RECIPE_KEYS.map(k=>storage.getItem(prefix(id)+k));
const receiptRaw=(storage,id)=>storage.getItem(prefix(id)+REVISION_RECEIPT_KEY);
export async function recipeDigest(raw){
 if(typeof globalThis.crypto?.subtle?.digest!=="function")throw Error("Sikker lokal revisjonskontroll støttes ikke.");
 const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(raw)));
 return Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,"0")).join("");
}
const storageView=raw=>({getItem:k=>raw[RECIPE_KEYS.indexOf(k)]??null});
function summarize(raw,models){
 const storage=storageView(raw),r=readPreproduction(storage).revisions.at(-1),inputs=readPostproductionInputs(storage,models);
 if(inputs.takeStatus!=="available"||inputs.timelineStatus==="invalid"||inputs.mixStatus==="invalid")throw Error("Ugyldig filmgrunnlag for revisjonskvittering.");
 const clips=inputs.clips;
 return {revision:r?.number??null,takeCount:inputs.takes.length,clips,bindings:r?.bindings.map(b=>({sceneId:b.sceneId,takeId:b.takeId}))??[],mix:inputs.mix,duration:clips===null?null:models.editing.duration(clips)};
}
function validateSummary(s){
 if(!shape(s,["revision","takeCount","clips","bindings","mix","duration"])||!(s.revision===null||count(s.revision,20)&&s.revision>0)||!count(s.takeCount,24)||!Array.isArray(s.bindings)||s.bindings.length>12||s.bindings.some(b=>!shape(b,["sceneId","takeId"])||!text(b.sceneId,64)||!text(b.takeId,80)))return false;
 if(s.clips===null){if(s.duration!==null)return false;}
 else if(!Array.isArray(s.clips)||s.clips.length>6||new Set(s.clips.map(c=>c?.id)).size!==s.clips.length||s.clips.some(c=>!shape(c,["id","source","start","end"])||!text(c.id,128)||!text(c.source,128)||!number(c.start,0,480)||!number(c.end,0,480)||c.end-c.start<.5)||!number(s.duration,0,480)||Math.abs(s.duration-s.clips.reduce((n,c)=>n+c.end-c.start,0))>1e-8)return false;
 if(s.mix!==null&&(!shape(s.mix,["room","pulse","effect","cue","master"])||!number(s.mix.cue,0,480)||!number(s.mix.master,0,1)||["room","pulse","effect"].some(k=>!shape(s.mix[k],["level","mute"])||!number(s.mix[k].level,0,1)||typeof s.mix[k].mute!=="boolean")))return false;
 return true;
}
const settingFields=["direction","camera","cameraSetup.mode","cameraSetup.lens","cameraSetup.distance","cameraSetup.fillPower","cameraSetup.softness"];
const fieldValue=(line,field)=>field.split(".").reduce((v,k)=>v?.[k],line);
const settingValue=v=>typeof v==="string"&&v.length<=40||Number.isFinite(v)&&Math.abs(v)<=100;
function sceneSettingChanges(before,after,models){
 const read=raw=>{const storage=storageView(raw),revision=readPreproduction(storage).revisions.at(-1),takes=models.takes.read(storage);return {revision,takes};};
 const a=read(before),b=read(after),changes=[];
 for(const next of b.revision?.plan.scenes??[]){
  const old=a.revision?.plan.scenes.find(s=>s.id===next.id);
  if(!old||!same(old.roles,next.roles)||!same(old.lines,next.lines))continue;
  const exact=(r,id)=>{const binding=r.revision.bindings.find(b=>b.sceneId===id),t=r.takes.find(t=>t.id===binding?.takeId);return t&&JSON.stringify(t)===binding.sourceStamp?t:null;};
  const source=exact(a,next.id),result=exact(b,next.id);
  if(!source||!result)continue;
  for(let i=0;i<next.lines.length;i++)for(const field of settingFields){
   const u=fieldValue(source.director.scene.lines[i],field),v=fieldValue(result.director.scene.lines[i],field);
   if(u!==v&&settingValue(u)&&settingValue(v))changes.push({sceneId:next.id,segment:i+1,field,before:u,after:v});
  }
 }
 return changes;
}
const validSceneChanges=rows=>Array.isArray(rows)&&rows.length<=12*8*settingFields.length&&rows.every(r=>shape(r,["sceneId","segment","field","before","after"])&&text(r.sceneId,64)&&count(r.segment,8)&&r.segment>0&&settingFields.includes(r.field)&&settingValue(r.before)&&settingValue(r.after)&&r.before!==r.after);
function validSnapshot(s){return shape(s,["id","title","digest","summary"])&&validId(s.id)&&text(s.title,100)&&hash(s.digest)&&validateSummary(s.summary);}
export function parseRevisionReceipt(raw,workspaceId){
 if(typeof raw!=="string"||raw.length>100000)throw Error("Ugyldig lokal revisjonskvittering.");
 const r=JSON.parse(raw);
 if(!shape(r,["version","kind","optionId","optionTitle","at","source","baseline","result","sceneChanges"])||r.version!==1||!validSceneChanges(r.sceneChanges)||!kinds.includes(r.kind)||!text(r.optionId,160)||!text(r.optionTitle,200)||!text(r.at,40)||!Number.isFinite(Date.parse(r.at))||!validSnapshot(r.source)||!validSnapshot(r.result)||r.result.id!==workspaceId||r.source.id===workspaceId||!(r.baseline===null||validSnapshot(r.baseline)&&r.baseline.id!==workspaceId&&r.baseline.id!==r.source.id)||((r.kind==="production")!==(r.baseline===null)))throw Error("Ugyldig lokal revisjonskvittering.");
 return r;
}
// Called only inside the existing directory lock after staging, before directory publication.
export async function prepareRevisionReceipt({storage,childId,childTitle,origin,models,digest=recipeDigest,now=()=>new Date().toISOString()}){
 const directory=storage.getItem(WORKSPACE_DIRECTORY_KEY),rows=listWorkspaces(storage);
 if(!validId(childId)||rows.some(r=>r.id===childId)||receiptRaw(storage,childId)!==null||!text(childTitle,100)||!origin||!kinds.includes(origin.kind)||!text(origin.optionId,160)||!text(origin.optionTitle,200))throw Error("Ugyldig revisjonsopprinnelse.");
 const parent=rows.find(r=>r.id===origin.parentId),baseline=origin.baselineId===null?null:rows.find(r=>r.id===origin.baselineId);
 if(!parent||(origin.baselineId!==null&&!baseline)||baseline?.id===parent.id||((origin.kind==="production")!==(baseline===null)))throw Error("Ugyldig revisjonsopprinnelse.");
 const records=[parent,...(baseline?[baseline]:[]),{id:childId,title:childTitle}].map(row=>({row,raw:rawFor(storage,row.id)}));
 const assertCurrent=()=>{
  if(storage.getItem(WORKSPACE_DIRECTORY_KEY)!==directory||receiptRaw(storage,childId)!==null||records.some(r=>!same(r.raw,rawFor(storage,r.row.id))))throw Error("Filmgrunnlaget er endret. Beregn revisjonen på nytt.");
 };
 const snapshots=await Promise.all(records.map(async r=>({id:r.row.id,title:r.row.title,digest:await digest(r.raw),summary:summarize(r.raw,models)})));
 assertCurrent();
 const raw=JSON.stringify({version:1,kind:origin.kind,optionId:origin.optionId,optionTitle:origin.optionTitle,at:now(),source:snapshots[0],baseline:baseline?snapshots[1]:null,result:snapshots.at(-1),sceneChanges:sceneSettingChanges(records[0].raw,records.at(-1).raw,models)});
 parseRevisionReceipt(raw,childId);
 return {raw,assertCurrent};
}
export function revisionChanges(receipt){
 const a=receipt.source.summary,b=receipt.result.summary;
 const ids=[...new Set([...(a.clips||[]),...(b.clips||[])].map(c=>c.id))];
 const clips=ids.flatMap(id=>{
  const before=a.clips?.find(c=>c.id===id)??null,after=b.clips?.find(c=>c.id===id)??null;
  const orderBefore=before?a.clips.indexOf(before)+1:null,orderAfter=after?b.clips.indexOf(after)+1:null;
  return same(before,after)&&orderBefore===orderAfter?[]:[{id,before,after,orderBefore,orderAfter}];
 });
 const bindings=[...new Set([...a.bindings,...b.bindings].map(v=>v.sceneId))].flatMap(sceneId=>{
  const before=a.bindings.find(v=>v.sceneId===sceneId)?.takeId??null,after=b.bindings.find(v=>v.sceneId===sceneId)?.takeId??null;
  return before===after?[]:[{sceneId,before,after}];
 });
 const mix=a.mix&&b.mix?["master","cue",...["room","pulse","effect"].flatMap(k=>[k+".level",k+".mute"])].flatMap(field=>{
  const get=m=>field.split(".").reduce((o,k)=>o[k],m),before=get(a.mix),after=get(b.mix);
  return before===after?[]:[{field,before,after}];
 }):null;
 return {durationBefore:a.duration,durationAfter:b.duration,revisionBefore:a.revision,revisionAfter:b.revision,takeCountBefore:a.takeCount,takeCountAfter:b.takeCount,clips,bindings,mix,sceneChanges:receipt.sceneChanges};
}
// Walk only explicitly recorded parent links. Baselines are references, never ancestry.
export async function readRevisionHistory({storage,workspaceId,digest=recipeDigest}){
 const directory=storage.getItem(WORKSPACE_DIRECTORY_KEY),rows=listWorkspaces(storage);
 if(!rows.some(r=>r.id===workspaceId))throw Error("Filmprosjektet finnes ikke.");
 const entries=new Map(rows.map(row=>{
  const raw=receiptRaw(storage,row.id);let receipt=null,invalid=false;
  if(raw!==null)try{receipt=parseRevisionReceipt(raw,row.id);}catch{invalid=true;}
  return [row.id,{...row,raw,receipt,invalid}];
 }));
 const chain=[],seen=new Set();let id=workspaceId,termination="unrecorded-origin";
 while(id){
  if(seen.has(id)){termination="cycle";break;}
  seen.add(id);const node=entries.get(id);
  if(!node){termination="missing-parent";break;}
  chain.push(id);
  if(node.invalid){termination="invalid-receipt";break;}
  id=node.receipt?.source.id??null;
 }
 chain.reverse();
 const family=new Set(chain);
 for(let i=0;i<rows.length;i++)for(const node of entries.values())if(node.receipt&&family.has(node.receipt.source.id))family.add(node.id);
 const relevant=new Set(family);
 for(const id of family){const r=entries.get(id).receipt;if(r){relevant.add(r.source.id);if(r.baseline)relevant.add(r.baseline.id);}}
 const raws=new Map([...relevant].filter(id=>entries.has(id)).map(id=>[id,rawFor(storage,id)]));
 const hashes=new Map(await Promise.all([...raws].map(async ([id,raw])=>[id,await digest(raw)])));
 if(storage.getItem(WORKSPACE_DIRECTORY_KEY)!==directory||[...entries.values()].some(e=>receiptRaw(storage,e.id)!==e.raw)||[...raws].some(([id,raw])=>!same(raw,rawFor(storage,id))))throw Error("Filmgrunnlaget er endret under historikkontroll. Oppdater visningen.");
 const state=s=>!hashes.has(s.id)?"missing":hashes.get(s.id)===s.digest?"unchanged":"changed";
 const nodes=[...family].map(id=>{
  const node=entries.get(id),r=node.receipt,parent=r&&entries.get(r.source.id)?.receipt;
  return {id,title:node.title,receipt:r,status:node.invalid?"invalid":r?"recorded":"unrecorded",sourceState:r?state(r.source):null,resultState:r?state(r.result):null,baselineState:r?.baseline?state(r.baseline):null,intermediateChanges:!!(parent&&parent.result.digest!==r.source.digest),changes:r?revisionChanges(r):null};
 });
 return {workspaceId,chain,termination,nodes,readOnly:true,limitations:["Historikk gjelder eksplisitt opprettede lokale varianter fra denne versjonen. Eldre prosjekter eller importerte sikkerhetskopier får ikke antatt opphav.","Kontrollsummer gjelder lagret manus, opptaksoppskrifter, tidslinje og syntetisk lydmiks. De er ikke signaturer, kunstneriske vurderinger eller kontroll av mediefiler.","Kvitteringene bevares når en variant redigeres videre. Historiske verdier kan være ulike dagens prosjektverdier. Lokale kvitteringer eksporteres ikke i portable prosjektkopier."]};
}
