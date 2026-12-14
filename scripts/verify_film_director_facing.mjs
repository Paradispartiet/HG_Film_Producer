import assert from "node:assert/strict";
import {compileScene,frameAt,normalizeScene} from "../public/filmwork-director-timeline.mjs";
import {sampleScene} from "../public/filmwork-director-sample.mjs";
import {reviewDirectorShotFacing} from "../public/filmwork-director-shot-review.mjs";
function tests(compileScene,frameAt,normalizeScene,sampleScene,reviewDirectorShotFacing){
 const out=[],test=(name,f)=>{try{f();out.push({name,pass:true});}catch(e){out.push({name,pass:false,error:String(e)});}};
 const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error("unexpected "+JSON.stringify(a)+" expected "+JSON.stringify(b));};
 const near=(a,b)=>{if(Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))>1e-6)throw Error("yaw mismatch "+a+" "+b);};
 const corrected=(id)=>{const s=sampleScene(id);s.lines[2].facing="front";return s;};
 for(const id of [1,2]){
  test("sample "+id+" dialogue, camera, duration, travel position and speed preserved",()=>{const a=compileScene(sampleScene(id)),b=compileScene(corrected(id));eq(a.duration,b.duration);eq(a.scene.lines.map(x=>x.text),b.scene.lines.map(x=>x.text));eq(a.scene.lines.map(x=>x.cameraSetup),b.scene.lines.map(x=>x.cameraSetup));for(let t=0;t<=a.duration;t+=.05){const x=frameAt(a,t),y=frameAt(b,t);for(const k of ["A","B"])for(const p of ["x","z","motion","speed","phase","blend","progress"])eq(x.movement[k][p],y.movement[k][p]);}});
  test("sample "+id+" active role reaches front",()=>{const c=compileScene(corrected(id)),role=c.slots[2].role;near(frameAt(c,c.duration).movement[role].yaw,0);});
 }
 test("sample 2 rear warning resolved",()=>{eq(reviewDirectorShotFacing(sampleScene(2)).length,1);eq(reviewDirectorShotFacing(corrected(2)).length,0);});
 test("sample 1 retains warning when walk prevents early turn",()=>{const a=reviewDirectorShotFacing(sampleScene(1)),b=reviewDirectorShotFacing(corrected(1));eq(b.length,1);if(b[0].evidence.rearSamples>=a[0].evidence.rearSamples)throw Error("no improvement");});
 test("sample 1 wide action shot no longer classified as speaking closeup",()=>{const s=corrected(1);s.lines[2].camera="wide";s.lines[2].cameraSetup={lens:28,look:"warm"};eq(reviewDirectorShotFacing(s),[]);eq(compileScene(s).duration,7);});
 test("legacy scene has no new persisted field",()=>eq(Object.hasOwn(normalizeScene({lines:[{text:"x"}]}).lines[0],"facing"),false));
 test("invalid facing discarded",()=>eq(Object.hasOwn(normalizeScene({lines:[{facing:"back"}]}).lines[0],"facing"),false));
 test("opt-in roundtrip",()=>eq(normalizeScene(normalizeScene(corrected(1))),normalizeScene(corrected(1))));
 test("no time to turn does not cut walking",()=>{const c=compileScene({lines:[{role:"A",duration:2,motion:"walk",targetX:-1.1,targetZ:-.9,facing:"front"}]});eq(c.slots[0].movement.turnDuration,0);});
 test("continuity at cut",()=>{const c=compileScene({lines:[{role:"A",duration:2,motion:"hold",facing:"front"},{role:"B",duration:2}]});near(frameAt(c,2-1e-8).movement.A.yaw,frameAt(c,2).movement.A.yaw);});
 test("movement unchanged during walking",()=>{const a=compileScene(sampleScene(1)),b=compileScene(corrected(1)),slot=a.slots[2];for(let t=slot.start;t<slot.start+slot.movement.duration;t+=.01)near(frameAt(a,t).movement.A.yaw,frameAt(b,t).movement.A.yaw);});
 test("default fallback scene unchanged",()=>eq(Object.hasOwn(normalizeScene({}).lines[0],"facing"),false));
 return out;
}
for(const t of tests(compileScene,frameAt,normalizeScene,sampleScene,reviewDirectorShotFacing)){assert.ok(t.pass,t.name+": "+t.error);console.log("PASS "+t.name);}
