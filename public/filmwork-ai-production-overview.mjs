// Read-only production overview, with no quality scores or implied film approval.
import {buildProductionRevisionPlan} from "./filmwork-ai-production-review.mjs";
import {productionFollowupReport} from "./filmwork-ai-production-followup.mjs";
const key=t=>JSON.stringify([t.area,t.kind,t.code,t.scope]);
const copy=x=>JSON.parse(JSON.stringify(x));
export function buildProductionOverview(project,{activeSnapshot=null}={}){
 const plan=buildProductionRevisionPlan(project),current=project.revisions.at(-1),tracked=productionFollowupReport(project);
 const currentFamilies=[...new Map(plan.tasks.map(t=>[key(t),t])).values()];
 const map=new Map(tracked.map(r=>[r.key,r]));
 const tasks=currentFamilies.map(t=>({key:key(t),taskId:t.id,title:t.title,area:t.area,kind:t.kind,scope:t.scope,phase:t.phase,count:plan.tasks.filter(x=>key(x)===key(t)).length,followup:map.get(key(t))||null}));
 const matched=activeSnapshot!==null&&JSON.stringify(activeSnapshot)===JSON.stringify(current.snapshot);
 const status={untracked:tasks.filter(t=>!t.followup).length,inProgress:tracked.filter(t=>t.status==="in-progress").length,readyForReview:tracked.filter(t=>t.status==="ready-for-review").length,reviewedByUser:tracked.filter(t=>t.status==="reviewed-by-user").length};
 const technical=tasks.filter(t=>t.kind==="technical"),missing=tasks.filter(t=>t.kind==="missing"),creative=tasks.filter(t=>t.kind==="creative");
 let next;
 if(!matched)next={type:"verify-active",title:"Kontroller aktivt prosjekt mot siste lagrede kontrollpunkt",reason:"Produksjonsdata er endret eller utilgjengelige. Ikke åpne en oppgave i feil filmversjon."};
 else if(technical.length){
  const t=technical.find(t=>t.followup?.status==="in-progress")||technical[0];
  next={type:"task",taskId:t.taskId,title:t.title,reason:"Registrerte tekniske avvik prioriteres før kreative spørsmål."};
 }else{
  const pending=tracked.find(t=>t.status==="ready-for-review");
  if(pending)next={type:"followup",followupKey:pending.key,title:pending.title,reason:pending.assessment==="awaiting-checkpoint"?"Lagre et nytt kontrollpunkt etter endringer.":"Vurder resultatet av den nye kontrollen."};
  else{
   const t=missing.find(t=>t.followup?.status!=="reviewed-by-user")||creative.find(t=>t.followup?.status!=="reviewed-by-user")||missing[0]||creative[0];
   if(t)next={type:"task",taskId:t.taskId,title:t.title,reason:t.kind==="missing"?"Avklar manglende kontrollgrunnlag.":"Vurder det kunstneriske valget i filmavspilling."};
   else next={type:"manual-review",title:"Gjennomgå filmen",reason:"Fravær av registrerte funn er ikke en kvalitetsgodkjenning."};
  }
 }
 const history=project.revisions.map(r=>{
  const p=buildProductionRevisionPlan(project,r.number);
  const families=[...new Map(p.tasks.map(t=>[key(t),t])).values()];
  return {revision:r.number,at:r.at,duration:r.snapshot.duration,takes:r.snapshot.sources.length,clips:r.snapshot.clips.length,technical:families.filter(t=>t.kind==="technical").length,missing:families.filter(t=>t.kind==="missing").length,creative:families.filter(t=>t.kind==="creative").length};
 });
 return {project:project.id,title:project.title,revision:current.number,readOnly:true,activeMatches:matched,summary:{currentFamilies:tasks.length,technical:technical.length,missing:missing.length,creative:creative.length,trackedFamilies:tracked.length,...status},coverage:copy(plan.coverage),tasks,history,followups:tracked,next,releaseReadiness:"not-assessed",limitations:["Fremdrift viser registrerte oppfølginger, ikke prosent ferdig film.","Historikk gjelder lagrede kontrollpunkter, ikke uregistrerte endringer.","Anbefalingen er en regelbasert arbeidsrekkefølge, ikke en kunstnerisk dom."]};
}
