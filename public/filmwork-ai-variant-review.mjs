// Compare explicitly selected local projects. Evidence is stored recipes, not media analysis.
import {listWorkspaces,WORKSPACE_DIRECTORY_KEY} from "./filmwork-isolated-workspace.mjs";
import {PREPRODUCTION_KEY,readPreproduction,inspectPreproduction,reviewPreproductionPlan} from "./filmwork-ai-preproduction.mjs";
import {normalizeScene} from "./filmwork-director-timeline.mjs";
import {readPostproductionInputs} from "./filmwork-ai-postproduction-plan.mjs";
const KEYS=[PREPRODUCTION_KEY,"filmwork-takes-v1","filmwork-editing-pilot-v1","filmwork-sound-pilot-v1","filmwork-screening-v1"];
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const near=(a,b)=>Math.abs(a-b)<1e-8;
const overlap=(a,b,c,d)=>Math.max(0,Math.min(b,d)-Math.max(a,c));
const unionLength=ranges=>{
 const sorted=[...ranges].sort((a,b)=>a.start-b.start||a.end-b.end),merged=[];
 for(const r of sorted){const last=merged.at(-1);if(last&&r.start<=last.end)last.end=Math.max(last.end,r.end);else merged.push({...r});}
 return merged.reduce((n,r)=>n+r.end-r.start,0);
};
const scriptIdentity=s=>s?{roles:s.roles,lines:s.lines}:null;
const sideSettings=l=>({camera:l.camera,lens:l.cameraSetup?.lens??null,direction:l.direction,mode:l.cameraSetup?.mode??null,distance:l.cameraSetup?.distance??null,exposure:l.cameraSetup?.exposure??null,softness:l.cameraSetup?.softness??null,fillPower:l.cameraSetup?.fillPower??null,motion:l.motion,gestureA:l.gestureA,gestureB:l.gestureB});
function snapshot(storage,row,models){
 const prefix="filmwork-workspace:"+row.id+":",raw=KEYS.map(k=>storage.getItem(prefix+k)),data=new Map(KEYS.map((k,i)=>[k,raw[i]]));
 const view={getItem:k=>data.get(k)??null};
 const history=readPreproduction(view).revisions,revision=history.at(-1);
 if(!revision)throw Error(row.title+": Ingen lagret manusplan.");
 const inputs=readPostproductionInputs(view,models);
 if(inputs.takeStatus!=="available"||inputs.timelineStatus!=="available"||!inputs.clips?.length)throw Error(row.title+": Krever gyldig opptaksregister og lagret tidslinje med minst ett klipp.");
 const inspection=inspectPreproduction(revision,inputs.takes,inputs.clips);
 const analysis=reviewPreproductionPlan(revision.plan);
 let time=0;const timeline=inputs.clips.map(c=>{const filmStart=time;time+=c.end-c.start;return {...c,filmStart,filmEnd:time};});
 const scenes=revision.plan.scenes.map((s,i)=>{
  const record=inspection.scenes[i],b=record.binding,candidate=b?.status==="exact-match"?inputs.takes.find(t=>t.id===b.takeId):null;
  const t=candidate&&same(normalizeScene(candidate.director.scene),candidate.director.scene)?candidate:null;
  const segments=[];let offset=0;
  for(const [j,l] of s.lines.entries()){
   const start=offset;offset+=l.duration;
   let occurrences=null,unique=null,played=null,full=null,coverage="unknown";
   if(t){
    occurrences=timeline.filter(c=>c.source===t.id&&overlap(c.start,c.end,start,offset)>0).map(c=>{
     const a=Math.max(c.start,start),b=Math.min(c.end,offset);
     return {clipId:c.id,sourceStart:a,sourceEnd:b,filmStart:c.filmStart+a-c.start,filmEnd:c.filmStart+b-c.start};
    });
    unique=unionLength(occurrences.map(o=>({start:o.sourceStart,end:o.sourceEnd})));
    played=occurrences.reduce((n,o)=>n+o.sourceEnd-o.sourceStart,0);
    full=occurrences.filter(o=>near(o.sourceStart,start)&&near(o.sourceEnd,offset)).length;
    coverage=full?"complete":near(unique,l.duration)?"fragmented":unique>0?"partial":"absent";
   }
   const line=t?.director?.scene?.lines[j],marker=analysis.scenes[i].markers.find(m=>m.evidence.segment===j+1)?.kind??null;
   const settings=line?sideSettings(line):null;
   if(settings&&settings.direction==="inherit")settings.direction=t.director.scene[line.role]?.direction??"inherit";
   segments.push({number:j+1,role:l.role,characterId:s.roles[l.role],text:l.text,duration:l.duration,sourceStart:start,sourceEnd:offset,marker,coverage,uniqueSeconds:unique,playedSeconds:played,fullOccurrences:full,occurrences,settings});
  }
  return {sceneId:s.id,order:i+1,title:s.title,script:s,source:t?{id:t.id,stamp:JSON.stringify(t),environment:t.director.scene.environment}:null,bindingStatus:candidate&&!t?"invalid-scene-model":b?.status??"unbound",segments};
 });
 const mix=inputs.mixStatus==="available"?inputs.mix:null;
 const gains=mix?models.sound.gains(mix):null;
 const activeEffect=!!mix&&mix.master>0&&!mix.effect.mute&&mix.effect.level>0;
 let cue=null;
 if(activeEffect){
  const clip=timeline.find(c=>mix.cue>=c.filmStart&&mix.cue+.35<=c.filmEnd+1e-8);
  const scene=clip&&scenes.find(s=>s.source?.id===clip.source);
  const start=clip?clip.start+mix.cue-clip.filmStart:null,end=start===null?null:start+.35;
  const segments=scene?scene.segments.filter(s=>overlap(start,end,s.sourceStart,s.sourceEnd)>1e-8):[];
  cue={time:mix.cue,status:mix.cue>=time?"outside-timeline":!clip?"cut-boundary":!scene?"unverified-source":segments.some(s=>s.text.trim())?"planned-dialogue":"planned-silence",sceneId:scene?.sceneId??null,segments:segments.map(s=>s.number),sourceTime:start};
 }
 const signature=mix&&mix.cue<=time&&(!activeEffect||mix.cue<time)?models.portfolio.signature(inputs.clips,inputs.takes,mix):null;
 const sceneOrder=timeline.map(c=>scenes.find(s=>s.source?.id===c.source)?.sceneId??null).filter((v,i,a)=>i===0||v!==a[i-1]);
 const characterEvents=analysis.events.map(e=>{
  const evidence=e.evidence.map(v=>{const s=scenes.find(s=>s.sceneId===v.sceneId)?.segments[v.segment-1];return {...v,coverage:s?.coverage??"unknown",occurrences:s?.occurrences??null};});
  let order="incomplete";
  if(evidence.some(v=>v.coverage==="unknown"))order="unknown";
  else if(evidence.every(v=>v.coverage==="complete")){
   if(evidence.some(v=>v.occurrences.length!==1))order="ambiguous-repeat";
   else order=evidence.every((v,i)=>i===0||v.occurrences[0].filmStart>=evidence[i-1].occurrences[0].filmEnd)?"planned-order":"changed-order";
  }
  return {kind:e.kind,characterId:e.characterId,question:e.question,evidence,order};
 });
 return {raw,history,revision:revision.number,plan:revision.plan,timeline,scenes,sceneOrder,characterEvents,summary:{id:row.id,title:row.title,revision:revision.number,revisionCount:history.length,duration:time,clipCount:timeline.length,confirmedScenes:scenes.filter(s=>s.source).length,unverifiedClips:timeline.filter(c=>!scenes.some(s=>s.source?.id===c.source)).map(c=>c.id),mixStatus:inputs.mixStatus,mix,gains,cue,screened:!!signature&&data.get("filmwork-screening-v1")===signature}};
}
function compareSettings(a,b){
 if(!a||!b)return [];
 return Object.keys(a).filter(k=>!same(a[k],b[k])).map(field=>({field,before:a[field],after:b[field]}));
}
export function compareFilmVersions({storage,baselineId,variantId,models}){
 if(baselineId===variantId)throw Error("Velg to forskjellige filmprosjekter.");
 const directory=storage.getItem(WORKSPACE_DIRECTORY_KEY),rows=listWorkspaces(storage),a=rows.find(r=>r.id===baselineId),b=rows.find(r=>r.id===variantId);
 if(!a||!b)throw Error("Velg to eksisterende isolerte filmprosjekter.");
 const left=snapshot(storage,a,models),right=snapshot(storage,b,models);
 let sharedRevisions=0;
 while(sharedRevisions<Math.min(left.history.length,right.history.length)&&same(left.history[sharedRevisions],right.history[sharedRevisions]))sharedRevisions++;
 const ids=[...new Set([...left.scenes.map(s=>s.sceneId),...right.scenes.map(s=>s.sceneId)])],findings=[],scenes=[];
 const add=(code,priority,text,sceneId=null,segment=null)=>findings.push({code,priority,text,sceneId,segment});
 for(const id of ids){
  const x=left.scenes.find(s=>s.sceneId===id),y=right.scenes.find(s=>s.sceneId===id);
  const aligned=!!x&&!!y&&same(scriptIdentity(x.script),scriptIdentity(y.script));
  const sourceMatch=x?.source&&y?.source?(x.source.stamp===y.source.stamp?"exact-recipe":"different-recipe"):"unverified";
  const row={sceneId:id,title:y?.title??x.title,baselineOrder:x?.order??null,variantOrder:y?.order??null,scriptStatus:!x?"added":!y?"removed":aligned?"same-dialogue-and-roles":"changed-dialogue-or-roles",sourceMatch,planChanges:x&&y?["title","purpose","environment","notes"].filter(k=>!same(x.script[k],y.script[k])):[],segments:[]};
  if(!aligned){
   add("script-change","review","Scenegrunnlaget er endret eller mangler. Ingen segmentvis sammenligning uten identisk rolle- og replikkgrunnlag.",id);
  }else{
   if(x.order!==y.order)add("script-order","review","Manusets scenerekkefølge er endret. Vurder karakterforløpet på nytt.",id);
   if(sourceMatch==="unverified")add("unverified-source","missing","Minst ett prosjekt mangler bekreftet, uendret opptak. Klippedekning kan ikke sammenlignes sikkert.",id);
   else if(sourceMatch==="different-recipe")add("source-change","review","Ulike opptaksoppskrifter for samme manussegmenter. Sammenlign uttrykket i avspilling.",id);
   if(y.source&&y.source.environment!==y.script.environment)add("environment-mismatch","review","Variantens opptak har annet miljø enn manusplanen.",id);
   for(const [i,u] of x.segments.entries()){
    const v=y.segments[i],comparable=u.coverage!=="unknown"&&v.coverage!=="unknown",delta=comparable?v.uniqueSeconds-u.uniqueSeconds:null,changes=compareSettings(u.settings,v.settings);
    row.segments.push({number:u.number,characterId:u.characterId,text:u.text,marker:u.marker,baseline:{...u},variant:{...v},uniqueSecondsDelta:delta,settingChanges:changes});
    if(!comparable)continue;
    if(u.text.trim()){
     if(u.coverage==="complete"&&v.coverage!=="complete")add("lost-complete-dialogue","check","En tidligere hel replikk er nå "+(v.coverage==="absent"?"utelatt":v.coverage==="fragmented"?"fordelt over flere klipp":"avkortet")+". Kontroller bevisstheten bak klippet.",id,u.number);
     else if(u.coverage!=="complete"&&v.coverage==="complete")add("restored-complete-dialogue","observation","Varianten har nå minst én hel forekomst av replikksegmentet.",id,u.number);
     else if(delta<0)add("reduced-dialogue-coverage","check","Mindre unik kildedekning av en planlagt replikk.",id,u.number);
     if(v.playedSeconds>v.uniqueSeconds&&!near(v.playedSeconds,u.playedSeconds))add("repeated-dialogue","review","Varianten gjentar deler av et replikksegment. Vurder rytme og dialog i avspilling.",id,u.number);
    }
    if(changes.length&&u.marker)add("dramaturgic-settings","review","Innstillinger ved en registrert dramaturgisk replikkmarkør er endret. Sammenlign regi, utsnitt og lys i avspilling.",id,u.number);
   }
  }
  scenes.push(row);
 }
 if(left.sceneOrder.every(Boolean)&&right.sceneOrder.every(Boolean)&&!same(left.sceneOrder,right.sceneOrder))add("edited-scene-order","review","Rekkefølgen av bekreftede scener i tidslinjen er endret. Kontroller dramaturgiske overganger og karakterkontinuitet.");
 const eventKey=e=>JSON.stringify([e.kind,e.characterId,e.evidence.map(v=>[v.sceneId,v.segment,v.quote,v.target,v.polarity])]);
 for(const v of right.characterEvents){
  const u=left.characterEvents.find(e=>eventKey(e)===eventKey(v));
  if(!u||u.order===v.order)continue;
  if(u.order==="planned-order"&&["incomplete","changed-order","ambiguous-repeat","unknown"].includes(v.order))add("character-evidence-change",v.order==="unknown"?"missing":"review","Et planlagt karakterforløp har endret klippedekning eller rekkefølge. Kontroller sammenhengen mellom de uttalte standpunktene.",v.evidence.at(-1).sceneId,v.evidence.at(-1).segment);
 }
 const soundChanges=left.summary.mix&&right.summary.mix?["master","cue",...["room","pulse","effect"].flatMap(k=>[k+".level",k+".mute"])].map(field=>{
  const read=m=>field.split(".").reduce((o,k)=>o[k],m);return {field,before:read(left.summary.mix),after:read(right.summary.mix)};
 }).filter(r=>r.before!==r.after):null;
 if(soundChanges===null)add("mix-unverified","missing","Minst én lydmiks mangler eller kan ikke valideres.");
 if(right.summary.cue?.status==="planned-dialogue"&&!same(left.summary.cue,right.summary.cue))add("effect-over-dialogue","check","Variantens aktive syntetiske lydeffekt ligger over et planlagt replikksegment. Kontroller ved lytting.",right.summary.cue.sceneId);
 if(["outside-timeline","cut-boundary","unverified-source"].includes(right.summary.cue?.status))add("effect-placement","review","Variantens effektplassering krever kontroll av tidslinje eller kildegrunnlag.");
 if(right.summary.unverifiedClips.length)add("unverified-clips","missing","Varianten inneholder klipp uten bekreftet manuskobling. Ingen antakelser om dialog eller dramaturgi i disse klippene.");
 const stale=storage.getItem(WORKSPACE_DIRECTORY_KEY)!==directory||[left,right].some(s=>KEYS.some((k,i)=>storage.getItem("filmwork-workspace:"+s.summary.id+":"+k)!==s.raw[i]));
 if(stale)throw Error("Filmgrunnlaget ble endret under sammenligning. Prøv på nytt.");
 const rank={check:0,missing:1,review:2,observation:3};findings.sort((a,b)=>rank[a.priority]-rank[b.priority]);
 return {readOnly:true,method:"explicit-workspace-recipe-comparison",baseline:left.summary,variant:right.summary,sharedRevisions,sharedHistoryMeaning:"identical-prefix-only",samePlan:same(left.plan,right.plan),baselineSceneOrder:left.sceneOrder,variantSceneOrder:right.sceneOrder,baselineCharacterEvents:left.characterEvents,variantCharacterEvents:right.characterEvents,durationDelta:right.summary.duration-left.summary.duration,clipDelta:right.summary.clipCount-left.summary.clipCount,scenes,findings,soundChanges,baselineTimeline:left.timeline,variantTimeline:right.timeline,limitations:["Sammenligner lagrede filmoppskrifter, ikke ferdige bilde- eller lydfiler. Ingen poengsum eller automatisk valg av beste film.","Identiske revisjoner viser likt lagret grunnlag, ikke bekreftet opphav eller kronologi mellom prosjekter.","Dekning gjelder planlagte replikksegmenter. Unik kildetid teller ikke gjentatte klipp flere ganger; full forekomst krever ett sammenhengende klipp.","Kamera, regi og lys er innstillinger i opptaksoppskriften. Lydnivå er syntetiske miksinnstillinger, ikke målt taletydelighet.","Ingen prosjekter, opptak, dialogfiler eller revisjoner endres."]};
}
