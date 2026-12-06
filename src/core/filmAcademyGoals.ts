import type {LearningReport} from "./filmAcademyReport.js";
export const GOALS_KEY="hg_filmwork_academy_goals_v1";
export const GOAL_TARGETS={workshops:[5,10,25,50,100],exercises:[10,25,50,100,250],decades:[3,5,8,10],projects:[1,3,5,10]} as const;
export type GoalKind=keyof typeof GOAL_TARGETS;
export type LearningGoals=Readonly<Partial<Record<GoalKind,number>>>;
export const GOAL_KINDS=["workshops","exercises","decades","projects"] as const;
export function parseLearningGoals(raw:string|null):LearningGoals{
 try{
  const parsed:unknown=JSON.parse(raw??"{}");
  if(!parsed||typeof parsed!=="object"||Array.isArray(parsed))return {};
  const source=parsed as Record<string,unknown>;
  return Object.fromEntries(GOAL_KINDS.flatMap(kind=>(GOAL_TARGETS[kind] as readonly unknown[]).includes(source[kind])?[[kind,source[kind]]]:[]));
 }catch{return {};}
}
export function updateLearningGoal(goals:LearningGoals,kind:GoalKind,target:number):LearningGoals{
 if(!GOAL_KINDS.includes(kind))return goals;
 if(target===0)return Object.fromEntries(Object.entries(goals).filter(([key])=>key!==kind));
 if(!(GOAL_TARGETS[kind] as readonly number[]).includes(target))return goals;
 return {...goals,[kind]:target};
}
export function resolveLearningGoals(goals:LearningGoals,report:LearningReport){
 const values={workshops:report.current.completed,exercises:report.current.answered,decades:report.decades.filter(d=>d.explored>0).length,projects:report.projects.phases.find(p=>p.phase==="finished")?.count??0};
 const limits={workshops:report.current.available,exercises:report.current.total,decades:report.decades.length,projects:undefined};
 return GOAL_KINDS.map(kind=>{
  const target=goals[kind]??0,current=values[kind],limit=limits[kind];
  return {kind,target,current,limit,done:target>0&&current>=target,remaining:Math.max(0,target-current),available:limit===undefined||target<=limit};
 });
}
