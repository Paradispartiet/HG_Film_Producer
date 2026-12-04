import {WORKSHOP_AREAS,type WorkshopArea,type WorkshopLearningRow} from "./filmWorkshopLearning.js";
import {validWorkshopAnswers,type ProgressQuestion} from "./filmWorkshopProgress.js";

export type ReviewRow = Omit<WorkshopLearningRow, "questions"> & {readonly workshopId:string;readonly questions:readonly (ProgressQuestion & {readonly area:string;readonly bestSupportedOptionId:string})[]};
export type ReviewFocus = WorkshopArea | "all";
export function buildReviewRoom(rows:readonly ReviewRow[],focus:ReviewFocus="all"){
 const unique=[...new Map(rows.map(row=>[row.workshopId,row])).values()];
 const items=unique.flatMap(row=>{
  const valid=validWorkshopAnswers(row.answers,row.questions);
  const questions=row.questions.filter(q=>WORKSHOP_AREAS.some(a=>a===q.area)&&(focus==="all"||q.area===focus)&&q.options.some(o=>o.id===q.bestSupportedOptionId)&&valid[q.id]&&valid[q.id]!==q.bestSupportedOptionId);
  return questions.length?[{id:row.id,workshopId:row.workshopId,title:row.title,year:row.year,count:questions.length,areas:WORKSHOP_AREAS.filter(a=>questions.some(q=>q.area===a))}]:[];
 }).sort((a,b)=>b.count-a.count||a.year-b.year||a.workshopId.localeCompare(b.workshopId));
 return {items,count:items.reduce((n,item)=>n+item.count,0)};
}
