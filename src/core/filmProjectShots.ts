export const MAX_SCENE_SHOTS=12;
export const MAX_PROJECT_SHOTS=240;
export const SHOT_NOTE_LIMIT=240;
export const SHOT_FRAMINGS=["extremeWide","wide","medium","close","extremeClose"] as const;
export const SHOT_ANGLES=["eye","high","low"] as const;
export const SHOT_MOVEMENTS=["static","pan","tilt","track","handheld"] as const;
export type ProjectShot={readonly id:string;readonly framing:typeof SHOT_FRAMINGS[number];readonly angle:typeof SHOT_ANGLES[number];readonly movement:typeof SHOT_MOVEMENTS[number];readonly note:string};
const safeId=(id:unknown):id is string=>typeof id==="string"&&/^[a-zA-Z0-9_-]{1,80}$/.test(id)&&!["__proto__","constructor","prototype"].includes(id);
function option<T extends string>(options:readonly T[],value:unknown,fallback:T):T{return options.find(v=>v===value)??fallback;}
export function parseProjectShots(value:unknown,remaining=MAX_SCENE_SHOTS):ProjectShot[]{
 if(!Array.isArray(value)||remaining<=0)return [];
 const shots:ProjectShot[]=[],ids=new Set<string>();
 for(const item of value){
  if(!item||typeof item!=="object"||!safeId(item.id)||ids.has(item.id))continue;
  ids.add(item.id);
  shots.push({id:item.id,framing:option(SHOT_FRAMINGS,item.framing,"medium"),angle:option(SHOT_ANGLES,item.angle,"eye"),movement:option(SHOT_MOVEMENTS,item.movement,"static"),note:typeof item.note==="string"?item.note.slice(0,SHOT_NOTE_LIMIT):""});
  if(shots.length>=Math.min(MAX_SCENE_SHOTS,remaining))break;
 }
 return shots;
}
export function countProjectShots(scenes:readonly {readonly shots?:readonly ProjectShot[]}[]):number{
 return scenes.reduce((sum,s)=>sum+(s.shots?.length??0),0);
}
export function addProjectShot(shots:readonly ProjectShot[],id:string,projectCount:number):readonly ProjectShot[]{
 if(!safeId(id)||shots.some(s=>s.id===id)||shots.length>=MAX_SCENE_SHOTS||projectCount>=MAX_PROJECT_SHOTS)return shots;
 return [...shots,{id,framing:"medium",angle:"eye",movement:"static",note:""}];
}
export function updateProjectShot(shots:readonly ProjectShot[],id:string,change:Partial<Omit<ProjectShot,"id">>):readonly ProjectShot[]{
 return parseProjectShots(shots.map(s=>s.id===id?{...s,...change,id:s.id}:s));
}
export function moveProjectShot(shots:readonly ProjectShot[],id:string,direction:-1|1):readonly ProjectShot[]{
 const index=shots.findIndex(s=>s.id===id),target=index+direction;
 if(index<0||target<0||target>=shots.length)return shots;
 const next=[...shots];const shot=next[index]!;next.splice(index,1);next.splice(target,0,shot);return next;
}
