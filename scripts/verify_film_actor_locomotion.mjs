import assert from "node:assert/strict";
import {travelProfile,turnToward,gaitPose,soleCorrection} from "../public/filmwork-actor-locomotion-data.mjs";
for(const duration of [.3,.6,1,2,5]){
 let previous=0;
 for(let i=0;i<=100;i++){const p=travelProfile(duration*i/100,duration,1.1);assert(p.progress>=previous-1e-10&&p.progress<=1&&p.weight>=0&&p.weight<=1&&p.speed>=0);previous=p.progress;}
 assert.equal(travelProfile(0,duration,1.1).speed,0);assert.equal(travelProfile(duration,duration,1.1).speed,0);assert(Math.abs(travelProfile(duration,duration,1.1).progress-1)<1e-10);assert(Math.abs(travelProfile(duration/2,duration,1.1).progress-.5)<1e-10);
}
assert(Math.abs(turnToward(Math.PI-.1,-Math.PI+.1,.5)-Math.PI)<1e-10);
assert.equal(soleCorrection(-.05),.05);assert.equal(soleCorrection(.3),-.16);assert.equal(soleCorrection(NaN),0);
for(const motion of ["walk","run","wave"]){const a=gaitPose({motion,phase:.7,blend:1}),b=gaitPose({motion,phase:.7,blend:0});assert(Object.keys(a).length>0);assert(Object.values(b).flat().every(v=>v===0));assert.deepEqual(a,gaitPose({motion,phase:.7,blend:1}));}
console.log("PASS 505 trajectory samples, velocity ramps, shortest turns, gait envelopes and floor bounds");
