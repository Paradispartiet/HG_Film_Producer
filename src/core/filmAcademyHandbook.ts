import {WORKSHOP_AREAS,type WorkshopArea} from "./filmWorkshopLearning.js";
export const HANDBOOK_KEY="hg_filmwork_academy_handbook_v1";
export const HANDBOOK_LIMIT=200;
export const HANDBOOK_TITLE_LIMIT=120;
export const HANDBOOK_NOTE_LIMIT=2000;
export type HandbookEntry={readonly id:string;readonly area:WorkshopArea;readonly note:string}&({readonly kind:"personal";readonly title:string}|{readonly kind:"reference";readonly workshopId:string;readonly questionId:string});
export type HandbookSource={readonly workshopId:string;readonly questionId:string;readonly area:WorkshopArea;readonly title:string;readonly text:string};
function record(v:unknown):v is Record<string,unknown>{return typeof v==="object"&&v!==null&&!Array.isArray(v);}
function safeId(v:unknown):v is string{return typeof v==="string"&&/^[a-zA-Z0-9_-]{1,160}$/.test(v)&&!["__proto__","constructor","prototype"].includes(v);}
function readEntry(v:unknown):HandbookEntry|null{
 if(!record(v)||!safeId(v.id))return null;
 const area=WORKSHOP_AREAS.find(a=>a===v.area);if(!area)return null;
 const common={id:v.id,area,note:typeof v.note==="string"?v.note.slice(0,HANDBOOK_NOTE_LIMIT):""};
 if(v.kind==="personal"&&typeof v.title==="string"&&v.title.trim())return {...common,kind:"personal",title:v.title.trim().slice(0,HANDBOOK_TITLE_LIMIT)};
 if(v.kind==="reference"&&safeId(v.workshopId)&&safeId(v.questionId))return {...common,kind:"reference",workshopId:v.workshopId,questionId:v.questionId};
 return null;
}
function key(e:HandbookEntry){return e.kind==="reference"?JSON.stringify([e.workshopId,e.questionId]):null;}
export function parseHandbook(raw:string|null):HandbookEntry[]{
 try{const v:unknown=JSON.parse(raw??"[]");if(!Array.isArray(v))return [];
 const ids=new Set<string>(),refs=new Set<string>(),out:HandbookEntry[]=[];
 for(const item of v){const e=readEntry(item);if(!e||ids.has(e.id))continue;const k=key(e);if(k&&refs.has(k))continue;ids.add(e.id);if(k)refs.add(k);out.push(e);if(out.length>=HANDBOOK_LIMIT)break;}return out;
 }catch{return [];}
}
export function addHandbookEntry(entries:readonly HandbookEntry[],candidate:HandbookEntry):readonly HandbookEntry[]{
 const e=readEntry(candidate);if(!e||entries.length>=HANDBOOK_LIMIT||entries.some(x=>x.id===e.id||(key(e)!==null&&key(e)===key(x))))return entries;
 return [e,...entries];
}
export function updateHandbookNote(entries:readonly HandbookEntry[],id:string,note:string):readonly HandbookEntry[]{
 return entries.map(e=>e.id===id?{...e,note:note.slice(0,HANDBOOK_NOTE_LIMIT)}:e);
}
export function resolveHandbook(entries:readonly HandbookEntry[],sources:readonly HandbookSource[]){
 const byKey=new Map(sources.map(s=>[JSON.stringify([s.workshopId,s.questionId]),s]));
 return entries.map(entry=>({entry,source:entry.kind==="reference"?byKey.get(key(entry)!):undefined}));
}
const normalized=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/ø/g,"o").replace(/æ/g,"ae").replace(/œ/g,"oe");
export function searchHandbook(entries:readonly HandbookEntry[],sources:readonly HandbookSource[],area:WorkshopArea|"all",query:string){
 const words=normalized(query.trim()).split(/\s+/).filter(Boolean);
 return resolveHandbook(entries,sources).filter(({entry,source})=>{
  const text=normalized([entry.kind==="personal"?entry.title:"",entry.note,source?.title??"",source?.text??""].join(" "));
  return (area==="all"||area===(source?.area??entry.area))&&words.every(w=>text.includes(w));
 });
}
export function exportHandbook(entries:readonly HandbookEntry[],includePrivate:boolean){
 return JSON.stringify({version:1,entries:entries.filter(e=>includePrivate||e.kind==="reference").map(e=>{const {note,...rest}=e;return includePrivate?{...rest,note}:rest;})},null,2);
}
