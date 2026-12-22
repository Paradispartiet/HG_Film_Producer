// Coordinated, bounded artistic experiments. Original workspaces and take recipes stay immutable.
import {compareFilmVersions} from "./filmwork-ai-variant-review.mjs";
import {PREPRODUCTION_KEY,readPreproduction,createPreproduction} from "./filmwork-ai-preproduction.mjs";
import {readPostproductionInputs} from "./filmwork-ai-postproduction-plan.mjs";
import {listWorkspaces,WORKSPACE_DIRECTORY_KEY} from "./filmwork-isolated-workspace.mjs";
import {restoreWorkspaceBackup} from "./filmwork-workspace-backup.mjs";
import {planSceneTeam} from "./aha-film-ai/film-scene-team.mjs";
import {planCameraSequences} from "./filmwork-ai-camera-sequence.mjs";
import {createDirectorAssistant,createCameraAssistant,createLightingAssistant} from "./filmwork-director-ai-core.mjs";
import {DIRECTIONS,BLOCKING} from "./filmwork-actor-direction.mjs";
import {GESTURES} from "./filmwork-actor-gesture.mjs";
import {MOTIONS} from "./filmwork-director-movement.mjs";
import {CAMERA_MODES,LENSES,cameraPlan} from "./filmwork-director-camera.mjs";
import {LOOKS} from "./filmwork-director-look.mjs";
import {normalizeScene,compileScene,frameAt} from "./filmwork-director-timeline.mjs";
import {captureScene} from "./filmwork-director-capture.mjs";
const KEYS=[PREPRODUCTION_KEY,"filmwork-takes-v1","filmwork-editing-pilot-v1","filmwork-sound-pilot-v1","filmwork-screening-v1"];
const copy=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const prefix=id=>"filmwork-workspace:"+id+":";
const stamp=(storage,id)=>KEYS.map(k=>storage.getItem(prefix(id)+k));
const turns=new Set(["explicit-refusal","explicit-decision","explicit-disclosure"]);
const cameraFields=["mode","lens","distance"],lightFields=["softness","fillPower"];
const active=m=>m.master>0&&!m.effect.mute&&m.effect.level>0;
const duration=clips=>clips.reduce((n,c)=>n+c.end-c.start,0);
const ranges=clips=>{let end=0;return clips.map(c=>{const start=end;end+=c.end-c.start;return {...c,filmStart:start,filmEnd:end};});};
const profiles=[
 {id:"concentrated",title:"Konsentrert vendepunkt",description:"Manusrekkefølge, tettere utsnitt ved markører, foreslått spenningsforløp, mer kontrast og forsiktig trim av stille yttersegmenter.",team:"bygg opp spenningen med regi, kamera og lys",camera:"tension",trim:true,room:.35,pulse:.12},
 {id:"reflective",title:"Åpen og ettertenksom",description:"Behold gjeldende scenerekkefølge og klippelengder, følg dialogen med åpnere utsnitt, prøv roligere spill og mykere lys. Demp konkurrerende pulstone.",team:"gjør scenen roligere med regi, kamera og lys",camera:"dialogue",trim:false,room:.45,pulse:.08}
];
function scratch(raw){
 const data=new Map(KEYS.map((k,i)=>[k,raw[i]]));
 return {getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
}
function geometry(scene){
 const compiled=compileScene(scene);let samples=0;
 for(const slot of compiled.slots)for(const phase of [0,.5,.99]){
  const p=cameraPlan(frameAt(compiled,slot.start+phase*slot.duration));
  if(![...p.position,...p.target,p.fov].every(Number.isFinite)||p.position[2]<p.target[2]+.449999||p.fov<=0||p.fov>=180)throw Error("Ugyldig kamerageometri.");
  samples++;
 }
 return samples;
}
function sceneStyle(scene,planned,profile,included){
 const protectedShots=scene.lines.flatMap((l,i)=>l.motion!=="hold"||!["follow","locked"].includes(l.cameraSetup.mode)||!included.has(i+1)?[i+1]:[]);
 const locked=new Set(protectedShots);
 const preserve=["camera",...["director","lighting"].filter(k=>planned.notes[k].trim())];
 const team=planSceneTeam({scene,text:profile.team+preserve.map(k=>"; "+({camera:"behold kameraet",director:"behold skuespillerinstruksjonene",lighting:"behold lyssettingen"}[k])).join("")});
 if(!["plan","no-change"].includes(team.status))throw Error("Regiforslaget kan ikke valideres.");
 let steps=team.steps.flatMap(s=>{
  if(s.key==="film:director-cue")return !locked.has(s.args.index+1)&&scene.lines[s.args.index].direction==="inherit"?[s]:[];
  if(s.key==="film:lighting-shots"){const edits=s.args.edits.filter(e=>!locked.has(e.index+1));return edits.length?[{key:s.key,args:{edits}}]:[];}
  throw Error("Uventet fagområde.");
 });
 if(!planned.notes.camera.trim()){
  const c=planCameraSequences(scene,{protectedShots}).options.find(o=>o.id===profile.camera);
  steps.push(...c.steps);
 }
 const adapters=[createDirectorAssistant({directions:DIRECTIONS,gestures:GESTURES,motions:MOTIONS,blocking:BLOCKING,copy}),createCameraAssistant({modes:CAMERA_MODES,lenses:LENSES,copy}),createLightingAssistant({looks:LOOKS,copy})];
 let state={scene:copy(scene)};
 for(const s of steps){const action=adapters.find(a=>a.actions[s.key])?.actions[s.key];if(!action)throw Error("Ugyldig fagadapter.");state=action(state,s.args).state;}
 const next=state.scene;
 if(!same(normalizeScene(next),next))throw Error("Ugyldig scenemodell.");
 const masked=copy(next),changes=[];
 for(const [i,b] of scene.lines.entries()){
  const a=next.lines[i],m=masked.lines[i];
  if(locked.has(i+1)&&!same(a,b))throw Error("Beskyttet segment endret.");
  const collect=(area,field,before,after,reset)=>{if(!same(before,after)){changes.push({segment:i+1,area,field,before,after});reset();}};
  collect("director","direction",b.direction,a.direction,()=>{m.direction=b.direction;});
  collect("camera","camera",b.camera,a.camera,()=>{m.camera=b.camera;});
  for(const k of cameraFields)collect("camera",k,b.cameraSetup[k],a.cameraSetup[k],()=>{m.cameraSetup[k]=b.cameraSetup[k];});
  for(const k of lightFields)collect("lighting",k,b.cameraSetup[k],a.cameraSetup[k],()=>{m.cameraSetup[k]=b.cameraSetup[k];});
 }
 if(!same(masked,scene)||changes.some(c=>planned.notes[c.area].trim()))throw Error("Forslaget endrer beskyttet scenegrunnlag.");
 return {scene:next,changes,protectedShots,geometrySamples:geometry(next)};
}
function trimClip(clip,scene,planned,profile){
 const c=copy(clip),safe=l=>!l.text.trim()&&l.motion==="hold"&&l.gestureA==="none"&&l.gestureB==="none"&&["locked","follow"].includes(l.cameraSetup.mode);
 if(!profile.trim||planned.notes.editing.trim()||!scene.lines.some(l=>l.text.trim()))return c;
 const first=scene.lines[0],last=scene.lines.at(-1),len=scene.lines.reduce((n,l)=>n+l.duration,0);
 if(c.start===0&&safe(first)&&first.duration>=2)c.start=.5;
 if(c.end===len&&safe(last)&&last.duration>=2)c.end-=.5;
 return c;
}
function remapSound(mix,oldClips,newClips,scenes,profile,locked){
 const next=copy(mix),total=duration(newClips);
 if(!locked){next.room.level=Math.min(next.room.level,profile.room);next.pulse.level=Math.min(next.pulse.level,profile.pulse);}
 if(!active(mix)){if(locked&&next.cue>total)return null;next.cue=Math.min(next.cue,total);return {mix:next,action:"inactive"};}
 const old=ranges(oldClips).find(c=>mix.cue>=c.filmStart&&mix.cue+.35<=c.filmEnd+1e-8),at=old?old.start+mix.cue-old.filmStart:null;
 const target=old?ranges(newClips).find(c=>c.id===old.id&&at>=c.start&&at+.35<=c.end+1e-8):null;
 const silent=(c,start)=>{let off=0;return scenes.get(c.id).lines.some(l=>{const begin=off;off+=l.duration;return !l.text.trim()&&start>=begin&&start+.35<=off+1e-8;});};
 if(target&&(locked||silent(target,at))){next.cue=Math.round((target.filmStart+at-target.start)*1e6)/1e6;return {mix:next,action:"same-clip-source-time"};}
 if(locked)return null;
 for(const c of ranges(newClips)){
  let off=0;
  for(const l of scenes.get(c.id).lines){
   const start=off;off+=l.duration;const a=Math.max(start,c.start),b=Math.min(off,c.end);
   if(!l.text.trim()&&b-a>=.65){next.cue=Math.round((c.filmStart+a-c.start+.15)*1e6)/1e6;return {mix:next,action:"suggested-silent-window"};}
  }
 }
 next.effect.mute=true;next.cue=Math.min(next.cue,total);return {mix:next,action:"muted-unanchored"};
}
function derivedId(takes,profile,rev,index){
 const stem="take-ai-"+profile.id+"-"+rev.number+"-"+(index+1);
 for(let n=0;n<100;n++){const id=stem+(n?"-"+n:"");if(!takes.some(t=>t.id===id))return id;}
 throw Error("Ingen ledig opptaks-ID.");
}
export function buildArtisticRevisions({storage,baselineId,variantId,models}){
 const directory=storage.getItem(WORKSPACE_DIRECTORY_KEY),a=stamp(storage,baselineId),b=stamp(storage,variantId);
 const report=compareFilmVersions({storage,baselineId,variantId,models}),src=scratch(b),rev=readPreproduction(src).revisions.at(-1),inputs=readPostproductionInputs(src,models);
 const result={baselineId,variantId,directory,baselineStamp:a,variantStamp:b,comparison:report,readOnly:true,status:"blocked",reason:"",options:[],unavailable:[],limitations:["To helhetlige stilforsøk, ikke en analyse av ferdig bilde eller lyd. Regi bygger på eksisterende replikkmarkører og valgte stilprofiler.","Manus, originalopptak, eksisterende bevegelse og eksplisitt spillestil beholdes. Fagnotater beskytter det aktuelle fagområdet mot automatiske stilendringer.","Bare nye virtuelle opptaksoppskrifter, ikke generert video eller innspilt tale. Ny gjennomgang kreves.","Kamera kontrolleres numerisk ved tre punkter per segment, ikke for visuell sikt eller kollisjon. Lydinnstillinger er forslag, ikke målt taletydelighet."]};
 const finish=()=>{if(storage.getItem(WORKSPACE_DIRECTORY_KEY)!==directory||!same(a,stamp(storage,baselineId))||!same(b,stamp(storage,variantId)))throw Error("Filmgrunnlaget er endret. Sammenlign på nytt.");return result;};
 const block=reason=>{result.reason=reason;return finish();};
 if(!inputs.mix)return block("Gyldig lagret lydmiks kreves.");
 if(!report.samePlan||report.variant.unverifiedClips.length||report.scenes.some(s=>s.sourceMatch==="unverified"||s.scriptStatus!=="same-dialogue-and-roles")||report.findings.some(f=>f.code==="environment-mismatch"))return block("Krever identisk manusplan og bekreftede opptaksoppskrifter i planlagt miljø.");
 const rows=rev.plan.scenes.map((s,index)=>{
  const binding=rev.bindings.find(b=>b.sceneId===s.id),take=inputs.takes.find(t=>t.id===binding?.takeId),matches=inputs.clips.filter(c=>c.source===take?.id),r=report.scenes.find(r=>r.sceneId===s.id);
  return {s,index,take,matches,report:r};
 });
 if(rows.length!==inputs.clips.length||rows.some(r=>!r.take||r.matches.length!==1||r.report.segments.some(t=>t.variant.coverage==="unknown"||(t.text.trim()&&t.variant.coverage!=="complete"))))return block("Krever ett klipp per scene og full dekning av alle planlagte replikker.");
 if(!rows.some(r=>r.report.segments.some(t=>turns.has(t.variant.marker)&&t.variant.coverage==="complete")))return block("Ingen fullstendige eksplisitte vendepunktmarkører for et samordnet stilforsøk.");
 for(const profile of profiles){
  try{
   const mem=scratch(b),store=createPreproduction({storage:mem,readTakes:()=>models.takes.read(mem),now:()=>"AI-revisjonsutkast"}),derived=[],clips=[],scenes=new Map();let geometrySamples=0;
   for(const row of rows){
    const {s,take,index}=row,original=take.director.scene;
    let style={scene:original,changes:[],protectedShots:[],geometrySamples:0};
    if(row.report.segments.some(t=>turns.has(t.variant.marker)&&t.variant.coverage==="complete")){
     const included=new Set(row.report.segments.filter(t=>t.variant.coverage==="complete").map(t=>t.number));
     style=sceneStyle(original,s,profile,included);geometrySamples+=style.geometrySamples;
    }
    const c=trimClip(row.matches[0],original,s,profile);
    if(style.changes.length){
     const newId=derivedId(models.takes.read(mem),profile,rev,index);
     const next=models.takes.saveDirector(mem,newId,captureScene(style.scene));
     store.bindTake({expectedRevision:store.current().number,sceneId:s.id,takeId:next.id});c.source=next.id;
     derived.push({sceneId:s.id,title:s.title,originalTakeId:take.id,newTakeId:next.id,changes:style.changes,protectedShots:style.protectedShots,geometrySamples:style.geometrySamples});
    }
    scenes.set(c.id,style.scene);clips.push(c);
   }
   const ordered=profile.trim&&!rev.plan.scenes.some(s=>s.notes.editing.trim())?clips:inputs.clips.map(c=>clips.find(x=>x.id===c.id));
   const sound=remapSound(inputs.mix,inputs.clips,ordered,scenes,profile,rev.plan.scenes.some(s=>s.notes.sound.trim()));
   if(!sound)throw Error("Lydeffekt med beskyttet lydnotat kan ikke forankres sikkert.");
   const takes=models.takes.read(mem);
   if(!same(models.editing.validate(ordered,takes),ordered)||!same(models.sound.normalize(sound.mix),sound.mix)||sound.mix.cue>duration(ordered))throw Error("Klipp eller lydmiks kan ikke valideres.");
   if(!derived.length)throw Error("Ingen ubeskyttede kunstneriske sceneendringer.");
   const data={[KEYS[0]]:mem.getItem(KEYS[0]),[KEYS[1]]:mem.getItem(KEYS[1]),[KEYS[2]]:JSON.stringify(ordered),[KEYS[3]]:JSON.stringify(sound.mix)};
   const over={getItem:k=>k===prefix(variantId)+KEYS[4]?null:Object.hasOwn(data,k.slice(prefix(variantId).length))&&k.startsWith(prefix(variantId))?data[k.slice(prefix(variantId).length)]:storage.getItem(k)};
   const after=compareFilmVersions({storage:over,baselineId,variantId,models});
   if(after.variant.unverifiedClips.length||after.scenes.some(s=>s.segments.some(t=>t.text.trim()&&(t.variant.coverage!=="complete"||t.variant.fullOccurrences!==1))))throw Error("Forslaget bevarer ikke alle hele replikker.");
   if(!rev.plan.scenes.every(s=>after.scenes.some(t=>t.sceneId===s.id&&t.scriptStatus==="same-dialogue-and-roles")))throw Error("Manusgrunnlaget er endret.");
   const evidence=after.variantCharacterEvents.map(e=>({characterId:e.characterId,order:e.order,question:e.question,evidence:e.evidence.map(v=>({quote:v.quote,filmStart:v.occurrences?.[0]?.filmStart??null}))}));
   result.options.push({id:profile.id,title:profile.title,description:profile.description,data,derived,geometrySamples,clips:ordered,mix:sound.mix,cueAction:sound.action,cueBefore:report.variant.cue,cueAfter:after.variant.cue,durationBefore:report.variant.duration,durationAfter:after.variant.duration,sceneOrderBefore:report.variantSceneOrder,sceneOrderAfter:after.variantSceneOrder,characterEvents:evidence,requiresHumanReview:true});
  }catch(e){result.unavailable.push({id:profile.id,reason:e.message});}
 }
 result.status=result.options.length?"available":"blocked";result.reason=result.options.length?"":"Ingen samordnet variant kunne valideres.";return finish();
}
export function prepareArtisticVariant({storage,review,profileId,models}){
 if(!review)throw Error("Sammenlign filmer først.");
 const fresh=buildArtisticRevisions({storage,baselineId:review.baselineId,variantId:review.variantId,models});
 if(!same(fresh,review))throw Error("Filmgrunnlaget er endret. Sammenlign på nytt.");
 const p=fresh.options.find(p=>p.id===profileId);if(!p)throw Error("Velg et tilgjengelig stilforsøk.");
 const row=listWorkspaces(storage).find(r=>r.id===fresh.variantId);
 return {review:fresh,profileId,title:(row.title.slice(0,60)+" · "+p.title).slice(0,100),duration:p.durationAfter,raw:JSON.stringify({format:"filmwork-project-recipes",version:1,title:row.title,media:"excluded",screening:"requires-new-review",data:p.data})};
}
export async function createArtisticVariant({storage,approved,models,locks,makeId,title}){
 if(!approved)throw Error("Godkjenn et stilforsøk først.");
 const check=()=>{const fresh=prepareArtisticVariant({storage,review:approved.review,profileId:approved.profileId,models});if(!same(fresh,approved))throw Error("Godkjenningsgrunnlaget er endret.");return fresh;};
 const prepared=check(),option=prepared.review.options.find(p=>p.id===prepared.profileId),backup=JSON.parse(prepared.raw),history=JSON.parse(backup.data[PREPRODUCTION_KEY]);
 for(const row of history.revisions.slice(prepared.review.comparison.variant.revisionCount))row.at=new Date().toISOString();
 backup.data[PREPRODUCTION_KEY]=JSON.stringify(history);
 return restoreWorkspaceBackup({raw:JSON.stringify(backup),storage,models,locks,makeId,newTitle:title??prepared.title,revisionOrigin:{kind:"artistic",parentId:prepared.review.variantId,baselineId:prepared.review.baselineId,optionId:option.id,optionTitle:option.title},stageMedia:()=>{check();}});
}
