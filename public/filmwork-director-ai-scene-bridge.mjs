// Active-scene integration of the verified AHA AI modules, pinned to 637a0015.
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
 let revision=0,signature=null,committing=false;
 const read=()=>{const scene=copy(getScene()),next=JSON.stringify(scene);if(signature!==null&&signature!==next)revision++;signature=next;return {state:{scene},revision};};
 const write=(_context,expected,state)=>{
  if(read().revision!==expected)return false;
  const normalized=normalizeScene(copy(state.scene));
  if(JSON.stringify(normalized)!==JSON.stringify(state.scene))throw Error("Forslaget ligger utenfor FilmWorks scenemodell.");
  committing=true;
  try{setScene(copy(normalized));signature=JSON.stringify(normalized);revision++;return true;}finally{committing=false;}
 };
 const team=teamFactory({read,write,copy,actions,authorize:(a,key,c)=>a===actor&&c.world==="film"&&c.project===project&&(key==="film:team"||keys.includes(key))});
 function propose(request){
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
 return {propose,observe(){legacy.observe();return committing?revision:read().revision;},apply:id=>route(id,"apply"),undo:id=>route(id,"undo"),discard:id=>route(id,"discard")};
}
