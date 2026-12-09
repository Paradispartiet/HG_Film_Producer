import { WORKSHOP_AREAS, type WorkshopArea } from "./filmWorkshopLearning.js";
import {parseCapstone,type Capstone} from "./filmAcademyCapstone.js";
import {parsePracticeCompleted} from "./filmProjectPractice.js";
import {parseProductionTasks,type ProductionTask} from "./filmProjectProductionPlan.js";
import {parseProjectIdentity,type ProjectIdentity} from "./filmProjectIdentity.js";
import {parseProjectScenes,type ProjectScene} from "./filmProjectScenes.js";
import {parseShootingDays,type ShootingDay} from "./filmProjectShootingSchedule.js";
import {parseProjectBudget,type ProjectBudget} from "./filmProjectBudget.js";
import {parseEditClips,type EditClip} from "./filmProjectEditPlan.js";
import {parseProjectPoster,type ProjectPoster} from "./filmProjectPoster.js";
import {parseProjectPresentation,type ProjectPresentation} from "./filmProjectPresentation.js";

export const PROJECTS_KEY = "hg_filmwork_personal_projects_v1";
export const PROJECT_FORMATS = ["short", "feature", "documentary", "animation"] as const;
export const PROJECT_PHASES = ["idea", "research", "planning", "production", "editing", "finished"] as const;
export const MAX_PROJECTS = 40;
export const MAX_REFERENCES = 20;
export type ProjectFormat = typeof PROJECT_FORMATS[number];
export type ProjectPhase = typeof PROJECT_PHASES[number];
export type FilmProject = { readonly id: string; readonly format: ProjectFormat; readonly phase: ProjectPhase; readonly areas: readonly WorkshopArea[]; readonly references: readonly string[]; readonly capstone?:Capstone; readonly practiceCompleted?:readonly WorkshopArea[]; readonly productionTasks?:readonly ProductionTask[]; readonly identity?:ProjectIdentity; readonly scenes?:readonly ProjectScene[]; readonly shootingDays?:readonly ShootingDay[]; readonly budget?:ProjectBudget; readonly editClips?:readonly EditClip[]; readonly poster?:ProjectPoster; readonly presentation?:ProjectPresentation };
const safeId = (value: unknown): value is string => typeof value === "string" && /^[a-zA-Z0-9_-]{1,160}$/.test(value) && !["__proto__","constructor","prototype"].includes(value);
function oneOf<T extends string>(values: readonly T[], value: unknown): value is T { return typeof value === "string" && values.some(v => v === value); }
export function parseFilmProjects(raw: string | null): FilmProject[] {
  try {
    const value: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(value)) return [];
    const ids = new Set<string>();
    const projects: FilmProject[] = [];
    for (const p of value) {
      if (!p || typeof p !== "object" || !safeId(p.id) || ids.has(p.id) || !oneOf(PROJECT_FORMATS,p.format) || !oneOf(PROJECT_PHASES,p.phase)) continue;
      ids.add(p.id);
      const areas = Array.isArray(p.areas) ? WORKSHOP_AREAS.filter(a => p.areas.includes(a)) : [];
      const references: string[] = Array.isArray(p.references) ? [...new Set<string>(p.references.filter(safeId))].slice(0,MAX_REFERENCES) : [];
      const capstone=parseCapstone(p.capstone);
      const identity=parseProjectIdentity(p.identity);
      const scenes=Array.isArray(p.scenes)?parseProjectScenes(p.scenes):undefined;
      const budget=parseProjectBudget(p.budget);
      const poster=parseProjectPoster(p.poster);
      const presentation=parseProjectPresentation(p.presentation);
      projects.push({id:p.id,format:p.format,phase:p.phase,areas,references,...(identity?{identity}:{}),...(scenes?{scenes}:{}),...(budget?{budget}:{}),...(poster?{poster}:{}),...(presentation?{presentation}:{}),...(Array.isArray(p.editClips)?{editClips:parseEditClips(p.editClips)}:{}),...(Array.isArray(p.shootingDays)?{shootingDays:parseShootingDays(p.shootingDays,scenes??[])}:{}),...(capstone?{capstone}:{}),...(Array.isArray(p.practiceCompleted)?{practiceCompleted:parsePracticeCompleted(p.practiceCompleted)}:{}),...(Array.isArray(p.productionTasks)?{productionTasks:parseProductionTasks(p.productionTasks)}:{})});
      if (projects.length >= MAX_PROJECTS) break;
    }
    return projects;
  } catch { return []; }
}
export function addFilmProject(projects: readonly FilmProject[], id: string, format: ProjectFormat): readonly FilmProject[] {
  if (!safeId(id) || !oneOf(PROJECT_FORMATS,format) || projects.length >= MAX_PROJECTS || projects.some(p=>p.id===id)) return projects;
  return [...projects,{id,format,phase:"idea",areas:[],references:[]}];
}
export function updateFilmProject(projects: readonly FilmProject[], id: string, change: Partial<Pick<FilmProject,"phase"|"areas"|"references"|"capstone"|"practiceCompleted"|"productionTasks"|"identity"|"scenes"|"shootingDays"|"budget"|"editClips"|"poster"|"presentation">>): readonly FilmProject[] {
  return projects.map(p => p.id !== id ? p : {
    ...p,
    ...(change.presentation!==undefined&&parseProjectPresentation(change.presentation)?{presentation:parseProjectPresentation(change.presentation)!}:{}),
    ...(change.poster!==undefined&&parseProjectPoster(change.poster)?{poster:parseProjectPoster(change.poster)!}:{}),
    ...(change.editClips!==undefined?{editClips:parseEditClips(change.editClips)}:{}),
    ...(change.budget!==undefined&&parseProjectBudget(change.budget)?{budget:parseProjectBudget(change.budget)!}:{}),
    ...(change.scenes!==undefined?{scenes:parseProjectScenes(change.scenes)}:{}),
    ...(change.shootingDays!==undefined||p.shootingDays!==undefined?{shootingDays:parseShootingDays(change.shootingDays??p.shootingDays,change.scenes!==undefined?parseProjectScenes(change.scenes):p.scenes??[])}:{}),
    ...(change.identity!==undefined&&parseProjectIdentity(change.identity)?{identity:parseProjectIdentity(change.identity)!}:{}),
    ...(change.productionTasks!==undefined?{productionTasks:parseProductionTasks(change.productionTasks)}:{}),
    ...(change.practiceCompleted!==undefined?{practiceCompleted:parsePracticeCompleted(change.practiceCompleted)}:{}),
    ...(change.capstone?{capstone:parseCapstone(change.capstone)??p.capstone??{steps:{}}}:{}),
    phase: oneOf(PROJECT_PHASES,change.phase) ? change.phase : p.phase,
    areas: change.areas ? WORKSHOP_AREAS.filter(a=>change.areas?.includes(a)) : p.areas,
    references: change.references ? [...new Set(change.references.filter(safeId))].slice(0,MAX_REFERENCES) : p.references,
  });
}
export type InspirationFilm = { readonly id:string; readonly workshopId:string; readonly title:string; readonly year:number; readonly areas:readonly string[] };
export function recommendProjectReferences<T extends InspirationFilm>(project: FilmProject, films: readonly T[], limit = 6): T[] {
  if (!project.areas.length) return [];
  return films.filter(f=>!project.references.includes(f.workshopId))
    .map(f=>({f,score:project.areas.filter(a=>f.areas.includes(a)).length}))
    .filter(x=>x.score>0)
    .sort((a,b)=>b.score-a.score || a.f.year-b.f.year || a.f.title.localeCompare(b.f.title) || a.f.workshopId.localeCompare(b.f.workshopId))
    .slice(0,Math.max(0,limit)).map(x=>x.f);
}

/** Attach an explicitly selected canonical workshop reference without changing other projects. */
export function attachWorkshopReference(projects: readonly FilmProject[], projectId: string, workshopId: string): readonly FilmProject[] {
  const project = projects.find(p => p.id === projectId);
  if (!project || !safeId(workshopId) || project.references.includes(workshopId) || project.references.length >= MAX_REFERENCES) return projects;
  return updateFilmProject(projects, projectId, {references: [...project.references, workshopId]});
}
