// Absolute-timeline facial acting. No mutable frame state or random numbers.
import {expressionWeights,directedExpression} from "./filmwork-actor-expression-data.mjs";
const cap=x=>Math.max(0,Math.min(1,Number.isFinite(x)?x:0));
const smooth=x=>{x=cap(x);return x*x*(3-2*x);};
const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const gestureMap=Object.freeze({anger:["anger",.7],nervous:["fear",.45],uncertain:["sadness",.28],listen:["focus",.22],guarded:["focus",.4],emphasis:["focus",.3],calm:["smile",.22]});
// Director-authored temperament, not sentiment inference from the dialogue.
// Each row specifies distinct anticipation, listening, speech and acknowledgment targets.
const EMOTION_PROFILES=Object.freeze({
 neutral:{anticipate:["focus",.28],listen:["focus",.36],speak:["focus",.20],react:["focus",.40],delay:.0,gain:.42},
 guarded:{anticipate:["focus",.52],listen:["focus",.66],speak:["focus",.48],react:["focus",.62],delay:.10,gain:.30},
 curious:{anticipate:["surprise",.46],listen:["surprise",.64],speak:["surprise",.35],react:["smile",.22],delay:-.07,gain:.54},
 uneasy:{anticipate:["fear",.62],listen:["fear",.72],speak:["fear",.45],react:["sadness",.48],delay:.04,gain:.48},
 resolved:{anticipate:["focus",.62],listen:["focus",.52],speak:["focus",.72],react:["smile",.19],delay:-.02,gain:.34}
});
export function emotionResponse(direction,phase){
 const p=Object.hasOwn(EMOTION_PROFILES,direction)?EMOTION_PROFILES[direction]:EMOTION_PROFILES.neutral;
 const spec=["anticipate","listen","speak","react"].includes(phase)?p[phase]:p.listen;
 return {weights:expressionWeights(...spec),delay:p.delay,gain:p.gain};
}
function weightsForSlot(slot,scene,role,t){
 const direction=slot?.role===role&&slot.direction!=="inherit"?slot.direction:scene[role].direction;
 const base=expressionWeights(...directedExpression(direction));
 if(!slot)return base;
 const local=Math.max(0,Math.min(slot.duration,t-slot.start)),fade=Math.min(.4,slot.duration/3);
 const envelope=smooth(local/fade)*smooth((slot.duration-local)/fade);
 const talking=Boolean(slot.text?.trim())&&slot.role===role;
 const listening=Boolean(slot.text?.trim())&&slot.role!==role;
 const cue=slot["gesture"+role],spec=Object.hasOwn(gestureMap,cue)?gestureMap[cue]:null;
 let result=base;
 if(spec)result=blend(result,expressionWeights(...spec),cap(slot.gestureIntensity)*envelope);
 else if(listening){
  // Delayed, small response to the other role. No interpretation of text.
  const speechStart=slot.speechStart??slot.start,speechEnd=slot.speechEnd??slot.end;
  const response=emotionResponse(direction,"listen"),delay=Math.max(.08,(role==="A"?.22:.34)+response.delay);
  const pulse=smooth((t-speechStart-delay)/.35)*smooth((speechEnd+.14-t)/.48);
  result=blend(result,response.weights,pulse*response.gain);
 }else if(talking){
  result=blend(result,emotionResponse(direction,"speak").weights,envelope*.14);
 }
 return result.map(cap);
}
// Anticipation belongs to the upcoming speaker, while a listener's delayed
// response may carry over a cut. Neither changes speech or mouth timing.
export function conversationBeats(slots,t,actor){
 let anticipate=0,react=0;
 if(!Number.isFinite(t))return {anticipate,react};
 for(const slot of slots){
  if(!slot.text?.trim())continue;
  const start=slot.speechStart??slot.start,end=slot.speechEnd??slot.end;
  if(!Number.isFinite(start)||!Number.isFinite(end)||end<=start)continue;
  if(slot.role===actor){
   const lead=actor==="A"?.32:.42;
   const pulse=smooth((t-start+lead)/lead)*smooth((start+.20-t)/.20);
   anticipate=Math.max(anticipate,pulse);
  }else{
   const delay=actor==="A"?.12:.20;
   const at=end+delay;
   const pulse=smooth((t-at+.30)/.30)*smooth((at+.52-t)/.52);
   react=Math.max(react,pulse);
  }
 }
 return {anticipate:cap(anticipate),react:cap(react)};
}
// Shared performance signal follows the already blended face, rather than
// switching posture abruptly when a shot's direction changes.
export function embodiedEmotion(weights,attention,beats){
 const [smile,drop,lift,knit]=Array.from({length:4},(_,i)=>cap(weights?.[i]));
 const focus=cap(attention),anticipate=cap(beats?.anticipate),react=cap(beats?.react);
 return {openness:cap(smile*.65+lift*.60),tension:cap(knit*.68+drop*.58),concern:cap(drop*.72+lift*.28),engagement:cap(focus*.70+anticipate*.16+react*.20)};
}
function authoredWeights(compiled,t,actor){
 const scene=compiled.scene,slots=compiled.slots;
 const index=slots.findIndex(s=>t>=s.start&&t<s.end);
 const current=index<0?null:slots[index];
 let weights=weightsForSlot(current,scene,actor,t);
 // Blend across either side of a cut, using only absolute timeline coordinates.
 const span=.25;
 const boundaries=[...(index<0?[slots.at(-1)?.end]:[current.start,current.end])].filter(x=>Number.isFinite(x)&&x>0);
 for(const boundary of boundaries){
  if(Math.abs(t-boundary)>=span)continue;
  const left=slots.find(s=>s.end===boundary),right=slots.find(s=>s.start===boundary);
  weights=blend(weightsForSlot(left,scene,actor,boundary),weightsForSlot(right,scene,actor,boundary),smooth((t-boundary+span)/(2*span)));
  // Preserve small per-shot reactions away from the exact transition.
  const edge=smooth(Math.abs(t-boundary)/span);
  weights=blend(weights,weightsForSlot(current,scene,actor,t),edge);
  break;
 }
 const beats=conversationBeats(slots,t,actor);
 // Keep the authored expression dominant. A response is not inferred from
 // text sentiment: these are timing-based performance cues only.
 const temperament=scene[actor].direction;
 weights=blend(weights,emotionResponse(temperament,"anticipate").weights,beats.anticipate*.15);
 weights=blend(weights,emotionResponse(temperament,"react").weights,beats.react*.24);
 return weights.map(cap);
}

