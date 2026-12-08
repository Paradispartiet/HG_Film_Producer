import type {ProjectScene} from "./filmProjectScenes.js";
export const MAX_EDIT_CLIPS=240;
export const MAX_CLIP_SECONDS=3600;
export const EDIT_NOTE_LIMIT=240;
export const EDIT_TRANSITIONS=["cut","dissolve","fade","match","jump"] as const;
export const EDIT_AUDIO=["original","dialogue","ambience","music","voiceover","silence"] as const;
export type EditClip={readonly id:string;readonly source:string;readonly seconds:number;readonly transition:typeof EDIT_TRANSITIONS[number];readonly audio:typeof EDIT_AUDIO[number];readonly note:string};
const safeId=(id:unknown):id is string=>typeof id==="string"&&/^[a-zA-Z0-9_-]{1,80}$/.test(id)&&!["__proto__","constructor","prototype"].includes(id);
function safeSource(value:unknown):string{
 if(typeof value!=="string")return "";
 const parts=value.split(":");
 return (parts.length===1||parts.length===2)&&parts.every(safeId)?value:"";
}
function pick<T extends string>(options:readonly T[],value:unknown,fallback:T):T{return options.find(v=>v===value)??fallback;}
export function parseEditClips(value:unknown):EditClip[]{
 if(!Array.isArray(value))return [];
 const clips:EditClip[]=[],ids=new Set<string>();
 for(const r of value){
  if(!r||typeof r!=="object"||!safeId(r.id)||ids.has(r.id))continue;
  ids.add(r.id);
  clips.push({id:r.id,source:safeSource(r.source),seconds:typeof r.seconds==="number"&&Number.isInteger(r.seconds)&&r.seconds>=0&&r.seconds<=MAX_CLIP_SECONDS?r.seconds:0,transition:pick(EDIT_TRANSITIONS,r.transition,"cut"),audio:pick(EDIT_AUDIO,r.audio,"original"),note:typeof r.note==="string"?r.note.slice(0,EDIT_NOTE_LIMIT):""});
  if(clips.length>=MAX_EDIT_CLIPS)break;
 }
 return clips;
}
export function editSources(scenes:readonly ProjectScene[]){
 return scenes.flatMap((s,i)=>[{value:s.id,scene:i+1,shot:0,title:s.title},...(s.shots??[]).map((shot,j)=>({value:s.id+":"+shot.id,scene:i+1,shot:j+1,title:s.title}))]);
}
export function addEditClip(clips:readonly EditClip[],id:string,source:string):readonly EditClip[]{
 if(!safeId(id)||clips.length>=MAX_EDIT_CLIPS||clips.some(c=>c.id===id))return clips;
 return [...clips,{id,source:safeSource(source),seconds:0,transition:"cut",audio:"original",note:""}];
}
export function updateEditClip(clips:readonly EditClip[],id:string,change:Partial<Omit<EditClip,"id">>):readonly EditClip[]{
 return parseEditClips(clips.map(c=>c.id===id?{...c,...change,id:c.id}:c));
}
export function moveEditClip(clips:readonly EditClip[],id:string,direction:-1|1):readonly EditClip[]{
 const index=clips.findIndex(c=>c.id===id),target=index+direction;
 if(index<0||target<0||target>=clips.length)return clips;
 const next=[...clips];const clip=next[index]!;next.splice(index,1);next.splice(target,0,clip);return next;
}
export function editPlanSummary(clips:readonly EditClip[],scenes:readonly ProjectScene[]){
 const sources=new Set(editSources(scenes).map(s=>s.value));
 return {seconds:clips.reduce((sum,c)=>sum+c.seconds,0),timed:clips.filter(c=>c.seconds>0).length,total:clips.length,missing:clips.filter(c=>!c.source||!sources.has(c.source)).length};
}
export function editClipsForExport(clips:readonly EditClip[]|undefined,include:boolean){return include?parseEditClips(clips):undefined;}

/** Known starts exclude clips with unknown durations; transition overlap is not modelled. */
export function editTimeline(clips:readonly EditClip[]){
 let recorded=0,exact=true;
 return clips.map((clip,index)=>{
  const known=clip.seconds>0;
  const row={id:clip.id,index,knownStart:exact?recorded:null,seconds:known?clip.seconds:null};
  if(known)recorded+=clip.seconds;else exact=false;
  return row;
 });
}
