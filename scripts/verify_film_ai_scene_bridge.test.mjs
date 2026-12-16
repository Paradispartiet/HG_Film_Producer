import assert from "node:assert/strict";
import {test} from "node:test";
import {createFilmWorkSceneBridge} from "../public/filmwork-director-ai-scene-bridge.mjs";
import {createDirectorAssistant,createCameraAssistant,createLightingAssistant,createFilmTeam,creativePlan} from "../public/filmwork-director-ai-core.mjs";
import {normalizeScene,compileScene,frameAt} from "../public/filmwork-director-timeline.mjs";
import {DIRECTIONS,BLOCKING} from "../public/filmwork-actor-direction.mjs";
import {GESTURES} from "../public/filmwork-actor-gesture.mjs";
import {MOTIONS} from "../public/filmwork-director-movement.mjs";
import {LOOKS} from "../public/filmwork-director-look.mjs";
import {CAMERA_MODES,LENSES} from "../public/filmwork-director-camera.mjs";
import {sampleScene} from "../public/filmwork-director-sample.mjs";
const copy=x=>structuredClone(x),cmd="Bygg opp spenningen med regi, kamera og lys";
function fixture(input){
 let scene=normalizeScene(input||{title:"Avreisen",lines:[{role:"A",text:"Jeg vil bli her.",camera:"A"},{role:"B",text:"Jeg vil ikke bli her.",camera:"B"},{role:"A",text:"Jeg vet ikke hva jeg skal gjøre.",camera:"A",direction:"neutral"},{role:"B",text:"Jeg har bestemt meg.",camera:"B"}]}),writes=0;
 const adapters={director:createDirectorAssistant({directions:DIRECTIONS,gestures:GESTURES,motions:MOTIONS,blocking:BLOCKING,copy}),camera:createCameraAssistant({modes:CAMERA_MODES,lenses:LENSES,copy}),lighting:createLightingAssistant({looks:LOOKS,copy})};
 let pilot;pilot=createFilmWorkSceneBridge({getScene:()=>normalizeScene(scene),setScene:next=>{scene=copy(next);writes++;pilot.observe();},normalizeScene,teamFactory:createFilmTeam,creativePlan,adapters,copy});pilot.observe();
 const propose=(text,index=0,specialist="team")=>pilot.propose({text,index,specialist,role:scene.lines[index].role});
 return {pilot,propose,scene:()=>copy(scene),writes:()=>writes,edit:fn=>{fn(scene);scene=normalizeScene(scene);pilot.observe();}};
}
test("read-only dialogue analysis and exact evidence",()=>{const f=fixture(),before=f.scene(),r=f.propose("Analyser dramaturgien i scenen");assert.equal(r.status,"review");assert.equal(r.observations.find(x=>x.kind==="explicit-refusal").evidence.quote,"Jeg vil ikke bli her.");assert.deepEqual(f.scene(),before);assert.equal(f.writes(),0);});
test("read-only character analysis",()=>{const f=fixture(),r=f.propose("Analyser karaktermål og undertekst");assert.equal(r.status,"review");assert.equal(r.tensions.length,1);assert.equal(f.writes(),0);});
test("dialogue proposals respect manually authored direction",()=>{const f=fixture(),before=f.scene(),p=f.propose("Foreslå regi ut fra replikkene");assert.equal(p.status,"preview");assert.deepEqual(p.preserved,[3]);assert.deepEqual(f.scene(),before);f.pilot.apply(p.id);assert.equal(f.scene().lines[1].direction,"guarded");assert.equal(f.scene().lines[2].direction,"neutral");assert.equal(f.scene().lines[3].direction,"resolved");assert.equal(f.writes(),1);f.pilot.undo(p.id);assert.deepEqual(f.scene(),before);});
test("team preview and atomic apply, render model uses new settings",()=>{const f=fixture(),before=f.scene(),p=f.propose(cmd);assert.equal(p.status,"preview");assert.equal(new Set(p.changes.map(c=>c.specialist)).size,3);assert.deepEqual(f.scene(),before);f.pilot.apply(p.id);const actual=f.scene(),expected=copy(before);for(const c of p.changes){const path=c.path.slice(1),parent=path.slice(0,-1).reduce((o,k)=>o[k],expected);parent[path.at(-1)]=c.after;}assert.deepEqual(actual,expected);const compiled=compileScene(actual),last=frameAt(compiled,compiled.duration-.1);assert.equal(last.cameraSetup.lens,70);assert.equal(last.directionB,"uneasy");assert.equal(f.writes(),1);f.pilot.undo(p.id);assert.deepEqual(f.scene(),before);});
test("camera lock preserves every camera field",()=>{const f=fixture(),before=f.scene(),p=f.propose(cmd+"; behold kameraet");assert.equal(p.status,"preview");assert.ok(p.changes.every(c=>c.specialist!=="film:camera-shots"));f.pilot.apply(p.id);for(let i=0;i<before.lines.length;i++){assert.equal(f.scene().lines[i].camera,before.lines[i].camera);assert.equal(f.scene().lines[i].cameraSetup.lens,before.lines[i].cameraSetup.lens);}});
test("manual edits invalidate prior scene preview",()=>{const f=fixture(),p=f.propose(cmd);f.edit(s=>s.lines[0].text+="!");const before=f.scene();assert.throws(()=>f.pilot.apply(p.id),/stale proposal/);assert.deepEqual(f.scene(),before);assert.equal(f.writes(),0);});
test("legacy action invalidates new-scene receipt",()=>{const f=fixture(),p=f.propose(cmd);f.pilot.apply(p.id);const q=f.propose("Bruk 85 mm objektiv",0,"camera");assert.equal(q.status,"preview");f.pilot.apply(q.id);const after=f.scene();assert.throws(()=>f.pilot.undo(p.id),/stale receipt/);assert.deepEqual(f.scene(),after);});
test("new scene action invalidates legacy receipt",()=>{const f=fixture(),q=f.propose("Bruk 85 mm objektiv",0,"camera");f.pilot.apply(q.id);const p=f.propose(cmd);f.pilot.apply(p.id);const after=f.scene();assert.throws(()=>f.pilot.undo(q.id),/stale receipt/);assert.deepEqual(f.scene(),after);});
test("legacy single shot preview/apply/undo preserved",()=>{const f=fixture(),before=f.scene(),p=f.propose("Bruk 85 mm objektiv",0,"camera");assert.equal(p.status,"preview");f.pilot.apply(p.id);assert.equal(f.scene().lines[0].cameraSetup.lens,85);f.pilot.undo(p.id);assert.deepEqual(f.scene(),before);});
test("discard keeps original scene",()=>{const f=fixture(),before=f.scene(),p=f.propose(cmd);assert.equal(f.pilot.discard(p.id).discarded,true);assert.deepEqual(f.scene(),before);assert.throws(()=>f.pilot.apply(p.id),/invalid proposal/);});
test("invalid or negated instructions don't modify scene",()=>{const f=fixture();assert.equal(f.propose("Ikke "+cmd).status,"clarify");assert.equal(f.propose(cmd+"; endre alt").status,"clarify");assert.equal(f.propose(cmd,0,"camera").status,"clarify");assert.equal(f.writes(),0);});
for(const i of [1,2])test("actual FilmWork sample "+i+" preserves dialogue, timing, set and blocking",()=>{const f=fixture(sampleScene(i)),before=f.scene(),p=f.propose(cmd);assert.equal(p.status,"preview");f.pilot.apply(p.id);const after=f.scene();assert.deepEqual(after.lines.map(l=>[l.text,l.duration,l.motion,l.targetX,l.targetZ]),before.lines.map(l=>[l.text,l.duration,l.motion,l.targetX,l.targetZ]));assert.deepEqual(after.props,before.props);assert.equal(after.blocking,before.blocking);assert.equal(compileScene(after).duration,compileScene(before).duration);f.pilot.undo(p.id);assert.deepEqual(f.scene(),before);});

