// Production-facing adapter for the shared AHA film analysis contract.
import {createFilmAnalysis} from "./filmwork-director-ai-review.mjs";
import {reviewSceneSettings} from "./filmwork-director-ai-journal.mjs";
const copy=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
const sceneAreas=["director","camera","lighting"];
export function captureTakeReviews(takes,sources){
 return sources.map(source=>{
  const take=takes.find(t=>t.id===source.takeId);
  if(source.kind!=="director"||!take?.director?.scene)return {takeId:source.takeId,status:"missing"};
  return {takeId:source.takeId,status:"reviewed",review:reviewSceneSettings(take.director.scene)};
 });
}
export function buildProductionRevisionPlan(project,number=project?.revisions?.at(-1)?.number){
 const revision=project?.revisions?.find(r=>r.number===number),snapshot=revision?.snapshot;
 if(typeof project?.id!=="string"||!Number.isSafeInteger(number)||number<1||!snapshot||!Array.isArray(snapshot.sources)||!Array.isArray(snapshot.stockIds)||!Array.isArray(snapshot.clips))throw Error("Ugyldig produksjonskontroll.");
 const state={clips:copy(snapshot.clips),sources:[...snapshot.sources.map(s=>({id:s.takeId,duration:s.duration})),...snapshot.stockIds.map(id=>({id,duration:6}))],duration:snapshot.duration,mix:copy(snapshot.mix)};
 const actor="local-director",id=project.id;
 const engine=createFilmAnalysis({read:()=>({state,revision:number}),authorize:(a,k,c)=>a===actor&&c.world==="film"&&c.project===id&&["film:workspace","film:analysis:read","film:analysis:editing","film:analysis:sound"].includes(k),copy,scriptReview:()=>{throw Error("no linked manuscript");}});
 const report=engine.analyze({actor,project:id,revision:number}),tasks=[],add=(area,kind,code,title,scope,evidence={},question)=>tasks.push({area,kind,code,title,scope,evidence:copy(evidence),...(question?{question}:{}),requiresHumanReview:true,execution:"none"});
 const takeReviews=Array.isArray(snapshot.takeReviews)?snapshot.takeReviews:[];
 const covered=[];
 for(const s of snapshot.sources){
  const matches=takeReviews.filter(t=>t.takeId===s.takeId),r=matches.length===1?matches[0]:null;
  if(r?.status!=="reviewed"||!r.review||!Array.isArray(r.review.findings)||!sceneAreas.every(a=>r.review.coverage?.[a]==="reviewed")){
   add("director","missing","take-review-missing","Kontroller opptakets regi og bildeinnstillinger",s.takeId,{takeId:s.takeId});continue;
  }
  covered.push(s.takeId);
  for(const f of r.review.findings){
   if(!sceneAreas.includes(f.area)||!["technical","creative","missing"].includes(f.kind))continue;
   add(f.area,f.kind,f.code,f.message,s.takeId,{takeId:s.takeId,count:f.count,scope:"entire-source-take"});
  }
 }
 for(const f of report.findings.filter(f=>f.kind!=="observation"))add(f.area,f.kind,f.code,f.message,"timeline",f.evidence,f.question);
 if(report.coverage.sound!=="reviewed")add("sound","missing","mix-missing","Registrer lydinnstillingene","timeline");
 add("script","missing","script-unlinked","Koble godkjent manus, karakter-ID-er og fortellingstråder","production");
 if(snapshot.sceneLink?.status!=="exact-match")add("director","missing","scene-unlinked","Avklar hvilken lagret regisscene som tilhører opptakene","production");
 add("sound","missing","dialogue-unverified","Kontroller dialogopptak og lydsynkronisering","production");
 add("post","missing","media-unreviewed","Gjennomgå den faktiske filmen i kinoen før levering","production");
 const phases=["foundation","story","shooting","editing","sound","delivery"],phaseFor={script:"story",director:"shooting",camera:"shooting",lighting:"shooting",editing:"editing",sound:"sound",post:"delivery"};
 const phase=t=>t.kind==="technical"?"foundation":phaseFor[t.area];
 tasks.sort((a,b)=>phases.indexOf(phase(a))-phases.indexOf(phase(b)));
 const ordered=tasks.map((t,i)=>({...t,id:"review-"+(i+1),phase:phase(t)}));
 return {status:"review",readOnly:true,project:id,revision:number,method:"registered-production-revision",coverage:{script:"missing",director:covered.length>0&&covered.length===snapshot.sources.length?"reviewed":covered.length?"partial":"missing",camera:covered.length>0&&covered.length===snapshot.sources.length?"reviewed":covered.length?"partial":"missing",lighting:covered.length>0&&covered.length===snapshot.sources.length?"reviewed":covered.length?"partial":"missing",editing:report.coverage.editing,sound:report.coverage.sound,post:"missing",takeReviews:{reviewed:covered.length,total:snapshot.sources.length},recordedDialogue:"not-inspected",renderedMedia:"not-inspected"},tasks:ordered,phases:phases.map(id=>({id,taskIds:ordered.filter(t=>t.phase===id).map(t=>t.id)})).filter(p=>p.taskIds.length),releaseReadiness:"not-assessed",limitations:["Bare lagret kontrollpunkt, ikke dagens uregistrerte endringer.","Regi, kamera og lys vurderes for hele kildeopptaket, ikke den trimmede sekvensen.","Ingen film- eller lydavspilling, ingen automatiske endringer, ingen kvalitetsgodkjenning."]};
}
