import type {ProjectScene} from "./filmProjectScenes.js";
export const MAX_SHOOTING_DAYS=60;
export const SHOOT_LOCATION_LIMIT=160;
export const SHOOT_CAST_LIMIT=300;
export const SHOOT_EQUIPMENT_LIMIT=400;
export type ShootingDay={readonly id:string;readonly date:string;readonly location:string;readonly cast:string;readonly equipment:string;readonly sceneIds:readonly string[]};
const safeId=(id:unknown):id is string=>typeof id==="string"&&/^[a-zA-Z0-9_-]{1,80}$/.test(id)&&!["__proto__","constructor","prototype"].includes(id);
function bounded(value:unknown,limit:number){return typeof value==="string"?value.slice(0,limit):"";}
function validDate(value:unknown):string{
 if(typeof value!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(value)||value<"1900-01-01"||value>"9999-12-31")return "";
 const d=new Date(value+"T00:00:00Z");
 return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===value?value:"";
}
export function parseShootingDays(value:unknown,scenes:readonly Pick<ProjectScene,"id">[]):ShootingDay[]{
 if(!Array.isArray(value))return [];
 const ids=new Set<string>(),validScenes=new Set(scenes.map(s=>s.id)),days:ShootingDay[]=[];
 for(const item of value){
  if(!item||typeof item!=="object"||!safeId(item.id)||ids.has(item.id))continue;
  ids.add(item.id);
  const sceneIds=Array.isArray(item.sceneIds)?[...new Set<string>(item.sceneIds.filter((id:unknown):id is string=>typeof id==="string"&&validScenes.has(id)))]:[];
  days.push({id:item.id,date:validDate(item.date),location:bounded(item.location,SHOOT_LOCATION_LIMIT).replace(/[\r\n\t]+/g," "),cast:bounded(item.cast,SHOOT_CAST_LIMIT),equipment:bounded(item.equipment,SHOOT_EQUIPMENT_LIMIT),sceneIds});
  if(days.length>=MAX_SHOOTING_DAYS)break;
 }
 return days;
}
export function addShootingDay(days:readonly ShootingDay[],id:string):readonly ShootingDay[]{
 if(!safeId(id)||days.length>=MAX_SHOOTING_DAYS||days.some(d=>d.id===id))return days;
 return [...days,{id,date:"",location:"",cast:"",equipment:"",sceneIds:[]}];
}
export function updateShootingDay(days:readonly ShootingDay[],id:string,change:Partial<Omit<ShootingDay,"id">>,scenes:readonly Pick<ProjectScene,"id">[]):readonly ShootingDay[]{
 return parseShootingDays(days.map(d=>d.id===id?{...d,...change,id:d.id}:d),scenes);
}
export function shootingCoverage(days:readonly ShootingDay[],scenes:readonly Pick<ProjectScene,"id">[]){
 const scheduled=new Set(parseShootingDays(days,scenes).flatMap(d=>d.sceneIds));
 return {scheduled:scheduled.size,total:scenes.length,unscheduled:scenes.filter(s=>!scheduled.has(s.id)).map(s=>s.id)};
}
export function shootingDaysForExport(days:readonly ShootingDay[]|undefined,scenes:readonly Pick<ProjectScene,"id">[],include:boolean){
 return include?parseShootingDays(days,scenes):undefined;
}
