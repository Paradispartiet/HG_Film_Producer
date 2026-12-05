import {buildCompetenceMap} from "./filmAcademyCompetence.js";
import {buildReviewRoom,type ReviewRow} from "./filmAcademyReview.js";
import {summarizeJournal,type StudyJournal} from "./filmAcademyJournal.js";
import {getWorkshopProgress} from "./filmWorkshopProgress.js";
import {capstoneProgress} from "./filmAcademyCapstone.js";
import {PROJECT_PHASES,type FilmProject} from "./filmPersonalProjects.js";
import type {FilmNotes} from "./filmWorkshopStudy.js";

export function buildLearningReport(rows:readonly ReviewRow[],notes:FilmNotes,journal:StudyJournal,projects:readonly FilmProject[]){
 const unique=[...new Map(rows.map(r=>[r.workshopId,r])).values()];
 const decades=new Map<number,{available:number;explored:number;completed:number}>();
 let answered=0,total=0,completed=0,explored=0,noted=0;
 for(const r of unique){
  const p=getWorkshopProgress(r.answers,r.questions);
  answered+=p.answered;total+=p.total;completed+=Number(p.status==="completed");explored+=Number(p.answered>0);noted+=Number(Boolean(notes[r.workshopId]?.trim()));
  if(!Number.isFinite(r.year))continue;
  const d=Math.floor(r.year/10)*10,g=decades.get(d)??{available:0,explored:0,completed:0};
  g.available++;g.explored+=Number(p.answered>0);g.completed+=Number(p.status==="completed");decades.set(d,g);
 }
 const archive=summarizeJournal(journal.entries);
 const distinctProjects=[...new Map(projects.map(p=>[p.id,p])).values()];
 const capstones=distinctProjects.filter(p=>p.capstone).map(p=>capstoneProgress(p.capstone));
 return {current:{answered,total,completed,explored,available:unique.length,noted,review:buildReviewRoom(unique).count},
  decades:[...decades].sort(([a],[b])=>a-b).map(([decade,g])=>({decade,...g})),
  crafts:buildCompetenceMap(unique,journal).map(({area,answered,total,completed,available,archived})=>({area,answered,total,completed,available,archived})),
  archive:{plans:archive.plans,completed:archive.completed,months:archive.months},
  projects:{total:distinctProjects.length,phases:PROJECT_PHASES.map(phase=>({phase,count:distinctProjects.filter(p=>p.phase===phase).length})),capstones:capstones.length,capstonesCompleted:capstones.filter(p=>p.completed===p.total).length,stepsCompleted:capstones.reduce((n,p)=>n+p.completed,0),stepsTotal:capstones.reduce((n,p)=>n+p.total,0)}};
}
export type LearningReport=ReturnType<typeof buildLearningReport>;
// Aggregate only: never export titles, personal notes, IDs, or reflections.
export function exportLearningReport(report:LearningReport){return JSON.stringify({version:1,...report},null,2);}
