import {WORKSHOP_AREAS,type WorkshopArea} from "./filmWorkshopLearning.js";
import {parseStudyPlan,resolveStudyPlan,type StudyPlan,type StudyPlanRow} from "./filmAcademyStudyPlan.js";

export const JOURNAL_LIMIT=104;
export const REFLECTION_LIMIT=2000;
export type JournalEntry={readonly plan:StudyPlan;readonly archivedAt:string;readonly completedIds:readonly string[];readonly craftIds:Readonly<Record<WorkshopArea,readonly string[]>>;readonly reflection:string};
export type StudyJournal={readonly entries:readonly JournalEntry[];readonly reflection:string};
const note=(value:unknown):string=>typeof value==="string"?value.slice(0,REFLECTION_LIMIT):"";
function subset(value:unknown,allowed:readonly string[]):string[]{
 return Array.isArray(value)?allowed.filter(id=>value.includes(id)):[];
}
function craftRecord(get:(area:WorkshopArea)=>readonly string[]):Record<WorkshopArea,readonly string[]>{
 return {camera:get("camera"),editing:get("editing"),sound:get("sound"),animation:get("animation"),research:get("research")};
}
export function parseStudyJournal(raw:string|null):StudyJournal{
 try{
  const j=JSON.parse(raw??"null")?.journal;
  if(!j||typeof j!=="object")return {entries:[],reflection:""};
  const entries:JournalEntry[]=[];
  if(Array.isArray(j.entries))for(const item of j.entries.slice(0,JOURNAL_LIMIT)){
   if(!item||typeof item!=="object"||typeof item.archivedAt!=="string")continue;
   const date=new Date(item.archivedAt);
   if(!Number.isFinite(date.getTime())||date.toISOString()!==item.archivedAt)continue;
   const plan=parseStudyPlan(JSON.stringify(item.plan));
   if(!plan)continue;
   const completedIds=subset(item.completedIds,plan.workshopIds);
   entries.push({plan,archivedAt:item.archivedAt,completedIds,craftIds:craftRecord(a=>subset(item.craftIds?.[a],completedIds)),reflection:note(item.reflection)});
  }
  return {entries,reflection:note(j.reflection)};
 }catch{return {entries:[],reflection:""};}
}
/** Capture answers at explicit plan replacement, not an inferred completion date. */
export function archiveStudyPlan(journal:StudyJournal,plan:StudyPlan,rows:readonly StudyPlanRow[],date:Date):StudyJournal{
 const done=resolveStudyPlan(plan,rows).items.filter(item=>item.done&&item.row);
 const entry:JournalEntry={plan,archivedAt:date.toISOString(),completedIds:done.map(i=>i.workshopId),
  craftIds:craftRecord(area=>done.filter(i=>i.row?.questions.some(q=>q.area===area)).map(i=>i.workshopId)),reflection:note(journal.reflection)};
 return {entries:[entry,...journal.entries].slice(0,JOURNAL_LIMIT),reflection:""};
}
export function summarizeJournal(entries:readonly JournalEntry[]){
 const completed=new Set(entries.flatMap(e=>e.completedIds));
 const craft=WORKSHOP_AREAS.map(area=>({area,count:new Set(entries.flatMap(e=>e.craftIds[area])).size}));
 function periods(length:number){
  const groups=new Map<string,{plans:number;ids:Set<string>}>();
  for(const entry of entries){
   const key=entry.plan.week.slice(0,length);
   const group=groups.get(key)??{plans:0,ids:new Set<string>()};
   group.plans++;for(const id of entry.completedIds)group.ids.add(id);groups.set(key,group);
  }
  return [...groups].sort(([a],[b])=>b.localeCompare(a)).map(([period,g])=>({period,plans:g.plans,completed:g.ids.size}));
 }
 return {completed:completed.size,plans:entries.length,weeks:periods(10),months:periods(7),craft};
}
export function exportStudyJournal(journal:StudyJournal,plan:StudyPlan|null){
 return JSON.stringify({version:1,activePlan:plan,journal},null,2);
}
