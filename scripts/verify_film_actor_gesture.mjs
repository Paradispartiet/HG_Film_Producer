import assert from "node:assert/strict";
import {GESTURES,gesturePose,microPerformance,headAccent,shoulderFollow,dialogueBody,emotionBody,applyGesture,restoreGesture} from "../public/filmwork-actor-gesture.mjs";
const cue=id=>({id,local:1.2,duration:4,intensity:.8});
for(const g of GESTURES){
 const p=gesturePose(cue(g.id));
 if(g.id==="none")assert.equal(Object.keys(p).length,0);else assert(Object.keys(p).length>0);
 for(const a of Object.values(p))assert(a.length===3&&a.every(v=>Number.isFinite(v)&&Math.abs(v)<1));
 assert.deepEqual(gesturePose({...cue(g.id),local:0}),{});
 assert.deepEqual(gesturePose({...cue(g.id),local:4}),{});
 assert.deepEqual(gesturePose({...cue(g.id),intensity:0}),{});
}
assert.deepEqual(gesturePose(cue("emphasis"),"walk"),{spine_02:gesturePose(cue("emphasis")).spine_02});
assert.notDeepEqual(gesturePose(cue("anger")),gesturePose(cue("nervous")));
class Q{constructor(v=0){this.v=v;}clone(){return new Q(this.v);}copy(q){this.v=q.v;return this;}setFromEuler(e){this.v=e.x+e.y+e.z;return this;}multiply(q){this.v+=q.v;return this;}normalize(){return this;}}
const bone={name:"spine_02",quaternion:new Q(.2),rotation:{clone:()=>({set(x,y,z){return {x,y,z};}})}};
const rig={skeleton:{bones:[bone]}};
assert.equal(applyGesture(rig,cue("listen"),"hold").joints,1);const moved=bone.quaternion.v;assert(moved!==.2);
applyGesture(rig,cue("listen"),"hold");assert.equal(bone.quaternion.v,moved);
restoreGesture(rig);assert.equal(bone.quaternion.v,.2);
console.log("PASS eight gesture modes, envelopes, locomotion masking and additive restore");

let samples=0;
for(const id of ["actor-02","actor-03"])for(const role of ["A","B"]){
 let previous=null;
 for(let i=0;i<=840;i++){
  const opts={seconds:i/60,id,role,attention:.8,direction:"guarded"};
  const p=microPerformance(opts);
  assert.deepEqual(p,microPerformance(opts));
  assert.equal(Object.keys(p).length,5);
  for(const [name,v] of Object.entries(p)){
   assert(!/head|hand|leg|pelvis|Root/.test(name));
   assert(v.every(x=>Number.isFinite(x)&&Math.abs(x)<=.025));
   if(previous)assert(v.every((x,k)=>Math.abs(x-previous[name][k])<.002));
  }
  previous=p;samples++;
 }
}
for(const motion of ["walk","run","wave"])assert.deepEqual(microPerformance({seconds:2,motion}),{});
assert.deepEqual(microPerformance({seconds:2,animate:false}),{});
assert.deepEqual(microPerformance({seconds:NaN}),{});
assert.notDeepEqual(microPerformance({seconds:1,role:"A"}),microPerformance({seconds:1,role:"B"}));
const opts={seconds:1.2,role:"A",attention:.8};
const mixed=applyGesture(rig,cue("listen"),"hold",opts);
assert.equal(mixed.joints,1);assert.equal(Object.keys(mixed.microPerformance).length,5);
const combined=bone.quaternion.v;
applyGesture(rig,cue("listen"),"hold",opts);assert.equal(bone.quaternion.v,combined);
restoreGesture(rig);assert.equal(bone.quaternion.v,.2);
console.log("PASS "+samples+" individual micro-acting samples, gait isolation, bounds and pose restoration");

let transitionSamples=0;
for(const id of ["actor-02","actor-03"])for(const role of ["A","B"])for(const motion of ["walk","run","wave"]){
 const opts={seconds:1.37,id,role,attention:.85,animate:true};
 const idle=microPerformance(opts),head=headAccent(opts);
 assert.deepEqual(microPerformance({...opts,motion,motionBlend:0}),idle);
 assert.deepEqual(headAccent({...opts,motion,motionBlend:0}),head);
 let previous={...idle,...head};
 for(let i=0;i<=100;i++){
  const motionBlend=i/100,params={...opts,motion,motionBlend};
  const p={...microPerformance(params),...headAccent(params)};
  assert.deepEqual(p,{...microPerformance(params),...headAccent(params)});
  for(const name of Object.keys(previous)){
   const v=p[name]||[0,0,0];
   assert(v.every((x,k)=>Number.isFinite(x)&&Math.abs(x-previous[name][k])<.001));
  }
  previous=p;transitionSamples++;
 }
 assert.deepEqual(microPerformance({...opts,motion,motionBlend:1}),{});
 assert.deepEqual(headAccent({...opts,motion,motionBlend:1}),{});
}
let accents=0;
for(const id of ["actor-02","actor-03"])for(const role of ["A","B"]){
 let prev=null;
 for(let i=0;i<=840;i++){
  const t=i/60,attention=Math.sin(Math.PI*t/14)**2,opts={seconds:t,id,role,attention};
  const a=headAccent(opts).head||[0,0,0];
  assert(a.every(v=>Number.isFinite(v)&&Math.abs(v)<=.0271));
  if(prev)assert(a.every((v,k)=>Math.abs(v-prev[k])<.002));
  prev=a;accents++;
 }
}
assert.deepEqual(headAccent({seconds:2,attention:0}),{});
assert.deepEqual(headAccent({seconds:2,attention:1,animate:false}),{});
console.log("PASS "+transitionSamples+" locomotion transition samples and "+accents+" conversation head accent samples");

