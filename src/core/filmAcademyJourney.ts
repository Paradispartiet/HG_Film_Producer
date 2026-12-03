import type { FilmProject } from "./filmPersonalProjects.js";
import type { PortfolioRow } from "./filmWorkshopPortfolio.js";
import type { FilmNotes } from "./filmWorkshopStudy.js";
import { getWorkshopProgress, type WorkshopProgress } from "./filmWorkshopProgress.js";

export const JOURNEY_KEY = "hg_filmwork_academy_journey_v1";
export const JOURNEY_CHECKINS = ["foundation","history"] as const;
export type JourneyCheckin = typeof JOURNEY_CHECKINS[number];
export type JourneyStepId = JourneyCheckin | "practice" | "reflection" | "project";
export type JourneyStep = {readonly id:JourneyStepId;readonly done:boolean;readonly count:number;readonly target:number;readonly selfReported:boolean};
export function parseJourneyCheckins(raw:string|null):JourneyCheckin[]{
 try {const data:unknown=JSON.parse(raw??"[]");return Array.isArray(data)?JOURNEY_CHECKINS.filter(id=>data.includes(id)):[];}catch{return [];}
}
export function buildAcademyJourney(rows:readonly PortfolioRow[],progress:WorkshopProgress,notes:FilmNotes,projects:readonly FilmProject[],checkins:readonly JourneyCheckin[]):JourneyStep[]{
 const unique=[...new Map(rows.map(row=>[row.workshopId,row])).values()];
 const known=new Set(unique.map(row=>row.workshopId));
 const complete=unique.filter(row=>getWorkshopProgress(progress[row.workshopId],row.questions).status==="completed").length;
 const noted=unique.filter(row=>Boolean(notes[row.workshopId]?.trim())).length;
 const planned=projects.filter(project=>project.areas.length>0&&project.references.some(id=>known.has(id))).length;
 const step=(id:JourneyStepId,count:number,target:number,selfReported=false):JourneyStep=>({id,count,target,done:target>0&&count>=target,selfReported});
 return [step("foundation",Number(checkins.includes("foundation")),1,true),step("history",Number(checkins.includes("history")),1,true),step("practice",complete,3),step("reflection",noted,1),step("project",planned,1)];
}
export function nextJourneyStep(steps:readonly JourneyStep[]):JourneyStep|undefined{return steps.find(step=>!step.done);}
