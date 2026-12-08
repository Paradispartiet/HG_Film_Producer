import type {FilmProject,ProjectPhase} from "./filmPersonalProjects.js";
export const PRODUCTION_PLAN = [
  {
    "phase": "idea",
    "tasks": [
      "premise",
      "audience",
      "scope"
    ]
  },
  {
    "phase": "research",
    "tasks": [
      "references",
      "access",
      "method"
    ]
  },
  {
    "phase": "planning",
    "tasks": [
      "schedule",
      "resources",
      "permissions"
    ]
  },
  {
    "phase": "production",
    "tasks": [
      "rehearsal",
      "coverage",
      "backup"
    ]
  },
  {
    "phase": "editing",
    "tasks": [
      "assembly",
      "sound",
      "review"
    ]
  },
  {
    "phase": "finished",
    "tasks": [
      "credits",
      "delivery",
      "archive"
    ]
  }
] as const satisfies readonly {phase:ProjectPhase;tasks:readonly string[]}[];
export type ProductionTask=typeof PRODUCTION_PLAN[number]["tasks"][number];
export const PRODUCTION_TASKS=PRODUCTION_PLAN.flatMap(row=>[...row.tasks] as ProductionTask[]);
export function parseProductionTasks(value:unknown):ProductionTask[]{
 return Array.isArray(value)?PRODUCTION_TASKS.filter(id=>value.includes(id)):[];
}
export function productionProgress(project:Pick<FilmProject,"productionTasks">){
 const completed=parseProductionTasks(project.productionTasks);
 return PRODUCTION_PLAN.map(row=>({phase:row.phase,completed:row.tasks.filter(id=>completed.includes(id)).length,total:row.tasks.length}));
}
export function toggleProductionTask(project:Pick<FilmProject,"productionTasks">,id:ProductionTask,done:boolean):ProductionTask[]{
 const current=parseProductionTasks(project.productionTasks);
 return parseProductionTasks(done?[...current,id]:current.filter(x=>x!==id));
}
