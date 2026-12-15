import assert from "node:assert/strict";
import {eyePerformance,partnerGazeYaw,emotionLidMix} from "../public/filmwork-actor-eye-performance.mjs";
import {conversationExpression,conversationBeats,emotionResponse,embodiedEmotion,timedExpressionWeights} from "../public/filmwork-actor-conversation.mjs";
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

const directions=["neutral","guarded","curious","uneasy","resolved"];
const phases=["anticipate","listen","speak","react"];
for(const direction of directions)for(const phase of phases){
 const p=emotionResponse(direction,phase);
 assert.equal(p.weights.length,4);assert(p.weights.every(v=>Number.isFinite(v)&&v>=0&&v<=1));
 assert(p.gain>=0&&p.gain<=1&&Math.abs(p.delay)<=.1+1e-12);
 assert.deepEqual(p,emotionResponse(direction,phase));
}
assert.deepEqual(emotionResponse("invalid","invalid"),emotionResponse("neutral","listen"));
assert(emotionResponse("curious","listen").weights[2]>emotionResponse("guarded","listen").weights[2]);
assert(emotionResponse("uneasy","listen").weights[1]>emotionResponse("curious","listen").weights[1]);
assert(emotionResponse("resolved","speak").weights[3]>emotionResponse("curious","speak").weights[3]);
assert(emotionResponse("guarded","listen").delay>emotionResponse("curious","listen").delay);
let emotionSamples=0;
for(const da of directions)for(const db of directions){
 const project={...dialogue,scene:{A:{direction:da},B:{direction:db}}};
 for(const role of ["A","B"]){
  let last=null;
  for(let i=0;i<=360;i++){
   const t=i/60,p=conversationExpression(project,t,role);
   const baseline=conversationExpression(dialogue,t,role);
   assert.equal(p.activity,baseline.activity);assert.equal(p.attention,baseline.attention);assert.deepEqual(p.beats,baseline.beats);
   assert(p.weights.every(v=>Number.isFinite(v)&&v>=0&&v<=1));
   if(last)assert(p.weights.every((v,k)=>Math.abs(v-last[k])<.12),{da,db,role,t});
   last=p.weights;emotionSamples++;
  }
 }
}
const make=(direction)=>({...compiled,scene:{A:{direction:"neutral"},B:{direction}}});
assert(conversationExpression(make("curious"),1.5,"B").weights[2]>conversationExpression(make("guarded"),1.5,"B").weights[2]);
assert(conversationExpression(make("uneasy"),1.5,"B").weights[1]>conversationExpression(make("resolved"),1.5,"B").weights[1]);
console.log("PASS "+emotionSamples+" authored emotion states across all 25 direction pairs, preserved dialogue timing and continuous reactions");

assert.deepEqual(embodiedEmotion([],0,null),{openness:0,tension:0,concern:0,engagement:0});
assert(embodiedEmotion([1,0,0,0],1,{}).openness>0);
assert(embodiedEmotion([0,1,0,1],1,{}).tension>.9);
assert(embodiedEmotion([0,1,0,0],1,{}).concern>.6);
let coordinationSamples=0;
for(const da of directions)for(const db of directions){
 const project={...dialogue,scene:{A:{direction:da},B:{direction:db}}};
 for(const role of ["A","B"]){
  let last=null;
  for(let i=0;i<=360;i++){
   const t=i/60,p=conversationExpression(project,t,role);
   assert.deepEqual(p.embodiment,embodiedEmotion(p.weights,p.attention,p.beats));
   const eye=eyePerformance({seconds:t,role,attention:p.attention,targetYaw:.2,embodiment:p.embodiment});
   assert(Object.values(p.embodiment).every(v=>Number.isFinite(v)&&v>=0&&v<=1));
   assert(Math.abs(eye.yaw)<=.24&&Math.abs(eye.pitch)<=.13&&eye.blink>=0&&eye.blink<=1);
   if(last){for(const k of Object.keys(p.embodiment))assert(Math.abs(p.embodiment[k]-last.embodiment[k])<.13);assert(Math.abs(eye.yaw-last.eye.yaw)<.055);assert(Math.abs(eye.pitch-last.eye.pitch)<.03);}
   last={embodiment:p.embodiment,eye};coordinationSamples++;
  }
 }
}
const openEyes=eyePerformance({seconds:1,attention:.8,targetYaw:.24,embodiment:{openness:1,engagement:1}});
const worriedEyes=eyePerformance({seconds:1,attention:.8,targetYaw:.24,embodiment:{concern:1,engagement:1}});
assert(openEyes.pitch>worriedEyes.pitch&&openEyes.yaw>worriedEyes.yaw);
console.log("PASS "+coordinationSamples+" shared face and gaze states with continuous emotional coordination");

