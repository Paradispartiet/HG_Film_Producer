import {encodeLibraryEntry,decodeLibraryEntry} from "../public/filmwork-director-dialogue-library.mjs";
import {parsePortableBackup,exportPortableBackup,restorePortableBackup,MEDIA_BYTES_LIMIT} from "../public/filmwork-workspace-media-backup.mjs";
import {BACKUP_KEYS,BACKUP_LIMIT,exportWorkspaceBackup,parseWorkspaceBackup,restoreWorkspaceBackup} from "../public/filmwork-workspace-backup.mjs";
import "../public/filmwork-portfolio.js";
import {readDeliveryState,deliverWorkspaceFilm} from "../public/filmwork-workspace-delivery.mjs";
import {archiveDialogue} from "../public/filmwork-director-dialogue-library.mjs";
import {createWorkspace,listWorkspaces,selectWorkspace,workspaceHref,WORKSPACE_DIRECTORY_KEY} from "../public/filmwork-isolated-workspace.mjs";
import {dialogueKey} from "../public/filmwork-director-dialogue-library.mjs";
import {createProductionWriteGate,PRODUCTION_WRITE_LOCK} from "../public/filmwork-ai-production-write-gate.mjs";
import {productionFollowupReport} from "../public/filmwork-ai-production-followup.mjs";
import {resolveProductionTask,readTaskRequest} from "../public/filmwork-ai-production-task.mjs";
import {buildProductionRevisionPlan} from "../public/filmwork-ai-production-review.mjs";
import assert from "node:assert/strict";
import {test} from "node:test";
import "../public/filmwork-takes.js";
import "../public/filmwork-editing.js";
import "../public/filmwork-sound.js";
import {sampleScene} from "../public/filmwork-director-sample.mjs";
import {captureScene} from "../public/filmwork-director-capture.mjs";
import {createProductionIndex,readProductionSnapshot,PROJECT_INDEX_KEY} from "../public/filmwork-ai-production-index.mjs";
const takesModel=globalThis.FilmWorkTakes,editingModel=globalThis.FilmWorkEditing,soundModel=globalThis.FilmWorkSound;
function fixture(){
 const data=new Map(),storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)},put=(k,v)=>storage.setItem(k,JSON.stringify(v));
 const scene=sampleScene(1);
 takesModel.saveDirector(storage,"take-test-a",captureScene(scene));takesModel.saveDirector(storage,"take-test-b",captureScene(sampleScene(2)));
 put("filmwork-director-v1",scene);
 const timeline=(id="take-test-a",end=3)=>put("filmwork-editing-pilot-v1",[{id:"clip-a",source:id,start:0,end}]);
 timeline();put("filmwork-sound-pilot-v1",soundModel.defaults());
 const readSnapshot=()=>readProductionSnapshot({storage,takesModel,editingModel,soundModel});
 let n=0;const index=()=>createProductionIndex({storage,readSnapshot,makeId:()=>String(++n),now:()=>"test"});
 const originals=()=>[...data].filter(([k])=>k!==PROJECT_INDEX_KEY);
 return {storage,put,scene,timeline,readSnapshot,index,originals};
}
test("actual saved take timeline and sound models link exact scene",()=>{const f=fixture(),s=f.readSnapshot();assert.equal(s.duration,3);assert.deepEqual(s.sceneLink,{status:"exact-match",takeIds:["take-test-a"]});assert.equal(s.sources[0].duration,7);assert.equal(s.coverage.recordedDialogue,"not-inspected");assert.equal(s.mix.master,.65);});
test("different scene never inferred from title",()=>{const f=fixture();f.put("filmwork-director-v1",{...f.scene,lines:f.scene.lines.map(l=>({...l,text:"different"}))});assert.equal(f.readSnapshot().sceneLink.status,"unlinked");});
test("unrelated and unused takes excluded",()=>{const f=fixture();assert.deepEqual(f.readSnapshot().sources.map(s=>s.takeId),["take-test-a"]);});
test("invalid clip source and source overrun rejected",()=>{const f=fixture();f.timeline("take-unknown");assert.throws(f.readSnapshot,/ugyldige/);f.timeline("take-test-a",8);assert.throws(f.readSnapshot,/ugyldige/);});
test("stock-only timelines cannot create identity",()=>{const f=fixture();f.timeline("wide");assert.throws(f.readSnapshot,/eget opptak/);});
test("actual legacy keys unchanged by registration and checkpoint",()=>{const f=fixture(),i=f.index(),before=f.originals(),p=i.create("Film A");assert.deepEqual(f.originals(),before);f.timeline("take-test-a",4);const changed=f.originals();assert.equal(i.checkpoint(p.id).status,"recorded");assert.deepEqual(f.originals(),changed);assert.equal(f.index().list()[0].revisions.length,2);});
test("unchanged project not duplicated",()=>{const f=fixture(),i=f.index(),p=i.create("Film A");assert.equal(i.checkpoint(p.id).status,"no-change");assert.equal(i.list()[0].revisions.length,1);});
test("reject checkpoint when no take overlaps",()=>{const f=fixture(),i=f.index(),p=i.create("Film A");f.timeline("take-test-b");assert.throws(()=>i.checkpoint(p.id),/Ingen opptak/);assert.equal(i.list()[0].revisions.length,1);});
test("take ownership prevents other project registration",()=>{const f=fixture(),i=f.index();i.create("Film A");assert.throws(()=>i.create("Film B"),/annet prosjekt/);f.timeline("take-test-b");i.create("Film B");assert.equal(i.list().length,2);});
test("mixed project takes rejected without modifying existing index",()=>{const f=fixture(),i=f.index(),a=i.create("Film A");f.timeline("take-test-b");i.create("Film B");const before=f.storage.getItem(PROJECT_INDEX_KEY);f.put("filmwork-editing-pilot-v1",[{id:"a",source:"take-test-a",start:0,end:3},{id:"b",source:"take-test-b",start:0,end:3}]);assert.throws(()=>i.checkpoint(a.id),/annet prosjekt/);assert.equal(f.storage.getItem(PROJECT_INDEX_KEY),before);});
test("invalid saved audio settings rejected, not silently normalized",()=>{const f=fixture();f.put("filmwork-sound-pilot-v1",{...soundModel.defaults(),master:9});assert.throws(f.readSnapshot,/Ugyldige/);});
test("missing mix explicit, no invented recording status",()=>{const f=fixture();f.storage.setItem("filmwork-sound-pilot-v1",null);const s=f.readSnapshot();assert.equal(s.mix,null);assert.equal(s.coverage.sound,"missing");assert.equal(s.coverage.recordedDialogue,"not-inspected");});

test("actual director take evidence is captured at registration",()=>{const f=fixture(),p=f.index().create("Film A"),s=p.revisions[0].snapshot;assert.equal(s.takeReviews.length,1);assert.equal(s.takeReviews[0].takeId,"take-test-a");assert.equal(s.takeReviews[0].status,"reviewed");assert.equal(s.takeReviews[0].review.coverage.camera,"reviewed");assert.equal(s.takeReviews[0].review.coverage.director,"reviewed");});
test("production review uses stored revision and five available settings areas",()=>{const f=fixture(),p=f.index().create("Film A"),r=buildProductionRevisionPlan(p);for(const a of ["director","camera","lighting","editing","sound"])assert.equal(r.coverage[a],"reviewed");assert.equal(r.coverage.script,"missing");assert.equal(r.coverage.post,"missing");assert.equal(r.coverage.recordedDialogue,"not-inspected");assert.equal(r.project,p.id);assert.equal(r.revision,1);});
test("unavailable manuscript, dialogue and final viewing are review gates",()=>{const f=fixture(),r=buildProductionRevisionPlan(f.index().create("Film A"));for(const code of ["script-unlinked","dialogue-unverified","media-unreviewed","timing-review"])assert.ok(r.tasks.some(t=>t.code===code));assert.equal(r.releaseReadiness,"not-assessed");assert.ok(r.tasks.every(t=>t.execution==="none"&&t.requiresHumanReview));});
test("technical sound cue outside timeline prioritized",()=>{const f=fixture();f.put("filmwork-sound-pilot-v1",{...soundModel.defaults(),cue:7});const r=buildProductionRevisionPlan(f.index().create("Film A"));assert.equal(r.tasks[0].code,"cue-outside");assert.equal(r.tasks[0].phase,"foundation");assert.equal(r.tasks[0].kind,"technical");});
test("source-take finding carries explicit scope",()=>{const f=fixture(),p=f.index().create("Film A");const s=p.revisions[0].snapshot;s.takeReviews[0].review.findings=[{area:"camera",kind:"creative",code:"repeated-framing",message:"Creative question",count:1}];const r=buildProductionRevisionPlan(p),t=r.tasks.find(t=>t.code==="repeated-framing");assert.equal(t.scope,"take-test-a");assert.equal(t.evidence.scope,"entire-source-take");});
test("old registered production versions lacking review evidence remain readable",()=>{const f=fixture(),p=f.index().create("Film A");delete p.revisions[0].snapshot.takeReviews;const r=buildProductionRevisionPlan(p);assert.equal(r.coverage.camera,"missing");assert.equal(r.coverage.editing,"reviewed");assert.ok(r.tasks.some(t=>t.code==="take-review-missing"));});
test("mismatched source review not used",()=>{const f=fixture(),p=f.index().create("Film A");p.revisions[0].snapshot.takeReviews[0].takeId="take-test-b";const r=buildProductionRevisionPlan(p);assert.equal(r.coverage.camera,"missing");assert.equal(r.coverage.takeReviews.reviewed,0);});
test("mixed legacy and director sources report partial scope",()=>{const f=fixture();takesModel.save(f.storage,"take-legacy",{},"silence");f.put("filmwork-editing-pilot-v1",[{id:"a",source:"take-test-a",start:0,end:3},{id:"b",source:"take-legacy",start:0,end:3}]);const r=buildProductionRevisionPlan(f.index().create("Film A"));assert.equal(r.coverage.camera,"partial");assert.deepEqual(r.coverage.takeReviews,{reviewed:1,total:2});});
test("saved revision remains stable after active project edits",()=>{const f=fixture(),i=f.index(),p=i.create("Film A"),first=buildProductionRevisionPlan(p);f.timeline("take-test-a",4);f.put("filmwork-sound-pilot-v1",{...soundModel.defaults(),cue:9});const q=i.checkpoint(p.id).project;assert.deepEqual(buildProductionRevisionPlan(q,1),first);assert.ok(buildProductionRevisionPlan(q,2).tasks.some(t=>t.code==="cue-outside"));});
test("read-only revision plan leaves all stores and project unchanged",()=>{const f=fixture(),p=f.index().create("Film A"),before=JSON.stringify(p),originals=f.originals(),index=f.storage.getItem(PROJECT_INDEX_KEY);assert.deepEqual(buildProductionRevisionPlan(p),buildProductionRevisionPlan(p));assert.equal(JSON.stringify(p),before);assert.deepEqual(f.originals(),originals);assert.equal(f.storage.getItem(PROJECT_INDEX_KEY),index);});
test("missing sound and exact scene linkage produce specific review tasks",()=>{const f=fixture();f.storage.setItem("filmwork-sound-pilot-v1",null);f.put("filmwork-director-v1",sampleScene(2));const r=buildProductionRevisionPlan(f.index().create("Film A"));assert.equal(r.coverage.sound,"missing");assert.ok(r.tasks.some(t=>t.code==="scene-unlinked"));assert.ok(r.tasks.some(t=>t.code==="mix-missing"));});
test("unknown saved revision rejected and each phase task listed once",()=>{const f=fixture(),p=f.index().create("Film A"),r=buildProductionRevisionPlan(p);assert.throws(()=>buildProductionRevisionPlan(p,99),/Ugyldig/);assert.deepEqual(r.phases.flatMap(x=>x.taskIds),r.tasks.map(t=>t.id));});

function taskFixture(){
 const f=fixture(),i=f.index(),p=i.create("Film A"),plan=buildProductionRevisionPlan(p);
 const req=(code)=>({projectId:p.id,revision:1,taskId:plan.tasks.find(t=>t.code===code).id});
 return {f,i,p,plan,req,resolve:(code,extra={})=>i.resolveTask({...req(code),...extra})};
}
test("editing handoff uses exact registered revision and encoded reference",()=>{const x=taskFixture(),r=x.resolve("timing-review");assert.equal(r.status,"ready");assert.equal(r.room,"editing");assert.equal(r.href.split("?")[0],"./editing-room.html");assert.deepEqual(readTaskRequest(r.href.split("?")[1]),x.req("timing-review"));});
test("dialogue review routes to cinema and not background mixing",()=>{const x=taskFixture();assert.equal(x.resolve("dialogue-unverified").room,"cinema");assert.equal(x.resolve("media-unreviewed").room,"cinema");});
test("missing manuscript routes to verified active scene, not a fabricated script editor",()=>{const x=taskFixture();assert.equal(x.resolve("script-unlinked").room,"director");});
test("technical sound cue opens sound workshop",()=>{const f=fixture();f.put("filmwork-sound-pilot-v1",{...soundModel.defaults(),cue:9});const i=f.index(),p=i.create("Film A"),task=buildProductionRevisionPlan(p).tasks.find(t=>t.code==="cue-outside");const r=i.resolveTask({projectId:p.id,revision:1,taskId:task.id});assert.equal(r.room,"sound");assert.match(r.href,/room=sound&/);});
test("stale saved revision blocks task even when project still selected",()=>{const x=taskFixture();x.f.timeline("take-test-a",4);x.i.checkpoint(x.p.id);assert.equal(x.resolve("timing-review").status,"blocked");});
test("unregistered timeline edit blocks handoff",()=>{const x=taskFixture();x.f.timeline("take-test-a",4);assert.match(x.resolve("timing-review").message,/samsvarer ikke/);});
test("unregistered sound change blocks handoff",()=>{const x=taskFixture();x.f.put("filmwork-sound-pilot-v1",{...soundModel.defaults(),master:.8});assert.equal(x.resolve("timing-review").status,"blocked");});
test("wrong destination cannot activate task",()=>{const x=taskFixture();assert.equal(x.resolve("timing-review",{room:"sound"}).status,"blocked");assert.equal(x.resolve("timing-review",{room:"editing"}).status,"ready");});
test("unknown task or project blocked",()=>{const x=taskFixture();assert.equal(x.resolve("timing-review",{taskId:"review-999"}).status,"blocked");assert.equal(x.resolve("timing-review",{projectId:"unknown"}).status,"blocked");});
test("unlinked scene prevents director handoff",()=>{const f=fixture();f.put("filmwork-director-v1",sampleScene(2));const i=f.index(),p=i.create("Film A"),t=buildProductionRevisionPlan(p).tasks.find(t=>t.code==="scene-unlinked");assert.equal(i.resolveTask({projectId:p.id,revision:1,taskId:t.id}).status,"blocked");});
test("different source take cannot open active scene",()=>{const f=fixture();f.put("filmwork-editing-pilot-v1",[{id:"a",source:"take-test-a",start:0,end:3},{id:"b",source:"take-test-b",start:0,end:3}]);const i=f.index(),p=i.create("Film A");p.revisions[0].snapshot.takeReviews[1].review.findings=[{area:"camera",kind:"creative",code:"test-source",message:"Question",count:1}];const task=buildProductionRevisionPlan(p).tasks.find(t=>t.code==="test-source");const r=resolveProductionTask({projects:[p],projectId:p.id,revision:1,taskId:task.id,activeSnapshot:p.revisions[0].snapshot});assert.match(r.message,/annet kildeopptak/);});
test("handoff does not write any storage",()=>{const x=taskFixture(),before=x.f.originals(),raw=x.f.storage.getItem(PROJECT_INDEX_KEY);assert.equal(x.resolve("timing-review").status,"ready");assert.deepEqual(x.f.originals(),before);assert.equal(x.f.storage.getItem(PROJECT_INDEX_KEY),raw);});
test("task request parser rejects malformed links",()=>{assert.equal(readTaskRequest("?room=sound"),null);for(const q of ["?aiTask=review-0","?aiTask=review-1&aiProject=a&aiRevision=0","?aiTask=review-1&aiProject=a&aiRevision=1e2","?aiTask=constructor&aiProject=a&aiRevision=1"])assert.deepEqual(readTaskRequest(q),{invalid:true});});

function followFixture(){
 const f=fixture();f.put("filmwork-sound-pilot-v1",{...soundModel.defaults(),cue:7});
 const i=f.index(),p=i.create("Oppfølging"),task=buildProductionRevisionPlan(p).tasks.find(t=>t.code==="cue-outside");
 const start=()=>i.startFollowup({projectId:p.id,revision:1,taskId:task.id});
 const report=()=>productionFollowupReport(i.list()[0])[0];
 const update=(status,revision=1)=>i.changeFollowup({projectId:p.id,revision,followupKey:report().key,status,expectedEventCount:report().events.length});
 return {f,i,p,start,report,update};
}
test("followup persists and does not modify original production",()=>{const x=followFixture(),before=x.f.originals();assert.equal(x.start().status,"recorded");assert.equal(x.report().status,"in-progress");assert.equal(x.report().assessment,"awaiting-checkpoint");assert.deepEqual(x.f.originals(),before);assert.deepEqual(productionFollowupReport(x.f.index().list()[0]),[x.report()]);});
test("status changes recorded separately from findings",()=>{const x=followFixture();x.start();x.update("ready-for-review");assert.equal(x.report().status,"ready-for-review");assert.equal(x.report().assessment,"awaiting-checkpoint");assert.equal(x.report().events.length,2);});
test("duplicate category registration is no-op",()=>{const x=followFixture();x.start();const raw=x.f.storage.getItem(PROJECT_INDEX_KEY);assert.equal(x.start().status,"already-tracked");assert.equal(x.f.storage.getItem(PROJECT_INDEX_KEY),raw);});
test("technical finding no longer observed on next checkpoint, not automatically approved",()=>{const x=followFixture();x.start();x.update("ready-for-review");x.f.put("filmwork-sound-pilot-v1",{...soundModel.defaults(),cue:2});x.i.checkpoint(x.p.id);const r=x.report();assert.equal(r.assessment,"not-observed-on-recheck");assert.equal(r.status,"ready-for-review");assert.equal(r.after,0);assert.equal(r.currentRevision,2);assert.equal(r.requiresHumanReview,true);});
test("still observed despite new checkpoint",()=>{const x=followFixture();x.start();x.f.timeline("take-test-a",4);x.i.checkpoint(x.p.id);assert.equal(x.report().assessment,"still-observed");assert.equal(x.report().after,1);});
test("missing sound evidence requires further review",()=>{const x=followFixture();x.start();x.f.storage.setItem("filmwork-sound-pilot-v1",null);x.i.checkpoint(x.p.id);assert.equal(x.report().assessment,"requires-review");});
test("changed source set prevents absent finding interpreted as improvement",()=>{const x=followFixture();x.start();x.f.put("filmwork-editing-pilot-v1",[{id:"a",source:"take-test-a",start:0,end:3},{id:"b",source:"take-test-b",start:0,end:3}]);x.f.put("filmwork-sound-pilot-v1",{...soundModel.defaults(),cue:2});x.i.checkpoint(x.p.id);assert.equal(x.report().assessment,"requires-review");});
test("manual reviewed state can be reopened, never overrides automatic recheck",()=>{const x=followFixture();x.start();x.update("reviewed-by-user");assert.equal(x.report().assessment,"awaiting-checkpoint");assert.throws(()=>x.update("ready-for-review"),/statusovergang/);x.update("in-progress");assert.equal(x.report().events.length,3);});
test("old revision status change rejected",()=>{const x=followFixture();x.start();x.f.timeline("take-test-a",4);x.i.checkpoint(x.p.id);assert.throws(()=>x.update("ready-for-review"),/ikke lenger gjeldende/);assert.equal(x.report().status,"in-progress");x.update("ready-for-review",2);assert.equal(x.report().status,"ready-for-review");});
test("unregistered active changes do not affect saved assessment",()=>{const x=followFixture();x.start();x.f.put("filmwork-sound-pilot-v1",{...soundModel.defaults(),cue:2});assert.equal(x.report().assessment,"awaiting-checkpoint");});
test("missing or creative tasks never automatically solved",()=>{const x=followFixture(),task=buildProductionRevisionPlan(x.p).tasks.find(t=>t.code==="dialogue-unverified");x.i.startFollowup({projectId:x.p.id,revision:1,taskId:task.id});x.f.timeline("take-test-a",4);x.i.checkpoint(x.p.id);assert.equal(x.report().assessment,"still-observed");});
test("corrupted followup log rejected without overwrite",()=>{const x=followFixture();x.start();const data=JSON.parse(x.f.storage.getItem(PROJECT_INDEX_KEY));data.projects[0].followups[0].events[0].status="unknown";x.f.put(PROJECT_INDEX_KEY,data);const raw=x.f.storage.getItem(PROJECT_INDEX_KEY);assert.throws(()=>x.i.list(),/Ugyldig oppfølgingslogg/);assert.equal(x.f.storage.getItem(PROJECT_INDEX_KEY),raw);});

