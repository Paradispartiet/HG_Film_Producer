import assert from "node:assert/strict";
import {CAMERA_MODES,LENSES,normalizeCamera,cameraPlan,cameraFov} from "../public/filmwork-director-camera.mjs";
const anchor={A:{x:-.65,z:0},B:{x:.65,z:0}},movement={A:{x:-1,z:-.8},B:{x:1,z:.3}};
const base={camera:"A",cameraAnchor:anchor,movement,cameraProgress:.5};
for(const mode of CAMERA_MODES){
 const f={...base,cameraSetup:{mode:mode.id,lens:50}},p=cameraPlan(f);
 assert(p.position.every(Number.isFinite)&&p.target.every(Number.isFinite));
 assert(p.position[0]>=-1.35&&p.position[0]<=1.35&&p.position[2]>p.target[2]);
 assert.deepEqual(cameraPlan(f),p);
}
assert.equal(LENSES.length,6);assert(cameraFov(24)>cameraFov(85));
const plan=(mode,t,more={})=>cameraPlan({...base,cameraProgress:t,cameraSetup:{mode,angle:0,distance:2,lens:50,...more}});
assert.deepEqual(plan("locked",0).position,plan("locked",1).position);
assert.notDeepEqual(plan("pan",0).target,plan("pan",1).target);
assert.deepEqual(plan("pan",0).position,plan("pan",1).position);
assert(plan("push",1).position[2]<plan("push",0).position[2]);
assert(plan("pull",1).position[2]>plan("pull",0).position[2]);
assert.notDeepEqual(plan("truck",0).position,plan("truck",1).position);
assert.notDeepEqual(plan("arc",0).position,plan("arc",1).position);
assert.deepEqual(plan("manual",.5,{x:.1,y:1.5,z:3}).position,[.1,1.5,3]);
assert.equal(normalizeCamera({lens:999,angle:999},"A").lens,50);
assert.equal(normalizeCamera({angle:999},"A").angle,35);
assert.equal(normalizeCamera({look:"noir",aperture:2},"A").look,"noir");assert.equal(normalizeCamera({look:"noir",aperture:2},"A").aperture,1);
console.log("PASS eight camera modes, six focal lengths, deterministic paths and safe bounds");
