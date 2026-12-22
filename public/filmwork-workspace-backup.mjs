import {REVISION_RECEIPT_KEY,prepareRevisionReceipt} from "./filmwork-ai-revision-history.mjs";
// Portable local project recipes, not media files. Restore only to a new workspace.
import {PREPRODUCTION_KEY,readPreproduction} from "./filmwork-ai-preproduction.mjs";
import {normalizeScene} from "./filmwork-director-timeline.mjs";
import {createSavedSceneJournal} from "./filmwork-director-ai-journal.mjs";
import {createProductionIndex} from "./filmwork-ai-production-index.mjs";
import {buildProductionRevisionPlan} from "./filmwork-ai-production-review.mjs";
import {productionFollowupReport} from "./filmwork-ai-production-followup.mjs";
import {listWorkspaces,createWorkspace,WORKSPACE_LOCK} from "./filmwork-isolated-workspace.mjs";
export const BACKUP_LIMIT=2000000;
export const BACKUP_KEYS=Object.freeze(["filmwork-director-v1","filmwork-takes-v1","filmwork-editing-pilot-v1","filmwork-sound-pilot-v1","filmwork-ai-scene-journal-v1","filmwork-ai-production-index-v1","filmwork-portfolio-v1","filmwork-active-brief-v1",PREPRODUCTION_KEY]);
const absentKeys=[...BACKUP_KEYS,"filmwork-screening-v1",REVISION_RECEIPT_KEY];
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const prefix=id=>"filmwork-workspace:"+id+":";
const requireValid=(condition)=>{if(!condition)throw Error("Ugyldig prosjektkopi.");};
function validateData(data,models){
 requireValid(data&&typeof data==="object"&&!Array.isArray(data)&&Object.keys(data).every(k=>BACKUP_KEYS.includes(k)&&typeof data[k]==="string"));
 const storage={getItem:k=>own(data,k)?data[k]:null};
 const read=k=>storage.getItem(k)===null?null:JSON.parse(storage.getItem(k));
 const scene=read("filmwork-director-v1");
 if(own(data,"filmwork-director-v1"))requireValid(scene!==null&&same(normalizeScene(scene),scene));
 const takes=models.takes.read(storage);
 if(own(data,"filmwork-takes-v1"))requireValid(same(takes,read("filmwork-takes-v1")));
 const clips=read("filmwork-editing-pilot-v1");
 if(own(data,"filmwork-editing-pilot-v1"))models.editing.validate(clips,takes);
 const mix=read("filmwork-sound-pilot-v1");
 if(own(data,"filmwork-sound-pilot-v1"))requireValid(same(models.sound.normalize(mix),mix));
 if(own(data,"filmwork-ai-scene-journal-v1")){
  const journal=createSavedSceneJournal({storage,getScene:()=>scene||normalizeScene({}),getSavedScene:()=>scene,normalizeScene,makeId:()=>{throw Error("read only");}});
  journal.list();
  const logs=read("filmwork-ai-scene-journal-v1").logs;
  for(const l of logs){requireValid(same(normalizeScene(JSON.parse(l.lastScene)),JSON.parse(l.lastScene)));for(const e of l.entries)requireValid(typeof e.at==="string"&&e.review&&e.review.coverage&&Array.isArray(e.review.findings)&&e.review.findings.every(f=>typeof f.area==="string"&&typeof f.code==="string"&&typeof f.message==="string"&&Number.isSafeInteger(f.count)&&f.count>0));}
 }
 if(own(data,"filmwork-ai-production-index-v1")){
  const index=createProductionIndex({storage,readSnapshot:()=>{throw Error("read only");},makeId:()=>{throw Error("read only");}});
  for(const p of index.list()){for(const r of p.revisions)buildProductionRevisionPlan(p,r.number);productionFollowupReport(p);}
 }
 if(own(data,PREPRODUCTION_KEY))readPreproduction(storage);
 models.portfolio.read(storage);
 if(own(data,"filmwork-active-brief-v1"))requireValid(models.portfolio.allBriefs.some(b=>b.id===data["filmwork-active-brief-v1"]));
 return {takes:takes.length,clips:clips?.length||0,films:models.portfolio.read(storage).length};
}
export function parseWorkspaceBackup(raw,models){
 if(typeof raw!=="string"||raw.length>BACKUP_LIMIT||new TextEncoder().encode(raw).length>BACKUP_LIMIT)throw Error("Prosjektkopien er for stor.");
 const b=JSON.parse(raw);
 requireValid(b?.format==="filmwork-project-recipes"&&b.version===1&&typeof b.title==="string"&&!!b.title.trim()&&b.title.length<=100&&b.media==="excluded"&&b.screening==="requires-new-review");
 return {backup:b,summary:validateData(b.data,models)};
}
export function exportWorkspaceBackup({context,models}){
 if(!context.id)throw Error("Velg et isolert filmprosjekt.");
 const data={};for(const k of BACKUP_KEYS){const raw=context.storage.getItem(k);if(raw!==null)data[k]=raw;}
 const raw=JSON.stringify({format:"filmwork-project-recipes",version:1,title:context.title,media:"excluded",screening:"requires-new-review",data});
 parseWorkspaceBackup(raw,models);
 if(BACKUP_KEYS.some(k=>context.storage.getItem(k)!==(own(data,k)?data[k]:null)))throw Error("Prosjektdata ble endret under kopiering. Prøv på nytt.");
 return raw;
}
export async function restoreWorkspaceBackup({raw,storage,models,locks,makeId,stageMedia,newTitle,revisionOrigin}){
 const {backup,summary}=parseWorkspaceBackup(raw,models);
 if(newTitle!==undefined&&(typeof newTitle!=="string"||!newTitle.trim()||newTitle.trim().length>100))throw Error("Ugyldig navn på prosjektkopi.");
 if(!locks?.request)throw Error("Sikker lokal gjenoppretting støttes ikke.");
 return locks.request(WORKSPACE_LOCK,{mode:"exclusive"},async()=>{
  const id=makeId();
  if(typeof id!=="string"||!/^fw-[a-z0-9-]{8,80}$/.test(id)||listWorkspaces(storage).some(x=>x.id===id)||absentKeys.some(k=>storage.getItem(prefix(id)+k)!==null))throw Error("Prosjekt-ID er allerede i bruk.");
  const written=[];let rollbackMedia=null;
  try{
   for(const k of BACKUP_KEYS)if(own(backup.data,k)){const target=prefix(id)+k;storage.setItem(target,backup.data[k]);written.push(target);}
   const title=newTitle===undefined?(backup.title.slice(0,80)+" (gjenopprettet)").slice(0,100):newTitle.trim();
   const receipt=revisionOrigin?await prepareRevisionReceipt({storage,childId:id,childTitle:title,origin:revisionOrigin,models}):null;
   if(stageMedia)rollbackMedia=await stageMedia(id);
   if(receipt){
    receipt.assertCurrent();
    const target=prefix(id)+REVISION_RECEIPT_KEY;
    storage.setItem(target,receipt.raw);written.push(target);
   }
   const row=createWorkspace(storage,{id,title});
   return {row,summary};
  }catch(e){if(rollbackMedia)try{await rollbackMedia();}catch{}for(const k of written)try{storage.removeItem(k);}catch{}throw e;}
 });
}
