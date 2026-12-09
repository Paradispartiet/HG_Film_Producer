import type {CareerRosterEntry} from "../domain/career.js";
import type {CrewDiscipline} from "../domain/crew.js";
import type {ProducerPrioritySummary} from "./applyProducerPriority.js";
export type RelationshipDay={readonly producerPrioritySummary?:ProducerPrioritySummary|undefined};
export const INITIAL_TRUST=50;
export function rosterTrust(entry:CareerRosterEntry|undefined):number{
 const trust=entry?.trust;return typeof trust==="number"&&Number.isFinite(trust)?Math.max(0,Math.min(100,Math.round(trust))):INITIAL_TRUST;
}
/** Department-level inference, not a claim to know an individual's feelings. */
export function relationshipDelta(days:readonly RelationshipDay[],role:CrewDiscipline|"actor"):number{
 let delta=0;
 for(const day of days){
  const support=day.producerPrioritySummary;if(!support||support.interrupted)continue;
  const relevant=support.recommendedId==="performance_trust"?role==="actor"||role==="directing":support.recommendedId==="story_clarity"?role==="directing"||role==="cinematography":role==="directing"||role==="cinematography";
  if(relevant)delta+=support.approachFits?3:-4;
 }
 return Math.max(-12,Math.min(12,delta));
}
/** Contextual reliability with this studio, not a change to innate ability. */
export function collaborationReliability(base:number,entry:CareerRosterEntry|undefined):number{
 return Math.max(0,Math.min(100,Math.round(base+(rosterTrust(entry)-50)*0.2)));
}
export const RELATIONSHIP_COPY={
 nb:{trust:"Tillit til studioet",reliability:"Pålitelighet i samarbeidet",lastChange:"Endring sist film"},
 en:{trust:"Trust in the studio",reliability:"Collaboration reliability",lastChange:"Change last film"},
 fr:{trust:"Confiance envers le studio",reliability:"Fiabilité de la collaboration",lastChange:"Variation dernier film"},
 pt:{trust:"Confiança no estúdio",reliability:"Fiabilidade na colaboração",lastChange:"Variação no último filme"}
} as const;