test("overview reads current project without writing",()=>{const x=taskFixture(),raw=x.f.storage.getItem(PROJECT_INDEX_KEY),before=x.f.originals(),o=x.i.overview(x.p.id);assert.equal(o.activeMatches,true);assert.equal(o.readOnly,true);assert.equal(o.history.length,1);assert.equal(o.releaseReadiness,"not-assessed");assert.deepEqual(x.f.originals(),before);assert.equal(x.f.storage.getItem(PROJECT_INDEX_KEY),raw);});
test("technical task is first priority",()=>{const x=followFixture(),o=x.i.overview(x.p.id);assert.equal(o.next.type,"task");assert.equal(o.tasks.find(t=>t.taskId===o.next.taskId).kind,"technical");});
test("changed active data blocks recommendation to workshop",()=>{const x=taskFixture();x.f.timeline("take-test-a",4);const o=x.i.overview(x.p.id);assert.equal(o.activeMatches,false);assert.equal(o.next.type,"verify-active");});
test("invalid active timeline retains saved overview and history",()=>{const x=taskFixture();x.f.timeline("unknown");const o=x.i.overview(x.p.id);assert.equal(o.activeMatches,false);assert.equal(o.history[0].duration,3);assert.equal(o.next.type,"verify-active");});
test("manual review status does not hide outstanding technical category",()=>{const x=followFixture();x.start();x.update("reviewed-by-user");const o=x.i.overview(x.p.id);assert.equal(o.summary.reviewedByUser,1);assert.equal(o.summary.technical,1);assert.equal(o.next.type,"task");});
test("ready followup recommended after technical finding disappears",()=>{const x=followFixture();x.start();x.update("ready-for-review");x.f.put("filmwork-sound-pilot-v1",{...soundModel.defaults(),cue:2});x.i.checkpoint(x.p.id);const o=x.i.overview(x.p.id);assert.equal(o.next.type,"followup");assert.equal(o.summary.technical,0);assert.equal(o.summary.readyForReview,1);assert.equal(o.followups[0].assessment,"not-observed-on-recheck");});
test("history preserves old counts and current registered duration",()=>{const x=followFixture();x.start();x.f.timeline("take-test-a",4);x.f.put("filmwork-sound-pilot-v1",{...soundModel.defaults(),cue:2});x.i.checkpoint(x.p.id);const o=x.i.overview(x.p.id);assert.deepEqual(o.history.map(h=>[h.revision,h.duration,h.technical]),[[1,3,1],[2,4,0]]);});
test("counts are finding families not tasks or film completeness",()=>{const x=taskFixture(),o=x.i.overview(x.p.id);assert.equal(o.summary.currentFamilies,o.summary.technical+o.summary.missing+o.summary.creative);assert.equal(o.summary.untracked,o.summary.currentFamilies);assert.equal(o.summary.trackedFamilies,0);assert.ok(o.limitations.some(l=>l.includes("ikke prosent")));});
test("overview isolates selected project",()=>{const x=taskFixture();x.f.timeline("take-test-b");const b=x.i.create("Film B");assert.equal(x.i.overview(x.p.id).activeMatches,false);assert.equal(x.i.overview(b.id).activeMatches,true);assert.equal(x.i.overview(b.id).title,"Film B");});
test("missing review grounds precede creative questions",()=>{const x=taskFixture(),o=x.i.overview(x.p.id);assert.equal(o.tasks.find(t=>t.taskId===o.next.taskId).kind,"missing");});

test("same take ID with changed dialogue is not the same production",()=>{const x=taskFixture(),takes=takesModel.read(x.f.storage);takes[0].director.scene.lines[0].text+=" Endret.";x.f.put(takesModel.KEY,takes);assert.equal(x.i.overview(x.p.id).activeMatches,false);assert.equal(x.resolve("timing-review").status,"blocked");const raw=x.f.storage.getItem(PROJECT_INDEX_KEY);assert.throws(()=>x.i.checkpoint(x.p.id),/endret under samme ID/);assert.equal(x.f.storage.getItem(PROJECT_INDEX_KEY),raw);});
test("same take ID with changed camera not silently accepted",()=>{const x=taskFixture(),takes=takesModel.read(x.f.storage);takes[0].director.scene.lines[0].cameraSetup.lens=85;x.f.put(takesModel.KEY,takes);assert.throws(()=>x.i.checkpoint(x.p.id),/endret under samme ID/);});
test("legacy source metadata is not exact evidence until explicit checkpoint",()=>{const x=taskFixture(),data=JSON.parse(x.f.storage.getItem(PROJECT_INDEX_KEY));for(const s of data.projects[0].revisions[0].snapshot.sources)delete s.contentStamp;x.f.put(PROJECT_INDEX_KEY,data);assert.equal(x.i.overview(x.p.id).activeMatches,false);assert.equal(x.resolve("timing-review").status,"blocked");assert.equal(x.i.checkpoint(x.p.id).status,"recorded");assert.equal(x.i.overview(x.p.id).activeMatches,true);assert.equal(x.i.list()[0].revisions[0].snapshot.sources[0].contentStamp,undefined);});
test("legacy finding disappearance cannot establish comparable source evidence",()=>{const x=followFixture();x.start();const data=JSON.parse(x.f.storage.getItem(PROJECT_INDEX_KEY));delete data.projects[0].revisions[0].snapshot.sources[0].contentStamp;x.f.put(PROJECT_INDEX_KEY,data);x.f.put("filmwork-sound-pilot-v1",{...soundModel.defaults(),cue:2});x.i.checkpoint(x.p.id);assert.equal(x.report().assessment,"requires-review");});
test("source stamps survive reopening and match exact normalized take",()=>{const x=taskFixture(),p=x.f.index().list()[0],stamp=p.revisions[0].snapshot.sources[0].contentStamp;assert.deepEqual(JSON.parse(stamp),takesModel.read(x.f.storage)[0]);assert.equal(x.i.overview(x.p.id).activeMatches,true);});

function queuedLocks(){
 let tail=Promise.resolve(),active=0,max=0,calls=0;
 return {request(name,options,fn){assert.equal(name,PRODUCTION_WRITE_LOCK);assert.equal(options.mode,"exclusive");calls++;
  const p=tail.then(async()=>{active++;max=Math.max(max,active);try{return await fn();}finally{active--;}});
  tail=p.catch(()=>{});return p;
 },info:()=>({max,calls})};
}
test("cooperating register writers serialize and duplicate source registration rejects",async()=>{const f=fixture(),locks=queuedLocks(),a=createProductionWriteGate(f.index(),locks),b=createProductionWriteGate(f.index(),locks);const r=await Promise.allSettled([a.create("Film A"),b.create("Film B")]);assert.deepEqual(r.map(x=>x.status),["fulfilled","rejected"]);assert.match(r[1].reason.message,/annet prosjekt/);assert.equal(a.list().length,1);assert.deepEqual(locks.info(),{max:1,calls:2});});
test("concurrent checkpoints cannot apply from same stale revision",async()=>{const x=taskFixture(),locks=queuedLocks(),a=createProductionWriteGate(x.i,locks),b=createProductionWriteGate(x.f.index(),locks);x.f.timeline("take-test-a",4);const r=await Promise.allSettled([a.checkpoint(x.p.id,1),b.checkpoint(x.p.id,1)]);assert.deepEqual(r.map(x=>x.status),["fulfilled","rejected"]);assert.match(r[1].reason.message,/ikke lenger gjeldende/);assert.equal(a.list()[0].revisions.length,2);});
test("write gate without Web Locks is read-only and leaves register intact",async()=>{const x=taskFixture(),g=createProductionWriteGate(x.i,undefined),before=x.f.storage.getItem(PROJECT_INDEX_KEY);assert.equal(g.writeAvailable,false);assert.equal(g.list().length,1);assert.equal(g.overview(x.p.id).activeMatches,true);for(const m of ["create","checkpoint","startFollowup","changeFollowup","setCharacterLinks"])await assert.rejects(()=>g[m](),/sikker samtidig registerlagring/);assert.equal(x.f.storage.getItem(PROJECT_INDEX_KEY),before);});
test("lock releases after failure so next valid operation can run",async()=>{const x=taskFixture(),locks=queuedLocks(),g=createProductionWriteGate(x.i,locks);await assert.rejects(()=>g.checkpoint("bad-id"),/Velg et prosjekt/);x.f.timeline("take-test-a",4);const r=await g.checkpoint(x.p.id,1);assert.equal(r.status,"recorded");assert.equal(locks.info().max,1);});

function workspaceFixture(){
 const f=fixture(),data=f.storage,a=createWorkspace(data,{id:"fw-film-a-1234",title:"Film A"}),b=createWorkspace(data,{id:"fw-film-b-1234",title:"Film B"});
 data.removeItem=k=>data.setItem(k,null);
 const open=p=>selectWorkspace(data,"?workspace="+p.id).storage;
 return {f,data,a,b,open};
}
test("explicit isolated workspace creation does not copy legacy keys",()=>{const x=workspaceFixture();assert.equal(listWorkspaces(x.data).length,2);assert.ok(x.data.getItem("filmwork-director-v1"));for(const p of [x.a,x.b])for(const k of ["filmwork-director-v1","filmwork-takes-v1","filmwork-editing-pilot-v1","filmwork-sound-pilot-v1",PROJECT_INDEX_KEY])assert.equal(x.open(p).getItem(k),null);});
test("unknown, malformed and duplicate workspace parameters never fall back",()=>{const x=workspaceFixture();for(const q of ["?workspace=fw-does-not-exist","?workspace=../legacy","?workspace=fw-film-a-1234&workspace=fw-film-b-1234","?workspace="])assert.throws(()=>selectWorkspace(x.data,q),/prosjekt/i);assert.equal(selectWorkspace(x.data,"?room=sound").storage,x.data);});
test("real scene and take models use separate workspace data",()=>{const x=workspaceFixture(),a=x.open(x.a),b=x.open(x.b),legacy=x.data.getItem(takesModel.KEY);takesModel.saveDirector(a,"take-local-a",captureScene(sampleScene(1)));takesModel.saveDirector(b,"take-local-b",captureScene(sampleScene(2)));assert.deepEqual(takesModel.read(a).map(t=>t.id),["take-local-a"]);assert.deepEqual(takesModel.read(b).map(t=>t.id),["take-local-b"]);assert.equal(x.data.getItem(takesModel.KEY),legacy);});
test("actual timeline and mix models remain distinct across isolated workspaces",()=>{const x=workspaceFixture(),a=x.open(x.a),b=x.open(x.b);for(const [storage,source,sample,master] of [[a,"take-local-a",1,.4],[b,"take-local-b",2,.8]]){const scene=sampleScene(sample);takesModel.saveDirector(storage,source,captureScene(scene));storage.setItem("filmwork-director-v1",JSON.stringify(scene));storage.setItem("filmwork-editing-pilot-v1",JSON.stringify([{id:"clip",source,start:0,end:3}]));storage.setItem("filmwork-sound-pilot-v1",JSON.stringify({...soundModel.defaults(),master}));}const read=storage=>readProductionSnapshot({storage,takesModel,editingModel,soundModel});assert.equal(read(a).mix.master,.4);assert.equal(read(b).mix.master,.8);assert.equal(read(a).clips[0].source,"take-local-a");assert.equal(read(b).clips[0].source,"take-local-b");assert.throws(()=>editingModel.validate(read(a).clips,takesModel.read(b)),/ugyldige/);});
test("AI project registers and journals are isolated even with identical key names",()=>{const x=workspaceFixture(),a=x.open(x.a),b=x.open(x.b);a.setItem(PROJECT_INDEX_KEY,"A");b.setItem(PROJECT_INDEX_KEY,"B");a.setItem("filmwork-ai-scene-journal-v1","J1");b.setItem("filmwork-ai-scene-journal-v1","J2");assert.equal(a.getItem(PROJECT_INDEX_KEY),"A");assert.equal(b.getItem(PROJECT_INDEX_KEY),"B");assert.equal(a.getItem("filmwork-ai-scene-journal-v1"),"J1");assert.equal(b.getItem("filmwork-ai-scene-journal-v1"),"J2");assert.equal(x.data.getItem(PROJECT_INDEX_KEY),null);a.removeItem(PROJECT_INDEX_KEY);assert.equal(a.getItem(PROJECT_INDEX_KEY),null);assert.equal(b.getItem(PROJECT_INDEX_KEY),"B");});
test("workspace links retain room and task reference without changing legacy links",()=>{const href="./editing-room.html?room=sound&aiTask=review-1";assert.equal(workspaceHref(href,null),href);const q=new URLSearchParams(workspaceHref(href,"fw-film-a-1234").split("?")[1]);assert.equal(q.get("room"),"sound");assert.equal(q.get("aiTask"),"review-1");assert.equal(q.get("workspace"),"fw-film-a-1234");});
test("dialogue storage identity includes workspace and preserves legacy format",()=>{const clips=[{id:"a",source:"wide",start:0,end:3}],legacy=dialogueKey(clips),a=dialogueKey(clips,null,"fw-film-a-1234"),b=dialogueKey(clips,null,"fw-film-b-1234");assert.equal(legacy,JSON.stringify({film:null,clips:[["a","wide",0,3]]}));assert.notEqual(a,b);assert.notEqual(a,legacy);assert.equal(JSON.parse(a).workspace,"fw-film-a-1234");});
test("corrupt project directory cannot be overwritten by creation",()=>{const x=workspaceFixture();x.data.setItem(WORKSPACE_DIRECTORY_KEY,"{}");assert.throws(()=>createWorkspace(x.data,{id:"fw-film-c-1234",title:"Film C"}),/Ugyldig/);assert.equal(x.data.getItem(WORKSPACE_DIRECTORY_KEY),"{}");});

function deliveryFixture(){
 const x=workspaceFixture(),models={takes:takesModel,editing:editingModel,sound:soundModel,portfolio:globalThis.FilmWorkPortfolio};
 const keys={takes:"filmwork-takes-v1",clips:"filmwork-editing-pilot-v1",mix:"filmwork-sound-pilot-v1",screen:"filmwork-screening-v1"};
 for(const [p,sample,master] of [[x.a,1,.4],[x.b,2,.8]]){
  const storage=x.open(p);takesModel.saveDirector(storage,"take-shared-id",captureScene(sampleScene(sample)));
  const clips=[{id:"a",source:"take-shared-id",start:0,end:3}],mix={...soundModel.defaults(),master};
  storage.setItem(keys.clips,JSON.stringify(clips));storage.setItem(keys.mix,JSON.stringify(mix));storage.setItem(keys.screen,models.portfolio.signature(clips,takesModel.read(storage),mix));
 }
 const records=new Map(),db={read:async k=>records.get(k),save:async(k,v)=>{records.set(k,v);},remove:async k=>{records.delete(k);},
 readMany:async keys=>keys.map(k=>records.get(k)),
 addMany:async entries=>{if(new Set(entries.map(([k])=>k)).size!==entries.length||entries.some(([k])=>records.has(k)))throw Object.assign(Error("duplicate"),{name:"ConstraintError"});for(const [k,v] of entries)records.set(k,v);},
 removeMany:async keys=>{for(const k of keys)records.delete(k);},close:()=>{}};
 const locks={request:async(name,options,fn)=>{assert.match(name,/^filmwork-portfolio:fw-/);assert.equal(options.mode,"exclusive");return fn();}};
 const params=(p,extra={})=>({storage:x.open(p),workspaceId:p.id,models,expected:readDeliveryState(x.open(p),models),details:{id:"film-delivery",title:p.title},archiveAudio:false,locks,openLibrary:async()=>db,archiveDialogue,...extra});
 return {...x,models,keys,records,db,params};
}
test("isolated portfolio delivery archives only selected workspace",async()=>{const x=deliveryFixture(),p=x.models.portfolio;await deliverWorkspaceFilm(x.params(x.a));assert.equal(p.read(x.open(x.a))[0].title,"Film A");assert.equal(p.read(x.open(x.a))[0].mix.master,.4);assert.deepEqual(p.read(x.open(x.b)),[]);assert.equal(x.data.getItem(p.KEY),null);await deliverWorkspaceFilm(x.params(x.b));assert.equal(p.read(x.open(x.b))[0].mix.master,.8);assert.equal(p.read(x.open(x.a))[0].mix.master,.4);});
test("unreviewed or stale workspace cannot deliver",async()=>{const x=deliveryFixture(),a=x.open(x.a),req=x.params(x.a);a.removeItem(x.keys.screen);await assert.rejects(()=>deliverWorkspaceFilm(req),/Arbeidsdata er endret/);await assert.rejects(()=>deliverWorkspaceFilm(x.params(x.a)),/Gjennomgå filmen/);assert.deepEqual(x.models.portfolio.read(a),[]);});
test("delivery rechecks exact saved data after dialog archive",async()=>{const x=deliveryFixture(),a=x.open(x.a),req=x.params(x.a,{archiveAudio:true});const target=dialogueKey(req.expected.clips,req.details.id,x.a.id);req.archiveDialogue=async(db)=>{await db.save(target,{A:"copied"});a.setItem(x.keys.mix,JSON.stringify({...soundModel.defaults(),master:.9}));return {key:target,count:1};};await assert.rejects(()=>deliverWorkspaceFilm(req),/Arbeidsdata er endret/);assert.equal(x.records.has(target),false);assert.deepEqual(x.models.portfolio.read(a),[]);});
test("archiveDialogue never reads other workspace or legacy recording with same clip ids",async()=>{const x=deliveryFixture(),clips=x.params(x.a).expected.clips,make=name=>({A:{blob:new Blob(["test"],{type:"audio/wav"}),name,offset:0,level:.8,mute:false}});for(const [id,name] of [[null,"Legacy"],[x.a.id,"A"],[x.b.id,"B"]])x.records.set(dialogueKey(clips,null,id),make(name));await deliverWorkspaceFilm(x.params(x.a,{archiveAudio:true}));assert.equal(x.records.get(dialogueKey(clips,"film-delivery",x.a.id)).A.name,"A");assert.equal(x.records.has(dialogueKey(clips,"film-delivery",x.b.id)),false);assert.equal(x.records.get(dialogueKey(clips,null,x.b.id)).A.name,"B");assert.equal(x.records.get(dialogueKey(clips)).A.name,"Legacy");});
test("isolated archived recipe stays independent from later working edits",async()=>{const x=deliveryFixture(),a=x.open(x.a),p=x.models.portfolio;await deliverWorkspaceFilm(x.params(x.a));const before=p.read(a);a.setItem(x.keys.mix,JSON.stringify({...soundModel.defaults(),master:.95}));assert.deepEqual(p.read(a),before);assert.equal(before[0].careerProjectId,null);});
test("workspace delivery rejects duplicate and missing lock without overwriting archive",async()=>{const x=deliveryFixture(),a=x.open(x.a),p=x.models.portfolio;await assert.rejects(()=>deliverWorkspaceFilm(x.params(x.a,{locks:null})),/Sikker lokal levering/);await deliverWorkspaceFilm(x.params(x.a));const before=a.getItem(p.KEY);await assert.rejects(()=>deliverWorkspaceFilm(x.params(x.a)),/allerede levert/);assert.equal(a.getItem(p.KEY),before);});

function backupFixture(){
 const x=deliveryFixture(),a=x.open(x.a),models=x.models,context={...x.a,storage:a};
 a.setItem("filmwork-director-v1",JSON.stringify(sampleScene(1)));
 const i=createProductionIndex({storage:a,readSnapshot:()=>readProductionSnapshot({storage:a,takesModel,editingModel,soundModel}),makeId:()=>"test-project",now:()=>"test"});i.create("Film A");
 const raw=()=>exportWorkspaceBackup({context,models});
 const locks={request:async(name,options,fn)=>{assert.equal(name,"filmwork-isolated-workspaces-directory");assert.equal(options.mode,"exclusive");return fn();}};
 const restore=(input=raw(),extra={})=>restoreWorkspaceBackup({raw:input,storage:x.data,models,locks,makeId:()=>"fw-restored-1234",...extra});
 return {...x,a,context,raw,restore};
}
test("portable backup exports selected saved recipes and AI history but excludes screening and audio",()=>{const x=backupFixture(),raw=x.raw(),r=parseWorkspaceBackup(raw,x.models);assert.equal(r.backup.title,"Film A");assert.equal(r.backup.media,"excluded");assert.equal(r.backup.screening,"requires-new-review");assert.equal(r.summary.takes,1);assert.ok(r.backup.data[PROJECT_INDEX_KEY]);assert.equal(r.backup.data[x.keys.screen],undefined);assert.equal(r.backup.data[x.keys.mix],x.a.getItem(x.keys.mix));});
test("restore creates independent new project with saved AI history and no old screening",async()=>{const x=backupFixture();await deliverWorkspaceFilm(x.params(x.context));const raw=x.raw(),r=await x.restore(raw),dest=x.open(r.row);assert.equal(r.summary.films,1);assert.equal(listWorkspaces(x.data).length,3);for(const k of BACKUP_KEYS)assert.equal(dest.getItem(k),x.a.getItem(k));assert.equal(dest.getItem(x.keys.screen),null);assert.equal(readDeliveryState(dest,x.models).screened,false);assert.equal(x.models.portfolio.read(dest)[0].title,"Film A");dest.setItem(x.keys.mix,"changed");assert.notEqual(dest.getItem(x.keys.mix),x.a.getItem(x.keys.mix));});
test("restore never overwrites existing project or residual known keys",async()=>{const x=backupFixture(),raw=x.raw(),before=x.a.getItem(x.keys.mix);await assert.rejects(()=>x.restore(raw,{makeId:()=>x.a.id}),/allerede i bruk/);x.data.setItem("filmwork-workspace:fw-restored-1234:"+x.keys.clips,"residual");await assert.rejects(()=>x.restore(raw),/allerede i bruk/);assert.equal(x.a.getItem(x.keys.mix),before);assert.equal(listWorkspaces(x.data).length,2);});
test("malformed backup and foreign storage keys rejected before writes",async()=>{const x=backupFixture(),b=JSON.parse(x.raw());b.data["filmwork-isolated-workspaces-v1"]="[]";await assert.rejects(()=>x.restore(JSON.stringify(b)),/Ugyldig prosjektkopi/);assert.equal(listWorkspaces(x.data).length,2);delete b.data["filmwork-isolated-workspaces-v1"];b.data[x.keys.clips]=JSON.stringify([{id:"bad",source:"take-unknown",start:0,end:3}]);await assert.rejects(()=>x.restore(JSON.stringify(b)),/ugyldige/);});
test("backup rejects size limit, incompatible format and null scene",()=>{const x=backupFixture(),b=JSON.parse(x.raw());assert.throws(()=>parseWorkspaceBackup("x".repeat(BACKUP_LIMIT+1),x.models),/for stor/);b.version=2;assert.throws(()=>parseWorkspaceBackup(JSON.stringify(b),x.models),/Ugyldig/);b.version=1;b.data["filmwork-director-v1"]="null";assert.throws(()=>parseWorkspaceBackup(JSON.stringify(b),x.models),/Ugyldig/);});
test("failed restore rolls back staged keys and never publishes project directory entry",async()=>{const x=backupFixture(),raw=x.raw(),set=x.data.setItem,failStorage={...x.data,setItem:(k,v)=>{if(k==="filmwork-workspace:fw-restored-1234:"+x.keys.clips)throw Error("quota");set(k,v);}};await assert.rejects(()=>x.restore(raw,{storage:failStorage}),/quota/);assert.equal(listWorkspaces(x.data).length,2);for(const k of BACKUP_KEYS)assert.equal(x.data.getItem("filmwork-workspace:fw-restored-1234:"+k),null);});
test("restore without browser lock performs no writes",async()=>{const x=backupFixture();await assert.rejects(()=>x.restore(x.raw(),{locks:null}),/Sikker lokal gjenoppretting/);assert.equal(listWorkspaces(x.data).length,2);});
test("legacy export requires explicit isolated workspace",()=>{const x=backupFixture();assert.throws(()=>exportWorkspaceBackup({context:{id:null,storage:x.data},models:x.models}),/isolert filmprosjekt/);});

