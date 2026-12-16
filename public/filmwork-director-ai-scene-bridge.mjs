// Active-scene integration of the verified AHA AI modules, pinned to 637a0015.
import {planCameraSequences} from "./filmwork-ai-camera-sequence.mjs";
import {planDirectionApproaches} from "./filmwork-director-ai-alternatives.mjs";
import {createDirectorAiPilot} from "./filmwork-director-ai-core.mjs";
import {isScenePerformanceCommand,planScenePerformance} from "./aha-film-ai/film-scene-performance.mjs";
import {parseSceneTeamCommand,planSceneTeam} from "./aha-film-ai/film-scene-team.mjs";
import {dialogueDramaturgyCommand,reviewDialogueDramaturgy,planDialogueDirection} from "./aha-film-ai/film-dialogue-dramaturgy.mjs";
import {characterDynamicsCommand,reviewCharacterDynamics} from "./aha-film-ai/film-character-dynamics.mjs";
export function createFilmWorkSceneBridge(options){
 const {getScene,setScene,normalizeScene,teamFactory,adapters,copy}=options;
 const legacy=createDirectorAiPilot(options);
 const actor="local-director",project="current-scene",prefix="aha-scene:";
 const keys=["film:director-cue","film:camera-shots","film:lighting-shots"],actions={};
 for(const key of keys){const adapter=Object.values(adapters).find(a=>a.actions?.[key]);if(!adapter)throw Error("missing specialist");actions[key]=adapter.actions[key];}
 let revision=0,signature=null,committing=false,comparison=null,comparisonSequence=0;
 const read=()=>{const scene=copy(getScene()),next=JSON.stringify(scene);if(signature!==null&&signature!==next)revision++;signature=next;return {state:{scene},revision};};
 const write=(_context,expected,state)=>{
  if(read().revision!==expected)return false;
  const normalized=normalizeScene(copy(state.scene));
  if(JSON.stringify(normalized)!==JSON.stringify(state.scene))throw Error("Forslaget ligger utenfor FilmWorks scenemodell.");
  committing=true;
  try{setScene(copy(normalized));signature=JSON.stringify(normalized);revision++;return true;}finally{committing=false;}
 };
 const team=teamFactory({read,write,copy,actions,authorize:(a,key,c)=>a===actor&&c.world==="film"&&c.project===project&&(key==="film:team"||keys.includes(key))});
 function comparePlans(makePlans,scope){
  comparison=null;
  const {state,revision:expectedRevision}=read(),report=makePlans(state.scene),plans=report.options,options=[],candidates=new Map();
  for(const plan of plans){
   const {steps,...metadata}=plan;
   if(plan.status!=="plan"){options.push({...metadata,changes:[],status:plan.status==="no-change"?"no-change":"unavailable"});continue;}
   let preview=null;
   try{
    preview=team.preview({actor,project,expectedRevision,steps});
    // The comparison never retains an executable proposal. Validate through the real adapters.
    team.discard({actor,id:preview.id});
    const changes=copy(preview.changes);
    candidates.set(plan.id,{steps:copy(steps),changes:copy(changes),metadata:copy(metadata)});
    options.push({...metadata,status:"available",changes,notes:copy(preview.notes)});
   }catch(e){
    if(preview)try{team.discard({actor,id:preview.id});}catch{}
    options.push({...metadata,status:"unavailable",changes:[],message:"Forslaget kunne ikke valideres mot gjeldende scenemodell."});
   }
  }
  if(read().revision!==expectedRevision)throw Error("Scenen er endret. Sammenlign forslagene på nytt.");
  const token="comparison-"+(++comparisonSequence);
  comparison={token,revision:expectedRevision,candidates,scope,expiresAt:Date.now()+300000};
  return {status:"comparison",token,revision:expectedRevision,readOnly:true,scope,original:copy(report.original||{id:"original",title:"Behold originalen",changes:[]}),options:copy(options),limitations:copy(report.limitations)};
 }
 function compareAlternatives({preserve=[]}={}){
  return comparePlans(scene=>({options:planDirectionApproaches(scene,preserve),limitations:["Forslagene er alternative innstillinger, ikke en vurdering av ferdig bilde, lyd eller kunstnerisk kvalitet.","Dialog, varighet, bevegelse, scenografi og manuelle regivalg beholdes. Lyd og klippetidslinje endres ikke.","Ingen løsning er automatisk valgt; se scenen i avspilling før du lagrer."]}),"whole-scene");
 }
 function compareCameraSequences({protectedShots=[]}={}){
  return comparePlans(scene=>planCameraSequences(scene,{protectedShots}),"camera-sequence");
 }
 function chooseAlternative({token,id}){
  const saved=comparison;
  if(!saved||saved.token!==token||saved.expiresAt<=Date.now()||read().revision!==saved.revision){comparison=null;throw Error("Sammenligningen er utdatert. Sammenlign forslagene på nytt.");}
  const option=saved.candidates.get(id);
  if(!option)throw Error("Velg et tilgjengelig alternativ.");
  comparison=null;
  const preview=team.preview({actor,project,expectedRevision:saved.revision,steps:option.steps});
  if(JSON.stringify(preview.changes)!==JSON.stringify(option.changes)){team.discard({actor,id:preview.id});throw Error("Forslaget er endret. Sammenlign på nytt.");}
  return {...copy(option.metadata),...preview,id:prefix+preview.id,scope:saved.scope,constraints:copy(option.metadata.preserve||[])};
 }
 function propose(request){
  comparison=null;
  const {text,specialist}=request;
  const performance=isScenePerformanceCommand(text),coordinated=parseSceneTeamCommand(text),dramaturgy=dialogueDramaturgyCommand(text),character=characterDynamicsCommand(text);
  if(!performance&&!coordinated&&!dramaturgy&&!character)return legacy.propose(request);
  if(specialist!=="team")return {status:"clarify",message:"Velg Filmteamet for å analysere eller justere hele scenen."};
  const {state,revision}=read(),scene=state.scene;
  if(character)return {...reviewCharacterDynamics(scene),scope:"current-scene-character-review"};
  if(dramaturgy==="review")return {...reviewDialogueDramaturgy(scene),scope:"current-scene-dialogue-review"};
  const plan=coordinated?planSceneTeam({scene,text}):performance?planScenePerformance({scene,text}):planDialogueDirection(scene);
  if(plan.status!=="plan")return plan;
  const preview=team.preview({actor,project,expectedRevision:revision,steps:plan.steps});
  const {steps,...metadata}=plan;
  return {...metadata,...preview,id:prefix+preview.id,scope:"whole-scene"};
 }
 function route(id,method){
  if(typeof id==="string"&&id.startsWith(prefix))return team[method]({actor,id:id.slice(prefix.length)});
  return legacy[method](id);
 }
 return {propose,compareAlternatives,compareCameraSequences,chooseAlternative,observe(){legacy.observe();return committing?revision:read().revision;},apply:id=>route(id,"apply"),undo:id=>route(id,"undo"),discard:id=>route(id,"discard")};
}