test("alternative direction comparison validates three approaches without scene writes",()=>{
 const f=fixture(),before=f.scene(),r=f.pilot.compareAlternatives();
 assert.equal(r.status,"comparison");assert.equal(r.readOnly,true);assert.equal(r.original.id,"original");assert.deepEqual(r.original.changes,[]);
 assert.deepEqual(r.options.map(x=>x.id),["tension","calm","dialogue"]);assert.ok(r.options.every(x=>x.status==="available"&&x.changes.length>0&&x.aim&&x.tradeoff));
 assert.deepEqual(f.scene(),before);assert.equal(f.writes(),0);
});
test("selected alternative exactly matches its compared field changes and supports undo",()=>{
 const f=fixture(),before=f.scene(),r=f.pilot.compareAlternatives(),option=r.options.find(x=>x.id==="calm"),p=f.pilot.chooseAlternative({token:r.token,id:"calm"});
 assert.deepEqual(p.changes,option.changes);assert.deepEqual(f.scene(),before);
 f.pilot.apply(p.id);const expected=copy(before);for(const c of option.changes){const path=c.path.slice(1),parent=path.slice(0,-1).reduce((o,k)=>o[k],expected);parent[path.at(-1)]=c.after;}
 assert.deepEqual(f.scene(),expected);assert.equal(f.writes(),1);f.pilot.undo(p.id);assert.deepEqual(f.scene(),before);
});
test("comparison respects preservation rules for each department",()=>{
 const f=fixture();
 for(const [key,specialist] of [["camera","film:camera-shots"],["director","film:director-cue"],["lighting","film:lighting-shots"]]){
  const r=f.pilot.compareAlternatives({preserve:[key]});assert.ok(r.options.every(o=>o.changes.every(c=>c.specialist!==specialist)));
 }
 assert.equal(f.writes(),0);
});
test("all departments locked means no executable alternative",()=>{
 const f=fixture(),r=f.pilot.compareAlternatives({preserve:["camera","lighting","director"]});
 assert.ok(r.options.every(o=>o.status==="no-change"&&o.changes.length===0));
 assert.throws(()=>f.pilot.chooseAlternative({token:r.token,id:"tension"}),/tilgjengelig/);assert.equal(f.writes(),0);
});
test("dialogue option changes only inherited director assignments",()=>{
 const f=fixture(),r=f.pilot.compareAlternatives(),option=r.options.find(x=>x.id==="dialogue");
 assert.ok(option.changes.every(c=>c.specialist==="film:director-cue"&&Number(c.path[2])!==2));
 const p=f.pilot.chooseAlternative({token:r.token,id:"dialogue"});f.pilot.apply(p.id);
 assert.equal(f.scene().lines[2].direction,"neutral");assert.equal(f.scene().lines[1].direction,"guarded");
});
test("editing scene invalidates alternative selection before any change",()=>{
 const f=fixture(),r=f.pilot.compareAlternatives();f.edit(s=>s.lines[0].text+="!");const before=f.scene();
 assert.throws(()=>f.pilot.chooseAlternative({token:r.token,id:"calm"}),/utdatert/);assert.equal(f.writes(),0);assert.deepEqual(f.scene(),before);
});
test("manual edits after selecting an alternative invalidate its ordinary preview",()=>{
 const f=fixture(),r=f.pilot.compareAlternatives(),p=f.pilot.chooseAlternative({token:r.token,id:"tension"});f.edit(s=>s.lines[0].text+="!");
 const before=f.scene();assert.throws(()=>f.pilot.apply(p.id),/stale proposal/);assert.deepEqual(f.scene(),before);assert.equal(f.writes(),0);
});
test("comparison tokens cannot be reused or swapped between comparisons",()=>{
 const f=fixture(),r=f.pilot.compareAlternatives(),q=f.pilot.compareAlternatives();
 assert.throws(()=>f.pilot.chooseAlternative({token:r.token,id:"tension"}),/utdatert/);
 const next=f.pilot.compareAlternatives(),p=f.pilot.chooseAlternative({token:next.token,id:"calm"});
 assert.throws(()=>f.pilot.chooseAlternative({token:next.token,id:"tension"}),/utdatert/);
 f.pilot.discard(p.id);assert.equal(f.writes(),0);
});
test("changing returned comparison metadata cannot modify executable proposal",()=>{
 const f=fixture(),r=f.pilot.compareAlternatives(),option=r.options.find(x=>x.id==="tension"),expected=copy(option.changes);
 option.changes[0].after="tampered";option.preserve.push("camera");
 const p=f.pilot.chooseAlternative({token:r.token,id:"tension"});assert.deepEqual(p.changes,expected);assert.equal(f.writes(),0);
});
test("ordinary instruction invalidates alternative comparison",()=>{
 const f=fixture(),r=f.pilot.compareAlternatives(),p=f.propose("Bruk 85 mm objektiv",0,"camera");
 assert.throws(()=>f.pilot.chooseAlternative({token:r.token,id:"calm"}),/utdatert/);f.pilot.discard(p.id);assert.equal(f.writes(),0);
});
test("invalid preservation rules never produce a proposal",()=>{
 const f=fixture();for(const preserve of [["sound"],["camera","camera"],"camera"])assert.throws(()=>f.pilot.compareAlternatives({preserve}),/bevaringsregel/);assert.equal(f.writes(),0);
});
test("alternative previews use real compiled camera model and preserve dialogue timing",()=>{
 const f=fixture(sampleScene(1)),before=f.scene(),r=f.pilot.compareAlternatives(),p=f.pilot.chooseAlternative({token:r.token,id:"tension"});
 f.pilot.apply(p.id);const after=f.scene();assert.deepEqual(after.lines.map(l=>[l.text,l.duration,l.motion,l.targetX,l.targetZ]),before.lines.map(l=>[l.text,l.duration,l.motion,l.targetX,l.targetZ]));
 assert.deepEqual(after.props,before.props);assert.equal(after.blocking,before.blocking);assert.equal(compileScene(after).duration,compileScene(before).duration);
 assert.equal(frameAt(compileScene(after),3.2).cameraSetup.lens,70);f.pilot.undo(p.id);assert.deepEqual(f.scene(),before);
});
