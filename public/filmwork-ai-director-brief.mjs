// Read-only director brief from a saved production checkpoint. No proposal tokens escape.
import {buildProductionRevisionPlan} from "./filmwork-ai-production-review.mjs";
import {buildProductionConnections} from "./filmwork-ai-production-connections.mjs";
import {readDirectorEvidence} from "./filmwork-ai-character-links.mjs";
import {createFilmWorkSceneBridge} from "./filmwork-director-ai-scene-bridge.mjs";
import {createDirectorAssistant,createCameraAssistant,createLightingAssistant,createFilmTeam,creativePlan} from "./filmwork-director-ai-core.mjs";
import {normalizeScene} from "./filmwork-director-timeline.mjs";
import {DIRECTIONS,BLOCKING} from "./filmwork-actor-direction.mjs";
import {GESTURES} from "./filmwork-actor-gesture.mjs";
import {MOTIONS} from "./filmwork-director-movement.mjs";
import {LOOKS} from "./filmwork-director-look.mjs";
import {CAMERA_MODES,LENSES} from "./filmwork-director-camera.mjs";
const copy=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const unit=v=>typeof v==="number"&&Number.isFinite(v)&&v>=0&&v<=1;
const near=(a,b)=>Math.abs(a-b)<1e-8;
const key=e=>JSON.stringify([e.takeId,e.clipId,e.shot,e.filmStart,e.filmEnd]);
function compareSaved(scene,preserve){
 if(!same(normalizeScene(scene),scene))throw Error("Ikke en normalisert regiscene.");
 const adapters={director:createDirectorAssistant({directions:DIRECTIONS,gestures:GESTURES,motions:MOTIONS,blocking:BLOCKING,copy}),camera:createCameraAssistant({modes:CAMERA_MODES,lenses:LENSES,copy}),lighting:createLightingAssistant({looks:LOOKS,copy})};
 const pilot=createFilmWorkSceneBridge({getScene:()=>copy(scene),setScene:()=>{throw Error("Read-only production brief");},normalizeScene,teamFactory:createFilmTeam,creativePlan,adapters,copy});
 const comparison=pilot.compareAlternatives({preserve});
 return comparison.options.map(({id,title,aim,tradeoff,status,changes})=>{
  if(status!=="available")return {id,title,aim,tradeoff,status,changes:[]};
  const proposed=copy(scene);
  for(const c of changes){
   const path=c.path.slice(1),parent=path.slice(0,-1).reduce((o,k)=>o[k],proposed);
   if(!same(parent[path.at(-1)],c.before))throw Error("Ugyldig endringsgrunnlag.");
   parent[path.at(-1)]=c.after;
  }
  return same(normalizeScene(proposed),proposed)?{id,title,aim,tradeoff,status,changes}:{id,title,aim,tradeoff,status:"unavailable",changes:[]};
 });
}
function mixEvidence(mix,duration){
 if(!mix||!unit(mix.master)||!["room","pulse","effect"].every(k=>unit(mix[k]?.level)&&typeof mix[k]?.mute==="boolean")||!Number.isFinite(mix.cue)||mix.cue<0||mix.cue>480)return {status:"missing-or-invalid",recordedDialogue:"not-inspected",effectCue:null,tracks:[]};
 const tracks=["room","pulse","effect"].map(id=>({id,level:mix[id].level,mute:mix[id].mute,enabled:mix.master>0&&!mix[id].mute&&mix[id].level>0}));
 return {status:"settings-only",master:mix.master,tracks,effectCue:tracks[2].enabled?{time:mix.cue,inTimeline:mix.cue<duration}:null,recordedDialogue:"not-inspected"};
}
export function buildDirectorBrief(project,revision=project?.revisions?.at(-1)?.number,{preserve=[]}={}){
 if(!Array.isArray(preserve)||preserve.length>3||new Set(preserve).size!==preserve.length||preserve.some(k=>!["director","camera","lighting"].includes(k)))throw Error("Ugyldig bevaringsregel.");
 const plan=buildProductionRevisionPlan(project,revision),cross=buildProductionConnections(project,revision),snapshot=project.revisions.find(r=>r.number===revision).snapshot;
 const sound=mixEvidence(snapshot.mix,snapshot.duration),tasks=plan.tasks.map(t=>({id:t.id,area:t.area,kind:t.kind,code:t.code,title:t.title,scope:t.scope}));
 const base={project:project.id,revision,readOnly:true,method:"registered-production-director-brief",releaseReadiness:"not-assessed",coverage:copy(plan.coverage),timelineStatus:cross.status,sound,preserve:[...preserve],technicalTasks:tasks.filter(t=>t.kind==="technical"),missingTasks:tasks.filter(t=>t.kind==="missing"),limitations:["Kun lagrede produksjonsdata. Ingen bekreftet manushelhet, skuespillerprestasjon, bildekvalitet eller lydanalyse.","Alternativene gjelder hele kildeopptaket. De endrer verken opptak, klipp, dialog eller lyd, og kan ikke utføres fra denne briefen.","Kunstneriske konsekvenser er muligheter som må vurderes i avspilling; ingen poengsum eller automatisk godkjenning."]};
 if(cross.status==="invalid-timeline")return {...base,moments:[],takes:[]};
 const sourceEvidence=new Map(snapshot.sources.map(s=>[s.takeId,readDirectorEvidence(s)]));
 const moments=new Map(),characterByRole=new Map(cross.arcs.links.map(l=>[JSON.stringify([l.takeId,l.role]),l.characterId]));
 function get(e){
  const k=key(e);if(!moments.has(k))moments.set(k,{takeId:e.takeId,clipId:e.clipId,shot:e.shot,role:e.role,quote:e.quote,filmStart:e.filmStart,filmEnd:e.filmEnd,characterId:characterByRole.get(JSON.stringify([e.takeId,e.role]))??null,markers:[],goals:[],connections:[],settings:null,questions:[],soundCue:null});
  return moments.get(k);
 }
 for(const row of cross.rows){const m=get(row);m.markers.push(row.kind);m.settings=copy(row.settings);m.questions=copy(row.questions);}
 for(const d of cross.character.declarations)get(d).goals.push({target:d.target,polarity:d.polarity});
 for(const event of [...cross.character.events,...cross.arcs.events]){
  const evidence=event.evidence.map(e=>({takeId:e.takeId,clipId:e.clipId,shot:e.shot,filmStart:e.filmStart,filmEnd:e.filmEnd,quote:e.quote}));
  for(const e of event.evidence)get(e).connections.push({kind:event.kind,question:event.question,evidence,certainty:"possible"});
 }
 let offset=0;const ranges=snapshot.clips.map(c=>{const start=offset;offset+=c.end-c.start;return {...c,filmStart:start,filmEnd:offset};});
 const ordered=[...moments.values()].sort((a,b)=>a.filmStart-b.filmStart||a.filmEnd-b.filmEnd);
 for(const m of ordered){
  const clip=ranges.find(c=>c.id===m.clipId),scene=sourceEvidence.get(m.takeId)?.scene,line=scene?.lines[m.shot-1];
  if(!m.settings&&line){const camera=line.cameraSetup||{},direction=line.direction==="inherit"?scene[m.role]?.direction:line.direction;m.settings={direction:direction??null,camera:line.camera??null,lens:camera.lens??null,exposure:camera.exposure??null};}
  if(m.goals.length&&!m.markers.length){m.questions.push({area:"dramaturgy",text:"Er det uttalte målet også karakterens egentlige hensikt?"},{area:"director",text:"Skal spillestilen støtte eller motsi det uttalte målet?"},{area:"camera",text:"Vurder om talerens eller medspillerens reaksjon bør vektlegges."},{area:"lighting",text:"Vurder om lysinnstillingene støtter den tilsiktede situasjonen."},{area:"sound",text:"Kontroller replikkens tydelighet ved lytting."});}
  m.endsAtEditBoundary=!!clip&&near(m.filmEnd,clip.filmEnd);
  if(sound.effectCue?.inTimeline&&sound.effectCue.time>=m.filmStart&&sound.effectCue.time<m.filmEnd)m.soundCue={time:sound.effectCue.time,question:"Er den registrerte lydeffekten tilsiktet i dette replikkøyeblikket? Kontroller ved lytting."};
  if(m.endsAtEditBoundary)m.questions.push({area:"editing",text:"Replikksegmentet slutter ved en klippgrense. Kontroller om reaksjonen får nok plass."});
 }
 const takes=[];
 for(const s of snapshot.sources){
  const source=sourceEvidence.get(s.takeId),clips=ranges.filter(c=>c.source===s.takeId);
  if(!source||!clips.length)continue;
  let alternatives=[],status="reviewed";
  try{
   alternatives=compareSaved(source.scene,preserve).map(o=>{
    const changedShots=[...new Set(o.changes.map(c=>Number(c.path[2])+1))].sort((a,b)=>a-b);
    const usedShots=changedShots.filter(shot=>{const beat=source.review.beats[shot-1];return beat&&clips.some(c=>Math.min(c.end,beat.end)>Math.max(c.start,beat.start));});
    return {...o,changedShots,usedShots,unusedShots:changedShots.filter(shot=>!usedShots.includes(shot))};
   });
  }catch{status="unavailable";}
  takes.push({takeId:s.takeId,title:source.scene.title,scope:"entire-source-take",status,clips:clips.map(c=>({id:c.id,filmStart:c.filmStart,filmEnd:c.filmEnd,sourceStart:c.start,sourceEnd:c.end})),alternatives,taskIds:tasks.filter(t=>t.scope===s.takeId&&["director","camera","lighting"].includes(t.area)).map(t=>t.id),requiresHumanReview:true});
 }
 return {...base,moments:ordered,takes};
}
