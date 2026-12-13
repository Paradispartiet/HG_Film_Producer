// Fixed six-second film take. Browser speech is optional and boundary cues are approximate.
import {compileVisemes,visemeAt} from "./filmwork-actor-viseme-data.mjs";
import {speechSchedule} from "./filmwork-dialogue-prosody.mjs";
import {configureUtterance} from "./filmwork-voice-profiles.mjs";
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function dialogueSlots(a,b,pair){return pair?[{...a,role:"A",start:0,end:2.7},{...b,role:"B",start:3,end:5.65}]:[{...a,role:"A",start:0,end:6}];}
export function listeningPose(role,speaking,seconds){
 if(!speaking||speaking===role||!Number.isFinite(seconds))return {turn:0,nod:0,tilt:0};
 const t=Math.max(0,seconds),pulse=Math.sin(Math.PI*clamp((t%3-.3)/1.4,0,1));
 return {turn:role==="A"?.17:-.17,nod:.055*pulse,tilt:role==="A"?.025:-.025};
}
export function speechMouth(state,role,t){
 if(!state||!state.enabled)return null;
 if(state.role===role&&state.phase==="error")return null;
 if(state.role!==role||state.phase!=="speaking")return 0;
 const elapsed=Math.max(0,t-(state.boundaryAt??state.startedAt??t));
 // Word-event envelope, not phoneme alignment or recorded-audio analysis.
 return clamp((.24+.32*Math.abs(Math.sin(elapsed*17)))*Math.max(.2,1-elapsed*.35),0,.75);
}
export function speechViseme(state,role,t){
 if(!state?.enabled)return null;
 if(state.role===role&&state.phase==="error")return null;
 if(state.role!==role||state.phase!=="speaking")return {id:"rest",jaw:0,weights:[0,0,0],source:"browser-word-estimate"};
 const word=state.wordCue;if(!word||!Number.isFinite(t))return null;
 const elapsed=Math.max(0,t-word.at),v=visemeAt(word.track,elapsed);
 return {...v,source:"browser-word-estimate"};
}
export function createDialogueVoice({synth,makeUtterance,onStatus=()=>{}}){
 let slots=[],active=null,used=new Set(),now=0,enabled=false,generation=0;
 let state={enabled:false,role:null,phase:"idle"};
 function cancel(){generation++;const old=active;active=null;if(old)try{synth.cancel();}catch{}}
 function stop(){cancel();enabled=false;slots=[];used.clear();state={enabled:false,role:null,phase:"idle"};}
 function begin(next,at=0){stop();slots=speechSchedule(next,at);enabled=true;state={enabled:true,role:null,phase:"idle"};advance(at);}
 function advance(seconds){
  if(!enabled||!Number.isFinite(seconds))return;
  now=seconds;
  const slot=slots.find(s=>now>=s.start&&now<s.end);
  if(active&&active.slot!==slot){cancel();state={enabled:true,role:null,phase:"idle"};}
  if(!slot){state={enabled:true,role:null,phase:"idle"};return;}
  if(used.has(slot.id??slot))return;
  used.add(slot.id??slot);
  const token=++generation;
  try{
   const u=makeUtterance(slot.text),selection=configureUtterance(u,synth.getVoices?.()||[],slot);
   active={slot,u};state={enabled:true,role:slot.role,phase:"pending"};
   const valid=()=>token===generation&&active?.u===u;
   u.onstart=()=>{if(valid()){state={enabled:true,role:slot.role,phase:"speaking",startedAt:now};onStatus("Tale · "+slot.role+(selection.missing?" · valgt stemme utilgjengelig, bruker reserve":""));}};
   u.onboundary=e=>{if(valid()&&state.phase==="speaking"){
    state={...state,boundaryAt:now,wordCue:null};
    if(e?.name&&e.name!=="word")return;
    const index=e?.charIndex;
    if(!Number.isInteger(index)||index<0||index>=slot.text.length)return;
    const word=slot.text.slice(index).match(/^\S+/u)?.[0];if(!word)return;
    const previous=active.lastWordAt,observed=Number.isFinite(previous)?now-previous:NaN;
    const estimate=clamp(word.length*.075/(slot.rate||1),.18,1.1),duration=Number.isFinite(observed)&&observed>.08&&observed<1.5?clamp(.65*estimate+.35*observed,.16,1.1):estimate;
    active.lastWordAt=now;state={...state,wordCue:{at:now,index,track:compileVisemes(word,duration)}};
   }};
   u.onend=()=>{if(valid()){active=null;state={enabled:true,role:slot.role,phase:"ended"};}};
   u.onerror=()=>{if(valid()){active=null;state={enabled:true,role:slot.role,phase:"error"};onStatus("Stemme utilgjengelig · teksting fortsetter");}};
   synth.speak(u);
  }catch{active=null;state={enabled:true,role:slot.role,phase:"error"};onStatus("Stemme utilgjengelig · teksting fortsetter");}
 }
 return {begin,advance,stop,state:()=>({...state})};
}
