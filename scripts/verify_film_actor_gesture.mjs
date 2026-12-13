import assert from "node:assert/strict";
import {GESTURES,gesturePose,applyGesture,restoreGesture} from "../public/filmwork-actor-gesture.mjs";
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
