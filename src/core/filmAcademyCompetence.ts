import {WORKSHOP_AREAS} from "./filmWorkshopLearning.js";
import {validWorkshopAnswers} from "./filmWorkshopProgress.js";
import type {StudyPlanRow} from "./filmAcademyStudyPlan.js";
import type {StudyJournal} from "./filmAcademyJournal.js";

/** Evidence of practice, not a grade or professional skills assessment. */
export function buildCompetenceMap(rows:readonly StudyPlanRow[],journal:StudyJournal){
 const unique=[...new Map(rows.map(r=>[r.workshopId,r])).values()];
 return WORKSHOP_AREAS.map(area=>{
  const films=unique.flatMap(row=>{
   const questions=row.questions.filter(q=>q.area===area);
   if(!questions.length)return [];
   const answered=Object.keys(validWorkshopAnswers(row.answers,questions)).length;
   return [{id:row.id,workshopId:row.workshopId,title:row.title,year:row.year,answered,total:questions.length}];
  });
  const answered=films.reduce((n,f)=>n+f.answered,0);
  const total=films.reduce((n,f)=>n+f.total,0);
  const completed=films.filter(f=>f.answered===f.total).length;
  const started=films.filter(f=>f.answered>0&&f.answered<f.total).length;
  const archived=new Set(journal.entries.flatMap(e=>e.craftIds[area])).size;
  const next=films.filter(f=>f.answered<f.total).sort((a,b)=>
   Number(b.answered>0)-Number(a.answered>0)||
   (a.total-a.answered)-(b.total-b.answered)||
   a.year-b.year||a.workshopId.localeCompare(b.workshopId))[0];
  return {area,answered,total,completed,started,available:films.length,archived,next};
 });
}
