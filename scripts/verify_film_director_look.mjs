import assert from "node:assert/strict";
import {LOOKS,normalizeLook,lookPlan,blurRadius,directorFill,rimPlan} from "../public/filmwork-director-look.mjs";
assert.equal(LOOKS.length,5);assert.equal(lookPlan({},2).post,false);assert.equal(lookPlan({look:"noir"},2).saturation,0);
for(const p of LOOKS){const q=lookPlan({look:p.id,aperture:.5,focusOffset:.2},2);assert.equal(q.focus,2.2);assert.equal(q.post,true);assert(q.rgb.every(Number.isFinite));}
assert.equal(normalizeLook({aperture:4,look:"bad",exposure:-5}).aperture,1);assert.equal(normalizeLook({look:"bad"}).look,"original");
assert.equal(lookPlan({exposure:1},2).exposureScale,2);assert.equal(lookPlan({exposure:-1},2).exposureScale,.5);
assert.equal(blurRadius(2,2,1,1280),0);assert.equal(blurRadius(4,2,0,1280),0);assert(blurRadius(4,2,1,1280)>blurRadius(2.1,2,1,1280));assert(blurRadius(30,2,1,1280)<=15.36);assert.equal(blurRadius(NaN,2,1,1280),0);
assert.equal(directorFill(2,{fillPower:0}).camera,0);
assert.equal(directorFill(2,{fillPower:.8}).camera,1);
assert(directorFill(2,{fillPower:.8}).ambient>directorFill(1,{fillPower:.8}).ambient);
assert(directorFill(2,{fillPower:1}).camera<=1.25);
console.log("PASS five cinematic profiles, light bounds, focus, exposure and depth blur");

for(const env of [0,1,2])for(let k=0;k<=20;k++)for(let b=0;b<=20;b++){
 const raw={keyPower:k/20,bounce:b/20},p=rimPlan(env,raw);
 assert(Number.isFinite(p.intensity)&&p.intensity>=.06&&p.intensity<=.38);
 assert(Number.isInteger(p.color)&&p.color>=0&&p.color<=0xffffff);
 assert.deepEqual(p,rimPlan(env,raw));
}
assert(rimPlan(2,{keyPower:.8}).intensity>rimPlan(1,{keyPower:.8}).intensity);
assert.notEqual(rimPlan(2,{}).color,rimPlan(1,{}).color);
console.log("PASS 1323 bounded environment-specific rim-light samples");
