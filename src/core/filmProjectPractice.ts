import {WORKSHOP_AREAS,type WorkshopArea} from "./filmWorkshopLearning.js";
import type {FilmProject,InspirationFilm} from "./filmPersonalProjects.js";
export function parsePracticeCompleted(value:unknown):WorkshopArea[]{
 return Array.isArray(value)?WORKSHOP_AREAS.filter(a=>value.includes(a)):[];
}
export function projectPracticeRows<T extends InspirationFilm>(project:FilmProject,films:readonly T[]){
 const references=project.references.flatMap(id=>{const row=films.find(f=>f.workshopId===id);return row?[row]:[];});
 const completed=parsePracticeCompleted(project.practiceCompleted);
 return WORKSHOP_AREAS.map(area=>{
  const sources=references.filter(f=>f.areas.includes(area));
  return {area,sources,recommended:project.areas.includes(area)||sources.length>0,completed:completed.includes(area)};
 }).sort((a,b)=>Number(b.recommended)-Number(a.recommended));
}
export function toggleProjectPractice(project:FilmProject,area:WorkshopArea,done:boolean):WorkshopArea[]{
 const previous=parsePracticeCompleted(project.practiceCompleted);
 if(!WORKSHOP_AREAS.includes(area))return previous;
 return WORKSHOP_AREAS.filter(a=>a===area?done:previous.includes(a));
}
