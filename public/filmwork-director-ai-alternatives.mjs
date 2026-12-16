// Compare bounded artistic approaches, never score the artistic quality of a film.
import {planSceneTeam} from "./aha-film-ai/film-scene-team.mjs";
import {planDialogueDirection} from "./aha-film-ai/film-dialogue-dramaturgy.mjs";
export const DIRECTION_APPROACHES=Object.freeze([
 Object.freeze({id:"tension",title:"Bygg opp spenningen",aim:"Gradvis mer konsentrert bilde og kontrast, kombinert med et foreslått spillforløp.",tradeoff:"Kan fremheve konflikt, men kan også gjøre et tvetydig øyeblikk for entydig."}),
 Object.freeze({id:"calm",title:"Gi scenen ro og rom",aim:"Roligere spillforløp og en gradvis mykere, mer åpen lyssetting.",tradeoff:"Kan gi rom for ettertanke, men kan redusere opplevd fremdrift."}),
 Object.freeze({id:"dialogue",title:"La replikkene styre regien",aim:"Ta utgangspunkt i eksplisitte replikkmarkører og foreslå spillestil der den ikke allerede er valgt.",tradeoff:"Bevarer kamera og lys; ironi, undertekst og stillhet krever fortsatt regissørens vurdering."})
]);
const lockCommands={camera:"behold kameraet",lighting:"behold lyssettingen",director:"behold skuespillerinstruksjonene"};
export function planDirectionApproaches(scene,preserve=[]){
 if(!Array.isArray(preserve)||preserve.length>3||new Set(preserve).size!==preserve.length||preserve.some(k=>!Object.hasOwn(lockCommands,k)))throw Error("Ugyldig bevaringsregel.");
 const suffix=preserve.map(k=>"; "+lockCommands[k]).join("");
 return DIRECTION_APPROACHES.map(profile=>{
  let plan;
  if(profile.id==="dialogue")plan=preserve.includes("director")?{status:"no-change",steps:[]}:planDialogueDirection(scene);
  else plan=planSceneTeam({scene,text:(profile.id==="tension"?"bygg opp spenningen med regi, kamera og lys":"gjør scenen roligere med regi, kamera og lys")+suffix});
  const steps=plan.steps||[];
  return {...profile,status:plan.status,steps,preserve:[...preserve],preservedDirections:plan.preservedDirections||plan.preserved||[],deferredDirections:plan.deferredDirections||[],protectedCameraShots:plan.protectedCameraShots||[],interpretation:plan.interpretation||null};
 });
}
