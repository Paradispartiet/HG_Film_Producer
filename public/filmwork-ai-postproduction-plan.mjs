// Coordinated edit and soundtrack proposals. All results are previews, never persisted edits.
import {validatePreproductionPlan,inspectPreproduction,readPreproduction} from "./filmwork-ai-preproduction.mjs";
import {normalizeScene} from "./filmwork-director-timeline.mjs";
import {reviewDialogueDramaturgy} from "./aha-film-ai/film-dialogue-dramaturgy.mjs";
export const POSTPRODUCTION_PROFILES=Object.freeze([
 Object.freeze({id:"faithful",title:"Manusnær film",description:"Hele de bekreftede opptakene i manusrekkefølge. Behold lydnivåer og flytt en eksisterende effekt bare ved entydig kildeforankring."}),
 Object.freeze({id:"dialogue",title:"Dialog i forgrunnen",description:"Behold hele opptakene. Foreslå forsiktigere romlyd og pulstone, og plasser en aktiv lydeffekt i et planlagt stille segment dersom mulig."}),
 Object.freeze({id:"compact",title:"Konsentrert klipperytme",description:"Behold all planlagt dialog og minst ett sekund i korte nedtrimmede stille yttersegmenter. Prøv en forsiktigere bakgrunnsmiks."})
]);
const copy=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const effectLength=.35;
const duration=clips=>clips.reduce((n,c)=>n+c.end-c.start,0);
const enabled=m=>m.master>0&&!m.effect.mute&&m.effect.level>0;
function timelineRanges(clips){
 let offset=0;
 return clips.map(c=>{const filmStart=offset;offset+=c.end-c.start;return {...c,filmStart,filmEnd:offset};});
}
function readInputs(storage,models){
 let takes=[],clips=null,mix=null,takeStatus="available",timelineStatus="missing",mixStatus="missing";
 try{takes=models.takes.read(storage);}catch{takeStatus="invalid";}
 try{const raw=storage.getItem("filmwork-editing-pilot-v1");if(raw!==null){timelineStatus="invalid";if(takeStatus==="available"){clips=models.editing.validate(JSON.parse(raw),takes);timelineStatus="available";}}}catch{timelineStatus="invalid";}
 try{const raw=storage.getItem("filmwork-sound-pilot-v1");if(raw!==null){mixStatus="invalid";const parsed=JSON.parse(raw),normalized=models.sound.normalize(parsed);if(!same(parsed,normalized))throw Error("Ugyldig lydmiks.");mix=normalized;mixStatus="available";}}catch{mixStatus="invalid";}
 return {takes,clips,mix,takeStatus,timelineStatus,mixStatus};
}
export {readInputs as readPostproductionInputs};
function safeEdge(line){
 return !line.text.trim()&&line.motion==="hold"&&line.gestureA==="none"&&line.gestureB==="none"&&["locked","follow"].includes(line.cameraSetup.mode);
}
function sourceWindow(scene,compact){
 const len=scene.lines.reduce((n,l)=>n+l.duration,0);
 let start=0,end=len;
 // Do not remove internal silence, entire silent scenes, or authored action/camera movement.
 if(compact&&scene.lines.some(l=>l.text.trim())){
  const first=scene.lines[0],last=scene.lines.at(-1);
  if(safeEdge(first))start=Math.min(1,first.duration-1);
  if(safeEdge(last))end-=Math.min(1,last.duration-1);
 }
 return {start,end};
}
function momentsFor(rows,clips){
 const ranges=timelineRanges(clips),moments=[];
 for(const [i,row] of rows.entries()){
  const c=ranges[i],review=reviewDialogueDramaturgy(row.take.director.scene);
  if(review.status!=="review")throw Error("Ugyldig replikkgrunnlag.");
  for(const b of review.beats){
   const start=Math.max(b.start,c.start),end=Math.min(b.end,c.end);
   if(end<=start){if(b.kind!=="silence")throw Error("Forslaget mister et replikksegment.");continue;}
   if(b.kind!=="silence"&&(start!==b.start||end!==b.end))throw Error("Forslaget avkorter en planlagt replikk.");
   const l=row.take.director.scene.lines[b.index];
   moments.push({sceneId:row.scene.id,sceneTitle:row.scene.title,takeId:c.source,clipId:c.id,segment:b.index+1,characterId:row.scene.roles[l.role],role:l.role,text:l.text,kind:b.kind,sourceStart:start,sourceEnd:end,filmStart:c.filmStart+start-c.start,filmEnd:c.filmStart+end-c.start,fullSegment:start===b.start&&end===b.end});
  }
 }
 return moments;
}
function mapCue(oldClips,newClips,oldCue){
 if(!oldClips)return null;
 const source=timelineRanges(oldClips).find(c=>oldCue>=c.filmStart&&oldCue+effectLength<=c.filmEnd);
 if(!source)return null;
 const at=source.start+oldCue-source.filmStart;
 // A repeated source position in the old edit is ambiguous, even when the new edit is unique.
 const occurrences=oldClips.filter(c=>c.source===source.source&&at>=c.start&&at+effectLength<=c.end);
 const targets=timelineRanges(newClips).filter(c=>c.source===source.source&&at>=c.start&&at+effectLength<=c.end);
 if(occurrences.length!==1||targets.length!==1)return null;
 return Math.round((targets[0].filmStart+at-targets[0].start)*1e6)/1e6;
}
const inSilence=(moments,cue)=>moments.some(m=>m.kind==="silence"&&cue>=m.filmStart&&cue+effectLength<=m.filmEnd);
function firstSilentCue(moments){
 for(const m of moments)if(m.kind==="silence"&&m.filmEnd-m.filmStart>=.85)return Math.round((m.filmStart+.25)*100)/100;
 return null;
}
function proposeMix({base,oldClips,newClips,moments,profile,models,hasSavedMix}){
 const mix=copy(base),quiet=profile!=="faithful";
 if(quiet){mix.room.level=Math.min(mix.room.level,.35);mix.pulse.level=Math.min(mix.pulse.level,.12);mix.effect.level=Math.min(mix.effect.level,.4);}
 let cue={status:"disabled",reason:"Lydeffekten er allerede dempet eller uten nivå.",original:hasSavedMix?base.cue:null,proposed:null};
 if(enabled(base)){
  const anchored=hasSavedMix?mapCue(oldClips,newClips,base.cue):null;
  let next=anchored!==null&&(!quiet||inSilence(moments,anchored))?anchored:null;
  let status=next===null?"unresolved":"source-anchored";
  if(next===null&&quiet){next=firstSilentCue(moments);if(next!==null)status="suggested-silent-window";}
  if(next===null){mix.effect.mute=true;mix.cue=0;cue={status:"muted-unresolved",reason:"Ingen entydig eller egnet effektplassering. Effekten er dempet bare i forslaget.",original:hasSavedMix?base.cue:null,proposed:null};}
  else{mix.cue=next;cue={status,reason:status==="source-anchored"?"Effekten følger samme entydige kildepunkt.":"Alternativ effektplassering i et manusmerket stille segment; vurder hensikten ved lytting.",original:hasSavedMix?base.cue:null,proposed:next};}
 }else mix.cue=Math.min(mix.cue,duration(newClips));
 if(!same(models.sound.normalize(mix),mix))throw Error("Ugyldig foreslått lydmiks.");
 return {mix,cue,gains:models.sound.gains(mix),recordedDialogue:"not-inspected",dialogueAudition:"optional-browser-voices"};
}
export function buildPostproductionPlan(revision,inputs,models){
 if(!Number.isSafeInteger(revision?.number)||revision.number<1||!models?.editing?.validate||!models?.sound?.normalize||!models?.sound?.gains)throw Error("Ugyldig etterarbeidsgrunnlag.");
 const plan=validatePreproductionPlan(revision.plan);
 const {takes=[],clips=null,mix=null,takeStatus="available",timelineStatus=clips===null?"missing":"available",mixStatus=mix===null?"missing":"available"}=inputs;
 const limit=models.editing.LIMIT,blockers=[];
 const block=(code,text,sceneId=null)=>blockers.push({code,text,sceneId});
 if(takeStatus!=="available")block("take-register","Opptaksregisteret kan ikke kontrolleres.");
 if(timelineStatus==="invalid")block("timeline","Lagret tidslinje kan ikke kontrolleres.");
 if(mixStatus==="invalid")block("mix","Lagret lydmiks kan ikke kontrolleres.");
 if(!Number.isInteger(limit)||limit<1||limit>6)throw Error("Ugyldig klippekapasitet.");
 if(plan.scenes.length>limit)block("capacity","Hele manuset krever "+plan.scenes.length+" klipp, men klipperommet støtter "+limit+". Ingen avkortet film blir foreslått.");
 let oldClips=null,base=models.sound.defaults(),rows=[];
 if(!Array.isArray(takes)||new Set(takes.map(t=>t?.id)).size!==takes.length)throw Error("Ugyldig opptaksregister.");
 if(timelineStatus==="available")try{oldClips=models.editing.validate(clips,takes);}catch{block("timeline","Lagret tidslinje er ugyldig.");}
 if(mixStatus==="available"){base=models.sound.normalize(mix);if(!same(base,mix))block("mix","Lagret lydmiks er ugyldig.");}
 const inspection=inspectPreproduction(revision,takeStatus==="available"?takes:[]);
 for(const [i,s] of plan.scenes.entries()){
  const b=inspection.scenes[i].binding,t=b?.status==="exact-match"?takes.find(t=>t.id===b.takeId):null;
  if(!t){block("unconfirmed-take","Bekreft et uendret opptak for "+s.title+".",s.id);continue;}
  if(t.director.scene.environment!==s.environment){block("environment","Kontroller miljøavvik for "+s.title+".",s.id);continue;}
  if(!same(normalizeScene(t.director.scene),t.director.scene)){block("source","Opptakets scenemodell kan ikke valideres for "+s.title+".",s.id);continue;}
  rows.push({scene:s,take:t});
 }
 const result={revision:revision.number,readOnly:true,method:"confirmed-script-edit-and-synthetic-sound-preview",status:blockers.length?"blocked":"ready",blockers,sceneCount:plan.scenes.length,confirmedScenes:rows.length,original:{clipCount:oldClips?.length??null,duration:oldClips===null?null:duration(oldClips),mixStatus},options:[],limitations:["Dette er prøvemontasjer av lagrede virtuelle opptak, ikke ferdige videofiler.","Ingen eksisterende tidslinje, lydmiks, manus, opptak, dialogbibliotek eller leveringsstatus endres.","Planlagte replikker beholdes. Stillhet betyr tomt manusfelt, ikke målt fravær av lyd. Innspilt dialog lastes ikke i prøvevisningen; valgfrie nettleserstemmer er bare en prøve.","Lydnivå og cue-posisjon er forslag i FilmWorks syntetiske lydmotor, ikke målinger av taletydelighet eller mastering.","Klipp i manusrekkefølge er et foreslått uttrykk; vurder rytme, kontinuitet, sceneskift og lyd i avspilling."]};
 if(blockers.length)return result;
 for(const p of POSTPRODUCTION_PROFILES){
  const proposed=rows.map((r,i)=>({id:"post-"+(i+1),source:r.take.id,...sourceWindow(r.take.director.scene,p.id==="compact")}));
  const candidate=models.editing.validate(proposed,takes);
  if(!same(candidate,proposed))throw Error("Forslaget endres av klippemotoren.");
  const moments=momentsFor(rows,candidate),ranges=timelineRanges(candidate);
  const sound=proposeMix({base,oldClips,newClips:candidate,moments,profile:p.id,models,hasSavedMix:mixStatus==="available"});
  const transitions=ranges.slice(1).map((c,i)=>({time:c.filmStart,from:rows[i].scene.id,to:rows[i+1].scene.id,environmentChange:rows[i].scene.environment!==rows[i+1].scene.environment,question:"Vurder bilde- og lydkontinuitet ved sceneskiftet."}));
  result.options.push({...p,clips:candidate,duration:duration(candidate),trimmedSeconds:rows.reduce((n,r)=>n+r.take.director.duration,0)-duration(candidate),moments,transitions,...sound});
 }
 return result;
}
export function readPostproductionRequest(search){
 const q=new URLSearchParams(search);
 if(!q.has("postPlan")&&!q.has("postRevision"))return null;
 const profile=q.get("postPlan"),raw=q.get("postRevision"),revision=Number(raw);
 if(q.getAll("postPlan").length!==1||q.getAll("postRevision").length!==1||!POSTPRODUCTION_PROFILES.some(p=>p.id===profile)||!/^\d+$/.test(raw||"")||!Number.isSafeInteger(revision)||revision<1||q.has("film")||q.has("room"))return {invalid:true};
 return {profile,revision};
}
export function resolvePostproductionPreview({context,request,models}){
 if(!context?.id||!request||request.invalid)throw Error("Ugyldig eller uisolert prøvevisning.");
 const revision=readPreproduction(context.storage).revisions.at(-1);
 if(!revision||revision.number!==request.revision)throw Error("Manusrevisjonen er utdatert. Åpne prøvevisningen på nytt fra produksjonsplanen.");
 const plan=buildPostproductionPlan(revision,readInputs(context.storage,models),models);
 if(plan.status!=="ready")throw Error(plan.blockers.map(b=>b.text).join(" "));
 const option=plan.options.find(p=>p.id===request.profile);if(!option)throw Error("Ukjent klippeforslag.");
 return {revision:plan.revision,option,limitations:plan.limitations};
}
