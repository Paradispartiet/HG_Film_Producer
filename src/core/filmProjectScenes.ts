import {parseProjectShots,MAX_PROJECT_SHOTS,type ProjectShot} from "./filmProjectShots.js";
export const MAX_PROJECT_SCENES=120;
export const SCENE_TITLE_LIMIT=100;
export const SCENE_DESCRIPTION_LIMIT=600;
export const SCENE_BEATS=["unassigned","setup","turn","development","climax","resolution"] as const;
export type SceneBeat=typeof SCENE_BEATS[number];
export type ProjectScene={readonly id:string;readonly title:string;readonly description:string;readonly beat:SceneBeat;readonly shots?:readonly ProjectShot[]};
const safeId=(id:unknown):id is string=>typeof id==="string"&&/^[a-zA-Z0-9_-]{1,80}$/.test(id)&&!["__proto__","constructor","prototype"].includes(id);
const isBeat=(beat:unknown):beat is SceneBeat=>SCENE_BEATS.some(b=>b===beat);
export function parseProjectScenes(value:unknown):ProjectScene[]{
 if(!Array.isArray(value))return [];
 const scenes:ProjectScene[]=[],ids=new Set<string>();
 let remainingShots=MAX_PROJECT_SHOTS;
 for(const item of value){
  if(!item||typeof item!=="object"||!safeId(item.id)||ids.has(item.id))continue;
  ids.add(item.id);
  const shots=Array.isArray(item.shots)?parseProjectShots(item.shots,remainingShots):undefined;
  remainingShots-=shots?.length??0;
  scenes.push({id:item.id,title:typeof item.title==="string"?item.title.replace(/[\r\n\t]+/g," ").slice(0,SCENE_TITLE_LIMIT):"",description:typeof item.description==="string"?item.description.slice(0,SCENE_DESCRIPTION_LIMIT):"",beat:isBeat(item.beat)?item.beat:"unassigned",...(shots?{shots}:{})});
  if(scenes.length>=MAX_PROJECT_SCENES)break;
 }
 return scenes;
}
export function addProjectScene(scenes:readonly ProjectScene[],id:string):readonly ProjectScene[]{
 if(!safeId(id)||scenes.length>=MAX_PROJECT_SCENES||scenes.some(s=>s.id===id))return scenes;
 return [...scenes,{id,title:"",description:"",beat:"unassigned"}];
}
export function updateProjectScene(scenes:readonly ProjectScene[],id:string,change:Partial<Pick<ProjectScene,"title"|"description"|"beat"|"shots">>):readonly ProjectScene[]{
 return parseProjectScenes(scenes.map(s=>s.id===id?{...s,...change,id:s.id}:s));
}
export function moveProjectScene(scenes:readonly ProjectScene[],id:string,direction:-1|1):readonly ProjectScene[]{
 const index=scenes.findIndex(s=>s.id===id),target=index+direction;
 if(index<0||target<0||target>=scenes.length)return scenes;
 const next=[...scenes];const item=next[index]!;
 next.splice(index,1);next.splice(target,0,item);return next;
}
export function sceneOutlineForExport(scenes:readonly ProjectScene[]|undefined,includePrivate:boolean):ProjectScene[]|undefined{
 return includePrivate?parseProjectScenes(scenes):undefined;
}
