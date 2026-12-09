import type {ProductionEvent} from "../domain/shoot.js";
import type {ProducerPrioritySummary} from "./applyProducerPriority.js";
import type {ShootBudgetRisk} from "./calculateShootBudgetPosition.js";
export type EventContext={readonly projectId:string;readonly dayId:string;readonly risk:ShootBudgetRisk;readonly previousEventId?:string|undefined;readonly previousSupport?:ProducerPrioritySummary|undefined};
export function productionEventWeight(event:Pick<ProductionEvent,"id"|"type"|"severity"|"possibleUpside">,context:EventContext):number{
 let weight=event.severity==="major"?2:5;
 if(event.type==="budget"&&context.risk!=="healthy")weight+=context.risk==="over"?7:4;
 const need=context.previousSupport;
 if(need&&!need.approachFits&&!need.interrupted){
  if(need.recommendedId==="performance_trust"&&(event.type==="performance"||event.type==="conflict"))weight+=5;
  if(need.recommendedId==="story_clarity"&&event.type==="inspiration")weight+=5;
  if(need.recommendedId==="crew_coordination"&&(event.type==="technical"||event.type==="location"||event.type==="budget"))weight+=3;
 }
 if(event.id===context.previousEventId)weight=Math.max(1,Math.floor(weight/4));
 return weight;
}
function stableFraction(value:string){let h=2166136261;for(let i=0;i<value.length;i++){h^=value.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0)/4294967296;}
/** Stable daily assignment from previously resolved state, not from today's choices or reload count. */
export function assignProductionEvent<T extends Pick<ProductionEvent,"id"|"type"|"severity"|"possibleUpside">>(events:readonly T[],context:EventContext):T|undefined{
 const ordered=[...events].sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
 const weights=ordered.map(event=>productionEventWeight(event,context));
 let draw=stableFraction(context.projectId+"|"+context.dayId+"|events-v1")*weights.reduce((a,b)=>a+b,0);
 for(let i=0;i<ordered.length;i++){draw-=weights[i]??0;if(draw<0)return ordered[i];}
 return ordered.at(-1);
}
