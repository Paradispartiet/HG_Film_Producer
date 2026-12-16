// Follow-up records refer to finding families in saved production revisions, not individual fixes.
import {buildProductionRevisionPlan} from "./filmwork-ai-production-review.mjs";
export const FOLLOWUP_STATES=Object.freeze(["in-progress","ready-for-review","reviewed-by-user"]);
const copy=x=>JSON.parse(JSON.stringify(x));
const key=t=>JSON.stringify([t.area,t.kind,t.code,t.scope]);
const transitions={"in-progress":["ready-for-review","reviewed-by-user"],"ready-for-review":["in-progress","reviewed-by-user"],"reviewed-by-user":["in-progress"]};
function staleReview(message){const error=new Error(message);error.code="STALE_REVIEW";return error;}
function latest(project,revision){
 if(project?.revisions?.at(-1)?.number!==revision)throw staleReview("Kontrollpunktet er ikke lenger gjeldende.");
 return buildProductionRevisionPlan(project,revision);
}
export function validateFollowups(project){
 const rows=project.followups??[];
 if(!Array.isArray(rows)||rows.length>100||new Set(rows.map(r=>r.key)).size!==rows.length)throw Error("Ugyldig oppfølgingslogg.");
 for(const r of rows){
  if(typeof r.key!=="string"||r.key.length>700||!Number.isSafeInteger(r.originRevision)||!project.revisions.some(v=>v.number===r.originRevision)||!/^review-[1-9][0-9]*$/.test(r.originTaskId||"")||!Array.isArray(r.events)||!r.events.length||r.events.length>30||r.events[0].status!=="in-progress"||r.events[0].revision!==r.originRevision)throw Error("Ugyldig oppfølgingslogg.");
  for(const [i,e] of r.events.entries()){
   if(!FOLLOWUP_STATES.includes(e.status)||typeof e.at!=="string"||!Number.isSafeInteger(e.revision)||!project.revisions.some(v=>v.number===e.revision)||e.revision<r.originRevision||(i>0&&(e.revision<r.events[i-1].revision||!transitions[r.events[i-1].status].includes(e.status))))throw Error("Ugyldig oppfølgingslogg.");
  }
 }
 return rows;
}
export function startProductionFollowup(project,{revision,taskId,at}){
 const plan=latest(project,revision),task=plan.tasks.find(t=>t.id===taskId);
 if(!task)throw Error("Oppgaven finnes ikke i dette kontrollpunktet.");
 const rows=validateFollowups(project),k=key(task);
 if(rows.some(r=>r.key===k))return {status:"already-tracked",project:copy(project)};
 if(rows.length>=100)throw Error("Maksimalt 100 oppfølginger.");
 return {status:"recorded",project:{...copy(project),followups:[...copy(rows),{key:k,originRevision:revision,originTaskId:taskId,events:[{status:"in-progress",revision,at}]}]}};
}
export function changeProductionFollowup(project,{revision,followupKey,status,at,expectedEventCount}){
 latest(project,revision);
 const rows=validateFollowups(project),r=rows.find(x=>x.key===followupKey);
 if(!r||!FOLLOWUP_STATES.includes(status))throw Error("Ugyldig oppfølging.");
 if(!Number.isSafeInteger(expectedEventCount)||expectedEventCount!==r.events.length)throw staleReview("Oppfølgingen er endret eller ikke oppdatert. Åpne revisjonsplanen på nytt.");
 const previous=r.events.at(-1).status;
 if(previous===status)return {status:"no-change",project:copy(project)};
 if(!transitions[previous].includes(status))throw Error("Ugyldig statusovergang.");
 if(r.events.length>=30)throw Error("Maksimalt 30 statusendringer.");
 return {status:"recorded",project:{...copy(project),followups:rows.map(x=>x.key===followupKey?{...copy(x),events:[...copy(x.events),{status,revision,at}]}:copy(x))}};
}
// Legacy snapshots without exact source stamps cannot establish comparable content.
const sourceSet=s=>s.sources.every(t=>typeof t.contentStamp==="string")?JSON.stringify([s.sources.map(t=>[t.takeId,t.contentStamp]).sort((a,b)=>a[0].localeCompare(b[0])),[...s.stockIds].sort()]):null;
function comparable(task,old,newer,plan){
 if(task.kind!=="technical"||plan.coverage[task.area]!=="reviewed")return false;
 if(plan.tasks.some(t=>t.area===task.area&&t.kind==="missing"&&t.scope===task.scope))return false;
 if(task.scope==="timeline")return sourceSet(old)!==null&&sourceSet(old)===sourceSet(newer);
 if(task.scope==="production")return false;
 const matches=newer.takeReviews?.filter(t=>t.takeId===task.scope)||[];
 const prior=old.sources.find(s=>s.takeId===task.scope),next=newer.sources.find(s=>s.takeId===task.scope);
 return typeof prior?.contentStamp==="string"&&prior.contentStamp===next?.contentStamp&&matches.length===1&&matches[0].status==="reviewed"&&matches[0].review?.coverage?.[task.area]==="reviewed"&&!matches[0].review.findings.some(f=>f.area===task.area&&f.kind==="missing");
}
export function productionFollowupReport(project){
 const plan=buildProductionRevisionPlan(project),current=project.revisions.at(-1);
 return validateFollowups(project).map(r=>{
  const origin=project.revisions.find(v=>v.number===r.originRevision),oldPlan=buildProductionRevisionPlan(project,r.originRevision);
  const task=oldPlan.tasks.find(t=>t.id===r.originTaskId);
  if(!task||key(task)!==r.key)throw Error("Oppfølgingsgrunnlaget har endret seg.");
  const matches=plan.tasks.filter(t=>key(t)===r.key),before=oldPlan.tasks.filter(t=>key(t)===r.key).length;
  let assessment="awaiting-checkpoint";
  if(current.number>origin.number){
   if(matches.length)assessment="still-observed";
   else if(comparable(task,origin.snapshot,current.snapshot,plan))assessment="not-observed-on-recheck";
   else assessment="requires-review";
  }
  return {key:r.key,title:task.title,area:task.area,kind:task.kind,code:task.code,scope:task.scope,originRevision:r.originRevision,currentRevision:current.number,status:r.events.at(-1).status,events:copy(r.events),assessment,before,after:matches.length,currentTaskIds:matches.map(t=>t.id),requiresHumanReview:true};
 });
}
