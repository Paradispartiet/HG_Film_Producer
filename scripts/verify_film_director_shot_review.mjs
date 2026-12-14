import assert from "node:assert/strict";
import {reviewDirectorShotFacing} from "../public/filmwork-director-shot-review.mjs";
import {sampleScene} from "../public/filmwork-director-sample.mjs";
function checks(review,compileScene,frameAt,cameraPlan,sampleScene){
 const out=[];const test=(name,fn)=>{try{fn();out.push({name,pass:true});}catch(e){out.push({name,pass:false,error:String(e)});}};
 const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error("unexpected "+JSON.stringify(a));};const check=s=>review(s,compileScene,frameAt,cameraPlan);
 test("sample one rear shot three",()=>eq(check(sampleScene(1)).map(f=>f.evidence.index),[2]));
 test("sample two rear shot six",()=>eq(check(sampleScene(2)).map(f=>f.evidence.index),[2]));
 test("stationary frontal dialogue",()=>eq(check({lines:[{role:"A",text:"Hei",camera:"A",duration:4}]}),[]));
 test("wide shot not classified",()=>eq(check({lines:[{role:"A",text:"Hei",camera:"wide",motion:"walk",targetZ:-.8,duration:4}]}),[]));
 test("listener reverse shot excluded",()=>eq(check({lines:[{role:"A",text:"Hei",camera:"B",motion:"walk",targetZ:-.8,duration:4}]}),[]));
 test("silent close-up excluded",()=>eq(check({lines:[{role:"A",text:"",camera:"A",motion:"walk",targetZ:-.8,duration:4}]}),[]));
 test("forward walk facing camera",()=>eq(check({lines:[{role:"A",text:"Hei",camera:"A",motion:"walk",targetX:-.62,targetZ:.4,duration:4}]}),[]));
 test("rear walk warning with evidence",()=>{const r=check({lines:[{role:"A",text:"Hei",camera:"A",motion:"walk",targetX:-.62,targetZ:-.8,duration:4}]});eq(r[0].kind,"creative");eq(r[0].evidence.samples.length,5);if(r[0].evidence.rearSamples<3)throw Error("missing rear points");});
 test("no mutation",()=>{const scene=sampleScene(1),before=JSON.stringify(scene);check(scene);eq(JSON.stringify(scene),before);});
 test("deterministic report",()=>eq(check(sampleScene(2)),check(sampleScene(2))));
 test("angle finite",()=>{for(const s of [1,2])for(const f of check(sampleScene(s)))for(const a of f.evidence.samples)if(a.angle===null||a.angle<0||a.angle>180)throw Error("bad angle");});
 return out;
}
for(const result of checks(reviewDirectorShotFacing,null,null,null,sampleScene)){assert.ok(result.pass,result.name+": "+result.error);console.log("PASS "+result.name);}