function mediaBackupFixture(){
 const x=backupFixture(),clips=x.params(x.context).expected.clips,role=(name,bytes="dialog")=>({blob:new Blob([bytes],{type:"audio/wav"}),name,offset:1,level:.6,mute:false});
 const openLibrary=async()=>x.db;
 const raw=()=>exportPortableBackup({context:x.context,models:x.models,includeDialogue:true,openLibrary});
 const locks={request:async(name,options,fn)=>fn()};
 const restore=(input,extra={})=>restorePortableBackup({raw:input,storage:x.data,models:x.models,locks,makeId:()=>"fw-audio-restore-1234",openLibrary,...extra});
 return {...x,clips,role,openLibrary,raw,restore};
}
test("version one project copies still restore without opening audio library",async()=>{const x=mediaBackupFixture(),raw=exportWorkspaceBackup({context:x.context,models:x.models});const p=parsePortableBackup(raw,x.models);assert.equal(p.summary.audioTracks,0);const r=await x.restore(raw,{openLibrary:()=>{throw Error("not needed");}});assert.equal(r.summary.audioTracks,0);});
test("dialogue-inclusive export selects active and archived audio only, never other workspace",async()=>{const x=mediaBackupFixture();x.records.set(dialogueKey(x.clips,null,x.context.id),{A:x.role("Original A","audio-A")});x.records.set(dialogueKey(x.clips,null,x.b.id),{A:x.role("Other B","audio-B")});x.records.set(dialogueKey(x.clips),{A:x.role("Legacy")});await deliverWorkspaceFilm(x.params(x.context,{archiveAudio:true}));const raw=await x.raw(),p=parsePortableBackup(raw,x.models);assert.equal(p.summary.audioTracks,2);assert.equal(p.summary.audioBytes,14);assert.deepEqual(p.dialogue.map(e=>e.filmId),[null,"film-delivery"]);for(const e of p.dialogue){assert.equal(e.roles.A.name,"Original A");assert.equal(await e.roles.A.blob.text(),"audio-A");assert.equal(e.roles.A.offset,1);assert.equal(e.roles.A.level,.6);}});
test("restored audio and archived dialogue belong to new identity, source bytes unchanged",async()=>{const x=mediaBackupFixture();const src=dialogueKey(x.clips,null,x.context.id);x.records.set(src,{A:x.role("Working A","working"),B:x.role("Working B","second")});await deliverWorkspaceFilm(x.params(x.context,{archiveAudio:true}));const r=await x.restore(await x.raw());assert.equal(r.summary.audioTracks,4);const working=dialogueKey(x.clips,null,r.row.id),archive=dialogueKey(x.clips,"film-delivery",r.row.id);assert.equal(await x.records.get(working).B.blob.text(),"second");assert.equal(await x.records.get(archive).A.blob.text(),"working");assert.equal(await x.records.get(src).A.blob.text(),"working");assert.equal(x.open(r.row).getItem(x.keys.screen),null);});
test("malformed audio and unrelated film ID rejected before restore",async()=>{const x=mediaBackupFixture();x.records.set(dialogueKey(x.clips,null,x.context.id),{A:x.role("A")});const b=JSON.parse(await x.raw());b.dialogue[0].filmId="film-foreign";await assert.rejects(()=>x.restore(JSON.stringify(b)),/Ugyldig dialog/);b.dialogue[0].filmId=null;b.dialogue[0].roles.A.base64="!!!!";await assert.rejects(()=>x.restore(JSON.stringify(b)),/Ugyldig dialog/);assert.equal(listWorkspaces(x.data).length,2);});
test("audio import failure cleans up staged project and previously written audio",async()=>{const x=mediaBackupFixture();x.records.set(dialogueKey(x.clips,null,x.context.id),{A:x.role("A")});await deliverWorkspaceFilm(x.params(x.context,{archiveAudio:true}));const raw=await x.raw(),db={...x.db,addMany:async()=>{throw Error("media quota");}};await assert.rejects(()=>x.restore(raw,{openLibrary:async()=>db}),/media quota/);assert.equal(listWorkspaces(x.data).length,2);assert.equal(x.records.has(dialogueKey(x.clips,null,"fw-audio-restore-1234")),false);for(const k of BACKUP_KEYS)assert.equal(x.data.getItem("filmwork-workspace:fw-audio-restore-1234:"+k),null);});
test("existing destination audio is never overwritten",async()=>{const x=mediaBackupFixture();x.records.set(dialogueKey(x.clips,null,x.context.id),{A:x.role("Source")});const key=dialogueKey(x.clips,null,"fw-audio-restore-1234");x.records.set(key,{A:x.role("Existing")});const raw=await x.raw();await assert.rejects(()=>x.restore(raw),/finnes allerede/);assert.equal(x.records.get(key).A.name,"Existing");assert.equal(listWorkspaces(x.data).length,2);});
test("dialogue export refuses combined limit instead of silently dropping audio",async()=>{const x=mediaBackupFixture();x.records.set(dialogueKey(x.clips,null,x.context.id),{A:x.role("Large",new Uint8Array(MEDIA_BYTES_LIMIT+1))});await assert.rejects(()=>x.raw(),/20 MiB/);});

test("dialogue export captures all selected tracks in one library read transaction",async()=>{const x=mediaBackupFixture();x.records.set(dialogueKey(x.clips,null,x.context.id),{A:x.role("A")});await deliverWorkspaceFilm(x.params(x.context,{archiveAudio:true}));let batches=0;const db={...x.db,read:async()=>{throw Error("not a snapshot");},readMany:async keys=>{batches++;assert.equal(keys.length,2);return x.db.readMany(keys);}};const raw=await exportPortableBackup({context:x.context,models:x.models,includeDialogue:true,openLibrary:async()=>db});assert.equal(batches,1);assert.equal(parsePortableBackup(raw,x.models).summary.audioTracks,2);});
test("collision in final batch item prevents any new audio from being inserted",async()=>{const x=mediaBackupFixture();x.records.set(dialogueKey(x.clips,null,x.context.id),{A:x.role("A")});await deliverWorkspaceFilm(x.params(x.context,{archiveAudio:true}));const id="fw-audio-restore-1234",working=dialogueKey(x.clips,null,id),archive=dialogueKey(x.clips,"film-delivery",id);x.records.set(archive,{A:x.role("Existing")});const raw=await x.raw();await assert.rejects(()=>x.restore(raw),/finnes allerede/);assert.equal(x.records.has(working),false);assert.equal(x.records.get(archive).A.name,"Existing");assert.equal(listWorkspaces(x.data).length,2);});
test("directory write failure after audio batch restores neither recipes nor dialogue",async()=>{const x=mediaBackupFixture();x.records.set(dialogueKey(x.clips,null,x.context.id),{A:x.role("A")});await deliverWorkspaceFilm(x.params(x.context,{archiveAudio:true}));const raw=await x.raw(),id="fw-audio-restore-1234",storage={...x.data,setItem:(k,v)=>{if(k===WORKSPACE_DIRECTORY_KEY)throw Error("directory quota");x.data.setItem(k,v);}};await assert.rejects(()=>x.restore(raw,{storage}),/directory quota/);assert.equal(listWorkspaces(x.data).length,2);assert.equal(x.records.has(dialogueKey(x.clips,null,id)),false);assert.equal(x.records.has(dialogueKey(x.clips,"film-delivery",id)),false);for(const k of BACKUP_KEYS)assert.equal(x.data.getItem("filmwork-workspace:"+id+":"+k),null);});

test("dialogue storage encodes portable bytes without Blob or File handles",async()=>{const original={A:{blob:new Blob([new Uint8Array([0,255,128,7])],{type:"audio/wav"}),name:"Sample.wav",offset:1.25,level:.43,mute:true}};const encoded=await encodeLibraryEntry(original);assert.ok(encoded.A.bytes instanceof ArrayBuffer);assert.equal(encoded.A.blob,undefined);const restored=decodeLibraryEntry(encoded);assert.deepEqual([...new Uint8Array(await restored.A.blob.arrayBuffer())],[0,255,128,7]);assert.equal(restored.A.blob.type,"audio/wav");assert.equal(restored.A.name,"Sample.wav");assert.equal(restored.A.offset,1.25);assert.equal(restored.A.level,.43);assert.equal(restored.A.mute,true);});
test("previous Blob entries remain readable and absent entries stay absent",async()=>{const old={B:{blob:new Blob(["legacy"],{type:"audio/mp4"}),name:"Old",offset:0,level:.8,mute:false}};const restored=decodeLibraryEntry(old);assert.equal(await restored.B.blob.text(),"legacy");assert.equal(restored.B.blob.type,"audio/mp4");assert.equal(decodeLibraryEntry(undefined),undefined);assert.equal(decodeLibraryEntry(null),null);});
test("invalid stored binary audio is rejected instead of silently discarded",()=>{assert.throws(()=>decodeLibraryEntry({A:{bytes:new ArrayBuffer(0),type:"audio/wav"}}),/Ugyldig lagret lydfil/);assert.throws(()=>decodeLibraryEntry({A:{bytes:"not bytes",type:"audio/wav"}}),/Ugyldig lagret lydfil/);});

test("outdated followup in same revision cannot approve or reopen newer history",()=>{const x=followFixture();x.start();const row=x.report(),req={projectId:x.p.id,revision:1,followupKey:row.key,expectedEventCount:row.events.length};x.update("ready-for-review");const before=x.f.storage.getItem(PROJECT_INDEX_KEY);assert.throws(()=>x.i.changeFollowup({...req,status:"reviewed-by-user"}),{code:"STALE_REVIEW",message:/Åpne revisjonsplanen på nytt/});assert.equal(x.f.storage.getItem(PROJECT_INDEX_KEY),before);assert.equal(x.report().status,"ready-for-review");});
test("simultaneous status changes in same revision accept only first displayed version",async()=>{const x=followFixture();x.start();const row=x.report(),locks=queuedLocks(),a=createProductionWriteGate(x.i,locks),b=createProductionWriteGate(x.f.index(),locks),req={projectId:x.p.id,revision:1,followupKey:row.key,expectedEventCount:row.events.length};const r=await Promise.allSettled([a.changeFollowup({...req,status:"ready-for-review"}),b.changeFollowup({...req,status:"reviewed-by-user"})]);assert.deepEqual(r.map(x=>x.status),["fulfilled","rejected"]);assert.match(r[1].reason.message,/Åpne revisjonsplanen på nytt/);assert.equal(r[1].reason.code,"STALE_REVIEW");assert.equal(x.report().events.length,2);assert.equal(x.report().status,"ready-for-review");});
test("status change without displayed event count fails closed, refreshed no-op remains no-op",()=>{const x=followFixture();x.start();const row=x.report(),req={projectId:x.p.id,revision:1,followupKey:row.key,status:"in-progress"};const before=x.f.storage.getItem(PROJECT_INDEX_KEY);assert.throws(()=>x.i.changeFollowup(req),/Åpne revisjonsplanen på nytt/);assert.equal(x.i.changeFollowup({...req,expectedEventCount:row.events.length}).status,"no-change");assert.equal(x.f.storage.getItem(PROJECT_INDEX_KEY),before);});

test("outdated checkpoint for either followup action reports typed conflict without writes",()=>{const x=followFixture();x.start();const row=x.report();x.f.timeline("take-test-a",4);assert.equal(x.i.checkpoint(x.p.id,1).status,"recorded");const before=x.f.storage.getItem(PROJECT_INDEX_KEY);assert.throws(()=>x.i.changeFollowup({projectId:x.p.id,revision:1,followupKey:row.key,status:"ready-for-review",expectedEventCount:row.events.length}),{code:"STALE_REVIEW",message:/Kontrollpunktet er ikke lenger gjeldende/});assert.throws(()=>x.i.startFollowup({projectId:x.p.id,revision:1,taskId:row.currentTaskIds[0]}),{code:"STALE_REVIEW",message:/Kontrollpunktet er ikke lenger gjeldende/});assert.equal(x.f.storage.getItem(PROJECT_INDEX_KEY),before);});

import {buildProductionConnections} from "../public/filmwork-ai-production-connections.mjs";
function connectionFixture(){
 const f=fixture(),scene=captureScene({...f.scene,lines:[
 {...f.scene.lines[0],role:"A",text:"Jeg har bestemt meg.",duration:3,direction:"resolved",camera:"A"},
 {...f.scene.lines[0],role:"B",text:"Hva skal vi gjøre?",duration:4,direction:"uneasy",camera:"wide"}
 ]});
 takesModel.saveDirector(f.storage,"take-cross",scene);
 f.timeline("take-cross",7);
 return {f,p:f.index().create("Dramaturgi")};
}
test("cross-disciplinary review links immutable dialogue to actual full timeline",()=>{
 const {p}=connectionFixture(),r=buildProductionConnections(p);
 assert.equal(r.status,"reviewed");assert.equal(r.rows.length,2);
 assert.deepEqual(r.rows.map(x=>[x.filmStart,x.filmEnd,x.kind]),[[0,3,"explicit-decision"],[3,7,"question"]]);
 assert.equal(r.rows[0].settings.direction,"resolved");assert.equal(r.rows[0].settings.camera,"A");
 assert.deepEqual(r.rows[0].questions.map(q=>q.area),["dramaturgy","director","camera","lighting","editing","sound"]);
 assert.equal(r.script,"not-linked");assert.equal(r.recordedDialogue,"not-inspected");assert.equal(r.releaseReadiness,"not-assessed");
});
test("trimmed dialogue cue is excluded, subsequent complete cue uses film time",()=>{
 const {p}=connectionFixture(),s=p.revisions[0].snapshot;s.clips[0].start=1;s.duration=6;
 const r=buildProductionConnections(p);assert.equal(r.partialCues,1);assert.equal(r.rows.length,1);assert.equal(r.rows[0].filmStart,2);assert.equal(r.rows[0].filmEnd,6);
});
test("reordered clips and repeat occurrences use edited timeline offsets",()=>{
 const {p}=connectionFixture(),s=p.revisions[0].snapshot;
 s.clips=[{id:"b",source:"take-cross",start:3,end:7},{id:"a",source:"take-cross",start:0,end:3},{id:"c",source:"take-cross",start:0,end:3}];s.duration=10;
 assert.deepEqual(buildProductionConnections(p).rows.map(x=>[x.clipId,x.filmStart,x.filmEnd]),[["b",0,4],["a",4,7],["c",7,10]]);
});
test("legacy missing source stamp is not dialogue evidence",()=>{
 const {p}=connectionFixture();delete p.revisions[0].snapshot.sources[0].contentStamp;
 const r=buildProductionConnections(p);assert.equal(r.status,"missing");assert.equal(r.rows.length,0);
});
test("mismatched source identity cannot supply dialogue",()=>{
 const {p}=connectionFixture(),s=p.revisions[0].snapshot.sources[0],stamp=JSON.parse(s.contentStamp);stamp.id="take-other";s.contentStamp=JSON.stringify(stamp);
 assert.equal(buildProductionConnections(p).status,"missing");
});
test("invalid or duplicate timeline fails closed",()=>{
 const {p}=connectionFixture(),s=p.revisions[0].snapshot;s.clips.push({...s.clips[0]});s.duration=14;
 assert.equal(buildProductionConnections(p).status,"invalid-timeline");assert.equal(buildProductionConnections(p).rows.length,0);
});
test("stock segment is not counted as reviewed dialogue",()=>{
 const {p}=connectionFixture(),s=p.revisions[0].snapshot;s.stockIds.push("wide");s.clips.unshift({id:"stock",source:"wide",start:0,end:2});s.duration=9;
 const r=buildProductionConnections(p);assert.equal(r.status,"partial");assert.deepEqual(r.coverage,{totalClips:2,reviewedClips:1});assert.equal(r.rows[0].filmStart,2);
});
test("cross review reads saved revision and leaves project and storage unchanged",()=>{
 const {f,p}=connectionFixture(),before=JSON.stringify(p),stored=f.storage.getItem(PROJECT_INDEX_KEY),originals=f.originals();
 const r=buildProductionConnections(p);assert.deepEqual(buildProductionConnections(p),r);assert.equal(JSON.stringify(p),before);assert.equal(f.storage.getItem(PROJECT_INDEX_KEY),stored);assert.deepEqual(f.originals(),originals);
});
test("empty source coverage is missing rather than reviewed",()=>{
 const {p}=connectionFixture(),s=p.revisions[0].snapshot;s.sources=[];s.takeReviews=[];s.clips=[];s.duration=0;
 const r=buildProductionRevisionPlan(p);for(const a of ["director","camera","lighting"])assert.equal(r.coverage[a],"missing");
 assert.equal(buildProductionConnections(p).status,"missing");
});

function characterFixture(){
 const f=fixture(),scene=captureScene({...f.scene,lines:[
 ["A","Jeg vil dra."],["B","Jeg vil ikke dra."],["A","Jeg vil ikke dra."],["B","Hvorfor?"],["A","Jeg vil ikke svare."]
 ].map(([role,text])=>({...f.scene.lines[0],role,text,duration:2}))});
 takesModel.saveDirector(f.storage,"take-characters",scene);
 takesModel.saveDirector(f.storage,"take-other-characters",scene);
 f.timeline("take-characters",10);
 return {f,p:f.index().create("Karakterer")};
}
const characterReport=p=>buildProductionConnections(p).character;
test("character timeline reports literal goals, opposing statements, changed statement and alternative subtext",()=>{
 const {p}=characterFixture(),r=characterReport(p);
 assert.equal(r.completeLines,5);assert.equal(r.declarations.length,4);
 assert.deepEqual(r.events.map(e=>e.kind),["opposing-statements","changed-statement","question-followed-by-refusal"]);
 assert.deepEqual(r.events.map(e=>e.evidence.map(x=>x.filmStart)),[[0,2],[0,4],[6,8]]);
 assert.equal(r.events[2].alternatives.length,2);assert.ok(r.events.every(e=>e.certainty==="possible"&&e.requiresHumanReview));assert.equal(r.readOnly,true);
});
test("seamless cut between complete dialogue turns preserves same-take character evidence",()=>{
 const {p}=characterFixture(),s=p.revisions[0].snapshot;
 s.clips=[{id:"a",source:"take-characters",start:0,end:2},{id:"b",source:"take-characters",start:2,end:4}];s.duration=4;
 const r=characterReport(p);assert.equal(r.events.length,1);assert.equal(r.events[0].kind,"opposing-statements");assert.deepEqual(r.events[0].evidence.map(x=>x.clipId),["a","b"]);
});
test("partial intervening line breaks character evidence and does not invent complete statement",()=>{
 const {p}=characterFixture(),s=p.revisions[0].snapshot;
 s.clips=[{id:"a",source:"take-characters",start:0,end:3},{id:"b",source:"take-characters",start:4,end:6}];s.duration=5;
 const r=characterReport(p);assert.equal(r.partialLines,1);assert.equal(r.declarations.length,2);assert.equal(r.events.length,0);
});
test("character identity cannot be inferred from same role or identical text in another take",()=>{
 const {f,p}=characterFixture();f.put("filmwork-editing-pilot-v1",[{id:"a",source:"take-characters",start:0,end:2},{id:"b",source:"take-other-characters",start:2,end:4}]);
 p.revisions[0].snapshot=f.readSnapshot();const r=characterReport(p);
 assert.equal(r.declarations.length,2);assert.equal(r.events.length,0);assert.equal(r.identityScope,"same-source-take-only");
});
test("stock cut breaks character continuity even when returning to same source",()=>{
 const {p}=characterFixture(),s=p.revisions[0].snapshot;s.stockIds.push("wide");
 s.clips=[{id:"a",source:"take-characters",start:0,end:2},{id:"stock",source:"wide",start:0,end:2},{id:"b",source:"take-characters",start:4,end:6}];s.duration=6;
 assert.equal(characterReport(p).events.length,0);
});
test("character change uses edited order instead of original take order",()=>{
 const {p}=characterFixture(),s=p.revisions[0].snapshot;
 s.clips=[{id:"reverse-first",source:"take-characters",start:4,end:6},{id:"reverse-second",source:"take-characters",start:0,end:2}];s.duration=4;
 const r=characterReport(p);assert.equal(r.events.length,1);assert.equal(r.events[0].kind,"changed-statement");assert.deepEqual(r.events[0].evidence.map(e=>e.shot),[3,1]);assert.deepEqual(r.declarations.map(e=>e.polarity),["against","for"]);
});
test("repeated identical declaration does not create a fictional character change",()=>{
 const {p}=characterFixture(),s=p.revisions[0].snapshot;s.clips=[{id:"a",source:"take-characters",start:0,end:2},{id:"repeat",source:"take-characters",start:0,end:2}];s.duration=4;
 const r=characterReport(p);assert.equal(r.declarations.length,2);assert.equal(r.events.length,0);
});
test("missing evidence and invalid timeline cannot claim character observations",()=>{
 const {p}=characterFixture(),s=p.revisions[0].snapshot;delete s.sources[0].contentStamp;
 assert.equal(characterReport(p).completeLines,0);assert.equal(characterReport(p).events.length,0);
 s.duration=123;assert.equal(buildProductionConnections(p).status,"invalid-timeline");assert.equal(characterReport(p).declarations.length,0);
});
test("character analysis does not change stored revision or task IDs",()=>{
 const {f,p}=characterFixture(),before=JSON.stringify(p),raw=f.storage.getItem(PROJECT_INDEX_KEY),originals=f.originals(),plan=buildProductionRevisionPlan(p);
 assert.deepEqual(characterReport(p),characterReport(p));assert.equal(JSON.stringify(p),before);assert.equal(f.storage.getItem(PROJECT_INDEX_KEY),raw);assert.deepEqual(f.originals(),originals);assert.deepEqual(buildProductionRevisionPlan(p),plan);
});

