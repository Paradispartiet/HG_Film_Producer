import assert from "node:assert/strict";
import {GESTURES,gesturePose,microPerformance,headAccent,applyGesture,restoreGesture} from "../public/filmwork-actor-gesture.mjs";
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
