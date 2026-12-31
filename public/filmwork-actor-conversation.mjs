// Absolute-timeline facial acting. No mutable frame state or random numbers.
import {expressionWeights,directedExpression} from "./filmwork-actor-expression-data.mjs";
const cap=x=>Math.max(0,Math.min(1,Number.isFinite(x)?x:0));
const smooth=x=>{x=cap(x);return x*x*(3-2*x);};
const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const gestureMap=Object.freeze({anger:["anger",.7],nervous:["fear",.45],uncertain:["sadness",.28],listen:["focus",.22],guarded:["focus",.4],emphasis:["focus",.3],calm:["smile",.22]});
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
  const pulse=smooth((local-.2)/.4)*smooth((slot.duration-local)/.5);
  result=blend(result,expressionWeights("focus",.24),pulse*.3);
 }else if(talking){
  result=blend(result,expressionWeights("focus",.2),envelope*.1);
 }
 return result.map(cap);
}
export function conversationExpression(compiled,seconds,role){
 const scene=compiled.scene,slots=compiled.slots,actor=role==="B"?"B":"A";
 const t=Math.max(0,Math.min(compiled.duration,Number.isFinite(seconds)?seconds:0));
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
 const speaking=current?.text?.trim()&&t>=(current.speechStart??current.start)&&t<(current.speechEnd??current.end)?current.role:null;
 return {weights:weights.map(cap),activity:speaking===actor?"speaking":speaking?"listening":"rest",method:"timeline-expression-v1"};
}
