import assert from "node:assert/strict";
import {emotionAt,blendEmotion} from "../public/filmwork-actor-emotion-continuity.mjs";
function checks(emotionAt,blendEmotion){
 const results=[],test=(name,f)=>{try{f();results.push({name,pass:true})}catch(e){results.push({name,pass:false,error:String(e)})}},eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error("mismatch "+JSON.stringify(a)+" expected "+JSON.stringify(b))},ok=x=>{if(!x)throw Error("assertion")};
 const scene={bodyPerformance:"natural",A:{direction:"guarded"},B:{direction:"curious"}};
 const slots=[{role:"A",direction:"uneasy",start:0,duration:2},{role:"B",direction:"resolved",start:2,duration:2},{role:"A",direction:"inherit",start:4,duration:2},{role:"B",direction:"inherit",start:6,duration:2}];
 const at=(t,r="A")=>emotionAt(scene,slots,t,r);
 test("legacy mode off",()=>eq(emotionAt({...scene,bodyPerformance:"classic"},slots,1,"A"),null));
 test("begins from authored baseline",()=>eq(at(0),{from:"guarded",to:"uneasy",weight:0}));
 test("smooth midpoint",()=>eq(at(.325).weight,.5));
 test("reaches selected expression",()=>eq(at(.65).weight,1));
 test("retains expression while partner speaks",()=>eq(at(3),{from:"guarded",to:"uneasy",weight:1}));
 test("other actor independent",()=>eq(at(1,"B"),{from:"curious",to:"curious",weight:1}));
 test("second actor starts new authored cue",()=>eq(at(2,"B"),{from:"curious",to:"resolved",weight:0}));
 test("inherit explicitly returns to baseline at next own turn",()=>eq(at(4),{from:"uneasy",to:"guarded",weight:0}));
 test("no reset at film end",()=>eq(at(8,"B"),{from:"resolved",to:"curious",weight:1}));
 test("invalid input guarded",()=>{eq(at(NaN),null);eq(at(1,"C"),null)});
 test("no repeated transition for same cue",()=>eq(emotionAt(scene,[slots[0],{...slots[0],start:2}],2.1,"A").weight,1));
 test("blend reaches correct endpoints",()=>{const r=id=>id==="guarded"?[.1,0,-.1]:[0,.4,.2];eq(blendEmotion(at(0),r,"neutral"),r("guarded"));eq(blendEmotion(at(1),r,"neutral"),r("uneasy"));eq(blendEmotion(null,r,"guarded"),r("guarded"));});
 test("bounded blend over timeline",()=>{const r=id=>id==="guarded"?[.1,0,-.1]:[0,.4,.2];for(let t=0;t<=8;t+=.01)ok(blendEmotion(at(t),r,"neutral").every(v=>v>=-.100001&&v<=.400001))});
 test("deterministic immutable seeking",()=>{const before=JSON.stringify({scene,slots});const a=at(3.2);at(7);eq(at(3.2),a);eq(JSON.stringify({scene,slots}),before);});
 return results;
}
for(const r of checks(emotionAt,blendEmotion)){assert.ok(r.pass,r.name+": "+r.error);console.log("PASS "+r.name);}

import {compileScene} from "../public/filmwork-director-timeline.mjs";
import {directorRecipe,captureScene} from "../public/filmwork-director-capture.mjs";
import {sampleScene} from "../public/filmwork-director-sample.mjs";
import {facialPose} from "../public/filmwork-actor-face.mjs";
function integrationChecks(compileScene,directorRecipe,captureScene,sampleScene,blendEmotion,facialPose){
 const results=[],test=(name,fn)=>{try{fn();results.push({name,pass:true})}catch(e){results.push({name,pass:false,error:String(e)})}},eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error("mismatch "+JSON.stringify(a)+" != "+JSON.stringify(b))},ok=x=>{if(!x)throw Error("assertion")};
 for(const [sample,index,role,direction] of [[1,0,"A","uneasy"],[1,1,"B","resolved"],[2,1,"A","curious"]]){
  const scene=sampleScene(sample);scene.lines[index].direction=direction;const legacy=compileScene(scene),natural=compileScene({...scene,bodyPerformance:"natural"});const slot=natural.slots[index],at=slot.start+.3,key="emotion"+role;
  test("actual sample "+sample+" "+role+" transition and retained direction",()=>{const a=directorRecipe(natural,at),b=directorRecipe(natural,slot.end+.25);eq(a[key].from,scene[role].direction);eq(a[key].to,direction);ok(a[key].weight>0&&a[key].weight<1);eq(b[key].to,direction);eq(b[key].weight,1);eq(directorRecipe(legacy,at)[key],null);eq(directorRecipe(natural,at,{animate:false})[key],null)});
  test("actual sample "+sample+" "+role+" dialogue and camera preserved",()=>{for(let time=0;time<=natural.duration;time+=.05){const a=directorRecipe(legacy,time),b=directorRecipe(natural,time);eq(a.directorFrame,b.directorFrame);const fa=facialPose(scene[role].direction,"who",time,true),fb=blendEmotion(b[key],id=>facialPose(id,"who",time,true),scene[role].direction);eq(fb.slice(0,2),fa.slice(0,2));eq(fb[5],fa[5]);}eq(captureScene(natural.scene).scene.bodyPerformance,"natural");});
 }
 return results;
}
for(const r of integrationChecks(compileScene,directorRecipe,captureScene,sampleScene,blendEmotion,facialPose)){assert.ok(r.pass,r.name+": "+r.error);console.log("PASS "+r.name);}
