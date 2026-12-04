import {localStudyWeek,type StudyPlan,type StudyPlanRow} from "./filmAcademyStudyPlan.js";
import {getWorkshopProgress} from "./filmWorkshopProgress.js";
export const CALENDAR_KEY="hg_filmwork_academy_calendar_v1";
export const CALENDAR_LIMIT=500;
export const CALENDAR_KINDS=["film","workshop","project"] as const;
export type CalendarKind=typeof CALENDAR_KINDS[number];
export type FilmCalendarEvent={readonly id:string;readonly date:string;readonly kind:CalendarKind;readonly refId:string;readonly done:boolean};
export type CalendarTarget={readonly kind:CalendarKind;readonly refId:string};
function safeId(v:unknown):v is string{return typeof v==="string"&&/^[a-zA-Z0-9_-]{1,160}$/.test(v)&&!["__proto__","constructor","prototype"].includes(v);}
export function calendarDate(d:Date):string{return [String(d.getFullYear()).padStart(4,"0"),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");}
export function parseCalendarDate(value:unknown):Date|null{
 if(typeof value!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(value))return null;
 const [y,m,d]=value.split("-").map(Number) as [number,number,number];
 if(y<1900||y>9999)return null;
 const date=new Date(y,m-1,d,12);
 return calendarDate(date)===value?date:null;
}
export function calendarWeek(date:Date):string[]{
 const first=parseCalendarDate(localStudyWeek(date));
 if(!first)return [];
 return Array.from({length:7},(_,i)=>{const d=new Date(first);d.setDate(d.getDate()+i);return calendarDate(d);});
}
function readEvent(value:unknown):FilmCalendarEvent|null{
 if(!value||typeof value!=="object"||Array.isArray(value))return null;
 const v=value as Record<string,unknown>;
 const kind=CALENDAR_KINDS.find(k=>k===v.kind);
 if(!kind||!safeId(v.id)||!safeId(v.refId)||typeof v.date!=="string"||!parseCalendarDate(v.date))return null;
 return {id:v.id,date:v.date,kind,refId:v.refId,done:v.done===true};
}
const slot=(e:FilmCalendarEvent)=>JSON.stringify([e.date,e.kind,e.refId]);
export function parseFilmCalendar(raw:string|null):FilmCalendarEvent[]{
 try{const values:unknown=JSON.parse(raw??"[]");if(!Array.isArray(values))return [];
 const ids=new Set<string>(),slots=new Set<string>(),out:FilmCalendarEvent[]=[];
 for(const v of values){const e=readEvent(v);if(!e||ids.has(e.id)||slots.has(slot(e)))continue;ids.add(e.id);slots.add(slot(e));out.push(e);if(out.length>=CALENDAR_LIMIT)break;}return out;
 }catch{return [];}
}
export function addCalendarEvent(events:readonly FilmCalendarEvent[],candidate:FilmCalendarEvent):readonly FilmCalendarEvent[]{
 const e=readEvent(candidate);if(!e||events.length>=CALENDAR_LIMIT||events.some(x=>x.id===e.id||slot(x)===slot(e)))return events;
 return [...events,e];
}
export function changeCalendarDate(events:readonly FilmCalendarEvent[],id:string,date:string):readonly FilmCalendarEvent[]{
 if(!parseCalendarDate(date))return events;
 const old=events.find(e=>e.id===id);if(!old||events.some(e=>e.id!==id&&e.date===date&&e.kind===old.kind&&e.refId===old.refId))return events;
 return events.map(e=>e.id===id?{...e,date}:e);
}
export function toggleCalendarDone(events:readonly FilmCalendarEvent[],id:string):readonly FilmCalendarEvent[]{return events.map(e=>e.id===id?{...e,done:!e.done}:e);}
export function calendarSuggestions(plan:StudyPlan|null,rows:readonly StudyPlanRow[],watchIds:readonly string[],filmIds:readonly string[],projectIds:readonly string[]):CalendarTarget[]{
 const byId=new Map(rows.map(r=>[r.workshopId,r]));
 const films=new Set(filmIds);
 return [...(plan?.workshopIds??[]).flatMap(refId=>{const r=byId.get(refId);return r&&getWorkshopProgress(r.answers,r.questions).status!=="completed"?[{kind:"workshop" as const,refId}]:[];}),...[...new Set(watchIds)].filter(id=>films.has(id)).map(refId=>({kind:"film" as const,refId})),...[...new Set(projectIds)].map(refId=>({kind:"project" as const,refId}))];
}
export function eventsForDates(events:readonly FilmCalendarEvent[],dates:readonly string[]){const days=new Set(dates);return events.filter(e=>days.has(e.date)).sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id));}
export function exportFilmCalendar(events:readonly FilmCalendarEvent[]){return JSON.stringify({version:1,events},null,2);}