function arcsFixture(){
 const f=fixture(),scene=(role,text)=>captureScene({...f.scene,lines:[{...f.scene.lines[0],role,text,duration:2}]});
 takesModel.saveDirector(f.storage,"take-arc-first",scene("A","Jeg vil dra."));
 takesModel.saveDirector(f.storage,"take-arc-second",scene("B","Jeg vil ikke dra."));
 f.put("filmwork-editing-pilot-v1",[{id:"a",source:"take-arc-first",start:0,end:2},{id:"b",source:"take-arc-second",start:0,end:2}]);
 const i=f.index(),p=i.create("Karakterforløp");
 const links=[{takeId:"take-arc-first",role:"A",characterId:"Ada"},{takeId:"take-arc-second",role:"B",characterId:"Ada"}];
 return {f,i,p,links,save:(rows=links,revision=1)=>i.setCharacterLinks({projectId:p.id,revision,links:rows})};
}
const arcs=p=>buildProductionConnections(p).arcs;
test("unlinked roles cannot create cross-take character history",()=>{
 const x=arcsFixture(),r=arcs(x.p);assert.equal(r.coverage.eligibleRoles,2);assert.equal(r.coverage.linkedRoles,0);assert.equal(r.events.length,0);
});
test("explicit same character ID connects different roles across takes in film order",()=>{
 const x=arcsFixture(),p=x.save().project,r=arcs(p);
 assert.equal(p.revisions.length,2);assert.equal(r.coverage.linkedDeclarations,2);assert.equal(r.characters.length,1);assert.equal(r.characters[0].sourceCount,2);
 assert.equal(r.events.length,1);assert.equal(r.events[0].kind,"cross-take-changed-statement");assert.equal(r.events[0].characterId,"Ada");
 assert.deepEqual(r.events[0].evidence.map(e=>[e.role,e.filmStart,e.polarity]),[["A",0,"for"],["B",2,"against"]]);
 assert.equal(r.events[0].requiresHumanReview,true);
});
test("different IDs never create a shared character arc",()=>{
 const x=arcsFixture(),p=x.save([x.links[0],{...x.links[1],characterId:"Bo"}]).project;
 assert.equal(arcs(p).characters.length,2);assert.equal(arcs(p).events.length,0);
});
test("saving links preserves historical revision and all original media metadata",()=>{
 const x=arcsFixture(),old=buildProductionConnections(x.p,1),originals=x.f.originals(),p=x.save().project;
 assert.deepEqual(buildProductionConnections(p,1),old);assert.deepEqual(p.revisions[0],x.p.revisions[0]);assert.deepEqual(p.revisions[1].snapshot,x.p.revisions[0].snapshot);
 assert.deepEqual(x.f.originals(),originals);assert.deepEqual(x.i.list()[0],p);assert.equal(x.i.overview(p.id).activeMatches,true);
 assert.deepEqual(buildProductionRevisionPlan(p,1).tasks,buildProductionRevisionPlan(p,2).tasks);
});
test("canonical no-op link order creates no additional revision",()=>{
 const x=arcsFixture();x.save();const raw=x.f.storage.getItem(PROJECT_INDEX_KEY);
 assert.equal(x.save([...x.links].reverse(),2).status,"no-change");assert.equal(x.f.storage.getItem(PROJECT_INDEX_KEY),raw);
});
test("stale character link write is rejected without altering saved checkpoint",()=>{
 const x=arcsFixture();x.save();const raw=x.f.storage.getItem(PROJECT_INDEX_KEY);
 assert.throws(()=>x.save([],1),{code:"STALE_CHARACTER_LINKS"});assert.equal(x.f.storage.getItem(PROJECT_INDEX_KEY),raw);
});
test("malformed, unknown, duplicate and unused role links fail without writes",()=>{
 const x=arcsFixture(),raw=x.f.storage.getItem(PROJECT_INDEX_KEY);
 for(const links of [[{...x.links[0],characterId:""}],[{...x.links[0],characterId:"Ada med mellomrom"}],[{...x.links[0],takeId:"take-unknown"}],[x.links[0],x.links[0]],[{...x.links[0],role:"B"}],[{...x.links[0],extra:true}]]){
  assert.throws(()=>x.save(links));assert.equal(x.f.storage.getItem(PROJECT_INDEX_KEY),raw);
 }
});
test("same ID in both roles of one take is rejected as ambiguous",()=>{
 const {f,p}=characterFixture(),i=f.index(),raw=f.storage.getItem(PROJECT_INDEX_KEY);
 assert.throws(()=>i.setCharacterLinks({projectId:p.id,revision:1,links:[{takeId:"take-characters",role:"A",characterId:"Ada"},{takeId:"take-characters",role:"B",characterId:"Ada"}]}),/tvetydig/);assert.equal(f.storage.getItem(PROJECT_INDEX_KEY),raw);
});
test("explicit removal creates a new revision without erasing prior identity history",()=>{
 const x=arcsFixture();x.save();const p=x.save([],2).project;
 assert.equal(p.revisions.length,3);assert.equal(buildProductionConnections(p,2).arcs.events.length,1);assert.equal(arcs(p).events.length,0);
});
test("ordinary checkpoint carries unchanged source links and drops removed source links",()=>{
 const x=arcsFixture();x.save();x.f.put("filmwork-sound-pilot-v1",{...soundModel.defaults(),master:.5});
 const p=x.i.checkpoint(x.p.id,2).project;assert.deepEqual(p.revisions[2].characterLinks,x.links);
 x.f.timeline("take-arc-first",2);const q=x.i.checkpoint(x.p.id,3).project;assert.deepEqual(q.revisions[3].characterLinks,[x.links[0]]);assert.equal(arcs(q).events.length,0);
});
test("reordered source clips reverse evidence order without asserting story chronology",()=>{
 const x=arcsFixture();x.save();x.f.put("filmwork-editing-pilot-v1",[{id:"b",source:"take-arc-second",start:0,end:2},{id:"a",source:"take-arc-first",start:0,end:2}]);
 const p=x.i.checkpoint(x.p.id,2).project,r=arcs(p);assert.equal(r.events.length,1);assert.deepEqual(r.events[0].evidence.map(e=>e.polarity),["against","for"]);
});
test("partial linked dialogue never becomes evidence of a character change",()=>{
 const x=arcsFixture();x.save();x.f.put("filmwork-editing-pilot-v1",[{id:"a",source:"take-arc-first",start:0,end:1},{id:"b",source:"take-arc-second",start:0,end:2}]);
 const p=x.i.checkpoint(x.p.id,2).project;assert.equal(arcs(p).coverage.linkedDeclarations,1);assert.equal(arcs(p).events.length,0);
});
test("two queued character writes accept only the first revision",async()=>{
 const x=arcsFixture(),locks=queuedLocks(),a=createProductionWriteGate(x.i,locks),b=createProductionWriteGate(x.f.index(),locks);
 const result=await Promise.allSettled([a.setCharacterLinks({projectId:x.p.id,revision:1,links:x.links}),b.setCharacterLinks({projectId:x.p.id,revision:1,links:[x.links[0]]})]);
 assert.deepEqual(result.map(r=>r.status),["fulfilled","rejected"]);assert.equal(result[1].reason.code,"STALE_CHARACTER_LINKS");assert.deepEqual(x.i.list()[0].revisions[1].characterLinks,x.links);
});
test("malformed persisted character links are rejected on register read",()=>{
 const x=arcsFixture();x.save();const data=JSON.parse(x.f.storage.getItem(PROJECT_INDEX_KEY));data.projects[0].revisions[1].characterLinks[0].characterId="invalid value";x.f.put(PROJECT_INDEX_KEY,data);
 assert.throws(()=>x.i.list(),/karakter-ID/);
});

test("invalid saved timeline cannot accept character identity writes",()=>{
 const x=arcsFixture(),data=JSON.parse(x.f.storage.getItem(PROJECT_INDEX_KEY));
 data.projects[0].revisions[0].snapshot.duration=99;x.f.put(PROJECT_INDEX_KEY,data);
 const raw=x.f.storage.getItem(PROJECT_INDEX_KEY);
 assert.throws(()=>x.save(),/Ugyldig tidslinje/);assert.equal(x.f.storage.getItem(PROJECT_INDEX_KEY),raw);
});
test("character links survive portable backup restore without changing the original",async()=>{
 const x=backupFixture(),i=createProductionIndex({storage:x.a,readSnapshot:()=>readProductionSnapshot({storage:x.a,takesModel,editingModel,soundModel}),makeId:()=>"unused",now:()=>"test"});
 const p=i.list()[0],role=arcs(p).eligible[0];assert.ok(role);
 const links=[{takeId:role.takeId,role:role.role,characterId:"Ada"}];
 const linked=i.setCharacterLinks({projectId:p.id,revision:1,links}).project;
 const raw=x.a.getItem(PROJECT_INDEX_KEY),restored=await x.restore(x.raw()),dest=x.open(restored.row);
 const other=createProductionIndex({storage:dest,readSnapshot:()=>{throw Error("read only");},makeId:()=>"unused"});
 assert.deepEqual(other.list()[0],linked);assert.equal(x.a.getItem(PROJECT_INDEX_KEY),raw);
});

import {buildDirectorBrief} from "../public/filmwork-ai-director-brief.mjs";
function briefFixture(){
 const f=fixture(),first=captureScene({...f.scene,lines:[["A","Jeg vil dra."],["B","Hvorfor?"],["A","Jeg vil ikke svare."]].map(([role,text])=>({...f.scene.lines[0],role,text,duration:2,direction:"inherit"}))}),second=captureScene({...f.scene,lines:[{...f.scene.lines[0],role:"B",text:"Jeg vil ikke dra.",duration:2,direction:"inherit"}]});
 takesModel.saveDirector(f.storage,"take-brief-first",first);takesModel.saveDirector(f.storage,"take-brief-second",second);
 f.put("filmwork-editing-pilot-v1",[{id:"a",source:"take-brief-first",start:0,end:6},{id:"b",source:"take-brief-second",start:0,end:2}]);
 const i=f.index(),p=i.create("Regissørbrief"),links=[{takeId:"take-brief-first",role:"A",characterId:"Ada"},{takeId:"take-brief-second",role:"B",characterId:"Ada"}];
 return {f,i,p:i.setCharacterLinks({projectId:p.id,revision:1,links}).project};
}
test("director brief joins complete goal declarations, dialogue markers, identity and edited time",()=>{
 const {p}=briefFixture(),r=buildDirectorBrief(p);
 assert.deepEqual(r.moments.map(m=>m.filmStart),[0,2,4,6]);assert.equal(r.moments[0].characterId,"Ada");assert.equal(r.moments[3].characterId,"Ada");
 assert.ok(r.moments[0].settings.camera);assert.ok(r.moments[0].questions.some(q=>q.area==="lighting"));
 assert.ok(r.moments[3].connections.some(c=>c.kind==="cross-take-changed-statement"));assert.equal(r.readOnly,true);
 assert.equal(r.coverage.script,"missing");assert.equal(r.sound.recordedDialogue,"not-inspected");assert.equal(r.releaseReadiness,"not-assessed");
});
test("registered effect cue at dialogue boundary appears only in the following segment",()=>{
 const {p}=briefFixture(),r=buildDirectorBrief(p);assert.deepEqual(r.moments.filter(m=>m.soundCue).map(m=>m.filmStart),[2]);
 assert.deepEqual(r.moments.filter(m=>m.endsAtEditBoundary).map(m=>m.filmEnd),[6,8]);
 assert.equal(r.sound.effectCue.time,2);assert.equal(r.sound.status,"settings-only");
});
test("muted effect or zero master cannot be reported as enabled",()=>{
 const {p}=briefFixture(),s=p.revisions.at(-1).snapshot;
 s.mix.effect.mute=true;assert.equal(buildDirectorBrief(p).sound.effectCue,null);
 s.mix.effect.mute=false;s.mix.master=0;const r=buildDirectorBrief(p);assert.equal(r.sound.effectCue,null);assert.ok(r.moments.every(m=>!m.soundCue));
});
test("out of timeline effect remains a technical task rather than a dialogue cue",()=>{
 const {p}=briefFixture(),s=p.revisions.at(-1).snapshot;s.mix.cue=8;
 const r=buildDirectorBrief(p);assert.equal(r.sound.effectCue.inTimeline,false);assert.ok(r.technicalTasks.some(t=>t.code==="cue-outside"));assert.ok(r.moments.every(m=>!m.soundCue));
});
test("actual scene adapters validate three alternative approaches without executable tokens",()=>{
 const {p}=briefFixture(),r=buildDirectorBrief(p);assert.equal(r.takes.length,2);
 for(const t of r.takes){assert.deepEqual(t.alternatives.map(a=>a.id),["tension","calm","dialogue"]);assert.ok(t.alternatives.some(a=>a.status==="available"));assert.equal(t.scope,"entire-source-take");assert.ok(t.alternatives.every(a=>!a.token&&!a.steps));}
});
test("brief department locks preserve corresponding fields and fully locked alternatives have no change",()=>{
 const {p}=briefFixture(),r=buildDirectorBrief(p,undefined,{preserve:["camera"]});
 assert.ok(r.takes.every(t=>t.alternatives.every(a=>a.changes.every(c=>c.specialist!=="film:camera-shots"))));
 const locked=buildDirectorBrief(p,undefined,{preserve:["director","camera","lighting"]});assert.ok(locked.takes.every(t=>t.alternatives.length===3&&t.alternatives.every(a=>a.status==="no-change")));
});
test("trimmed and unused source segments are distinguished from used timeline segments",()=>{
 const {p}=briefFixture(),s=p.revisions.at(-1).snapshot;s.clips[0].end=2;s.duration=4;
 const r=buildDirectorBrief(p);assert.deepEqual(r.moments.map(m=>m.filmStart),[0,2]);
 const a=r.takes[0].alternatives.find(a=>a.status==="available"&&a.unusedShots.length);assert.ok(a);assert.ok(a.unusedShots.every(n=>n>1));assert.ok(a.usedShots.every(n=>n===1));
});
test("repeated clip occurrences retain separate time evidence",()=>{
 const {p}=briefFixture(),s=p.revisions.at(-1).snapshot;
 s.clips=[{id:"a",source:"take-brief-first",start:0,end:2},{id:"b",source:"take-brief-first",start:0,end:2}];s.duration=4;
 p.revisions.at(-1).characterLinks=p.revisions.at(-1).characterLinks.slice(0,1);
 const r=buildDirectorBrief(p);assert.deepEqual(r.moments.map(m=>[m.clipId,m.filmStart]),[["a",0],["b",2]]);
});
test("invalid timeline cannot expose creative alternatives",()=>{
 const {p}=briefFixture();p.revisions.at(-1).snapshot.duration=100;
 const r=buildDirectorBrief(p);assert.equal(r.timelineStatus,"invalid-timeline");assert.deepEqual(r.moments,[]);assert.deepEqual(r.takes,[]);
});
test("old checkpoint brief remains independent of later identity links and current data",()=>{
 const {f,p}=briefFixture(),old=buildDirectorBrief(p,1),stored=f.storage.getItem(PROJECT_INDEX_KEY),before=JSON.stringify(p),originals=f.originals();
 assert.ok(old.moments.every(m=>m.characterId===null));assert.deepEqual(buildDirectorBrief(p,1),old);assert.equal(JSON.stringify(p),before);assert.equal(f.storage.getItem(PROJECT_INDEX_KEY),stored);assert.deepEqual(f.originals(),originals);
});
test("director brief only references existing revision task IDs",()=>{
 const {p}=briefFixture(),r=buildDirectorBrief(p),plan=buildProductionRevisionPlan(p);
 const ids=new Set(plan.tasks.map(t=>t.id));assert.ok([...r.technicalTasks,...r.missingTasks].every(t=>ids.has(t.id)));assert.ok(r.takes.every(t=>t.taskIds.every(id=>ids.has(id))));
});