assert.deepEqual(emotionLidMix([0,0,0,0]),[0,0]);
assert(emotionLidMix([1,0,.18,0])[0]>.20);
assert(emotionLidMix([0,0,1,0])[1]>.22);
assert(emotionLidMix([0,.38,0,1])[0]>.18);
let apertureSamples=0;
for(let a=0;a<=10;a++)for(let b=0;b<=10;b++)for(let c=0;c<=10;c++)for(let d=0;d<=10;d++){
 const w=[a/10,b/10,c/10,d/10],rest=emotionLidMix(w);
 for(let j=0;j<=10;j++){
  const blink=j/10,p=emotionLidMix(w,blink);
  assert(p.every(Number.isFinite)&&p[0]>=0&&p[0]<=.30&&p[1]>=0&&p[1]<=.23);
  assert(p.every((v,k)=>Math.abs(v-rest[k]*(1-blink))<1e-12));
  assert(blink+p[0]<=1+1e-12);
  if(j===10)assert.deepEqual(p,[0,0]);
  apertureSamples++;
 }
}
console.log("PASS "+apertureSamples+" emotion and blink aperture combinations with full blink priority");


// RC25.3: compare each retimed channel with the original authored trajectory.
// The activity and speech windows remain exact; expression timing may differ.
const actSlot=(i,role,direction,gestureA,gestureB)=>({start:i*2,end:i*2+2,duration:2,role,text:"Test",speechStart:i*2+.2,speechEnd:i*2+1.6,direction,gestureA,gestureB,gestureIntensity:.9});
let muscleSamples=0,muscleSeeks=0,oldPeak=0,newPeak=0,oldEnergy=0,newEnergy=0,oldAccel=0,newAccel=0;
for(const da of directions)for(const db of directions){
 const project={scene:{A:{direction:da},B:{direction:db}},slots:[actSlot(0,"A","guarded","anger","listen"),actSlot(1,"B","curious","uncertain","calm"),actSlot(2,"A","uneasy","nervous","emphasis"),actSlot(3,"B","resolved","calm","guarded")],duration:8};
 for(const role of ["A","B"]){
  let prev=null,prevOld=null,pd=null,pod=null;
  const checkpoints=[];
  for(let i=0;i<=480;i++){
   const t=i/60,p=conversationExpression(project,t,role),o=p.muscleTiming.rawWeights;
   assert.equal(p.muscleTiming.method,"channel-timing-v1");
   assert.deepEqual(p.muscleTiming.delays.map(x=>Math.round(x*10000)),[568,304,-432,120]);
   assert(p.weights.every(x=>Number.isFinite(x)&&x>=0&&x<=1));
   assert(o.every(x=>Number.isFinite(x)&&x>=0&&x<=1));
   const s=project.slots.find(s=>t>=s.speechStart&&t<s.speechEnd);
   assert.equal(p.activity,s?(s.role===role?"speaking":"listening"):"rest");
   const d=p.weights.map((v,k)=>prev?v-prev[k]:0),od=o.map((v,k)=>prevOld?v-prevOld[k]:0);
   for(let k=0;k<4;k++){
    newPeak=Math.max(newPeak,Math.abs(d[k]));oldPeak=Math.max(oldPeak,Math.abs(od[k]));
    newEnergy+=d[k]**2;oldEnergy+=od[k]**2;
    if(pd){newAccel+=(d[k]-pd[k])**2;oldAccel+=(od[k]-pod[k])**2;}
    assert(Math.abs(p.weights[k]-o[k])<.12,"Retiming must preserve authored intent");
   }
   if(i%60===0)checkpoints.push([t,p]);
   prev=p.weights;prevOld=o;pd=d;pod=od;muscleSamples++;
  }
  for(const [t,p] of checkpoints.reverse()){
   assert.deepEqual(p,conversationExpression(project,t,role));muscleSeeks++;
  }
  const renamed={...project,slots:project.slots.map(s=>({...s,text:"Different words, same director timing."}))};
  assert.deepEqual(conversationExpression(project,3.3,role),conversationExpression(renamed,3.3,role));
 }
}
assert.equal(muscleSamples,24050);assert.equal(muscleSeeks,450);
assert(newPeak<oldPeak*.8&&newEnergy<oldEnergy*.7&&newAccel<oldAccel*.4);
for(const direction of directions){
 const empty={scene:{A:{direction},B:{direction}},slots:[],duration:2};
 const q=timedExpressionWeights(empty,.5,"A");
 assert(q.weights.every((w,k)=>Math.abs(w-q.rawWeights[k])<1e-12));
 assert.deepEqual(timedExpressionWeights(empty,NaN,"B"),timedExpressionWeights(empty,0,"B"));
}
console.log("PASS "+muscleSamples+" independent muscle timing samples and "+muscleSeeks+" reverse-order seeks",JSON.stringify({oldPeak,newPeak,oldEnergy,newEnergy,oldAccel,newAccel}));
