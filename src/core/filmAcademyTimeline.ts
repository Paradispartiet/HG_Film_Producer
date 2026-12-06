import type {StudyPlanRow} from "./filmAcademyStudyPlan.js";
import type {StudyJournal} from "./filmAcademyJournal.js";
import type {FilmNotes} from "./filmWorkshopStudy.js";
import type {FilmProject} from "./filmPersonalProjects.js";
import {getWorkshopProgress} from "./filmWorkshopProgress.js";
import {WORKSHOP_AREAS} from "./filmWorkshopLearning.js";
export const TIMELINE_FILTERS=["all","active","completed","archived","noted","project"] as const;
export type TimelineFilter=typeof TIMELINE_FILTERS[number];
export function buildHistoryTimeline(rows:readonly StudyPlanRow[],notes:FilmNotes,journal:StudyJournal,projects:readonly FilmProject[]){
 const archived=new Set(journal.entries.flatMap(e=>e.completedIds));
 const linked=new Set(projects.flatMap(p=>p.references));
 const unique=[...new Map(rows.map(r=>[r.workshopId,r])).values()];
 const known=new Set(unique.map(r=>r.workshopId));
 const films=unique.filter(r=>Number.isFinite(r.year)).map(r=>{
  const progress=getWorkshopProgress(r.answers,r.questions);
  return {id:r.id,workshopId:r.workshopId,title:r.title,year:r.year,decade:Math.floor(r.year/10)*10,...progress,archived:archived.has(r.workshopId),noted:Boolean(notes[r.workshopId]?.trim()),linked:linked.has(r.workshopId),areas:WORKSHOP_AREAS.filter(a=>r.questions.some(q=>q.area===a))};
 }).sort((a,b)=>a.year-b.year||a.title.localeCompare(b.title)||a.workshopId.localeCompare(b.workshopId));
 const missing=new Set([...archived,...linked,...Object.keys(notes).filter(id=>notes[id]?.trim())].filter(id=>!known.has(id)));
 const decades=[...new Set(films.map(f=>f.decade))].map(decade=>{
  const all=films.filter(f=>f.decade===decade);
  return {decade,available:all.length,active:all.filter(f=>f.answered>0).length,completed:all.filter(f=>f.status==="completed").length};
 });
 return {films,decades,missing:missing.size};
}
export type HistoryTimeline=ReturnType<typeof buildHistoryTimeline>;
export function filterHistoryTimeline(timeline:HistoryTimeline,decade:number|"all",filter:TimelineFilter){
 return timeline.films.filter(f=>(decade==="all"||f.decade===decade)&&(filter==="all"?(f.answered>0||f.archived||f.noted||f.linked):filter==="active"?f.status==="started":filter==="completed"?f.status==="completed":filter==="archived"?f.archived:filter==="noted"?f.noted:f.linked));
}