import {PREPRODUCTION_KEY,newPlannedScene,validatePreproductionPlan,createPreproduction,compilePlannedScene,readPreproduction,inspectPreproduction,readPlannedSceneRequest,resolvePlannedScene,reviewPreproductionPlan} from "../public/filmwork-ai-preproduction.mjs";
function manuscriptFixture(){
 const data=new Map(),storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)},takes=[];
 const scene=newPlannedScene("scene-a");Object.assign(scene,{title:"Avreisen",purpose:"Et valg",roles:{A:"Ada",B:"Bo"},environment:1,lines:[{role:"A",text:"Jeg vil dra.",duration:3},{role:"B",text:"Hvorfor?",duration:2}]});
 const plan={title:"Avreisen",logline:"En beslutning får følger.",scenes:[scene]},context={id:"fw-test-1234",storage};
 const store=createPreproduction({storage,readTakes:()=>takes,now:()=>"test"});
 const addTake=(id="take-test-a",which=plan.scenes[0])=>{const compiled=compilePlannedScene({...plan,scenes:[which]},which.id),take={id,label:id,director:captureScene(compiled.scene)};takes.push(take);return take;};
 return {data,storage,takes,plan,context,store,addTake};
}
test("screenplay planning starts before first take or editing timeline",()=>{
 const x=manuscriptFixture();assert.equal(x.store.current(),null);
 const r=x.store.save({expectedRevision:0,plan:x.plan});assert.equal(r.status,"recorded");assert.equal(r.revision.number,1);
 assert.equal(x.storage.getItem("filmwork-director-v1"),null);assert.equal(x.storage.getItem("filmwork-takes-v1"),null);assert.equal(x.storage.getItem("filmwork-editing-pilot-v1"),null);
 assert.equal(inspectPreproduction(r.revision,[]).scenes[0].binding,null);
});
test("planned scene handoff preserves exact dialogue, roles and durations",()=>{
 const x=manuscriptFixture();x.plan.scenes[0].notes.camera="Vurder nærbilde.";
 x.store.save({expectedRevision:0,plan:x.plan});
 const before=x.storage.getItem(PREPRODUCTION_KEY),request=readPlannedSceneRequest("?planScene=scene-a&planRevision=1");
 const r=resolvePlannedScene({context:x.context,request});
 assert.deepEqual(r.scene.lines.map(({role,text,duration})=>({role,text,duration})),x.plan.scenes[0].lines);
 assert.equal(r.scene.environment,1);assert.equal(r.notes.camera,"Vurder nærbilde.");assert.equal(r.roles.A,"Ada");
 assert.equal(x.storage.getItem(PREPRODUCTION_KEY),before);assert.equal(x.storage.getItem("filmwork-director-v1"),null);
});
test("invalid duplicate, legacy and stale screenplay handoffs fail closed",()=>{
 const x=manuscriptFixture();x.store.save({expectedRevision:0,plan:x.plan});
 assert.equal(readPlannedSceneRequest("?sample=1"),null);
 assert.equal(readPlannedSceneRequest("?planScene=scene-a&planScene=other&planRevision=1").invalid,true);
 assert.throws(()=>resolvePlannedScene({context:{storage:x.storage},request:{sceneId:"scene-a",revision:1}}),/uisolert/);
 x.plan.logline="Ny premiss";x.store.save({expectedRevision:1,plan:x.plan});
 assert.throws(()=>resolvePlannedScene({context:x.context,request:{sceneId:"scene-a",revision:1}}),/utdatert/);
});
test("invalid character identities, lengths and scene structure cannot save",()=>{
 const x=manuscriptFixture(),bad=structuredClone(x.plan);
 bad.scenes[0].roles.B="Ada";assert.throws(()=>validatePreproductionPlan(bad),/karakter-ID/);
 bad.scenes[0].roles.B="Bo";bad.scenes[0].lines[0].duration=2.25;assert.throws(()=>validatePreproductionPlan(bad),/varighet/);
 bad.scenes[0].lines[0].duration=3;bad.scenes.push(structuredClone(bad.scenes[0]));assert.throws(()=>validatePreproductionPlan(bad),/unike scener/);
 assert.equal(x.store.current(),null);
});
test("unchanged manuscript is no-op and stale writes preserve stored revision",()=>{
 const x=manuscriptFixture();x.store.save({expectedRevision:0,plan:x.plan});const before=x.storage.getItem(PREPRODUCTION_KEY);
 assert.equal(x.store.save({expectedRevision:1,plan:x.plan}).status,"no-change");
 assert.throws(()=>x.store.save({expectedRevision:0,plan:x.plan}),{code:"STALE_PREPRODUCTION"});assert.equal(x.storage.getItem(PREPRODUCTION_KEY),before);
});
test("exact script matches remain candidates until explicit take binding",()=>{
 const x=manuscriptFixture(),r=x.store.save({expectedRevision:0,plan:x.plan}).revision,t=x.addTake();
 const b=inspectPreproduction(r,x.takes,[{id:"c",source:t.id,start:0,end:2}]);
 assert.equal(b.scenes[0].candidates.length,1);assert.equal(b.scenes[0].binding,null);assert.equal(b.scenes[0].editedSeconds,0);
 const linked=x.store.bindTake({expectedRevision:1,sceneId:"scene-a",takeId:t.id}).revision;
 const d=inspectPreproduction(linked,x.takes,[{id:"c",source:t.id,start:0,end:2}]);
 assert.equal(d.scenes[0].binding.status,"exact-match");assert.equal(d.scenes[0].editedSeconds,2);assert.deepEqual(d.scenes[0].usedClips,["c"]);
 assert.equal(x.store.history()[0].bindings.length,0);
});
test("a take with different dialogue cannot bind",()=>{
 const x=manuscriptFixture();x.store.save({expectedRevision:0,plan:x.plan});const t=x.addTake();t.director.scene.lines[0].text="Jeg blir.";
 const before=x.storage.getItem(PREPRODUCTION_KEY);assert.throws(()=>x.store.bindTake({expectedRevision:1,sceneId:"scene-a",takeId:t.id}),/samsvarer ikke/);assert.equal(x.storage.getItem(PREPRODUCTION_KEY),before);
});
test("changed immutable source recipe is not reported as the bound take",()=>{
 const x=manuscriptFixture();x.store.save({expectedRevision:0,plan:x.plan});const t=x.addTake(),r=x.store.bindTake({expectedRevision:1,sceneId:"scene-a",takeId:t.id}).revision;
 t.director.scene.lines[0].camera="A";const report=inspectPreproduction(r,x.takes,[{id:"c",source:t.id,start:0,end:2}]);
 assert.equal(report.scenes[0].binding.status,"missing-or-changed");assert.equal(report.scenes[0].editedSeconds,0);
});
test("one take cannot be confirmed for two distinct planned scenes",()=>{
 const x=manuscriptFixture(),second=structuredClone(x.plan.scenes[0]);second.id="scene-b";second.title="Samme replikk";x.plan.scenes.push(second);
 x.store.save({expectedRevision:0,plan:x.plan});const t=x.addTake();x.store.bindTake({expectedRevision:1,sceneId:"scene-a",takeId:t.id});
 assert.throws(()=>x.store.bindTake({expectedRevision:2,sceneId:"scene-b",takeId:t.id}),/annen scene/);
});
test("notes-only revisions preserve binding while identity or dialogue changes invalidate it",()=>{
 const x=manuscriptFixture();x.store.save({expectedRevision:0,plan:x.plan});const t=x.addTake();x.store.bindTake({expectedRevision:1,sceneId:"scene-a",takeId:t.id});
 x.plan.scenes[0].notes.sound="Stillhet";let r=x.store.save({expectedRevision:2,plan:x.plan}).revision;assert.equal(r.bindings.length,1);
 x.plan.scenes[0].roles.A="Kari";r=x.store.save({expectedRevision:3,plan:x.plan}).revision;assert.equal(r.bindings.length,0);assert.equal(x.store.history()[1].bindings.length,1);
});
test("explicit removal and no-op take binding preserve prior revisions",()=>{
 const x=manuscriptFixture();x.store.save({expectedRevision:0,plan:x.plan});const t=x.addTake();x.store.bindTake({expectedRevision:1,sceneId:"scene-a",takeId:t.id});
 assert.equal(x.store.bindTake({expectedRevision:2,sceneId:"scene-a",takeId:t.id}).status,"no-change");
 assert.equal(x.store.bindTake({expectedRevision:2,sceneId:"scene-a",takeId:null}).revision.bindings.length,0);
 assert.equal(x.store.history()[1].bindings[0].takeId,t.id);
});
test("portable backup retains manuscript revisions without changing original workspace",async()=>{
 const x=backupFixture(),f=manuscriptFixture(),store=createPreproduction({storage:x.a,now:()=>"test"});store.save({expectedRevision:0,plan:f.plan});
 const raw=x.a.getItem(PREPRODUCTION_KEY),restored=await x.restore(x.raw()),dest=x.open(restored.row);
 assert.equal(dest.getItem(PREPRODUCTION_KEY),raw);assert.equal(x.a.getItem(PREPRODUCTION_KEY),raw);
 assert.deepEqual(readPreproduction(dest).revisions,readPreproduction(x.a).revisions);
});

test("preproduction analysis links authored character IDs across planned scenes before a take exists",()=>{
 const x=manuscriptFixture(),s=newPlannedScene("scene-b");
 Object.assign(s,{title:"Tilbake",purpose:"Et nytt valg",roles:{A:"Bo",B:"Ada"},lines:[{role:"B",text:"Jeg vil ikke dra.",duration:3}]});
 x.plan.scenes.push(s);const before=JSON.stringify(x.plan),r=reviewPreproductionPlan(x.plan);
 assert.equal(r.readOnly,true);assert.equal(r.plannedDuration,8);assert.equal(r.events.length,1);assert.equal(r.events[0].characterId,"Ada");
 assert.deepEqual(r.events[0].evidence.map(e=>[e.sceneId,e.role,e.plannedStart,e.polarity]),[["scene-a","A",0,"for"],["scene-b","B",5,"against"]]);
 assert.equal(JSON.stringify(x.plan),before);assert.equal(x.store.current(),null);
});
test("preproduction review never equates local role letters or ambiguous declarations",()=>{
 const x=manuscriptFixture(),s=newPlannedScene("scene-b");
 Object.assign(s,{title:"Tilbake",roles:{A:"Kari",B:"Ada"},lines:[{role:"A",text:"Jeg vil ikke dra.",duration:2},{role:"B",text:"Kanskje jeg vil ikke dra.",duration:2}]});
 x.plan.scenes.push(s);const r=reviewPreproductionPlan(x.plan);
 assert.equal(r.events.length,0);assert.equal(r.scenes[1].goals.length,1);assert.equal(r.scenes[1].goals[0].characterId,"Kari");
 assert.ok(r.scenes[1].questions.some(q=>q.includes("annerledes")));
});
test("canonical screenplay field order does not change dialogue identity or create extra revision",()=>{
 const x=manuscriptFixture();x.store.save({expectedRevision:0,plan:x.plan});
 const l=x.plan.scenes[0].lines[0];x.plan.scenes[0].lines[0]={duration:l.duration,text:l.text,role:l.role};
 assert.equal(x.store.save({expectedRevision:1,plan:x.plan}).status,"no-change");
 assert.equal(compilePlannedScene(x.plan,"scene-a").scene.lines[0].text,l.text);
});

import {buildShootingPlan} from "../public/filmwork-ai-shooting-plan.mjs";
function shootingFixture(){
 const x=manuscriptFixture(),first=x.plan.scenes[0];
 const add=(id,title,environment,role,text,duration)=>{
  const s=newPlannedScene(id);Object.assign(s,{title,environment,roles:{A:"Bo",B:"Ada"},lines:[{role,text,duration}]});x.plan.scenes.push(s);return s;
 };
 add("scene-b","Korridor",2,"B","Jeg vil ikke dra.",3);
 add("scene-c","Retur",1,"B","Jeg har bestemt meg.",2);
 const save=()=>x.store.save({expectedRevision:0,plan:x.plan}).revision;
 const bind=(takeId,sceneId="scene-a",expectedRevision=1)=>x.store.bindTake({expectedRevision,sceneId,takeId}).revision;
 return {...x,save,bind,first};
}
test("shooting schedule groups film sets without changing authored order or time",()=>{
 const x=shootingFixture(),rev=x.save(),before=JSON.stringify(rev),r=buildShootingPlan(rev);
 assert.deepEqual(r.schedules.map(s=>s.sceneIds),[["scene-a","scene-b","scene-c"],["scene-a","scene-c","scene-b"]]);
 assert.deepEqual(r.schedules.map(s=>s.setTransitions),[2,1]);assert.equal(r.possibleSetTransitionsAvoided,1);
 assert.deepEqual(r.scenes.map(s=>s.plannedStart),[0,5,8]);assert.equal(r.plannedDuration,10);assert.equal(r.summary.capture,3);
 assert.equal(JSON.stringify(rev),before);assert.equal(r.readOnly,true);
});
test("continuity follows explicit character IDs in script order not shooting order",()=>{
 const x=shootingFixture(),r=buildShootingPlan(x.save()),s=r.scenes[2];
 assert.equal(s.continuity.find(x=>x.characterId==="Ada").previousSceneId,"scene-b");assert.equal(s.continuity.find(x=>x.characterId==="Bo").previousSceneId,"scene-b");
 assert.equal(s.segments[0].characterId,"Ada");assert.ok(s.segments[0].markers.includes("explicit-decision"));
 assert.equal(s.checks.length,6);assert.ok(r.scenes[1].questions.some(q=>q.includes("standpunkt")));
});
test("unconfirmed matching take is queued for choice instead of unnecessary capture",()=>{
 const x=shootingFixture(),rev=x.save(),t=x.addTake(),r=buildShootingPlan(rev,{takes:x.takes});
 assert.equal(r.scenes[0].action,"confirm-take");assert.equal(r.scenes[0].candidates[0].takeId,t.id);
 assert.ok(r.schedules.every(s=>!s.sceneIds.includes("scene-a")));assert.equal(r.summary.capture,2);
});
test("confirmed exact take is not scheduled again and repeated clips do not inflate unique coverage",()=>{
 const x=shootingFixture();x.save();const t=x.addTake(),rev=x.bind(t.id);
 const r=buildShootingPlan(rev,{takes:x.takes,clips:[{id:"a",source:t.id,start:0,end:3},{id:"repeat",source:t.id,start:0,end:3},{id:"b",source:t.id,start:3,end:4}]});
 const s=r.scenes[0];assert.equal(s.action,"captured");assert.equal(s.coverage.uniqueSourceSeconds,4);assert.equal(s.coverage.editedSeconds,7);
 assert.deepEqual(s.segments.map(l=>l.coverage),["complete","partial"]);assert.equal(s.coverage.completeSegments,1);
});
test("separate adjacent source intervals combine for unique complete segment coverage",()=>{
 const x=shootingFixture();x.save();const t=x.addTake(),rev=x.bind(t.id);
 const r=buildShootingPlan(rev,{takes:x.takes,clips:[{id:"a",source:t.id,start:1.5,end:3},{id:"b",source:t.id,start:0,end:1.5},{id:"c",source:t.id,start:3,end:5}]});
 assert.deepEqual(r.scenes[0].segments.map(s=>s.coverage),["complete","complete"]);assert.equal(r.scenes[0].coverage.uniqueSourceSeconds,5);
});
test("unreadable or missing timeline is unknown rather than empty footage",()=>{
 const x=shootingFixture();x.save();const t=x.addTake(),rev=x.bind(t.id);
 for(const timelineStatus of ["missing","invalid"]){const r=buildShootingPlan(rev,{takes:x.takes,timelineStatus});assert.equal(r.scenes[0].coverage,null);assert.ok(r.scenes[0].segments.every(s=>s.coverage===null));}
 const r=buildShootingPlan(rev,{takes:x.takes,clips:[{id:"bad",source:t.id,start:0,end:99}]});assert.equal(r.timelineStatus,"unknown");assert.equal(r.scenes[0].coverage,null);
});
test("confirmed capture with no used clips is distinct from uninspectable timeline",()=>{
 const x=shootingFixture();x.save();const t=x.addTake(),r=buildShootingPlan(x.bind(t.id),{takes:x.takes,clips:[]});
 assert.equal(r.scenes[0].coverage.uniqueSourceSeconds,0);assert.deepEqual(r.scenes[0].segments.map(s=>s.coverage),["absent","absent"]);
});
test("changed source or missing take requires explicit review not automatic recapture",()=>{
 const x=shootingFixture();x.save();const t=x.addTake(),rev=x.bind(t.id);t.director.scene.lines[0].camera="A";
 for(const takes of [x.takes,[]]){const r=buildShootingPlan(rev,{takes});assert.equal(r.scenes[0].action,"review-binding");assert.equal(r.scenes[0].coverage,null);assert.ok(r.schedules.every(s=>!s.sceneIds.includes("scene-a")));}
});
test("source environment mismatch is visible even with exact dialogue and binding",()=>{
 const x=shootingFixture();x.save();const t=x.addTake();t.director.scene.environment=0;
 const r=buildShootingPlan(x.bind(t.id),{takes:x.takes});assert.equal(r.scenes[0].action,"review-environment");assert.equal(r.scenes[0].actualEnvironment,0);
 assert.ok(r.warnings.some(w=>w.code==="environment-mismatch"));assert.equal(r.summary.exactBindings,1);
});
test("same matching take across scenes remains ambiguous until explicitly bound",()=>{
 const x=manuscriptFixture(),s=structuredClone(x.plan.scenes[0]);s.id="scene-b";x.plan.scenes.push(s);
 const rev=x.store.save({expectedRevision:0,plan:x.plan}).revision,t=x.addTake();
 const r=buildShootingPlan(rev,{takes:x.takes});assert.equal(r.summary.confirm,2);assert.ok(r.scenes.every(s=>s.candidates[0].eligibleSceneCount===2));
 const linked=x.store.bindTake({expectedRevision:1,sceneId:"scene-a",takeId:t.id}).revision,b=buildShootingPlan(linked,{takes:x.takes});assert.equal(b.scenes[1].action,"capture");
});
test("unavailable register blocks all capture suggestions",()=>{
 const x=shootingFixture(),r=buildShootingPlan(x.save(),{takeStatus:"unavailable",timelineStatus:"invalid"});
 assert.equal(r.summary.capture,0);assert.equal(r.summary.review,3);assert.equal(r.capacity.takeSlots,null);assert.ok(r.schedules.every(s=>!s.sceneIds.length));
});
test("take and timeline capacity limits are explicitly reported",()=>{
 const x=shootingFixture(),r=buildShootingPlan(x.save(),{takeLimit:2,clipLimit:2});
 assert.ok(r.warnings.some(w=>w.code==="take-capacity"));assert.ok(r.warnings.some(w=>w.code==="timeline-capacity"));assert.equal(r.capacity.minimumNewTakes,3);
});
test("duplicate source IDs and duplicate timeline clips cannot be used as reliable evidence",()=>{
 const x=shootingFixture();x.save();const t=x.addTake(),rev=x.bind(t.id);
 assert.throws(()=>buildShootingPlan(rev,{takes:[t,t]}),/Ugyldig opptaksregister/);
 const clip={id:"a",source:t.id,start:0,end:3},r=buildShootingPlan(rev,{takes:x.takes,clips:[clip,clip]});assert.equal(r.timelineStatus,"unknown");assert.equal(r.scenes[0].coverage,null);
});

test("shooting plan exposes three non-executable camera storyboards for every planned scene",()=>{
 const x=shootingFixture(),rev=x.save(),before=JSON.stringify(rev),stored=x.storage.getItem(PREPRODUCTION_KEY);
 const report=buildShootingPlan(rev);
 for(const s of report.scenes){
  assert.equal(s.cameraSequences.duration,s.duration);
  assert.deepEqual(s.cameraSequences.options.map(o=>o.id),["dialogue","reaction","tension"]);
  assert.ok(s.cameraSequences.options.every(o=>!Object.hasOwn(o,"steps")&&o.shots.length===s.segments.length&&o.geometrySamples===3*s.segments.length));
 }
 assert.equal(JSON.stringify(rev),before);assert.equal(x.storage.getItem(PREPRODUCTION_KEY),stored);
 assert.equal(x.storage.getItem("filmwork-director-v1"),null);
});
test("camera storyboard uses the manuscript rather than rewriting confirmed captured camera settings",()=>{
 const x=shootingFixture();x.save();const t=x.addTake();t.director.scene.lines[1].cameraSetup.lens=85;
 const rev=x.bind(t.id),before=JSON.stringify(t),r=buildShootingPlan(rev,{takes:x.takes});
 assert.equal(r.scenes[0].action,"captured");
 assert.equal(r.scenes[0].cameraSequences.options[0].shots[1].after.lens,50);
 assert.equal(JSON.stringify(t),before);
});

