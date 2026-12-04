import { WORKSHOP_AREAS, recommendWorkshops, type WorkshopArea, type WorkshopLearningRow } from "./filmWorkshopLearning.js";
import { getWorkshopProgress } from "./filmWorkshopProgress.js";

export const STUDY_PLAN_KEY = "hg_filmwork_academy_weekly_plan_v1";
export const STUDY_TARGETS = [1,3,5] as const;
export type StudyTarget = typeof STUDY_TARGETS[number];
export type StudyFocus = WorkshopArea | "all";
export type StudyPlan = {readonly week:string;readonly focus:StudyFocus;readonly target:StudyTarget;readonly workshopIds:readonly string[]};
export type StudyPlanRow = WorkshopLearningRow & {readonly workshopId:string};
const safeId=(id:unknown):id is string=>typeof id==="string"&&/^[a-zA-Z0-9_-]{1,160}$/.test(id)&&!["__proto__","constructor","prototype"].includes(id);
export function localStudyWeek(date:Date):string{
 const monday=new Date(date.getFullYear(),date.getMonth(),date.getDate());
 monday.setDate(monday.getDate()-(monday.getDay()+6)%7);
 return [String(monday.getFullYear()).padStart(4,"0"),String(monday.getMonth()+1).padStart(2,"0"),String(monday.getDate()).padStart(2,"0")].join("-");
}
export function parseStudyPlan(raw:string|null):StudyPlan|null{
 try{
  const p=JSON.parse(raw??"null");
  if(!p||typeof p!=="object"||typeof p.week!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(p.week)||!Array.isArray(p.workshopIds))return null;
  const [y,m,d]=p.week.split("-").map(Number) as [number,number,number];
  const date=new Date(y,m-1,d);
  if(localStudyWeek(date)!==p.week)return null;
  const target=STUDY_TARGETS.find(t=>t===p.target);
  const focus=p.focus==="all"?"all":WORKSHOP_AREAS.find(a=>a===p.focus);
  if(!target||!focus)return null;
  const workshopIds=[...new Set<string>(p.workshopIds.filter(safeId))].slice(0,target);
  return {week:p.week,focus,target,workshopIds};
 }catch{return null;}
}
function uniqueRows<T extends StudyPlanRow>(rows:readonly T[]):T[]{
 return [...new Map(rows.filter(row=>safeId(row.workshopId)).map(row=>[row.workshopId,row])).values()];
}
/** Fixed list of currently unfinished workshops. Changing answers never replaces the plan. */
export function createStudyPlan(rows:readonly StudyPlanRow[],focus:StudyFocus,target:StudyTarget,date:Date):StudyPlan{
 const pool=uniqueRows(rows).filter(row=>focus==="all"||row.questions.some(q=>q.area===focus));
 return {week:localStudyWeek(date),focus,target,workshopIds:recommendWorkshops(pool,focus==="all"?[]:[focus],target).map(item=>item.row.workshopId)};
}
export function resolveStudyPlan(plan:StudyPlan,rows:readonly StudyPlanRow[]){
 const byId=new Map(uniqueRows(rows).map(row=>[row.workshopId,row]));
 const items=plan.workshopIds.map(workshopId=>{
  const row=byId.get(workshopId);
  if(!row)return {workshopId,row:undefined,answered:0,total:0,done:false};
  const status=getWorkshopProgress(row.answers,row.questions);
  return {workshopId,row,answered:status.answered,total:status.total,done:status.status==="completed"};
 });
 return {items,completed:items.filter(item=>item.done).length,missing:items.filter(item=>!item.row).length,next:items.find(item=>item.row&&!item.done)};
}
