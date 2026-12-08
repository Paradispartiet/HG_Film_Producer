import type {FilmProject,ProjectFormat,ProjectPhase} from "./filmPersonalProjects.js";
import {projectDisplayTitle} from "./filmProjectIdentity.js";
import {productionSummary} from "./filmProjectProductionPlan.js";
import {countProjectShots} from "./filmProjectShots.js";
import {shootingCoverage} from "./filmProjectShootingSchedule.js";
export type ProjectLibraryFilter={readonly query:string;readonly format:ProjectFormat|"all";readonly phase:ProjectPhase|"all"};
function normalize(value:string){return value.normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase().trim();}
export function projectLibraryRows(projects:readonly FilmProject[],filter:ProjectLibraryFilter){
 const query=normalize(filter.query);
 return projects.flatMap((project,index)=>{
  const title=projectDisplayTitle(project);
  if(filter.format!=="all"&&project.format!==filter.format||filter.phase!=="all"&&project.phase!==filter.phase||query&&!normalize(title).includes(query))return [];
  const scenes=project.scenes??[],progress=productionSummary(project),coverage=shootingCoverage(project.shootingDays??[],scenes);
  return [{id:project.id,index,title,format:project.format,phase:project.phase,completed:progress.completed,total:progress.total,milestones:progress.milestones,milestoneTotal:progress.milestoneTotal,scenes:scenes.length,shots:countProjectShots(scenes),scheduled:coverage.scheduled}];
 });
}