import {buildPostproductionPlan,readPostproductionInputs,readPostproductionRequest,resolvePostproductionPreview} from "../public/filmwork-ai-postproduction-plan.mjs";
const postModels={takes:takesModel,editing:editingModel,sound:soundModel};
function postFixture({silent=false,protect=false,environmentMismatch=false,bind=true}={}){
 const x=manuscriptFixture(),first=x.plan.scenes[0],second=newPlannedScene("scene-b");
 first.lines=[{role:"A",text:"",duration:2},{role:"A",text:silent?"":"Hvorfor?",duration:3},{role:"B",text:silent?"":"Jeg har bestemt meg.",duration:2},{role:"B",text:"",duration:2}];
 Object.assign(second,{title:"Beslutningen",environment:2,roles:{A:"Bo",B:"Ada"},lines:[{role:"B",text:"Jeg vil dra.",duration:3}]});
 x.plan.scenes.push(second);
 const store=createPreproduction({storage:x.storage,readTakes:()=>takesModel.read(x.storage),now:()=>"test"});
 let rev=store.save({expectedRevision:0,plan:x.plan}).revision;
 const a=compilePlannedScene(x.plan,first.id).scene,b=compilePlannedScene(x.plan,second.id).scene;
 if(protect){a.lines[0].motion="walk";a.lines.at(-1).cameraSetup.mode="arc";}
 if(environmentMismatch)a.environment=0;
 const t1=takesModel.saveDirector(x.storage,"take-post-a",captureScene(a)),t2=takesModel.saveDirector(x.storage,"take-post-b",captureScene(b));
 if(bind){rev=store.bindTake({expectedRevision:1,sceneId:first.id,takeId:t1.id}).revision;rev=store.bindTake({expectedRevision:2,sceneId:second.id,takeId:t2.id}).revision;}
 const clips=[{id:"old-b",source:t2.id,start:0,end:3},{id:"old-a",source:t1.id,start:0,end:9}],mix={...soundModel.defaults(),pulse:{level:.7,mute:false},cue:3.5};
 const put=(key,value)=>x.storage.setItem(key,JSON.stringify(value));put("filmwork-editing-pilot-v1",clips);put("filmwork-sound-pilot-v1",mix);
 const build=()=>buildPostproductionPlan(rev,readPostproductionInputs(x.storage,postModels),postModels);
 const preview=profile=>resolvePostproductionPreview({context:x.context,request:{revision:rev.number,profile},models:postModels});
 return {...x,store,rev,t1,t2,clips,mix,put,build,preview};
}
test("three coordinated postproduction options follow confirmed screenplay order, not old edit order",()=>{
 const x=postFixture(),r=x.build();
 assert.equal(r.status,"ready");assert.equal(r.confirmedScenes,2);assert.equal(r.original.duration,12);
 assert.deepEqual(r.options.map(o=>o.id),["faithful","dialogue","compact"]);
 for(const o of r.options)assert.deepEqual(o.clips.map(c=>c.source),[x.t1.id,x.t2.id]);
 assert.deepEqual(r.options.map(o=>o.duration),[12,12,10]);assert.deepEqual(r.options.map(o=>o.trimmedSeconds),[0,0,2]);
 assert.equal(r.readOnly,true);
});
test("compact edit trims only safe silent edges and preserves every spoken planned segment",()=>{
 const x=postFixture(),r=x.build(),o=r.options[2];
 assert.deepEqual(o.clips.map(c=>[c.start,c.end]),[[1,8],[0,3]]);
 assert.deepEqual(o.moments.filter(m=>m.text).map(m=>[m.text,m.filmStart,m.filmEnd,m.fullSegment]),[["Hvorfor?",1,4,true],["Jeg har bestemt meg.",4,6,true],["Jeg vil dra.",7,10,true]]);
 assert.equal(o.transitions[0].time,7);assert.equal(o.transitions[0].environmentChange,true);
 assert.ok(o.moments.filter(m=>m.text).every(m=>m.fullSegment));
});
test("entire silent scenes and authored edge action or camera moves are never trimmed",()=>{
 for(const input of [{silent:true},{protect:true}]){
  const x=postFixture(input),o=x.build().options[2];assert.equal(o.trimmedSeconds,0);assert.equal(o.duration,12);
 }
});
test("faithful cue maps uniquely to identical source time even when clip order changes",()=>{
 const x=postFixture(),r=x.build(),o=r.options[0];
 assert.equal(o.cue.status,"source-anchored");assert.equal(o.cue.original,3.5);assert.equal(o.cue.proposed,.5);assert.equal(o.mix.cue,.5);
 assert.equal(o.mix.master,x.mix.master);assert.equal(o.mix.effect.level,x.mix.effect.level);
});
test("dialogue-first mix limits background without increasing tracks or changing master",()=>{
 const x=postFixture(),o=x.build().options[1];
 assert.equal(o.mix.room.level,.35);assert.equal(o.mix.pulse.level,.12);assert.equal(o.mix.effect.level,.4);assert.equal(o.mix.master,x.mix.master);
 assert.deepEqual(o.gains,soundModel.gains(o.mix));assert.equal(o.recordedDialogue,"not-inspected");
 assert.equal(o.cue.status,"source-anchored");
});
test("trimmed effect anchor is replaced only by an explicit silent-window suggestion",()=>{
 const x=postFixture(),o=x.build().options[2];
 assert.equal(o.cue.status,"suggested-silent-window");assert.equal(o.mix.cue,.25);
 const m=o.moments.find(m=>m.kind==="silence"&&o.mix.cue>=m.filmStart&&o.mix.cue+.35<=m.filmEnd);assert.ok(m);
});
test("repeated source positions or cross-cut effects cannot be called uniquely anchored",()=>{
 const x=postFixture();
 for(const [clips,cue] of [
  [[{id:"a",source:x.t1.id,start:0,end:9},{id:"repeat",source:x.t1.id,start:0,end:2}],.5],
  [[{id:"a",source:x.t1.id,start:0,end:2},{id:"b",source:x.t2.id,start:0,end:3}],1.9]
 ]){
  x.put("filmwork-editing-pilot-v1",clips);x.put("filmwork-sound-pilot-v1",{...x.mix,cue});const o=x.build().options[0];
  assert.equal(o.cue.status,"muted-unresolved");assert.equal(o.mix.effect.mute,true);
 }
});
test("muted tracks and zero master never activate an effect or background track",()=>{
 const x=postFixture();x.put("filmwork-sound-pilot-v1",{...x.mix,master:0,effect:{level:.65,mute:true},pulse:{level:.7,mute:true}});
 for(const o of x.build().options){assert.equal(o.cue.status,"disabled");assert.equal(o.mix.effect.mute,true);assert.equal(o.mix.pulse.mute,true);assert.equal(o.mix.master,0);assert.ok(Object.values(o.gains).every(g=>g===0));}
});
test("missing baseline timeline or mix never invents a source anchor",()=>{
 const x=postFixture();x.data.delete("filmwork-editing-pilot-v1");x.data.delete("filmwork-sound-pilot-v1");
 const r=x.build();assert.equal(r.status,"ready");assert.equal(r.original.duration,null);assert.equal(r.original.mixStatus,"missing");
 assert.equal(r.options[0].cue.status,"muted-unresolved");assert.equal(r.options[1].cue.status,"suggested-silent-window");
});
test("invalid current timeline or mix blocks preview instead of repairing existing data",()=>{
 const x=postFixture();x.put("filmwork-sound-pilot-v1",{...x.mix,master:5});
 assert.ok(x.build().blockers.some(b=>b.code==="mix"));assert.equal(x.build().options.length,0);
 x.put("filmwork-sound-pilot-v1",x.mix);x.put("filmwork-editing-pilot-v1",[{id:"x",source:"unknown",start:0,end:2}]);
 assert.ok(x.build().blockers.some(b=>b.code==="timeline"));assert.equal(x.build().options.length,0);
});
test("missing or changed take and environment mismatch block incomplete montage",()=>{
 const a=postFixture({bind:false});assert.equal(a.build().status,"blocked");assert.equal(a.build().confirmedScenes,0);assert.equal(a.build().options.length,0);
 const b=postFixture({environmentMismatch:true});assert.ok(b.build().blockers.some(x=>x.code==="environment"));assert.equal(b.build().options.length,0);
 const c=postFixture(),takes=takesModel.read(c.storage);takes[0].director.scene.lines[0].camera="B";c.put("filmwork-takes-v1",takes);
 assert.ok(c.build().blockers.some(x=>x.code==="unconfirmed-take"));assert.equal(c.build().options.length,0);
});
test("manuscripts exceeding six clips never silently produce a partial film",()=>{
 const x=manuscriptFixture();for(let i=0;i<6;i++)x.plan.scenes.push({...structuredClone(x.plan.scenes[0]),id:"extra-"+i});
 const r=x.store.save({expectedRevision:0,plan:x.plan}).revision,report=buildPostproductionPlan(r,{takes:[]},postModels);
 assert.ok(report.blockers.some(b=>b.code==="capacity"));assert.equal(report.options.length,0);
});
test("preview resolves latest revision and is read-only across all project keys",()=>{
 const x=postFixture(),before=JSON.stringify([...x.data]),r=x.preview("compact");
 assert.equal(r.revision,3);assert.equal(r.option.duration,10);assert.equal(JSON.stringify([...x.data]),before);
 assert.deepEqual(x.build(),x.build());assert.equal(JSON.stringify([...x.data]),before);
 x.plan.logline="Endret";x.store.save({expectedRevision:3,plan:x.plan});assert.throws(()=>x.preview("compact"),/utdatert/);
});
test("invalid, legacy, duplicate and conflicting preview requests fail closed",()=>{
 const x=postFixture();assert.equal(readPostproductionRequest("?room=sound"),null);
 for(const search of ["?postPlan=unknown&postRevision=3","?postPlan=faithful&postRevision=3&postRevision=4","?postPlan=compact&postRevision=3&room=cinema","?postPlan=faithful&postRevision=3&film=x","?postPlan=faithful"]){
  assert.equal(readPostproductionRequest(search).invalid,true);
  assert.throws(()=>resolvePostproductionPreview({context:x.context,request:readPostproductionRequest(search),models:postModels}),/Ugyldig/);
 }
 assert.deepEqual(readPostproductionRequest("?postPlan=dialogue&postRevision=3"),{profile:"dialogue",revision:3});
 assert.throws(()=>resolvePostproductionPreview({context:{storage:x.storage},request:{profile:"dialogue",revision:3},models:postModels}),/uisolert/);
});

import {buildProductionWorkflow,prepareProductionVariant,createProductionVariant,VARIANT_SOURCE_KEYS} from "../public/filmwork-ai-production-workflow.mjs";
function workflowFixture(){
 const x=postFixture(),models={...postModels,portfolio:globalThis.FilmWorkPortfolio};
 const data=new Map(),storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
 const row=createWorkspace(storage,{id:"fw-original-film-1234",title:"Originalfilm"}),prefix=id=>"filmwork-workspace:"+id+":";
 const open=id=>({getItem:k=>storage.getItem(prefix(id)+k),setItem:(k,v)=>storage.setItem(prefix(id)+k,v),removeItem:k=>storage.removeItem(prefix(id)+k)});
 const context={...row,storage:open(row.id)};
 for(const [k,v] of x.data)context.storage.setItem(k,v);
 const locks={request:async(name,options,fn)=>{assert.equal(name,"filmwork-isolated-workspaces-directory");assert.equal(options.mode,"exclusive");return fn();}};
 const prepare=(profile="compact")=>prepareProductionVariant({context,profile,models});
 const create=(approved,extra={})=>createProductionVariant({context,approved,storage,models,locks,makeId:()=>"fw-working-variant-1234",...extra});
 const report=()=>buildProductionWorkflow(context.storage,models);
 return {...x,data,storage,context,models,open,prefix,locks,prepare,create,report};
}
test("unified workflow starts with manuscript before any captured film",()=>{
 const x=manuscriptFixture(),r=buildProductionWorkflow(x.storage,{...postModels,portfolio:globalThis.FilmWorkPortfolio});
 assert.equal(r.status,"no-manuscript");assert.equal(r.next,"script");assert.equal(r.readOnly,true);
});
test("unified workflow distinguishes confirmed sources from existing custom edit",()=>{
 const x=workflowFixture(),before=JSON.stringify([...x.data]),r=x.report();
 assert.equal(r.revision,3);assert.equal(r.stages.find(s=>s.id==="capture").status,"recorded");
 assert.equal(r.stages.find(s=>s.id==="preview").status,"available");assert.equal(r.stages.find(s=>s.id==="edit").status,"recorded");
 assert.equal(r.next,"preview");assert.deepEqual(r.matchingProfiles,[]);assert.deepEqual(r.matchingArrangements,[]);
 assert.equal(JSON.stringify([...x.data]),before);
});
test("prepare variant is read-only and copies only screenplay, takes, selected timeline and mix",()=>{
 const x=workflowFixture(),before=JSON.stringify([...x.data]),p=x.prepare(),b=JSON.parse(p.raw);
 assert.equal(p.duration,10);assert.equal(p.dialogue,"not-copied");assert.deepEqual(Object.keys(b.data),VARIANT_SOURCE_KEYS);
 assert.equal(b.data[PREPRODUCTION_KEY],x.context.storage.getItem(PREPRODUCTION_KEY));
 assert.deepEqual(JSON.parse(b.data["filmwork-takes-v1"]),x.models.takes.read(x.context.storage));
 assert.equal(JSON.stringify([...x.data]),before);
});
test("approved working variant is independently editable and preserves original project and history",async()=>{
 const x=workflowFixture(),before=VARIANT_SOURCE_KEYS.map(k=>x.context.storage.getItem(k)),p=x.prepare(),r=await x.create(p,{title:"Min alternative film"});
 assert.equal(r.row.title,"Min alternative film");assert.equal(r.dialogue,"not-copied");assert.equal(listWorkspaces(x.storage).length,2);
 const dest=x.open(r.row.id);assert.equal(x.models.editing.duration(JSON.parse(dest.getItem("filmwork-editing-pilot-v1"))),10);
 assert.equal(dest.getItem(PREPRODUCTION_KEY),before[0]);assert.equal(dest.getItem("filmwork-screening-v1"),null);assert.equal(dest.getItem("filmwork-portfolio-v1"),null);assert.equal(dest.getItem(PROJECT_INDEX_KEY),null);
 assert.equal(buildProductionWorkflow(dest,x.models).next,"review");
 dest.setItem("filmwork-sound-pilot-v1",JSON.stringify({...soundModel.defaults(),master:.2}));
 assert.deepEqual(VARIANT_SOURCE_KEYS.map(k=>x.context.storage.getItem(k)),before);
});
test("unrelated and stale screening or archive cannot mark active film reviewed",async()=>{
 const x=workflowFixture(),r=await x.create(x.prepare()),dest=x.open(r.row.id),m=x.models,clips=JSON.parse(dest.getItem("filmwork-editing-pilot-v1")),takes=m.takes.read(dest),mix=JSON.parse(dest.getItem("filmwork-sound-pilot-v1"));
 dest.setItem("filmwork-screening-v1","stale");assert.equal(buildProductionWorkflow(dest,m).active.screened,false);
 dest.setItem("filmwork-screening-v1",m.portfolio.signature(clips,takes,mix));assert.equal(buildProductionWorkflow(dest,m).next,"archive");
 const film=m.portfolio.snapshot({id:"film-variant",title:"Variant",briefId:"free-film",clips,takes,mix,screened:true,createdAt:"test"});
 m.portfolio.deliver(dest,film);assert.equal(buildProductionWorkflow(dest,m).next,"archived");assert.deepEqual(buildProductionWorkflow(dest,m).archiveIds,["film-variant"]);
 dest.setItem("filmwork-sound-pilot-v1",JSON.stringify({...mix,master:.1}));const changed=buildProductionWorkflow(dest,m);assert.equal(changed.active.screened,false);assert.deepEqual(changed.archiveIds,[]);assert.equal(changed.next,"review");
});
test("variant creation rejects source edits after approval without staging any data",async()=>{
 const x=workflowFixture(),p=x.prepare();x.context.storage.setItem("filmwork-sound-pilot-v1",JSON.stringify({...x.mix,master:.1}));
 const before=JSON.stringify([...x.data]);await assert.rejects(()=>x.create(p),/endret/);assert.equal(JSON.stringify([...x.data]),before);
});
test("variant creation rechecks source after waiting for directory lock and rolls back staged keys",async()=>{
 const x=workflowFixture(),p=x.prepare(),locks={request:async(_n,_o,fn)=>{x.context.storage.setItem("filmwork-sound-pilot-v1",JSON.stringify({...x.mix,master:.1}));return fn();}};
 await assert.rejects(()=>x.create(p,{locks}),/endret/);assert.equal(listWorkspaces(x.storage).length,1);for(const k of BACKUP_KEYS)assert.equal(x.open("fw-working-variant-1234").getItem(k),null);
});
test("variant creation never overwrites directory or residual project data on failure",async()=>{
 const x=workflowFixture(),p=x.prepare();
 await assert.rejects(()=>x.create(p,{makeId:()=>x.context.id}),/allerede i bruk/);
 const storage={...x.storage,setItem:(k,v)=>{if(k===WORKSPACE_DIRECTORY_KEY)throw Error("directory quota");x.storage.setItem(k,v);}};
 await assert.rejects(()=>x.create(p,{storage}),/directory quota/);assert.equal(listWorkspaces(x.storage).length,1);for(const k of BACKUP_KEYS)assert.equal(x.open("fw-working-variant-1234").getItem(k),null);
});
test("variant cannot create without approval, secure browser lock or valid destination title",async()=>{
 const x=workflowFixture(),p=x.prepare(),before=JSON.stringify([...x.data]);
 await assert.rejects(()=>x.create(null),/Godkjenn/);await assert.rejects(()=>x.create(p,{locks:null}),/Sikker/);
 await assert.rejects(()=>x.create(p,{title:" "}),/Ugyldig navn/);assert.equal(JSON.stringify([...x.data]),before);
});
test("variant approval cannot be reused for another workspace or modified by caller",async()=>{
 const x=workflowFixture(),p=x.prepare(),before=JSON.stringify([...x.data]);
 await assert.rejects(()=>x.create({...p,workspaceId:"fw-other-film-1234"}),/Godkjenn/);
 await assert.rejects(()=>x.create({...p,raw:p.raw.replace("filmwork-project-recipes","other")}),/endret/);
 assert.equal(JSON.stringify([...x.data]),before);
});
test("incomplete or corrupt production data cannot offer a working variant",()=>{
 const x=workflowFixture(),takes=x.models.takes.read(x.context.storage);takes[0].director.scene.lines[0].camera="B";x.context.storage.setItem("filmwork-takes-v1",JSON.stringify(takes));
 assert.equal(x.report().stages.find(s=>s.id==="preview").status,"blocked");assert.throws(x.prepare,/Bekreft/);
});

import {compareFilmVersions} from "../public/filmwork-ai-variant-review.mjs";
function comparisonFixture(){
 const x=workflowFixture(),row=createWorkspace(x.storage,{id:"fw-comparison-1234",title:"Alternativfilm"}),variant=x.open(row.id);
 for(const k of VARIANT_SOURCE_KEYS)variant.setItem(k,x.context.storage.getItem(k));
 const put=(s,k,v)=>s.setItem(k,JSON.stringify(v)),base=x.context.storage;
 const full=[{id:"a",source:x.t1.id,start:0,end:9},{id:"b",source:x.t2.id,start:0,end:3}];
 put(base,"filmwork-editing-pilot-v1",full);put(variant,"filmwork-editing-pilot-v1",full);
 const compare=()=>compareFilmVersions({storage:x.storage,baselineId:x.context.id,variantId:row.id,models:x.models});
 const edit=clips=>put(variant,"filmwork-editing-pilot-v1",clips);
 return {...x,row,variant,base,full,compare,edit,put};
}
test("identical film recipes compare without mutation or artificial differences",()=>{
 const x=comparisonFixture(),before=JSON.stringify([...x.data]),r=x.compare();
 assert.equal(r.readOnly,true);assert.equal(r.samePlan,true);assert.equal(r.sharedRevisions,3);assert.equal(r.durationDelta,0);
 assert.deepEqual(r.findings,[]);assert.deepEqual(r.soundChanges,[]);assert.deepEqual(x.compare(),r);assert.equal(JSON.stringify([...x.data]),before);
});
test("shorter silent edges preserve complete spoken segments",()=>{
 const x=comparisonFixture();x.edit([{...x.full[0],start:1,end:8},x.full[1]]);
 const r=x.compare();assert.equal(r.durationDelta,-2);
 assert.deepEqual(r.scenes[0].segments.map(s=>s.variant.coverage),["partial","complete","complete","partial"]);
 assert.ok(!r.findings.some(f=>f.code==="lost-complete-dialogue"));
});
test("partial and omitted dialogue are distinguished from complete dialogue",()=>{
 const x=comparisonFixture();x.edit([{...x.full[0],start:3,end:5},x.full[1]]);
 const r=x.compare(),s=r.scenes[0].segments;
 assert.equal(s[1].variant.coverage,"partial");assert.equal(s[1].variant.uniqueSeconds,2);assert.equal(s[2].variant.coverage,"absent");
 assert.deepEqual(r.findings.filter(f=>f.code==="lost-complete-dialogue").map(f=>f.segment),[2,3]);
});
test("repeated footage does not inflate unique source coverage",()=>{
 const x=comparisonFixture();x.edit([x.full[0],{id:"repeat",source:x.t1.id,start:2,end:5},x.full[1]]);
 const r=x.compare(),s=r.scenes[0].segments[1].variant;assert.equal(s.uniqueSeconds,3);assert.equal(s.playedSeconds,6);assert.equal(s.fullOccurrences,2);
 assert.ok(r.findings.some(f=>f.code==="repeated-dialogue"&&f.segment===2));
});
test("complete source union across separate clips is not a complete single occurrence",()=>{
 const x=comparisonFixture();x.edit([{...x.full[0],end:3.5},{id:"part",source:x.t1.id,start:3.5,end:9},x.full[1]]);
 const r=x.compare(),s=r.scenes[0].segments[1].variant;assert.equal(s.uniqueSeconds,3);assert.equal(s.fullOccurrences,0);assert.equal(s.coverage,"fragmented");
 assert.ok(r.findings.some(f=>f.code==="lost-complete-dialogue"&&f.segment===2));
});
test("changed edited scene order is detected independently of unchanged screenplay",()=>{
 const x=comparisonFixture();x.edit([...x.full].reverse());const r=x.compare();
 assert.equal(r.samePlan,true);assert.deepEqual(r.baselineSceneOrder,["scene-a","scene-b"]);assert.deepEqual(r.variantSceneOrder,["scene-b","scene-a"]);
 assert.ok(r.findings.some(f=>f.code==="edited-scene-order"));
});
test("different source recipe compares settings only with confirmed matching script",()=>{
 const x=comparisonFixture(),takes=x.models.takes.read(x.variant);takes[0].director.scene.lines[2].cameraSetup.lens=85;
 x.put(x.variant,"filmwork-takes-v1",takes);
 const store=createPreproduction({storage:x.variant,readTakes:()=>x.models.takes.read(x.variant),now:()=>"later"});
 store.bindTake({expectedRevision:3,sceneId:"scene-a",takeId:x.t1.id});
 const r=x.compare();assert.equal(r.sharedRevisions,3);assert.equal(r.scenes[0].sourceMatch,"different-recipe");
 assert.ok(r.scenes[0].segments[2].settingChanges.some(c=>c.field==="lens"&&c.after===85));
 assert.ok(r.findings.some(f=>f.code==="dramaturgic-settings"));
});
test("changed screenplay identity suppresses unsafe segment alignment",()=>{
 const x=comparisonFixture(),store=createPreproduction({storage:x.variant,now:()=>"later"}),p=store.current().plan;
 p.scenes[0].roles.A="Kari";store.save({expectedRevision:3,plan:p});const r=x.compare();
 assert.equal(r.scenes[0].scriptStatus,"changed-dialogue-or-roles");assert.deepEqual(r.scenes[0].segments,[]);assert.equal(r.samePlan,false);
 assert.ok(r.findings.some(f=>f.code==="script-change"));
});
test("unconfirmed changed take remains unknown instead of being reported missing dialogue",()=>{
 const x=comparisonFixture(),takes=x.models.takes.read(x.variant);takes[0].director.scene.lines[2].cameraSetup.lens=85;
 x.put(x.variant,"filmwork-takes-v1",takes);const r=x.compare();
 assert.equal(r.scenes[0].sourceMatch,"unverified");assert.ok(r.scenes[0].segments.every(s=>s.variant.coverage==="unknown"));
 assert.ok(r.findings.some(f=>f.code==="unverified-source"));assert.ok(!r.findings.some(f=>f.code==="lost-complete-dialogue"));
});
test("changed effect cue over planned dialogue is flagged with exact scene evidence",()=>{
 const x=comparisonFixture();x.put(x.base,"filmwork-sound-pilot-v1",{...x.mix,cue:.5});
 x.put(x.variant,"filmwork-sound-pilot-v1",{...x.mix,cue:3});
 const r=x.compare();assert.equal(r.baseline.cue.status,"planned-silence");assert.equal(r.variant.cue.status,"planned-dialogue");
 assert.deepEqual(r.variant.cue.segments,[2]);assert.ok(r.findings.some(f=>f.code==="effect-over-dialogue"&&f.sceneId==="scene-a"));
 assert.ok(r.soundChanges.some(s=>s.field==="cue"&&s.before===.5&&s.after===3));
});
test("unknown mix, unlinked stock clip and invalid timeline are not treated as verified evidence",()=>{
 const x=comparisonFixture();x.variant.removeItem("filmwork-sound-pilot-v1");
 x.edit([x.full[0],{id:"stock",source:"wide",start:0,end:2}]);
 const r=x.compare();assert.equal(r.soundChanges,null);assert.deepEqual(r.variant.unverifiedClips,["stock"]);
 assert.ok(r.findings.some(f=>f.code==="mix-unverified"));assert.ok(r.findings.some(f=>f.code==="unverified-clips"));
 x.edit([{id:"bad",source:"unknown",start:0,end:2}]);assert.throws(x.compare,/gyldig opptaksregister/);
});
test("same project or nonexistent project cannot be compared",()=>{
 const x=comparisonFixture();
 assert.throws(()=>compareFilmVersions({storage:x.storage,baselineId:x.row.id,variantId:x.row.id,models:x.models}),/forskjellige/);
 assert.throws(()=>compareFilmVersions({storage:x.storage,baselineId:x.context.id,variantId:"missing",models:x.models}),/eksisterende/);
});
test("comparison detects a source storage change during analysis",()=>{
 const x=comparisonFixture(),models={...x.models,sound:{...x.models.sound,gains:m=>{x.base.setItem("filmwork-screening-v1","changed");return x.models.sound.gains(m);}}};
 assert.throws(()=>compareFilmVersions({storage:x.storage,baselineId:x.context.id,variantId:x.row.id,models}),/endret under sammenligning/);
});

