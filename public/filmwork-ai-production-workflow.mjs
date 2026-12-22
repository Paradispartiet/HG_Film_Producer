// Unified workflow and explicitly approved, non-destructive working variants.
import {PREPRODUCTION_KEY,readPreproduction,inspectPreproduction} from "./filmwork-ai-preproduction.mjs";
import {buildPostproductionPlan,readPostproductionInputs} from "./filmwork-ai-postproduction-plan.mjs";
import {listWorkspaces} from "./filmwork-isolated-workspace.mjs";
import {restoreWorkspaceBackup} from "./filmwork-workspace-backup.mjs";
export const VARIANT_SOURCE_KEYS=Object.freeze([PREPRODUCTION_KEY,"filmwork-takes-v1","filmwork-editing-pilot-v1","filmwork-sound-pilot-v1"]);
const copy=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const stamp=storage=>VARIANT_SOURCE_KEYS.map(k=>storage.getItem(k));
const composition=clips=>clips.map(({source,start,end})=>({source,start,end}));
const currentPlan=storage=>readPreproduction(storage).revisions.at(-1)||null;
export function buildProductionWorkflow(storage,models){
 const rev=currentPlan(storage);
 if(!rev)return {status:"no-manuscript",readOnly:true,revision:null,next:"script",stages:[{id:"script",status:"pending",label:"Opprett manus"}],matchingProfiles:[],archiveIds:[]};
 const inputs=readPostproductionInputs(storage,models),post=buildPostproductionPlan(rev,inputs,models);
 const inspected=inspectPreproduction(rev,inputs.takeStatus==="available"?inputs.takes:[]);
 const confirmed=inspected.scenes.filter(s=>s.binding?.status==="exact-match").length;
 const clips=inputs.timelineStatus==="available"?inputs.clips:null,mix=inputs.mixStatus==="available"?inputs.mix:null;
 const total=clips?models.editing.duration(clips):null;
 const soundValid=!!mix&&total!==null&&total>0&&mix.cue<=total&&(!(mix.master>0&&!mix.effect.mute&&mix.effect.level>0)||mix.cue<total);
 const matchingArrangements=clips?post.options.filter(o=>same(composition(o.clips),composition(clips))).map(o=>o.id):[];
 const matchingProfiles=clips&&mix?post.options.filter(o=>matchingArrangements.includes(o.id)&&same(o.mix,mix)).map(o=>o.id):[];
 const activeSignature=clips?.length&&soundValid?models.portfolio.signature(clips,inputs.takes,mix):null;
 const screened=!!activeSignature&&storage.getItem("filmwork-screening-v1")===activeSignature;
 let archiveIds=[],archiveStatus="available";
 try{const films=models.portfolio.read(storage);archiveIds=activeSignature?films.filter(f=>f.briefId==="free-film"&&models.portfolio.signature(f.clips,f.takes,f.mix)===activeSignature).map(f=>f.id):[];}catch{archiveStatus="invalid";}
 const stages=[
  {id:"script",status:"recorded",label:"Manus",detail:rev.plan.scenes.length+" planlagte scener"},
  {id:"capture",status:confirmed===rev.plan.scenes.length&&inputs.takeStatus==="available"?"recorded":"pending",label:"Opptak",detail:confirmed+"/"+rev.plan.scenes.length+" bekreftede, uendrede opptak"},
  {id:"preview",status:post.status==="ready"?"available":"blocked",label:"Prøvemontasjer",detail:post.status==="ready"?post.options.length+" mulige klipp- og lydprofiler":"Mangler kontrollgrunnlag"},
  {id:"edit",status:clips?.length?"recorded":inputs.timelineStatus==="invalid"?"blocked":"pending",label:"Arbeidsklipp",detail:clips?.length?clips.length+" klipp · "+total+" s":"Ingen gyldig lagret tidslinje"},
  {id:"sound",status:soundValid?"recorded":inputs.mixStatus==="invalid"||mix&&!soundValid?"blocked":"pending",label:"Lydinnstillinger",detail:soundValid?"Lagret miks, ikke kontrollert dialoglyd":"Miks eller effektplassering må kontrolleres"},
  {id:"review",status:screened?"recorded":activeSignature?"available":"blocked",label:"Prøvevisning",detail:screened?"Lagret gjennomgang samsvarer med aktiv filmoppskrift":"Ny gjennomgang kreves"},
  {id:"archive",status:archiveStatus==="invalid"?"blocked":archiveIds.length?"recorded":screened?"available":"pending",label:"Lokal portefølje",detail:archiveIds.length?"Samsvarende arkivert filmoppskrift":"Ingen bekreftet samsvarende arkivversjon"}
 ];
 const next=post.status!=="ready"?"capture":!clips?.length||!matchingArrangements.length?"preview":!soundValid?"sound":!screened?"review":archiveStatus==="invalid"?"archive-review":archiveIds.length?"archived":"archive";
 return {status:"planned",readOnly:true,revision:rev.number,next,stages,matchingProfiles,matchingArrangements,archiveIds,blockers:post.blockers,active:{duration:total,screened,soundValid,archiveStatus},limitations:["Status gjelder lagrede lokale filmoppskrifter, ikke automatisk kunstnerisk godkjenning, innspilt dialog eller eksportert videofil.","En selvstendig arbeidsvariant kan klippes og lydsettes videre. Originalprosjekt og dets innspilte dialog beholdes uendret."]};
}
export function prepareProductionVariant({context,profile,models}){
 if(typeof context?.id!=="string"||!/^fw-[a-z0-9-]{8,80}$/.test(context.id)||typeof context.title!=="string")throw Error("Velg et isolert filmprosjekt.");
 const before=stamp(context.storage),rev=currentPlan(context.storage);
 if(!rev)throw Error("Lagre manus først.");
 const inputs=readPostproductionInputs(context.storage,models),post=buildPostproductionPlan(rev,inputs,models);
 if(post.status!=="ready")throw Error(post.blockers.map(b=>b.text).join(" "));
 const option=post.options.find(p=>p.id===profile);if(!option)throw Error("Ukjent klipp- og lydprofil.");
 if(!same(before,stamp(context.storage)))throw Error("Prosjektgrunnlaget er endret. Beregn arbeidsvarianten på nytt.");
 const data={
  [PREPRODUCTION_KEY]:before[0],
  "filmwork-takes-v1":JSON.stringify(inputs.takes),
  "filmwork-editing-pilot-v1":JSON.stringify(option.clips),
  "filmwork-sound-pilot-v1":JSON.stringify(option.mix)
 };
 const backup={format:"filmwork-project-recipes",version:1,title:context.title,media:"excluded",screening:"requires-new-review",data};
 return {workspaceId:context.id,revision:rev.number,profile,title:(context.title.slice(0,65)+" · "+option.title).slice(0,100),sourceStamp:before,raw:JSON.stringify(backup),clipCount:option.clips.length,duration:option.duration,dialogue:"not-copied",readOnly:true};
}
export async function createProductionVariant({context,approved,storage,models,locks,makeId,title}){
 if(!approved||approved.workspaceId!==context?.id)throw Error("Godkjenn en arbeidsvariant for dette prosjektet.");
 const check=()=>{
  const source=listWorkspaces(storage).find(w=>w.id===context.id);
  if(!source||source.title!==context.title||VARIANT_SOURCE_KEYS.some(k=>storage.getItem("filmwork-workspace:"+context.id+":"+k)!==context.storage.getItem(k)))throw Error("Arbeidsprosjektet samsvarer ikke med godkjent kilde.");
  const current=prepareProductionVariant({context,profile:approved.profile,models});
  if(!same(current,approved))throw Error("Manus eller produksjonsdata er endret. Forhåndsvis og godkjenn på nytt.");
  return current;
 };
 const prepared=check();
 // Reuse the staged restore transaction. Publish a new workspace only after validation.
 // No active film, library audio, screening flag or archived media is overwritten or copied.
 const result=await restoreWorkspaceBackup({raw:prepared.raw,storage,models,locks,makeId,newTitle:title??prepared.title,revisionOrigin:{kind:"production",parentId:context.id,baselineId:null,optionId:prepared.profile,optionTitle:prepared.title.slice(context.title.slice(0,65).length+3)},stageMedia:()=>{check();}});
 return {...result,profile:prepared.profile,revision:prepared.revision,dialogue:"not-copied"};
}
