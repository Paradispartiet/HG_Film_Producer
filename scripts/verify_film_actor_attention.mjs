import assert from "node:assert/strict";
import {eyePerformance,partnerGazeYaw} from "../public/filmwork-actor-eye-performance.mjs";
import {conversationExpression,conversationBeats} from "../public/filmwork-actor-conversation.mjs";
const a=[0,0,0];
assert.equal(partnerGazeYaw(a,0,[0,0,2]),0);
assert.equal(partnerGazeYaw(a,0,[2,0,2]),.24);
assert.equal(partnerGazeYaw(a,0,[-2,0,2]),-.24);
assert.equal(partnerGazeYaw(a,0,[0,0,-2]),0);
assert.equal(partnerGazeYaw(a,Math.PI/2,[2,0,0]),0);
assert.equal(partnerGazeYaw(a,0,null),0);
assert.equal(partnerGazeYaw(a,0,a),0);
assert.equal(partnerGazeYaw(a,NaN,[2,0,2]),0);
const scene={A:{direction:"neutral"},B:{direction:"neutral"}};
const slot={start:0,end:3,duration:3,role:"A",text:"Vent litt.",speechStart:.4,speechEnd:2.4,direction:"inherit"};
const compiled={scene,slots:[slot],duration:3};
const pose=(t,role)=>conversationExpression(compiled,t,role);
assert.equal(pose(.4,"B").attention,0);
assert(pose(1,"B").attention>pose(1,"A").attention);
assert(pose(1,"B").weights.some(w=>w>0));
assert.equal(pose(2.8,"B").attention,0);
assert.equal(pose(0,"A").activity,"rest");
assert.equal(pose(1,"A").activity,"speaking");
assert.equal(pose(1,"B").activity,"listening");
let sampled=0;
for(const id of ["actor-01","actor-02","actor-03"])for(const role of ["A","B"]){
 let previous=null;const peaks=[];
 for(let i=0;i<=1440;i++){
  const seconds=i/60,attention=.8,options={seconds,role,id,attention,targetYaw:.22};
  const p=eyePerformance(options);
  assert.deepEqual(p,eyePerformance(options));
  assert(Math.abs(p.yaw)<=.24&&Math.abs(p.pitch)<=.13&&p.blink>=0&&p.blink<=1);
  if(previous){assert(Math.abs(p.yaw-previous.yaw)<.03);assert(Math.abs(p.pitch-previous.pitch)<.03);assert(Math.abs(p.blink-previous.blink)<.36);}
  if(p.blink>.95&&(!previous||previous.blink<=.95))peaks.push(seconds);
  previous=p;sampled++;
 }
 assert(peaks.length>=4&&peaks.length<=10,{id,role,peaks});
 assert(new Set(peaks.slice(1).map((p,i)=>Math.round((p-peaks[i])*10))).size>1,{id,role,peaks});
}
for(let i=0;i<=180;i++){
 const t=i/60;
 for(const role of ["A","B"]){
  const p=pose(t,role);assert(p.attention>=0&&p.attention<=1);assert(p.weights.every(v=>v>=0&&v<=1));
  if(i)assert(Math.abs(p.attention-pose((i-1)/60,role).attention)<.09);
 }
}
assert.deepEqual(eyePerformance({seconds:4,animate:false,attention:1,targetYaw:.24}),{yaw:0,pitch:0,blink:0});
assert(eyePerformance({seconds:1.54,role:"A",id:"actor-02"}).blink>.99);
assert(eyePerformance({seconds:1.54,role:"B",id:"actor-02"}).blink<.01);
assert(eyePerformance({seconds:1,attention:1,targetYaw:.24}).yaw>eyePerformance({seconds:1,attention:0,targetYaw:.24}).yaw);
console.log("PASS "+sampled+" deterministic eye samples, actor-specific blinks, partner geometry and bounded dialogue attention");

const second={...slot,start:3,end:6,duration:3,role:"B",speechStart:3.25,speechEnd:5.6,text:"Jeg kommer."};
const dialogue={scene,slots:[slot,second],duration:6};
assert.equal(conversationBeats(dialogue.slots,0,"A").anticipate,0);
assert(conversationBeats(dialogue.slots,.3,"A").anticipate>.5);
assert.equal(conversationBeats(dialogue.slots,.3,"B").anticipate,0);
assert.equal(conversationBeats(dialogue.slots,1,"B").react,0);
assert(conversationBeats(dialogue.slots,2.6,"B").react>.9);
assert(conversationBeats(dialogue.slots,3.2,"B").anticipate>.8);
assert.equal(conversationBeats(dialogue.slots,5.8,"B").react,0);
assert.deepEqual(conversationBeats([{...slot,text:" "}],2.6,"B"),{anticipate:0,react:0});
assert.deepEqual(conversationBeats(dialogue.slots,NaN,"A"),{anticipate:0,react:0});
let beatSamples=0;
for(const role of ["A","B"]){
 let previous=null;
 for(let i=0;i<=720;i++){
  const t=i/120,p=conversationExpression(dialogue,t,role);
  assert.deepEqual(p,conversationExpression(dialogue,t,role));
  for(const key of ["anticipate","react"]){
   assert(p.beats[key]>=0&&p.beats[key]<=1);
   if(previous)assert(Math.abs(p.beats[key]-previous.beats[key])<.075);
  }
  const s=dialogue.slots.find(s=>t>=s.speechStart&&t<s.speechEnd);
  assert.equal(p.activity,s?(s.role===role?"speaking":"listening"):"rest");
  assert(p.weights.every(v=>Number.isFinite(v)&&v>=0&&v<=1));
  previous=p;beatSamples++;
 }
}
console.log("PASS "+beatSamples+" dialogue anticipation and reaction timeline samples without altering speech windows");