function comparisonCharacterFixture(){
 const x=comparisonFixture(),store=createPreproduction({storage:x.base,readTakes:()=>x.models.takes.read(x.base),now:()=>"new"});
 const p=store.current().plan;p.scenes[0].lines[1].text="Jeg vil ikke dra.";
 store.save({expectedRevision:3,plan:p});
 const take=x.models.takes.saveDirector(x.base,"take-arc-review-a",captureScene(compilePlannedScene(p,"scene-a").scene));
 store.bindTake({expectedRevision:4,sceneId:"scene-a",takeId:take.id});
 const clips=[{id:"arc-a",source:take.id,start:0,end:9},x.full[1]];
 x.put(x.base,"filmwork-editing-pilot-v1",clips);
 for(const k of VARIANT_SOURCE_KEYS)x.variant.setItem(k,x.base.getItem(k));
 return {...x,clips,take};
}
test("character statement evidence distinguishes reordered and repeated edited scenes",()=>{
 const x=comparisonCharacterFixture();
 assert.equal(x.compare().baselineCharacterEvents[0].order,"planned-order");
 x.edit([...x.clips].reverse());let r=x.compare();
 assert.equal(r.variantCharacterEvents[0].order,"changed-order");assert.ok(r.findings.some(f=>f.code==="character-evidence-change"));
 x.edit([x.clips[0],{id:"repeat-arc",source:x.take.id,start:2,end:5},x.clips[1]]);r=x.compare();
 assert.equal(r.variantCharacterEvents[0].order,"ambiguous-repeat");
 x.edit([{...x.clips[0],start:3},x.clips[1]]);assert.equal(x.compare().variantCharacterEvents[0].order,"incomplete");
});
test("invalid effect placement cannot inherit a normalized screening signature",()=>{
 const x=comparisonFixture(),m={...x.mix,cue:50};x.put(x.variant,"filmwork-sound-pilot-v1",m);
 x.variant.setItem("filmwork-screening-v1",x.models.portfolio.signature(x.full,x.models.takes.read(x.variant),m));
 const r=x.compare();assert.equal(r.variant.screened,false);assert.equal(r.variant.cue.status,"outside-timeline");assert.ok(r.findings.some(f=>f.code==="effect-placement"));
});

import {buildRevisionProposals,prepareRevisionVariant,createRevisionVariant} from "../public/filmwork-ai-revision-proposals.mjs";
function revisionFixture(){
 const x=comparisonFixture();
 const review=()=>buildRevisionProposals({storage:x.storage,baselineId:x.context.id,variantId:x.row.id,models:x.models});
 const prepare=(proposalId,report=review())=>prepareRevisionVariant({storage:x.storage,review:report,proposalId,models:x.models});
 const create=(approved,extra={})=>createRevisionVariant({storage:x.storage,approved,models:x.models,locks:x.locks,makeId:()=>"fw-revised-film-1234",...extra});
 const setMix=(m)=>x.put(x.variant,"filmwork-sound-pilot-v1",m);
 return {...x,review,prepare,create,setMix};
}
test("identical healthy films do not generate unnecessary revision edits",()=>{
 const x=revisionFixture();x.put(x.base,"filmwork-sound-pilot-v1",{...x.mix,cue:.5});x.setMix({...x.mix,cue:.5});
 const before=JSON.stringify([...x.data]),r=x.review();assert.deepEqual(r.proposals,[]);assert.equal(r.readOnly,true);
 assert.equal(JSON.stringify([...x.data]),before);
});
test("revision expands only the affected clip to recover whole planned dialogue",()=>{
 const x=revisionFixture();x.edit([{...x.full[0],start:3,end:6},x.full[1]]);
 x.setMix({...x.mix,effect:{...x.mix.effect,mute:true}});const before=JSON.stringify([...x.data]),r=x.review(),p=r.proposals.find(p=>p.id==="restore-scene-a");
 assert.ok(p);assert.deepEqual(p.clips,[{...x.full[0],start:2,end:7},x.full[1]]);
 assert.equal(p.durationBefore,6);assert.equal(p.durationAfter,8);assert.deepEqual(p.targets.map(f=>f.segment),[2,3]);
 assert.equal(JSON.stringify([...x.data]),before);assert.deepEqual(x.review(),r);
});
test("safe silent trims are not automatically reversed",()=>{
 const x=revisionFixture();x.edit([{...x.full[0],start:1,end:8},x.full[1]]);x.setMix({...x.mix,effect:{...x.mix.effect,mute:true}});
 assert.ok(!x.review().proposals.some(p=>p.id.startsWith("restore-")));
});
test("fragmented or repeated source clips require manual judgement",()=>{
 const x=revisionFixture();x.edit([{...x.full[0],end:3.5},{id:"part",source:x.t1.id,start:3.5,end:9},x.full[1]]);
 const r=x.review();assert.ok(!r.proposals.some(p=>p.id.startsWith("restore-")));assert.ok(r.manual.some(f=>f.code==="lost-complete-dialogue"));
});
test("restoring a clip retains an active effect at the same verified clip source time",()=>{
 const x=revisionFixture();x.edit([{...x.full[0],start:3,end:9},x.full[1]]);x.setMix({...x.mix,cue:4.5});
 const p=x.review().proposals.find(p=>p.id==="restore-scene-a");assert.ok(p);assert.equal(p.cueAction,"same-clip-source-time");assert.equal(p.mix.cue,5.5);
 assert.equal(p.cueBefore.sourceTime,7.5);assert.equal(p.cueAfter.sourceTime,7.5);assert.equal(p.cueAfter.status,"planned-silence");
});
test("restored clip never invents a source anchor for an effect crossing a cut",()=>{
 const x=revisionFixture();x.edit([{...x.full[0],start:3,end:9},x.full[1]]);x.setMix({...x.mix,cue:5.9});
 const p=x.review().proposals.find(p=>p.id==="restore-scene-a");assert.ok(p);assert.equal(p.cueAction,"muted-unanchored");assert.equal(p.mix.effect.mute,true);
});
test("sound alternatives move only the cue or mute only the effect",()=>{
 const x=revisionFixture();x.put(x.base,"filmwork-sound-pilot-v1",{...x.mix,cue:.5});x.setMix({...x.mix,cue:3});
 const r=x.review(),m=r.proposals.find(p=>p.id==="mute-effect"),s=r.proposals.find(p=>p.id==="move-effect");
 assert.ok(m&&s);assert.deepEqual(m.clips,x.full);assert.deepEqual(s.clips,x.full);assert.equal(m.mix.effect.mute,true);
 assert.deepEqual(m.mix,{...x.mix,cue:3,effect:{...x.mix.effect,mute:true}});
 assert.deepEqual(s.mix,{...x.mix,cue:.15});assert.equal(s.cueAfter.status,"planned-silence");
});
test("no sufficiently long verified silent interval means mute only",()=>{
 const x=revisionFixture();x.edit([{...x.full[0],start:2,end:7},x.full[1]]);x.setMix({...x.mix,cue:1});
 const r=x.review();assert.ok(r.proposals.some(p=>p.id==="mute-effect"));assert.ok(!r.proposals.some(p=>p.id==="move-effect"));
});
test("unknown mix or unconfirmed changed source cannot generate dialogue repair",()=>{
 const x=revisionFixture();x.edit([{...x.full[0],start:3},x.full[1]]);x.variant.removeItem("filmwork-sound-pilot-v1");assert.deepEqual(x.review().proposals,[]);
 x.setMix({...x.mix,effect:{...x.mix.effect,mute:true}});const takes=x.models.takes.read(x.variant);takes[0].director.scene.lines[2].cameraSetup.lens=85;
 x.put(x.variant,"filmwork-takes-v1",takes);const r=x.review();assert.ok(!r.proposals.some(p=>p.id.startsWith("restore-")));assert.ok(r.manual.some(f=>f.code==="unverified-source"));
});
test("different confirmed recipe is not silently treated as identical footage",()=>{
 const x=revisionFixture();x.edit([{...x.full[0],start:3},x.full[1]]);x.setMix({...x.mix,effect:{...x.mix.effect,mute:true}});
 const takes=x.models.takes.read(x.variant);takes[0].director.scene.lines[2].cameraSetup.lens=85;x.put(x.variant,"filmwork-takes-v1",takes);
 createPreproduction({storage:x.variant,readTakes:()=>x.models.takes.read(x.variant),now:()=>"later"}).bindTake({expectedRevision:3,sceneId:"scene-a",takeId:x.t1.id});
 const r=x.review();assert.ok(!r.proposals.some(p=>p.id.startsWith("restore-")));assert.ok(r.manual.some(f=>f.code==="lost-complete-dialogue"));
});
test("approved revision variant creates a new workspace without touching either original",async()=>{
 const x=revisionFixture();x.edit([{...x.full[0],start:3,end:6},x.full[1]]);x.setMix({...x.mix,effect:{...x.mix.effect,mute:true}});
 const before=[...x.data].filter(([k])=>k!==WORKSPACE_DIRECTORY_KEY),p=x.prepare("restore-scene-a"),r=await x.create(p,{title:"Revidert film"});
 assert.equal(r.row.title,"Revidert film");assert.equal(listWorkspaces(x.storage).length,3);const dest=x.open(r.row.id);
 assert.equal(x.models.editing.duration(JSON.parse(dest.getItem("filmwork-editing-pilot-v1"))),8);
 assert.equal(dest.getItem(PREPRODUCTION_KEY),x.variant.getItem(PREPRODUCTION_KEY));assert.equal(dest.getItem("filmwork-screening-v1"),null);assert.equal(dest.getItem("filmwork-portfolio-v1"),null);
 for(const [k,v] of before)assert.equal(x.storage.getItem(k),v);
 const result=compareFilmVersions({storage:x.storage,baselineId:x.context.id,variantId:r.row.id,models:x.models});assert.ok(!result.findings.some(f=>f.code==="lost-complete-dialogue"));
});
test("both original projects are checked again before approval and creation",async()=>{
 const x=revisionFixture();x.edit([{...x.full[0],start:3},x.full[1]]);x.setMix({...x.mix,effect:{...x.mix.effect,mute:true}});
 const r=x.review(),p=x.prepare("restore-scene-a",r);
 x.base.setItem("filmwork-screening-v1","changed");const before=JSON.stringify([...x.data]);
 assert.throws(()=>x.prepare("restore-scene-a",r),/endret/);await assert.rejects(()=>x.create(p),/endret/);assert.equal(JSON.stringify([...x.data]),before);
});
test("stale approval during directory lock rolls back staged revision data",async()=>{
 const x=revisionFixture();x.edit([{...x.full[0],start:3},x.full[1]]);x.setMix({...x.mix,effect:{...x.mix.effect,mute:true}});
 const p=x.prepare("restore-scene-a"),locks={request:async(_n,_o,fn)=>{x.variant.setItem("filmwork-screening-v1","new");return fn();}};
 await assert.rejects(()=>x.create(p,{locks}),/endret/);assert.equal(listWorkspaces(x.storage).length,2);
 for(const k of BACKUP_KEYS)assert.equal(x.open("fw-revised-film-1234").getItem(k),null);
});
test("tampered proposal or missing approval cannot create revision project",async()=>{
 const x=revisionFixture();x.edit([{...x.full[0],start:3},x.full[1]]);x.setMix({...x.mix,effect:{...x.mix.effect,mute:true}});
 const p=x.prepare("restore-scene-a"),before=JSON.stringify([...x.data]);
 await assert.rejects(()=>x.create(null),/Godkjenn/);await assert.rejects(()=>x.create({...p,raw:p.raw+" "}),/endret/);
 await assert.rejects(()=>x.create(p,{locks:null}),/Sikker/);assert.equal(JSON.stringify([...x.data]),before);
});

function dramaturgyFixture(){
 const x=comparisonCharacterFixture(),store=createPreproduction({storage:x.base,readTakes:()=>x.models.takes.read(x.base),now:()=>"dramaturgy"});
 const plan=store.current().plan,third=newPlannedScene("scene-c");
 Object.assign(third,{title:"Avslutningen",environment:0,roles:{A:"Ada",B:"Bo"},lines:[{role:"A",text:"Jeg har bestemt meg.",duration:4}]});
 plan.scenes.push(third);store.save({expectedRevision:5,plan});
 const t=x.models.takes.saveDirector(x.base,"take-dramaturgy-c",captureScene(compilePlannedScene(plan,"scene-c").scene));
 store.bindTake({expectedRevision:6,sceneId:"scene-c",takeId:t.id});
 const clips=[...x.clips,{id:"arc-c",source:t.id,start:0,end:4}],mix={...x.mix,effect:{...x.mix.effect,mute:true}};
 x.put(x.base,"filmwork-editing-pilot-v1",clips);x.put(x.base,"filmwork-sound-pilot-v1",mix);
 for(const k of VARIANT_SOURCE_KEYS)x.variant.setItem(k,x.base.getItem(k));
 const review=()=>buildRevisionProposals({storage:x.storage,baselineId:x.context.id,variantId:x.row.id,models:x.models});
 const options=()=>review().proposals.filter(p=>p.dramaturgy);
 return {...x,clips,mix,review,options};
}
test("later explicit character turn can open a new version without changing any source interval",()=>{
 const x=dramaturgyFixture(),before=JSON.stringify([...x.data]),r=x.review(),p=r.proposals.find(p=>p.id==="dramaturgy-cold-open");
 assert.ok(p);assert.equal(r.dramaturgy.status,"available");
 assert.deepEqual(p.clips,[x.clips[1],x.clips[0],x.clips[2]]);
 assert.equal(p.durationBefore,16);assert.equal(p.durationAfter,16);assert.equal(p.dramaturgy.preservedClips,3);
 assert.equal(p.dramaturgy.evidence.characterId,"Ada");assert.equal(p.dramaturgy.evidence.quote,"Jeg vil dra.");
 assert.deepEqual(p.dramaturgy.after.scenes.map(s=>[s.sceneId,s.start,s.end]),[["scene-b",0,3],["scene-a",3,12],["scene-c",12,16]]);
 assert.equal(JSON.stringify([...x.data]),before);assert.deepEqual(x.review(),r);
});
test("restoring authored order removes a scene-order finding and restores character evidence order",()=>{
 const x=dramaturgyFixture();x.edit([x.clips[1],x.clips[0],x.clips[2]]);
 const p=x.options().find(p=>p.id==="dramaturgy-script-order");assert.ok(p);
 assert.deepEqual(p.clips,x.clips);assert.ok(p.targets.some(t=>t.code==="edited-scene-order"));
 assert.equal(p.dramaturgy.before.characterEvents[0].order,"changed-order");assert.equal(p.dramaturgy.after.characterEvents[0].order,"planned-order");
});
test("nonlinear experiment explicitly shows reversed character evidence rather than claiming an improvement",()=>{
 const x=dramaturgyFixture(),p=x.options().find(p=>p.id==="dramaturgy-cold-open");
 assert.equal(p.dramaturgy.before.characterEvents[0].order,"planned-order");assert.equal(p.dramaturgy.after.characterEvents[0].order,"changed-order");
 assert.ok(p.dramaturgy.risks.some(r=>r.characterId==="Ada"));assert.equal(p.requiresHumanReview,true);
 const a=p.dramaturgy.before.markers.find(m=>m.quote==="Jeg vil ikke dra."),b=p.dramaturgy.after.markers.find(m=>m.quote===a.quote);
 assert.equal(b.filmStart-a.filmStart,3);
});
test("only unique order alternatives are offered and no unchanged candidate is emitted",()=>{
 const x=dramaturgyFixture();x.edit([x.clips[1],x.clips[0],x.clips[2]]);
 const options=x.options();assert.ok(options.every(p=>JSON.stringify(p.clips)!==JSON.stringify([x.clips[1],x.clips[0],x.clips[2]])));
 assert.equal(new Set(options.map(p=>JSON.stringify(p.clips))).size,options.length);
});
test("two-scene film may restore manuscript order but cannot propose a later opening",()=>{
 const x=comparisonCharacterFixture();x.edit([...x.clips].reverse());
 const r=buildRevisionProposals({storage:x.storage,baselineId:x.context.id,variantId:x.row.id,models:x.models});
 assert.deepEqual(r.proposals.filter(p=>p.dramaturgy).map(p=>p.id),["dramaturgy-script-order"]);
});
test("scene order experiments refuse missing, repeated, split or stock footage",()=>{
 const x=dramaturgyFixture();
 for(const clips of [[x.clips[0],x.clips[2]],[...x.clips,{id:"repeat",source:x.clips[0].source,start:0,end:2}],[{...x.clips[0],end:3},{...x.clips[0],id:"split",start:3},...x.clips.slice(1)],[...x.clips,{id:"stock",source:"wide",start:0,end:2}]]){
  x.edit(clips);const r=x.review();assert.equal(r.dramaturgy.status,"blocked");assert.equal(r.dramaturgy.count,0);assert.ok(r.dramaturgy.reason);
 }
});
test("incomplete dialogue is never reordered while intentional silent edge trims are preserved",()=>{
 const x=dramaturgyFixture();x.edit([{...x.clips[0],start:3},...x.clips.slice(1)]);assert.equal(x.review().dramaturgy.status,"blocked");
 x.edit([{...x.clips[0],start:1,end:8},...x.clips.slice(1)]);
 const p=x.options().find(p=>p.id==="dramaturgy-cold-open");assert.ok(p);assert.equal(p.clips[1].start,1);assert.equal(p.clips[1].end,8);assert.equal(p.durationAfter,14);
});
test("reordering preserves an active effect at the same source time",()=>{
 const x=dramaturgyFixture();x.put(x.variant,"filmwork-sound-pilot-v1",{...x.mix,effect:{...x.mix.effect,mute:false},cue:.5});
 const p=x.options().find(p=>p.id==="dramaturgy-cold-open");assert.ok(p);assert.equal(p.cueAction,"same-clip-source-time");assert.equal(p.mix.cue,3.5);
 assert.equal(p.cueBefore.sourceTime,p.cueAfter.sourceTime);assert.equal(p.cueAfter.status,"planned-silence");
});
test("unanchored effect crossing a cut is muted only in proposed scene-order experiment",()=>{
 const x=dramaturgyFixture(),mix={...x.mix,effect:{...x.mix.effect,mute:false},cue:8.9};x.put(x.variant,"filmwork-sound-pilot-v1",mix);
 const p=x.options().find(p=>p.id==="dramaturgy-cold-open");assert.ok(p);assert.equal(p.cueAction,"muted-unanchored");assert.equal(p.mix.effect.mute,true);
 assert.deepEqual(JSON.parse(x.variant.getItem("filmwork-sound-pilot-v1")),mix);
});
test("changed manuscript or unavailable sound data blocks scene-order proposals",()=>{
 const x=dramaturgyFixture(),store=createPreproduction({storage:x.variant,now:()=>"later"}),plan=store.current().plan;plan.logline="Endret premiss";store.save({expectedRevision:7,plan});
 assert.equal(x.review().dramaturgy.status,"blocked");
 for(const k of VARIANT_SOURCE_KEYS)x.variant.setItem(k,x.base.getItem(k));
 x.variant.removeItem("filmwork-sound-pilot-v1");assert.equal(x.review().dramaturgy.status,"blocked");
});
test("dramaturgic approval is bound to the exact stored timeline and remains read-only until creation",()=>{
 const x=dramaturgyFixture(),review=x.review(),before=JSON.stringify([...x.data]);
 const approved=prepareRevisionVariant({storage:x.storage,review,proposalId:"dramaturgy-cold-open",models:x.models});
 assert.equal(JSON.stringify([...x.data]),before);assert.equal(approved.duration,16);
 x.edit([...x.clips].reverse());assert.throws(()=>prepareRevisionVariant({storage:x.storage,review,proposalId:"dramaturgy-cold-open",models:x.models}),/endret/);
});

