import {WORKSHOP_AREAS,type WorkshopArea} from "./filmWorkshopLearning.js";
import {getWorkshopProgress,validWorkshopAnswers} from "./filmWorkshopProgress.js";
import type {StudyPlanRow} from "./filmAcademyStudyPlan.js";
import type {StudyJournal} from "./filmAcademyJournal.js";
import type {FilmNotes} from "./filmWorkshopStudy.js";
import type {FilmProject} from "./filmPersonalProjects.js";
import {parsePracticeCompleted} from "./filmProjectPractice.js";
import {productionSummary} from "./filmProjectProductionPlan.js";
import {exportProjectIdentity} from "./filmProjectIdentity.js";
export const EVIDENCE_FILTERS=["all","completed","noted","project","archived"] as const;
export type EvidenceFilter=typeof EVIDENCE_FILTERS[number];
export function buildLearningPortfolio(rows:readonly StudyPlanRow[],notes:FilmNotes,projects:readonly FilmProject[],journal:StudyJournal){
 const archiveIds=new Set(journal.entries.flatMap(e=>e.completedIds));
 const projectIds=new Map<string,Set<string>>();
 for(const project of projects)for(const id of project.references){
  const set=projectIds.get(id)??new Set<string>();set.add(project.id);projectIds.set(id,set);
 }
 const known=[...new Map(rows.map(r=>[r.workshopId,r])).values()];
 const evidence=known.flatMap(row=>{
  const status=getWorkshopProgress(row.answers,row.questions);
  const note=notes[row.workshopId]?.trim()??"";
  const linked=[...(projectIds.get(row.workshopId)??[])];
  const archived=archiveIds.has(row.workshopId);
  if(status.status!=="completed"&&!note&&!linked.length&&!archived)return [];
  const areas=WORKSHOP_AREAS.filter(a=>row.questions.some(q=>q.area===a));
  const answeredAreas=WORKSHOP_AREAS.filter(a=>{
   const questions=row.questions.filter(q=>q.area===a);
   return questions.length>0&&Object.keys(validWorkshopAnswers(row.answers,questions)).length===questions.length;
  });
  return [{id:row.id,workshopId:row.workshopId,title:row.title,year:row.year,areas,answeredAreas,status:status.status,answered:status.answered,total:status.total,note,projectIds:linked,archived}];
 }).sort((a,b)=>a.title.localeCompare(b.title)||a.year-b.year||a.workshopId.localeCompare(b.workshopId));
 const knownIds=new Set(known.map(r=>r.workshopId));
 const unavailable=[...new Set([...archiveIds,...projectIds.keys(),...Object.keys(notes).filter(id=>notes[id]?.trim())])].filter(id=>!knownIds.has(id));
 const craft=WORKSHOP_AREAS.map(area=>({area,completed:evidence.filter(e=>e.answeredAreas.includes(area)&&e.status==="completed").length,noted:evidence.filter(e=>e.areas.includes(area)&&e.note).length,linked:evidence.filter(e=>e.areas.includes(area)&&e.projectIds.length>0).length}));
 return {evidence,craft,completed:evidence.filter(e=>e.status==="completed").length,noted:evidence.filter(e=>e.note).length,linked:evidence.filter(e=>e.projectIds.length>0).length,archived:evidence.filter(e=>e.archived).length,unavailable,projects:projects.map(p=>{const identity=exportProjectIdentity(p,true);return {id:p.id,format:p.format,phase:p.phase,references:[...p.references],areas:[...p.areas],productionSummary:productionSummary(p),...(identity?{identity}:{}),...(p.practiceCompleted!==undefined?{practiceCompleted:parsePracticeCompleted(p.practiceCompleted)}:{})};}),reflections:journal.entries.filter(e=>e.reflection.trim()).map(e=>({week:e.plan.week,archivedAt:e.archivedAt,text:e.reflection})),activeReflection:journal.reflection};
}
export type LearningPortfolio=ReturnType<typeof buildLearningPortfolio>;
export function filterLearningEvidence(portfolio:LearningPortfolio,area:WorkshopArea|"all",filter:EvidenceFilter){
 return portfolio.evidence.filter(e=>(area==="all"||e.areas.includes(area))&&(filter==="all"||(filter==="completed"&&e.status==="completed")||(filter==="noted"&&Boolean(e.note))||(filter==="project"&&e.projectIds.length>0)||(filter==="archived"&&e.archived)));
}
export function exportLearningPortfolio(portfolio:LearningPortfolio,focus:WorkshopArea,includePrivateText:boolean){
 const {evidence,reflections,activeReflection,projects,...summary}=portfolio;
 return JSON.stringify({version:1,focus,...summary,projects:projects.map(({identity,...p})=>({...p,...(includePrivateText&&identity?{identity}:{})})),evidence:evidence.map(({note,...e})=>({...e,hasNote:Boolean(note),...(includePrivateText?{note}:{})})),...(includePrivateText?{reflections,activeReflection}:{reflectionCount:reflections.length,hasActiveReflection:Boolean(activeReflection.trim())})},null,2);
}
