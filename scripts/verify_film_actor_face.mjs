import assert from "node:assert/strict";
import {faceOffsets,facialPose,FACE_NAMES} from "../public/filmwork-actor-face.mjs";
assert.equal(FACE_NAMES.length,6);
for(const p of [[0,1.74,.17,1],[.03,1.83,.16,1],[.02,1.74,.17,1]]){
 assert.equal(faceOffsets(...p).length,6);
 assert(faceOffsets(...p).flat().every(Number.isFinite));
}
assert(faceOffsets(0,1.73,.17,1)[0][1]<0);
assert(faceOffsets(0,1.75,.17,1)[0][1]>0);
assert(faceOffsets(0,1.73,-.02,1).flat().every(x=>x===0));
assert(faceOffsets(0,1.73,.17,0).flat().every(x=>x===0));
assert(faceOffsets(.034,1.834,.17,1)[3][1]>0);
for(const line of ["who","wait","leave"]){
 for(let t=0;t<=6;t+=.025){const p=facialPose("curious",line,t);assert(p.every(v=>v>=0&&v<=1));}
 assert(facialPose("neutral",line,.3)[0]>0);
 assert.deepEqual(facialPose("neutral",line,6),[0,0,0,0,0,0]);
 assert.deepEqual(facialPose("neutral",line,.3,false),[0,0,0,0,0,0]);
}
assert.deepEqual(facialPose("unknown","unknown",NaN),[0,0,0,0,0,0]);
console.log("PASS six experimental face channels, timing, bounds and neutral reset");

assert(facialPose("neutral","none",2.12,true)[5]>.99);
assert.equal(facialPose("neutral","none",2.12,false)[5],0);
assert(faceOffsets(.034,1.816,.17,1)[5][1]<0);
