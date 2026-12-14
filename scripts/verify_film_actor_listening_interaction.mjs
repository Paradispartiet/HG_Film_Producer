import assert from "node:assert/strict";
import {listeningInteraction} from "../public/filmwork-actor-listening-interaction.mjs";
function checks(interact){
 const results=[],test=(name,fn)=>{try{fn();results.push({name,pass:true})}catch(e){results.push({name,pass:false,error:String(e)})}},ok=x=>{if(!x)throw Error("assertion")},eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error("mismatch "+JSON.stringify(a))};
 const input={enabled:true,animate:true,role:"A",frame:{speaking:"B",movement:{A:{x:-.62,z:0,yaw:.24,motion:"hold"},B:{x:.62,z:-.08,yaw:-.24,motion:"hold"}},gestures:{A:{id:"none",local:1,duration:3},B:{id:"none",local:1,duration:3}}}},zero={turn:0,nod:0,tilt:0};
 const run=(edit=()=>{})=>{const o=JSON.parse(JSON.stringify(input));edit(o);return interact(o);};
 test("legacy mode untouched",()=>eq(run(o=>o.enabled=false),zero));
 test("reduced motion",()=>eq(run(o=>o.animate=false),zero));
 test("speaker not adjusted",()=>eq(run(o=>o.frame.speaking="A"),zero));
 test("silence no reaction",()=>eq(run(o=>o.frame.speaking=null),zero));
 test("listener turns toward actual partner on right",()=>ok(run().turn>0));
 test("opposite role turns left",()=>ok(run(o=>{o.role="B";o.frame.speaking="A"}).turn<0));
 test("partner on left changes signed turn",()=>ok(run(o=>{o.frame.movement.B.x=-1.5;o.frame.movement.B.z=.4}).turn<0));
 test("partner behind needs blocking not head twist",()=>eq(run(o=>{o.frame.movement.B.x=-.62;o.frame.movement.B.z=-1}),zero));
 test("manual listening cue has priority",()=>eq(run(o=>o.frame.gestures.A.id="listen"),zero));
 test("other manual gesture attenuates response",()=>ok(Math.abs(run(o=>o.frame.gestures.A.id="guarded").turn)<Math.abs(run().turn)));
 test("moving listener preserves locomotion",()=>{for(const m of ["walk","run","wave"])eq(run(o=>o.frame.movement.A.motion=m),zero)});
 test("smooth shot entry and exit",()=>{eq(run(o=>o.frame.gestures.A.local=0),zero);eq(run(o=>o.frame.gestures.A.local=3),zero);ok(Math.abs(run(o=>o.frame.gestures.A.local=.01).turn)<.001)});
 test("bounded angles across possible positions and times",()=>{for(let i=0;i<300;i++){const r=run(o=>{o.frame.movement.A.yaw=i*.1;o.frame.gestures.A.local=(i%30)*.1});ok(Math.abs(r.turn)<=.17&&Math.abs(r.nod)<=.035&&Math.abs(r.tilt)<=.025)}});
 test("malformed frame and coincident actor positions",()=>{eq(run(o=>delete o.frame.movement.B),zero);eq(run(o=>o.frame.movement.B={...o.frame.movement.A}),zero)});
 test("deterministic and immutable",()=>{const before=JSON.stringify(input);eq(interact(input),interact(input));eq(JSON.stringify(input),before)});
 return results;
}
for(const r of checks(listeningInteraction)){assert.ok(r.pass,r.name+": "+r.error);console.log("PASS "+r.name);}