let shoulderSamples=0;
for(const g of GESTURES){
 let prev={};
 for(let i=0;i<=240;i++){
  const p=gesturePose({...cue(g.id),local:i/60}),s=shoulderFollow(p);
  assert.deepEqual(s,shoulderFollow(p));
  for(const name of ["clavicle_l","clavicle_r"]){
   const v=s[name]||[0,0,0],before=prev[name]||[0,0,0];
   assert(v.every((x,k)=>Number.isFinite(x)&&Math.abs(x)<=[.065,.04,.075][k]));
   assert(v.every((x,k)=>Math.abs(x-before[k])<.012));
   if(s[name])assert(p[name.replace("clavicle","upperarm")]);
  }
  prev=s;shoulderSamples++;
 }
}
assert.deepEqual(shoulderFollow({upperarm_r:[NaN,0,0]}),{});
assert.deepEqual(shoulderFollow(gesturePose(cue("emphasis")),"walk"),{});
assert.deepEqual(shoulderFollow({upperarm_r:[0,0,0]}),{});
assert(shoulderFollow(gesturePose(cue("emphasis"))).clavicle_r);
assert(!shoulderFollow(gesturePose(cue("emphasis"))).clavicle_l);
const shoulderBone={...bone,name:"clavicle_r",quaternion:new Q(.32)};
const shoulderRig={skeleton:{bones:[shoulderBone]}};
const applied=applyGesture(shoulderRig,cue("emphasis"),"hold");
assert.equal(applied.joints,1);assert(applied.shoulderFollow.clavicle_r);
const shoulderValue=shoulderBone.quaternion.v;
assert.notEqual(shoulderValue,.32);
applyGesture(shoulderRig,cue("emphasis"),"hold");assert.equal(shoulderBone.quaternion.v,shoulderValue);
restoreGesture(shoulderRig);assert.equal(shoulderBone.quaternion.v,.32);
console.log("PASS "+shoulderSamples+" coordinated shoulder gesture samples and exact pose restoration");

let dialogueSamples=0;
for(let i=0;i<=20;i++)for(let j=0;j<=20;j++)for(const motion of ["hold","walk","run","wave"]){
 const beats={anticipate:i/20,react:j/20},p=dialogueBody({beats,motion,motionBlend:.5});
 assert.deepEqual(p,dialogueBody({beats,motion,motionBlend:.5}));
 for(const [name,v] of Object.entries(p)){
  assert(["spine_02","spine_03","head"].includes(name));
  assert(v.every(x=>Number.isFinite(x)&&Math.abs(x)<=.035+1e-12));
 }
 assert.deepEqual(dialogueBody({beats,motion,animate:false}),{});
 if(motion!=="hold")assert.deepEqual(dialogueBody({beats,motion,motionBlend:1}),{});
 dialogueSamples++;
}
const dialogueOpts={seconds:1.2,attention:.8,beats:{anticipate:.8,react:.4}};
const dialogueApplied=applyGesture(rig,cue("listen"),"hold",dialogueOpts);
assert(dialogueApplied.dialogueBody.spine_02[0]>0);
const dialogueValue=bone.quaternion.v;
applyGesture(rig,cue("listen"),"hold",dialogueOpts);assert.equal(bone.quaternion.v,dialogueValue);
restoreGesture(rig);assert.equal(bone.quaternion.v,.2);
console.log("PASS "+dialogueSamples+" dialogue body states, locomotion isolation and pose restoration");

let embodimentSamples=0;
for(let o=0;o<=10;o++)for(let t=0;t<=10;t++)for(let c=0;c<=10;c++)for(const motion of ["hold","walk","run","wave"]){
 const embodiment={openness:o/10,tension:t/10,concern:c/10,engagement:.8};
 const p=emotionBody({embodiment,motion,motionBlend:.5});
 assert.deepEqual(p,emotionBody({embodiment,motion,motionBlend:.5}));
 assert(Object.values(p).flat().every(v=>Number.isFinite(v)&&Math.abs(v)<=.024+1e-12));
 assert.deepEqual(emotionBody({embodiment,motion,animate:false}),{});
 if(motion!=="hold")assert.deepEqual(emotionBody({embodiment,motion,motionBlend:1}),{});
 embodimentSamples++;
}
const openBody=emotionBody({embodiment:{openness:1,tension:0,concern:0,engagement:1}});
const tenseBody=emotionBody({embodiment:{openness:0,tension:1,concern:1,engagement:1}});
assert(openBody.spine_02[0]>0&&tenseBody.spine_02[0]<0);
assert(openBody.head[0]<0&&tenseBody.head[0]>0);
assert(tenseBody.clavicle_l[2]<0&&tenseBody.clavicle_r[2]>0);
assert.deepEqual(emotionBody({embodiment:{openness:1,engagement:0}}),{});
const emotionOpts={...dialogueOpts,embodiment:{openness:.7,tension:.2,concern:.3,engagement:.8}};
const embodied=applyGesture(rig,cue("listen"),"hold",emotionOpts);
assert.deepEqual(embodied.emotionBody,emotionBody(emotionOpts));
const embodiedValue=bone.quaternion.v;
applyGesture(rig,cue("listen"),"hold",emotionOpts);assert.equal(bone.quaternion.v,embodiedValue);
restoreGesture(rig);assert.equal(bone.quaternion.v,.2);
console.log("PASS "+embodimentSamples+" emotional posture configurations, locomotion isolation and exact pose restoration");
