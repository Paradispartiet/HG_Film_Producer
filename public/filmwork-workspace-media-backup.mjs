// Optional dialogue-inclusive portable backup. No exported videos, no old unused timelines.
import {BACKUP_LIMIT,parseWorkspaceBackup,exportWorkspaceBackup,restoreWorkspaceBackup} from "./filmwork-workspace-backup.mjs";
import {dialogueKey,libraryEntry} from "./filmwork-director-dialogue-library.mjs";
import {normalizeRecording} from "./filmwork-director-recorded-dialogue.mjs";
export const MEDIA_BYTES_LIMIT=20*1024*1024;
export const MEDIA_BACKUP_LIMIT=30*1024*1024;
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const invalid=()=>{throw Error("Ugyldig dialog i prosjektkopien.");};
function targets(backup,models){
 const storage={getItem:k=>Object.prototype.hasOwnProperty.call(backup.data,k)?backup.data[k]:null};
 const raw=storage.getItem("filmwork-editing-pilot-v1"),result=new Map();
 if(raw!==null){const clips=models.editing.validate(JSON.parse(raw),models.takes.read(storage));if(clips.length)result.set(null,clips);}
 for(const f of models.portfolio.read(storage))result.set(f.id,f.clips);
 return result;
}
function encode(bytes){let s="";for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s);}
function decode(text){
 if(typeof text!=="string"||!text.length||text.length>Math.ceil(MEDIA_BYTES_LIMIT/3)*4||text.length%4!==0||!/^[A-Za-z0-9+/]+={0,2}$/.test(text))invalid();
 let s;try{s=atob(text);}catch{invalid();}
 if(btoa(s)!==text)invalid();return Uint8Array.from(s,c=>c.charCodeAt(0));
}
export function parsePortableBackup(raw,models){
 if(typeof raw!=="string"||raw.length>MEDIA_BACKUP_LIMIT||new TextEncoder().encode(raw).length>MEDIA_BACKUP_LIMIT)throw Error("Prosjektkopien er for stor.");
 const envelope=JSON.parse(raw);
 if(envelope.version===1){const r=parseWorkspaceBackup(raw,models);return {...r,recipeRaw:raw,dialogue:[],summary:{...r.summary,audioTracks:0,audioBytes:0}};}
 if(envelope.format!=="filmwork-project-recipes-with-dialogue"||envelope.version!==2||typeof envelope.recipes!=="string"||envelope.recipes.length>BACKUP_LIMIT||!Array.isArray(envelope.dialogue)||envelope.dialogue.length>31)invalid();
 const r=parseWorkspaceBackup(envelope.recipes,models),expected=targets(r.backup,models),seen=new Set(),dialogue=[];let bytes=0,count=0;
 for(const e of envelope.dialogue){
  if(!e||!expected.has(e.filmId)||seen.has(e.filmId)||!e.roles||typeof e.roles!=="object"||Array.isArray(e.roles)||!Object.keys(e.roles).length||!Object.keys(e.roles).every(k=>k==="A"||k==="B"))invalid();
  seen.add(e.filmId);const roles={};
  for(const [role,v] of Object.entries(e.roles)){
   if(!v||typeof v.name!=="string"||!v.name||v.name.length>180||typeof v.type!=="string"||v.type.length>100||!/^audio\/[a-z0-9.+-]+(?:;[a-z0-9=.+-]+)?$|^$/i.test(v.type)||typeof v.mute!=="boolean"||typeof v.offset!=="number"||typeof v.level!=="number"||!same(normalizeRecording(v),{offset:v.offset,level:v.level,mute:v.mute}))invalid();
   const data=decode(v.base64);bytes+=data.length;count++;if(bytes>MEDIA_BYTES_LIMIT)throw Error("Dialogkopien overstiger 20 MiB.");
   roles[role]={blob:new Blob([data],{type:v.type}),name:v.name,offset:v.offset,level:v.level,mute:v.mute};
  }
  dialogue.push({filmId:e.filmId,clips:expected.get(e.filmId),roles:libraryEntry(roles)});
 }
 return {...r,recipeRaw:envelope.recipes,dialogue,summary:{...r.summary,audioTracks:count,audioBytes:bytes}};
}
export async function exportPortableBackup({context,models,includeDialogue=false,openLibrary}){
 const recipes=exportWorkspaceBackup({context,models});if(!includeDialogue)return recipes;
 const {backup}=parseWorkspaceBackup(recipes,models),entries=[];let bytes=0,db;
 try{
  db=await openLibrary();
  for(const [filmId,clips] of targets(backup,models)){
   const saved=await db.read(dialogueKey(clips,filmId,context.id));if(!saved||!Object.keys(saved).length)continue;
   const roles={};
   for(const [role,v] of Object.entries(libraryEntry(saved))){
    bytes+=v.blob.size;if(bytes>MEDIA_BYTES_LIMIT)throw Error("Dialogkopien overstiger 20 MiB. Lag en kopi uten dialog.");
    roles[role]={name:v.name,type:v.blob.type,offset:v.offset,level:v.level,mute:v.mute,base64:encode(new Uint8Array(await v.blob.arrayBuffer()))};
   }
   if(Object.keys(roles).length)entries.push({filmId,roles});
  }
 }finally{db?.close();}
 if(exportWorkspaceBackup({context,models})!==recipes)throw Error("Prosjektdata ble endret under kopiering. Prøv på nytt.");
 const raw=JSON.stringify({format:"filmwork-project-recipes-with-dialogue",version:2,recipes,dialogue:entries});parsePortableBackup(raw,models);return raw;
}
export async function restorePortableBackup({raw,storage,models,locks,makeId,openLibrary}){
 const parsed=parsePortableBackup(raw,models);
 const stageMedia=parsed.dialogue.length?async id=>{
  const written=[];let db;
  const cleanup=async connection=>{for(const k of written)try{await connection.remove(k);}catch{}};
  try{
   db=await openLibrary();
   for(const e of parsed.dialogue){
    const key=dialogueKey(e.clips,e.filmId,id),old=await db.read(key);
    if(old!==undefined&&old!==null)throw Error("Dialog for den nye prosjekt-ID-en finnes allerede.");
    await db.save(key,e.roles);written.push(key);
   }
  }catch(e){if(db)await cleanup(db);throw e;}finally{db?.close();}
  return async()=>{const connection=await openLibrary();try{await cleanup(connection);}finally{connection.close();}};
 }:undefined;
 const r=await restoreWorkspaceBackup({raw:parsed.recipeRaw,storage,models,locks,makeId,stageMedia});
 return {...r,summary:parsed.summary};
}
