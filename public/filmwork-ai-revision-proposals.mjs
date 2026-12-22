// Conservative, reviewable edits based on the two explicitly selected saved films.
import {compareFilmVersions} from "./filmwork-ai-variant-review.mjs";
import {listWorkspaces,WORKSPACE_DIRECTORY_KEY} from "./filmwork-isolated-workspace.mjs";
import {PREPRODUCTION_KEY,readPreproduction} from "./filmwork-ai-preproduction.mjs";
import {readPostproductionInputs} from "./filmwork-ai-postproduction-plan.mjs";
import {restoreWorkspaceBackup} from "./filmwork-workspace-backup.mjs";
const KEYS=[PREPRODUCTION_KEY,"filmwork-takes-v1","filmwork-editing-pilot-v1","filmwork-sound-pilot-v1","filmwork-screening-v1"];
const copy=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const duration=clips=>clips.reduce((n,c)=>n+c.end-c.start,0);
const active=m=>m.master>0&&!m.effect.mute&&m.effect.level>0;
const prefix=id=>"filmwork-workspace:"+id+":";
const stamps=(storage,id)=>KEYS.map(k=>storage.getItem(prefix(id)+k));
const view=raw=>({getItem:k=>raw[KEYS.indexOf(k)]??null});
const ranges=clips=>{let start=0;return clips.map(c=>{const filmStart=start;start+=c.end-c.start;return {...c,filmStart,filmEnd:start};});};
function overlay(storage,id,clips,mix){
 const edits=new Map([[prefix(id)+KEYS[2],JSON.stringify(clips)],[prefix(id)+KEYS[3],JSON.stringify(mix)],[prefix(id)+KEYS[4],null]]);
 return {getItem:k=>edits.has(k)?edits.get(k):storage.getItem(k)};
}
function mappedMix(oldClips,newClips,mix){
 const result=copy(mix);
 if(!active(mix)){result.cue=Math.min(mix.cue,duration(newClips));return {mix:result,action:"inactive"};}
 const old=ranges(oldClips).find(c=>mix.cue>=c.filmStart&&mix.cue+.35<=c.filmEnd+1e-8);
 if(old){
  const at=old.start+mix.cue-old.filmStart;
  const next=ranges(newClips).find(c=>c.id===old.id&&c.source===old.source&&at>=c.start&&at+.35<=c.end+1e-8);
  if(next){result.cue=Math.round((next.filmStart+at-next.start)*1e6)/1e6;return {mix:result,action:"same-clip-source-time"};}
 }
 result.effect.mute=true;result.cue=Math.min(result.cue,duration(newClips));return {mix:result,action:"muted-unanchored"};
}
const targetKey=f=>JSON.stringify([f.code,f.sceneId,f.segment]);
const dialogueLoss=f=>["lost-complete-dialogue","reduced-dialogue-coverage"].includes(f.code);
const badCue=new Set(["planned-dialogue","outside-timeline","cut-boundary","unverified-source"]);
export function buildRevisionProposals({storage,baselineId,variantId,models}){
 const directory=storage.getItem(WORKSPACE_DIRECTORY_KEY),baselineStamp=stamps(storage,baselineId),variantStamp=stamps(storage,variantId);
 const compare=()=>compareFilmVersions({storage,baselineId,variantId,models});
 const report=compare(),inputs=readPostproductionInputs(view(variantStamp),models),rev=readPreproduction(view(variantStamp)).revisions.at(-1);
 const proposals=[],manual=[],handled=new Set(),clips=inputs.clips,mix=inputs.mix;
 const candidate=(id,title,description,newClips,newMix,targets,cueAction)=>{
  if(!mix||!same(models.editing.validate(newClips,inputs.takes),newClips)||!same(models.sound.normalize(newMix),newMix)||newMix.cue>duration(newClips))return false;
  if(same(clips,newClips)&&same(mix,newMix))return false;
  const next=compareFilmVersions({storage:overlay(storage,variantId,newClips,newMix),baselineId,variantId,models});
  const nextKeys=new Set(next.findings.map(targetKey)),oldKeys=new Set(report.findings.map(targetKey));
  if(targets.some(f=>nextKeys.has(targetKey(f))))return false;
  if(next.findings.some(f=>dialogueLoss(f)&&!oldKeys.has(targetKey(f))))return false;
  // Do not introduce an effect overlapping dialogue or a cut boundary.
  if(badCue.has(next.variant.cue?.status)&&!same(next.variant.cue,report.variant.cue)&&!(cueAction==="same-clip-source-time"&&next.variant.cue.status===report.variant.cue?.status&&next.variant.cue.sceneId===report.variant.cue.sceneId&&same(next.variant.cue.segments,report.variant.cue.segments)))return false;
  proposals.push({id,title,description,clips:newClips,mix:newMix,targets:targets.map(f=>({code:f.code,sceneId:f.sceneId,segment:f.segment,text:f.text})),durationBefore:report.variant.duration,durationAfter:next.variant.duration,cueAction,cueBefore:report.variant.cue,cueAfter:next.variant.cue,requiresHumanReview:true});
  for(const f of targets)handled.add(targetKey(f));return true;
 };
 if(mix){
  for(const scene of report.scenes){
   const targets=report.findings.filter(f=>dialogueLoss(f)&&f.sceneId===scene.sceneId);
   if(!targets.length||scene.sourceMatch!=="exact-recipe")continue;
   const binding=rev.bindings.find(b=>b.sceneId===scene.sceneId);
   const uses=binding?clips.filter(c=>c.source===binding.takeId):[];
   // Never rearrange, remove, or guess between repeated clips.
   if(uses.length!==1)continue;
   const c=uses[0],segments=targets.map(f=>scene.segments.find(s=>s.number===f.segment));
   if(segments.some(s=>!s||s.baseline.coverage!=="complete"||s.variant.coverage==="unknown"))continue;
   const start=Math.min(c.start,...segments.map(s=>s.variant.sourceStart)),end=Math.max(c.end,...segments.map(s=>s.variant.sourceEnd));
   const newClips=clips.map(x=>x.id===c.id?{...x,start,end}:copy(x));
   const sound=mappedMix(clips,newClips,mix);
   candidate("restore-"+scene.sceneId,"Gjenopprett replikkdekning: "+scene.title,"Utvid bare eksisterende klipp til de tidligere hele replikksegmentene. Andre klipp beholder kildeintervall og rekkefølge.",newClips,sound.mix,targets,sound.action);
  }
  const cue=report.variant.cue,targets=report.findings.filter(f=>["effect-over-dialogue","effect-placement"].includes(f.code));
  if(active(mix)&&cue&&badCue.has(cue.status)){
   const muted=copy(mix);muted.effect.mute=true;muted.cue=Math.min(muted.cue,duration(clips));
   candidate("mute-effect","Demp den syntetiske lydeffekten","Behold hele tidslinjen og alle andre lydinnstillinger. Kontroller effekten i avspilling.",copy(clips),muted,targets,"muted");
   const windows=report.scenes.flatMap(s=>s.segments.flatMap(t=>t.text.trim()?[]:(t.variant.occurrences||[]))).filter(o=>o.filmEnd-o.filmStart>=.65).sort((a,b)=>a.filmStart-b.filmStart);
   if(windows.length){
    const shifted=copy(mix);shifted.cue=Math.round((windows[0].filmStart+.15)*1e6)/1e6;
    candidate("move-effect","Prøv effekt i et stille manussegment","Flytt bare effektens start til et bekreftet, klippet stille segment. Stillhet er et manusfelt, ikke målt fravær av lyd.",copy(clips),shifted,targets,"suggested-silent-window");
   }
  }
 }
 for(const f of report.findings)if(!handled.has(targetKey(f)))manual.push({...f,reason:!mix?"Gyldig lagret lydmiks kreves før en redigerbar revisjonsvariant kan opprettes.":"Krever faglig valg, entydig kildemateriale eller manuell bearbeiding."});
 if(storage.getItem(WORKSPACE_DIRECTORY_KEY)!==directory||!same(baselineStamp,stamps(storage,baselineId))||!same(variantStamp,stamps(storage,variantId)))throw Error("Filmgrunnlaget er endret. Sammenlign på nytt.");
 return {baselineId,variantId,baselineStamp,variantStamp,directory,comparison:report,revision:rev.number,readOnly:true,proposals,manual,limitations:["Forslagene gjelder lagrede filmoppskrifter, ikke avspilte eller analyserte mediefiler.","Hvert forslag er et selvstendig alternativ fra samme utgangspunkt, ikke en serie endringer som kan kombineres automatisk.","Arbeidsvarianter kopierer manus og opptaksoppskrifter, ikke innspilt dialog, prøvevisningsgodkjenning, portefølje eller video."]};
}
export function prepareRevisionVariant({storage,review,proposalId,models}){
 if(!review||review.baselineId===review.variantId)throw Error("Sammenlign to filmer først.");
 const fresh=buildRevisionProposals({storage,baselineId:review.baselineId,variantId:review.variantId,models});
 if(!same(review,fresh))throw Error("Filmgrunnlaget er endret. Sammenlign og velg revisjonsforslag på nytt.");
 const proposal=fresh.proposals.find(p=>p.id===proposalId);
 if(!proposal)throw Error("Velg et tilgjengelig revisjonsforslag.");
 const row=listWorkspaces(storage).find(r=>r.id===fresh.variantId);
 const data={[KEYS[0]]:fresh.variantStamp[0],[KEYS[1]]:fresh.variantStamp[1],[KEYS[2]]:JSON.stringify(proposal.clips),[KEYS[3]]:JSON.stringify(proposal.mix)};
 const backup={format:"filmwork-project-recipes",version:1,title:row.title,media:"excluded",screening:"requires-new-review",data};
 return {review:fresh,proposalId,title:(row.title.slice(0,60)+" · "+proposal.title).slice(0,100),raw:JSON.stringify(backup),duration:proposal.durationAfter,dialogue:"not-copied"};
}
export async function createRevisionVariant({storage,approved,models,locks,makeId,title}){
 if(!approved)throw Error("Godkjenn et revisjonsforslag først.");
 const check=()=>{
  const fresh=prepareRevisionVariant({storage,review:approved.review,proposalId:approved.proposalId,models});
  if(!same(fresh,approved))throw Error("Godkjenningsgrunnlaget er endret.");
  return fresh;
 };
 const prepared=check();
 const result=await restoreWorkspaceBackup({raw:prepared.raw,storage,models,locks,makeId,newTitle:title??prepared.title,stageMedia:()=>{check();}});
 return {...result,proposalId:prepared.proposalId,dialogue:"not-copied"};
}