import {buildArtisticRevisions,prepareArtisticVariant,createArtisticVariant} from "../public/filmwork-ai-artistic-revision.mjs";
function artisticFixture(){
 const x=dramaturgyFixture();
 const review=()=>buildArtisticRevisions({storage:x.storage,baselineId:x.context.id,variantId:x.row.id,models:x.models});
 const prepare=(profileId="concentrated",r=review())=>prepareArtisticVariant({storage:x.storage,review:r,profileId,models:x.models});
 const create=(approved,extra={})=>createArtisticVariant({storage:x.storage,approved,models:x.models,locks:x.locks,makeId:()=>"fw-artistic-film-1234",...extra});
 const options=()=>review().options;
 return {...x,review,prepare,create,options};
}
const artisticData=p=>({takes:JSON.parse(p.data["filmwork-takes-v1"]),history:JSON.parse(p.data[PREPRODUCTION_KEY]).revisions});
test("coordinated artistic proposals use real virtual source recipes and preserve full screenplay history",()=>{
 const x=artisticFixture(),before=JSON.stringify([...x.data]),r=x.review();
 assert.equal(r.status,"available",JSON.stringify(r.unavailable));assert.deepEqual(r.options.map(p=>p.id),["concentrated","reflective"]);
 for(const p of r.options){
  const d=artisticData(p),old=x.models.takes.read(x.variant),history=readPreproduction(x.variant).revisions;
  assert.ok(p.derived.length>=1);assert.ok(p.geometrySamples>0);
  assert.deepEqual(d.takes.slice(0,old.length),old);
  assert.deepEqual(d.history.slice(0,history.length),history);
  assert.deepEqual(d.history.at(-1).plan,history.at(-1).plan);
  for(const item of p.derived){
   const a=d.takes.find(t=>t.id===item.originalTakeId),b=d.takes.find(t=>t.id===item.newTakeId);
   assert.notEqual(a.id,b.id);assert.deepEqual(b.director.scene.lines.map(({role,text,duration})=>({role,text,duration})),a.director.scene.lines.map(({role,text,duration})=>({role,text,duration})));
   assert.equal(b.director.duration,a.director.duration);assert.deepEqual(b.director.scene.props,a.director.scene.props);
   assert.equal(d.history.at(-1).bindings.find(v=>v.sceneId===item.sceneId).takeId,b.id);
   assert.ok(p.clips.some(c=>c.source===b.id));
  }
 }
 assert.equal(JSON.stringify([...x.data]),before);assert.deepEqual(x.review(),r);
});
test("concentrated and reflective profiles coordinate actual camera, direction, lighting, rhythm and sound",()=>{
 const x=artisticFixture(),[a,b]=x.options();
 for(const p of [a,b])assert.ok(["camera","lighting","director"].every(area=>p.derived.some(s=>s.changes.some(c=>c.area===area))));
 assert.equal(a.durationBefore,16);assert.equal(a.durationAfter,15);assert.equal(b.durationAfter,16);
 assert.equal(a.clips[0].start,.5);assert.equal(a.clips[0].end,8.5);
 assert.equal(b.clips[0].start,0);assert.equal(b.clips[0].end,9);
 assert.equal(a.mix.room.level,.35);assert.equal(b.mix.room.level,.45);
 assert.equal(a.mix.pulse.level,.12);assert.equal(b.mix.pulse.level,.08);
 assert.equal(a.mix.master,x.mix.master);assert.equal(a.mix.pulse.mute,x.mix.pulse.mute);
});
test("artistic variants preserve explicit acting choices and moving or manual camera segments",()=>{
 const x=artisticFixture(),base=x.base,takes=x.models.takes.read(base),t=takes.find(t=>t.id===x.clips[0].source);
 t.director.scene.lines[1].direction="resolved";t.director.scene.lines[2].cameraSetup.mode="manual";t.director.scene.lines[0].motion="walk";
 x.put(base,"filmwork-takes-v1",takes);
 const store=createPreproduction({storage:base,readTakes:()=>x.models.takes.read(base),now:()=>"protected"});
 store.bindTake({expectedRevision:7,sceneId:"scene-a",takeId:t.id});for(const k of VARIANT_SOURCE_KEYS)x.variant.setItem(k,base.getItem(k));
 for(const p of x.options()){
  const item=p.derived.find(s=>s.sceneId==="scene-a");assert.ok(item);
  const next=artisticData(p).takes.find(v=>v.id===item.newTakeId).director.scene;
  assert.deepEqual(next.lines[0],t.director.scene.lines[0]);assert.deepEqual(next.lines[2],t.director.scene.lines[2]);
  assert.equal(next.lines[1].direction,"resolved");
  assert.ok(item.protectedShots.includes(1)&&item.protectedShots.includes(3));assert.equal(p.clips[0].start,0);
 }
});
test("authored department notes preserve the corresponding fields, edit order and sound levels",()=>{
 const x=artisticFixture(),store=createPreproduction({storage:x.base,now:()=>"notes"}),plan=store.current().plan;
 Object.assign(plan.scenes[0].notes,{camera:"Behold utsnitt",director:"Min regi",lighting:"Mitt lys",editing:"Behold klipp",sound:"Min miks"});
 store.save({expectedRevision:7,plan});x.put(x.base,"filmwork-editing-pilot-v1",[x.clips[1],x.clips[0],x.clips[2]]);
 for(const k of VARIANT_SOURCE_KEYS)x.variant.setItem(k,x.base.getItem(k));
 for(const p of x.options()){
  assert.ok(!p.derived.some(s=>s.sceneId==="scene-a"));assert.deepEqual(p.sceneOrderAfter,["scene-b","scene-a","scene-c"]);
  assert.equal(p.clips[1].start,0);assert.equal(p.clips[1].end,9);assert.deepEqual(p.mix,x.mix);
 }
});
test("effect stays at same surviving source time after trim, even with derived source ID",()=>{
 const x=artisticFixture(),m={...x.mix,effect:{...x.mix.effect,mute:false},cue:1};
 x.put(x.variant,"filmwork-sound-pilot-v1",m);const p=x.options().find(p=>p.id==="concentrated");
 assert.ok(p);assert.equal(p.cueAction,"same-clip-source-time");assert.equal(p.mix.cue,.5);
 assert.equal(p.cueBefore.sourceTime,p.cueAfter.sourceTime);assert.equal(p.cueAfter.status,"planned-silence");
});
test("effect over dialogue is moved to a surviving silent interval without unmuting other tracks",()=>{
 const x=artisticFixture();x.put(x.variant,"filmwork-sound-pilot-v1",{...x.mix,effect:{...x.mix.effect,mute:false},cue:3});
 for(const p of x.options()){assert.equal(p.cueAction,"suggested-silent-window");assert.equal(p.cueAfter.status,"planned-silence");assert.equal(p.mix.pulse.mute,x.mix.pulse.mute);}
});
test("artistic revision refuses incomplete, repeated or unrelated footage",()=>{
 const x=artisticFixture();
 for(const clips of [[{...x.clips[0],start:3},...x.clips.slice(1)],[...x.clips,{id:"extra",source:"wide",start:0,end:2}],[...x.clips,{id:"repeat",source:x.clips[0].source,start:0,end:2}]]){
  x.edit(clips);assert.equal(x.review().status,"blocked");assert.deepEqual(x.options(),[]);
 }
});
test("capacity exhaustion fails without overwriting existing takes or publishing partial variants",()=>{
 const x=artisticFixture(),takes=x.models.takes.read(x.base);
 while(takes.length<x.models.takes.LIMIT)takes.push({...structuredClone(takes[0]),id:"take-filler-"+takes.length});
 x.put(x.base,"filmwork-takes-v1",takes);x.put(x.variant,"filmwork-takes-v1",takes);
 const before=JSON.stringify([...x.data]),r=x.review();assert.equal(r.status,"blocked");assert.equal(r.unavailable.length,2);assert.equal(JSON.stringify([...x.data]),before);
});
test("missing mix and differing manuscript cannot produce an artistic approval",()=>{
 const x=artisticFixture();x.variant.removeItem("filmwork-sound-pilot-v1");assert.equal(x.review().status,"blocked");
 x.variant.setItem("filmwork-sound-pilot-v1",x.base.getItem("filmwork-sound-pilot-v1"));
 const store=createPreproduction({storage:x.variant,now:()=>"changed"}),plan=store.current().plan;plan.logline="Endret";store.save({expectedRevision:7,plan});
 assert.equal(x.review().status,"blocked");assert.throws(()=>x.prepare(),/tilgjengelig/);
});
test("prepared artistic variants are read-only and reject either source change",()=>{
 const x=artisticFixture(),r=x.review(),before=JSON.stringify([...x.data]),p=x.prepare("concentrated",r);
 assert.equal(p.duration,15);assert.equal(JSON.stringify([...x.data]),before);
 x.edit([...x.clips].reverse());assert.throws(()=>x.prepare("concentrated",r),/endret/);
});
test("approved artistic variant creates independent editable recipes with real revision timestamps",async()=>{
 const x=artisticFixture(),p=x.prepare(),before=[...x.data].filter(([k])=>k!==WORKSPACE_DIRECTORY_KEY),r=await x.create(p,{title:"Kunstnerisk revisjon"});
 const dest=x.open(r.row.id),history=readPreproduction(dest).revisions;assert.equal(listWorkspaces(x.storage).length,3);
 assert.equal(r.row.title,"Kunstnerisk revisjon");assert.equal(x.models.editing.duration(JSON.parse(dest.getItem("filmwork-editing-pilot-v1"))),15);
 assert.ok(Number.isFinite(Date.parse(history.at(-1).at)));assert.equal(dest.getItem("filmwork-screening-v1"),null);assert.equal(dest.getItem("filmwork-portfolio-v1"),null);
 for(const [k,v] of before)assert.equal(x.storage.getItem(k),v);
 const report=compareFilmVersions({storage:x.storage,baselineId:x.context.id,variantId:r.row.id,models:x.models});
 assert.ok(report.scenes.every(s=>s.segments.every(t=>!t.text.trim()||t.variant.coverage==="complete")));
});
test("artistic approval rejects changed source while waiting for lock and rolls back staged project",async()=>{
 const x=artisticFixture(),p=x.prepare(),locks={request:async(_n,_o,fn)=>{x.variant.setItem("filmwork-screening-v1","changed");return fn();}};
 await assert.rejects(()=>x.create(p,{locks}),/endret/);assert.equal(listWorkspaces(x.storage).length,2);
 for(const k of BACKUP_KEYS)assert.equal(x.open("fw-artistic-film-1234").getItem(k),null);
});

import {REVISION_RECEIPT_KEY,RECIPE_KEYS,recipeDigest,parseRevisionReceipt,prepareRevisionReceipt,revisionChanges,readRevisionHistory} from "../public/filmwork-ai-revision-history.mjs";
import {createHash} from "node:crypto";
const readHistory=(x,id)=>readRevisionHistory({storage:x.storage,workspaceId:id});
const receiptFor=(x,id)=>parseRevisionReceipt(x.open(id).getItem(REVISION_RECEIPT_KEY),id);
test("recipe control checksum is SHA-256 over exact stored values",async()=>{
 const raw=[null,"",JSON.stringify({title:"Nøkkelscenen"})];
 assert.equal(await recipeDigest(raw),createHash("sha256").update(JSON.stringify(raw)).digest("hex"));
 assert.notEqual(await recipeDigest(raw),await recipeDigest([...raw,""]));
});
test("initial production variant records approved before and after state without inventing ancestry",async()=>{
 const x=workflowFixture(),p=x.prepare(),r=await x.create(p,{title:"Første variant"}),receipt=receiptFor(x,r.row.id);
 assert.equal(receipt.kind,"production");assert.equal(receipt.optionId,"compact");assert.equal(receipt.source.id,x.context.id);assert.equal(receipt.baseline,null);
 assert.equal(receipt.result.id,r.row.id);assert.equal(receipt.result.title,"Første variant");assert.equal(receipt.source.summary.duration,12);assert.equal(receipt.result.summary.duration,10);
 const h=await readHistory(x,r.row.id);assert.deepEqual(h.chain,[x.context.id,r.row.id]);assert.equal(h.termination,"unrecorded-origin");
 assert.equal(h.nodes.at(-1).sourceState,"unchanged");assert.equal(h.nodes.at(-1).resultState,"unchanged");
 assert.equal(x.context.storage.getItem(REVISION_RECEIPT_KEY),null);assert.equal(h.readOnly,true);
});
test("targeted revision records separate baseline reference and actual repaired clip interval",async()=>{
 const x=revisionFixture();x.edit([{...x.full[0],start:3,end:6},x.full[1]]);x.setMix({...x.mix,effect:{...x.mix.effect,mute:true}});
 const p=x.prepare("restore-scene-a"),r=await x.create(p),receipt=receiptFor(x,r.row.id),c=revisionChanges(receipt);
 assert.equal(receipt.kind,"targeted");assert.equal(receipt.source.id,x.row.id);assert.equal(receipt.baseline.id,x.context.id);
 assert.equal(c.durationBefore,6);assert.equal(c.durationAfter,8);assert.deepEqual(c.clips,[{id:"a",before:{...x.full[0],start:3,end:6},after:{...x.full[0],start:2,end:7},orderBefore:1,orderAfter:1}]);
 const h=await readHistory(x,r.row.id);assert.deepEqual(h.chain,[x.row.id,r.row.id]);assert.ok(!h.nodes.some(n=>n.id===x.context.id));assert.equal(h.nodes.at(-1).baselineState,"unchanged");
});
test("dramaturgic revision records order changes even when duration and clip intervals are unchanged",async()=>{
 const x=dramaturgyFixture(),review=x.review(),p=prepareRevisionVariant({storage:x.storage,review,proposalId:"dramaturgy-cold-open",models:x.models});
 const r=await createRevisionVariant({storage:x.storage,approved:p,models:x.models,locks:x.locks,makeId:()=>"fw-history-drama-1234"});
 const receipt=receiptFor(x,r.row.id),c=revisionChanges(receipt);assert.equal(receipt.kind,"dramaturgic");assert.equal(c.durationBefore,c.durationAfter);
 assert.equal(c.clips.length,2);assert.ok(c.clips.every(v=>JSON.stringify(v.before)===JSON.stringify(v.after)&&v.orderBefore!==v.orderAfter));
});
test("artistic revision records actual derived take bindings, clip changes and audio settings",async()=>{
 const x=artisticFixture(),r=await x.create(x.prepare()),receipt=receiptFor(x,r.row.id),c=revisionChanges(receipt);
 assert.equal(receipt.kind,"artistic");assert.equal(c.durationBefore,16);assert.equal(c.durationAfter,15);
 assert.ok(c.revisionAfter>c.revisionBefore);assert.ok(c.takeCountAfter>c.takeCountBefore);
 assert.ok(c.bindings.length>0&&c.bindings.every(b=>b.after.startsWith("take-ai-concentrated-")));
 assert.ok(c.mix.some(m=>m.field==="room.level"&&m.before===.55&&m.after===.35));
 assert.ok(c.sceneChanges.some(s=>s.field==="direction")&&c.sceneChanges.some(s=>s.field==="cameraSetup.fillPower")&&c.sceneChanges.some(s=>s.field==="camera"));
 assert.equal(receipt.result.digest,await recipeDigest(RECIPE_KEYS.map(k=>x.open(r.row.id).getItem(k))));
});
test("consecutive artistic revisions work with differing confirmed source recipes and keep intermediate edits visible",async()=>{
 const x=artisticFixture(),first=await x.create(x.prepare(),{makeId:()=>"fw-history-artistic-1"}),child=x.open(first.row.id);
 const mix=JSON.parse(child.getItem("filmwork-sound-pilot-v1"));child.setItem("filmwork-sound-pilot-v1",JSON.stringify({...mix,master:.5}));
 const review=buildArtisticRevisions({storage:x.storage,baselineId:x.context.id,variantId:first.row.id,models:x.models});
 assert.equal(review.status,"available",JSON.stringify(review.unavailable));assert.ok(review.comparison.scenes.some(s=>s.sourceMatch==="different-recipe"));
 const approved=prepareArtisticVariant({storage:x.storage,review,profileId:"reflective",models:x.models});
 const second=await createArtisticVariant({storage:x.storage,approved,models:x.models,locks:x.locks,makeId:()=>"fw-history-artistic-2"});
 const h=await readHistory(x,second.row.id),nodes=new Map(h.nodes.map(n=>[n.id,n]));
 assert.deepEqual(h.chain,[x.row.id,first.row.id,second.row.id]);assert.equal(nodes.get(first.row.id).resultState,"changed");
 assert.equal(nodes.get(second.row.id).sourceState,"unchanged");assert.equal(nodes.get(second.row.id).intermediateChanges,true);
 assert.equal(nodes.get(second.row.id).resultState,"unchanged");
});
test("sibling revisions are explicit branches and later edits do not rewrite historical receipts",async()=>{
 const x=workflowFixture(),a=await x.create(x.prepare("compact"),{makeId:()=>"fw-history-branch-a"}),b=await x.create(x.prepare("dialogue"),{makeId:()=>"fw-history-branch-b"});
 const child=x.open(a.row.id),raw=child.getItem(REVISION_RECEIPT_KEY),m=JSON.parse(child.getItem("filmwork-sound-pilot-v1"));
 child.setItem("filmwork-sound-pilot-v1",JSON.stringify({...m,master:.1}));
 const before=JSON.stringify([...x.data]),h=await readHistory(x,a.row.id);
 assert.deepEqual(h.chain,[x.context.id,a.row.id]);assert.equal(h.nodes.length,3);assert.ok(h.nodes.some(n=>n.id===b.row.id&&n.resultState==="unchanged"));
 assert.equal(h.nodes.find(n=>n.id===a.row.id).resultState,"changed");assert.equal(child.getItem(REVISION_RECEIPT_KEY),raw);assert.equal(JSON.stringify([...x.data]),before);
});
test("ordinary portable backup omits device-local lineage and restore does not invent a receipt",async()=>{
 const x=workflowFixture(),a=await x.create(x.prepare()),context={...a.row,storage:x.open(a.row.id)};
 const raw=exportWorkspaceBackup({context,models:x.models});assert.ok(!Object.hasOwn(JSON.parse(raw).data,REVISION_RECEIPT_KEY));
 const b=await restoreWorkspaceBackup({raw,storage:x.storage,models:x.models,locks:x.locks,makeId:()=>"fw-history-import-1234"});
 assert.equal(x.open(b.row.id).getItem(REVISION_RECEIPT_KEY),null);
 assert.deepEqual((await readHistory(x,b.row.id)).chain,[b.row.id]);
});
test("history refuses malformed and cyclic local receipts rather than inferring ancestry",async()=>{
 const x=workflowFixture(),a=await x.create(x.prepare()),child=x.open(a.row.id),raw=child.getItem(REVISION_RECEIPT_KEY);
 assert.throws(()=>parseRevisionReceipt(raw,x.context.id),/Ugyldig/);
 child.setItem(REVISION_RECEIPT_KEY,"{}");assert.equal((await readHistory(x,a.row.id)).termination,"invalid-receipt");child.setItem(REVISION_RECEIPT_KEY,raw);
 const r=JSON.parse(raw);x.context.storage.setItem(REVISION_RECEIPT_KEY,JSON.stringify({...r,source:r.result,result:r.source}));
 assert.equal((await readHistory(x,a.row.id)).termination,"cycle");
});
test("missing local parent is reported without creating a replacement project",async()=>{
 const x=workflowFixture(),a=await x.create(x.prepare());
 x.storage.setItem(WORKSPACE_DIRECTORY_KEY,JSON.stringify([a.row]));const before=JSON.stringify([...x.data]),h=await readHistory(x,a.row.id);
 assert.equal(h.termination,"missing-parent");assert.deepEqual(h.chain,[a.row.id]);assert.equal(h.nodes[0].sourceState,"missing");assert.equal(JSON.stringify([...x.data]),before);
});
test("history detects edits during asynchronous checksum computation",async()=>{
 const x=workflowFixture(),a=await x.create(x.prepare()),digest=async raw=>{
  x.context.storage.setItem("filmwork-sound-pilot-v1",JSON.stringify({...x.mix,master:.2}));return recipeDigest(raw);
 };
 await assert.rejects(()=>readRevisionHistory({storage:x.storage,workspaceId:a.row.id,digest}),/endret under historikkontroll/);
});
test("receipt and staged recipes roll back together if directory publication fails",async()=>{
 const x=workflowFixture(),p=x.prepare(),storage={...x.storage,setItem:(k,v)=>{if(k===WORKSPACE_DIRECTORY_KEY)throw Error("directory quota");x.storage.setItem(k,v);}};
 await assert.rejects(()=>x.create(p,{storage}),/directory quota/);
 assert.equal(listWorkspaces(x.storage).length,1);
 for(const k of [...BACKUP_KEYS,REVISION_RECEIPT_KEY])assert.equal(x.open("fw-working-variant-1234").getItem(k),null);
});
test("residual receipt prevents overwrite even when project directory entry is absent",async()=>{
 const x=workflowFixture(),p=x.prepare(),dest=x.open("fw-working-variant-1234");dest.setItem(REVISION_RECEIPT_KEY,"residual");
 const before=JSON.stringify([...x.data]);await assert.rejects(()=>x.create(p),/allerede i bruk/);assert.equal(JSON.stringify([...x.data]),before);
});