// RC25.3: separate response times for the mouth corners and brows.
// Seven nonnegative taps, normalized per channel, preserve authored bounds.
// Earlier samples give follow-through, later samples permit subtle authored
// anticipation. No accumulated playback state, text inference or audio retiming.
const MUSCLE_OFFSETS=Object.freeze([-.24,-.16,-.08,0,.08,.16,.24]);
const MUSCLE_KERNELS=Object.freeze([
 [.06,.18,.34,.28,.11,.03,0],
 [.03,.13,.29,.34,.16,.05,0],
 [0,.04,.14,.30,.32,.16,.04],
 [.02,.10,.24,.37,.20,.06,.01]
].map(a=>Object.freeze(a)));
const MUSCLE_DELAYS=Object.freeze(MUSCLE_KERNELS.map(k=>-k.reduce((sum,w,i)=>sum+w*MUSCLE_OFFSETS[i],0)));
export function timedExpressionWeights(compiled,seconds,role){
 const actor=role==="B"?"B":"A",at=x=>Math.max(0,Math.min(compiled.duration,x)),t=at(Number.isFinite(seconds)?seconds:0);
 const samples=MUSCLE_OFFSETS.map(offset=>authoredWeights(compiled,at(t+offset),actor));
 const weights=MUSCLE_KERNELS.map((kernel,k)=>cap(kernel.reduce((sum,w,i)=>sum+w*samples[i][k],0)));
 return {weights,rawWeights:samples[3],delays:MUSCLE_DELAYS.slice(),method:"channel-timing-v1"};
}
export function conversationExpression(compiled,seconds,role){
 const slots=compiled.slots,actor=role==="B"?"B":"A";
 const t=Math.max(0,Math.min(compiled.duration,Number.isFinite(seconds)?seconds:0));
 const current=slots.find(s=>t>=s.start&&t<s.end);
 const speaking=current?.text?.trim()&&t>=(current.speechStart??current.start)&&t<(current.speechEnd??current.end)?current.role:null;
 const attention=slots.reduce((value,slot)=>{
  if(!slot.text?.trim())return value;
  const start=slot.speechStart??slot.start,end=slot.speechEnd??slot.end;
  const listener=slot.role!==actor,delay=listener?(actor==="A"?.16:.24):0;
  const pulse=smooth((t-start-delay)/.32)*smooth((end+.20-t)/.38);
  return Math.max(value,pulse*(listener?.92:.62));
 },0);
 const beats=conversationBeats(slots,t,actor),timing=timedExpressionWeights(compiled,t,actor),weights=timing.weights;
 return {weights,attention:cap(attention),beats,embodiment:embodiedEmotion(weights,attention,beats),activity:speaking===actor?"speaking":speaking?"listening":"rest",method:"timeline-expression-v1",muscleTiming:{method:timing.method,rawWeights:timing.rawWeights,delays:timing.delays}};
}
