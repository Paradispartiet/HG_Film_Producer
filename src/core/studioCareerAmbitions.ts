import type {ProducerPrioritySummary} from "./applyProducerPriority.js";
export type AmbitionId="performance"|"craft"|"schedule"|"audience"|"critical";
export const PERSON_AMBITIONS:Readonly<Record<string,AmbitionId>>={
 crew_solveig_dahl:"performance",crew_theo_kade:"craft",crew_iris_north:"craft",crew_luca_storm:"schedule",crew_nora_quill:"critical",crew_felix_march:"audience",
 actor_liv_arden:"performance",actor_erik_hale:"performance",actor_maya_sol:"critical",actor_noah_pike:"audience",actor_sanaa_frost:"schedule",actor_kian_mercer:"craft",actor_ines_morrow:"performance",actor_victor_rune:"audience",actor_ada_wren:"critical",actor_dario_lake:"performance",actor_cleo_nash:"craft",actor_benji_rowe:"audience"
};
export function personAmbition(id:string):AmbitionId|undefined{return Object.prototype.hasOwnProperty.call(PERSON_AMBITIONS,id)?PERSON_AMBITIONS[id]:undefined;}
export interface AmbitionDay{
 readonly producerPrioritySummary?:ProducerPrioritySummary|undefined;
 readonly shootDayResult?:{readonly takeQuality:number;readonly completedSceneIds:readonly string[];readonly scheduleDeltaDays:number}|undefined;
}
export interface AmbitionFilm{readonly audienceAppeal:number;readonly criticalAppeal:number;}
export interface AmbitionReview{readonly ambition:AmbitionId;readonly value:number|null;readonly threshold:number;readonly trustDelta:number;}
/** Fictional authored objectives, evaluated only from recorded production evidence. */
export function evaluateAmbition(ambition:AmbitionId,days:readonly AmbitionDay[],film:AmbitionFilm):AmbitionReview{
 let value:number|null=null;const threshold=ambition==="schedule"?80:ambition==="performance"?75:70;
 const results=days.flatMap(day=>day.shootDayResult?[day.shootDayResult]:[]);
 if(ambition==="performance"){
 const observed=days.flatMap(day=>day.producerPrioritySummary?[day.producerPrioritySummary]:[]).filter(s=>!s.interrupted&&s.recommendedId==="performance_trust");
 if(observed.length)value=Math.round(100*observed.filter(s=>s.approachFits).length/observed.length);
 }else if(ambition==="craft"){
 const usable=results.filter(day=>day.completedSceneIds.length>0);
 if(usable.length)value=Math.round(usable.reduce((sum,day)=>sum+day.takeQuality,0)/usable.length);
 }else if(ambition==="schedule"){
 if(results.length)value=Math.round(100*results.filter(day=>day.scheduleDeltaDays===0&&day.completedSceneIds.length>0).length/results.length);
 }else if(ambition==="audience")value=film.audienceAppeal;
 else value=film.criticalAppeal;
 if(value!==null){value=Number.isFinite(value)?Math.max(0,Math.min(100,Math.round(value))):null;}
 return {ambition,value,threshold,trustDelta:value===null?0:value>=threshold?3:-3};
}
export const AMBITION_COPY={
 nb:{title:"Personlige mål",label:"Ambisjon",unassessed:"Ikke vurdert",met:"Nådd",missed:"Ikke nådd",target:"Mål",effect:"Bidrag til tillit før samlet begrensning",performance:"God støtte ved skuespillerutfordringer",craft:"Høy kvalitet på brukbare opptak",schedule:"Forutsigbar opptaksplan",audience:"Sterk publikumsappell",critical:"Kunstnerisk anerkjennelse"},
 en:{title:"Personal objectives",label:"Ambition",unassessed:"Not assessed",met:"Met",missed:"Not met",target:"Target",effect:"Trust contribution before overall cap",performance:"Support when performers need help",craft:"High quality usable footage",schedule:"Predictable shooting schedule",audience:"Strong audience appeal",critical:"Critical recognition"},
 fr:{title:"Objectifs personnels",label:"Ambition",unassessed:"Non évalué",met:"Atteint",missed:"Non atteint",target:"Objectif",effect:"Contribution à la confiance avant plafonnement",performance:"Soutien aux interprètes en difficulté",craft:"Prises exploitables de qualité",schedule:"Calendrier de tournage prévisible",audience:"Fort attrait pour le public",critical:"Reconnaissance critique"},
 pt:{title:"Objetivos pessoais",label:"Ambição",unassessed:"Não avaliado",met:"Atingido",missed:"Não atingido",target:"Objetivo",effect:"Contribuição para a confiança antes do limite",performance:"Apoio aos intérpretes em dificuldades",craft:"Material filmado utilizável de qualidade",schedule:"Plano de rodagem previsível",audience:"Forte apelo ao público",critical:"Reconhecimento crítico"}
} as const;
