// Read-only shooting plan. Distinguish planned story order, proposed shoot order, and edited time.
import {planCameraSequences} from "./filmwork-ai-camera-sequence.mjs";
import {compilePlannedScene,validatePreproductionPlan,inspectPreproduction,reviewPreproductionPlan} from "./filmwork-ai-preproduction.mjs";
const sets=["Fabrikk","Leilighet","Korridor"];
const departments=["director","camera","lighting","scenery","editing","sound"];
const half=n=>Number.isFinite(n)&&n*2===Math.round(n*2);
const copy=x=>JSON.parse(JSON.stringify(x));
function mergedRanges(clips){
 const result=[];
 for(const c of [...clips].sort((a,b)=>a.start-b.start||a.end-b.end)){
  const last=result.at(-1);
  if(last&&c.start<=last.end)last.end=Math.max(last.end,c.end);
  else result.push({start:c.start,end:c.end});
 }
 return result;
}
function schedule(id,title,order){
 const blocks=[];
 for(const s of order){
  if(blocks.at(-1)?.environment!==s.environment)blocks.push({environment:s.environment,set:s.set,sceneIds:[],plannedSeconds:0,characters:[]});
  const b=blocks.at(-1);b.sceneIds.push(s.sceneId);b.plannedSeconds+=s.duration;
  b.characters=[...new Set([...b.characters,...s.characters])];
 }
 return {id,title,sceneIds:order.map(s=>s.sceneId),blocks,setTransitions:Math.max(0,blocks.length-1),plannedSeconds:order.reduce((n,s)=>n+s.duration,0)};
}
export function buildShootingPlan(revision,{takes=[],clips=[],takeStatus="available",timelineStatus="available",takeLimit=24,clipLimit=6}={}){
 if(!Number.isSafeInteger(revision?.number)||revision.number<1||!["available","unavailable"].includes(takeStatus)||!["available","missing","invalid"].includes(timelineStatus)||!Number.isSafeInteger(takeLimit)||takeLimit<1||takeLimit>24||!Number.isSafeInteger(clipLimit)||clipLimit<1||clipLimit>6||!Array.isArray(takes)||!Array.isArray(clips))throw Error("Ugyldig opptaksgrunnlag.");
 const plan=validatePreproductionPlan(revision.plan);
 if(takeStatus==="available"&&(takes.length>takeLimit||takes.some(t=>typeof t?.id!=="string"||!/^take-[a-z0-9-]{1,70}$/.test(t.id))||new Set(takes.map(t=>t.id)).size!==takes.length))throw Error("Ugyldig opptaksregister.");
 const sourceTakes=takeStatus==="available"?takes:[];
 let timelineValid=timelineStatus==="available"&&takeStatus==="available";
 if(timelineValid){
  const durations=new Map([["wide",6],["reaction",6],["detail",6],...sourceTakes.map(t=>[t.id,t.director?.duration??6])]);
  timelineValid=clips.length<=clipLimit&&new Set(clips.map(c=>c?.id)).size===clips.length&&clips.every(c=>typeof c?.id==="string"&&c.id.length>0&&c.id.length<=80&&durations.has(c.source)&&half(c.start)&&half(c.end)&&c.start>=0&&c.end-c.start>=.5&&c.end<=durations.get(c.source));
 }
 const timeline=timelineValid?clips:[],inspection=inspectPreproduction(revision,sourceTakes,timeline),review=reviewPreproductionPlan(plan);
 const previousByCharacter=new Map(),candidateCounts=new Map();
 for(const s of inspection.scenes)for(const c of s.candidates)if(!c.alreadyBound)candidateCounts.set(c.takeId,(candidateCounts.get(c.takeId)||0)+1);
 const scenes=plan.scenes.map((s,i)=>{
  const record=inspection.scenes[i],analysis=review.scenes[i],characters=[...new Set(Object.values(s.roles).filter(Boolean))];
  const continuity=characters.map(characterId=>({characterId,previousSceneId:previousByCharacter.get(characterId)??null}));for(const c of characters)previousByCharacter.set(c,s.id);
  const candidates=record.candidates.filter(c=>!c.alreadyBound).map(c=>({...c,eligibleSceneCount:candidateCounts.get(c.takeId)}));
  const exact=record.binding?.status==="exact-match";
  const take=exact?sourceTakes.find(t=>t.id===record.binding.takeId):null;
  const environmentMismatch=!!take&&take.director.scene.environment!==s.environment;
  let action;
  if(takeStatus==="unavailable")action="check-register";
  else if(exact)action=environmentMismatch?"review-environment":"captured";
  else if(record.binding)action="review-binding";
  else if(candidates.length)action="confirm-take";
  else action="capture";
  const ranges=exact&&timelineValid?mergedRanges(timeline.filter(c=>c.source===take.id)):null;
  let offset=0;
  const segments=s.lines.map((l,j)=>{
   const start=offset;offset+=l.duration;
   const coverage=ranges===null?null:ranges.some(r=>r.start<=start&&r.end>=offset)?"complete":ranges.some(r=>Math.min(r.end,offset)>Math.max(r.start,start))?"partial":"absent";
   return {segment:j+1,role:l.role,characterId:s.roles[l.role],text:l.text,sourceStart:start,sourceEnd:offset,plannedStart:analysis.plannedStart+start,plannedEnd:analysis.plannedStart+offset,coverage,markers:analysis.markers.filter(m=>m.evidence.segment===j+1).map(m=>m.kind)};
  });
  const questions=[...analysis.questions,...analysis.markers.map(m=>m.question),...review.events.filter(e=>e.evidence.some(v=>v.sceneId===s.id)).map(e=>e.question)];
  const cameraPlan=planCameraSequences(compilePlannedScene(plan,s.id).scene);
  const cameraSequences={method:cameraPlan.method,duration:cameraPlan.duration,options:cameraPlan.options.map(({steps,...o})=>o),limitations:cameraPlan.limitations};
  return {sceneId:s.id,scriptOrder:i+1,title:s.title,purpose:s.purpose,environment:s.environment,set:sets[s.environment],duration:record.duration,characters,continuity,plannedStart:analysis.plannedStart,plannedEnd:analysis.plannedEnd,action,cameraSequences,binding:record.binding,candidates,environmentMismatch,actualEnvironment:take?.director.scene.environment??null,segments,coverage:ranges===null?null:{uniqueSourceSeconds:ranges.reduce((n,r)=>n+r.end-r.start,0),editedSeconds:record.editedSeconds,completeSegments:segments.filter(x=>x.coverage==="complete").length,totalSegments:segments.length},checks:departments.map(area=>({area,note:s.notes[area],status:s.notes[area].trim()?"authored-note":"needs-consideration"})),questions:[...new Set(questions)],requiresHumanReview:true};
 });
 const capture=scenes.filter(s=>s.action==="capture"),groups=[...new Set(capture.map(s=>s.environment))],grouped=groups.flatMap(g=>capture.filter(s=>s.environment===g));
 const story=schedule("script-order","Manusrekkefølge",capture),bySet=schedule("grouped-sets","Gruppert etter filmsett",grouped);
 const takeSlots=takeStatus==="available"?takeLimit-takes.length:null,clipSlots=timelineValid?clipLimit-timeline.length:timelineStatus==="missing"&&takeStatus==="available"?clipLimit:null;
 const warnings=[];
 if(takeSlots!==null&&capture.length>takeSlots)warnings.push({code:"take-capacity",text:"Det er ikke nok ledige opptaksplasser til ett nytt opptak per planlagt scene."});
 if(plan.scenes.length>clipLimit)warnings.push({code:"timeline-capacity",text:"Klipperommet støtter færre klipp enn manusplanen har scener. Alle scener kan ikke ligge på én tidslinje som separate klipp i denne piloten."});
 if(takeStatus==="unavailable")warnings.push({code:"take-register-unavailable",text:"Opptaksregisteret kan ikke kontrolleres. Ingen nye opptak prioriteres."});
 if(!timelineValid&&timelineStatus!=="missing")warnings.push({code:"timeline-unavailable",text:"Tidslinjen kan ikke kontrolleres. Dekning fra klipp er ukjent."});
 if(scenes.some(s=>s.environmentMismatch))warnings.push({code:"environment-mismatch",text:"Minst ett koblet opptak har et annet miljø enn sceneplanen. Vurder om avviket er tilsiktet."});
 return {revision:revision.number,readOnly:true,method:"explicit-scene-shooting-plan",plannedDuration:review.plannedDuration,scenes,summary:{totalScenes:scenes.length,capture: capture.length,confirm:scenes.filter(s=>s.action==="confirm-take").length,review:scenes.filter(s=>["review-binding","review-environment","check-register"].includes(s.action)).length,captured:scenes.filter(s=>s.action==="captured").length,exactBindings:scenes.filter(s=>s.binding?.status==="exact-match").length},capacity:{takeLimit,takeSlots,minimumNewTakes:capture.length,clipLimit,clipSlots},timelineStatus:timelineValid?"available":timelineStatus==="missing"?"missing":"unknown",schedules:[story,bySet],possibleSetTransitionsAvoided:story.setTransitions-bySet.setTransitions,warnings,limitations:["Innspillingsrekkefølgen er et forslag for scener uten bekreftet eller mulig opptak. Manusets rekkefølge endres ikke.","Planlagt skjermtid er ikke estimert arbeidstid, kostnad eller spart tid. Filmsett er virtuelle miljøer, ikke bekreftede fysiske lokasjoner.","Karakter-ID-er er ikke skuespillerbooking. Kontinuitet, regi, kamera, lys, kulisser og lyd må kontrolleres før opptak.","Dekning viser unike brukte kildeintervaller, ikke kunstnerisk kvalitet eller bekreftet dialog. Gjentatte klipp kan øke visningstid uten å øke kildedekningen.","Ingen endringer, opptak eller klipp utføres automatisk."]};
}
