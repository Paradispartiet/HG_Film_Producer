import { WORKSHOP_AREAS, type WorkshopArea, type WorkshopLearningRow } from "./filmWorkshopLearning.js";
import { validWorkshopAnswers } from "./filmWorkshopProgress.js";

export const SPECIALIZATION_KEY = "hg_filmwork_academy_specialization_v1";
export const SPECIALIZATION_ERAS = ["early","middle","recent"] as const;
export type SpecializationEra = typeof SPECIALIZATION_ERAS[number];
export function parseSpecialization(raw:string|null):WorkshopArea {
 return WORKSHOP_AREAS.find(area=>area===raw)??"camera";
}
export function specializationEra(year:number):SpecializationEra {
 return year<1960?"early":year<1990?"middle":"recent";
}

/** Stable catalogue-based selection, independent of the user's answers. */
export function buildSpecialization<T extends WorkshopLearningRow>(rows:readonly T[],area:WorkshopArea){
 const unique=[...new Map(rows.map(row=>[row.id,row])).values()];
 const candidates=unique.filter(row=>Number.isFinite(row.year)&&row.questions.some(q=>q.area===area))
   .sort((a,b)=>a.year-b.year||(a.id<b.id?-1:a.id>b.id?1:0));
 const groups=SPECIALIZATION_ERAS.map(era=>{
   const pool=candidates.filter(row=>specializationEra(row.year)===era);
   const first=pool[0],last=pool[pool.length-1];
   const selected=first?[first,...(last&&last.id!==first.id?[last]:[])]:[];
   const lessons=selected.map(row=>{
     const questions=row.questions.filter(q=>q.area===area);
     const answered=Object.keys(validWorkshopAnswers(row.answers,questions)).length;
     return {id:row.id,title:row.title,year:row.year,answered,total:questions.length,done:answered===questions.length};
   });
   return {era,available:pool.length,lessons};
 });
 const lessons=groups.flatMap(group=>group.lessons);
 return {area,groups,available:candidates.length,completed:lessons.filter(l=>l.done).length,total:lessons.length,answered:lessons.reduce((n,l)=>n+l.answered,0),questions:lessons.reduce((n,l)=>n+l.total,0),next:lessons.find(l=>!l.done)};
}
export function buildSpecializations<T extends WorkshopLearningRow>(rows:readonly T[]){
 return WORKSHOP_AREAS.map(area=>buildSpecialization(rows,area));
}
