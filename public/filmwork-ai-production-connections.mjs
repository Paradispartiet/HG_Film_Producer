// Cross-disciplinary questions tied to immutable saved source recipes and the edited timeline.
// This is metadata analysis, never an assessment of rendered pictures or recorded dialogue.
import {buildCharacterTimeline} from "./filmwork-ai-character-timeline.mjs";
import {reviewDialogueDramaturgy} from "./aha-film-ai/film-dialogue-dramaturgy.mjs";
const validId=v=>typeof v==="string"&&v.length>0&&v.length<=128;
const between=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b;
const near=(a,b)=>Math.abs(a-b)<1e-8;
const directions=["neutral","guarded","curious","uneasy","resolved"];
const kinds={"explicit-refusal":"Avvisning","explicit-uncertainty":"Usikkerhet","explicit-decision":"Beslutning","explicit-disclosure":"Avsløring","question":"Spørsmål"};
function sourceScene(s){
 if(s?.kind!=="director"||typeof s.contentStamp!=="string"||s.contentStamp.length>50000)return null;
 try{
  const take=JSON.parse(s.contentStamp),d=take?.director,scene=d?.scene;
  if(take?.id!==s.takeId||d?.version!==1||scene?.version!==1||d.duration!==s.duration||!between(s.duration,2,80))return null;
  const review=reviewDialogueDramaturgy(scene);
  return review.status==="review"&&near(review.duration,d.duration)?{scene,review}:null;
 }catch{return null;}
}
export function buildProductionConnections(project,revision=project?.revisions?.at(-1)?.number){
 const snapshot=project?.revisions?.find(r=>r.number===revision)?.snapshot;
 if(!validId(project?.id)||!Number.isSafeInteger(revision)||revision<1||!Array.isArray(snapshot?.sources)||!Array.isArray(snapshot?.stockIds)||!Array.isArray(snapshot?.clips)||snapshot.clips.length>6||snapshot.sources.length>24)throw Error("Ugyldig produksjonskontroll.");
 const catalog=new Map(),duplicates=new Set();
 for(const s of snapshot.sources){if(!validId(s?.takeId))continue;if(catalog.has(s.takeId))duplicates.add(s.takeId);catalog.set(s.takeId,{duration:s.duration,source:sourceScene(s)});}
 for(const id of snapshot.stockIds){if(!validId(id))continue;if(catalog.has(id))duplicates.add(id);catalog.set(id,{duration:6,source:null});}
 const base={project:project.id,revision,readOnly:true,method:"saved-recipe-dialogue-timeline",script:"not-linked",renderedMedia:"not-inspected",recordedDialogue:"not-inspected",releaseReadiness:"not-assessed"};
 const limitations=["Norske eksplisitte replikkmarkører, ikke en språkmodell eller bekreftet undertekst.","Hele innstillingssegmenter beskriver planlagte replikker, ikke bekreftet talt lyd.","Lyd- og lysinnstillinger er ikke målinger av den ferdige filmen."];
 const clips=snapshot.clips,seen=new Set();
 if(clips.some(c=>{if(!validId(c?.id)||seen.has(c.id)||!validId(c.source)||duplicates.has(c.source))return true;seen.add(c.id);const s=catalog.get(c.source);return !s||!between(s.duration,.5,480)||!between(c.start,0,s.duration)||!between(c.end,0,s.duration)||c.end-c.start<.5;})||!near(clips.reduce((n,c)=>n+c.end-c.start,0),snapshot.duration))return {...base,status:"invalid-timeline",coverage:{totalClips:clips.length,reviewedClips:0},rows:[],character:buildCharacterTimeline([]),limitations};
 let offset=0,reviewedClips=0,partialCues=0;
 const rows=[],segments=[];
 for(const c of clips){
  const {source}=catalog.get(c.source);
  segments.push({source,takeId:c.source,clipId:c.id,start:c.start,end:c.end,offset});
  if(source){
   reviewedClips++;
   for(const beat of source.review.beats){
    if(!Object.hasOwn(kinds,beat.kind))continue;
    const start=Math.max(c.start,beat.start),end=Math.min(c.end,beat.end);
    if(end<=start)continue;
    const complete=near(start,beat.start)&&near(end,beat.end);
    if(!complete){partialCues++;continue;}
    const l=source.scene.lines[beat.index],setup=l.cameraSetup||{},dir=l.direction==="inherit"?source.scene[l.role]?.direction:l.direction;
    const camera=["A","B","wide"].includes(l.camera)?l.camera:null;
    const lens=[24,28,35,50,70,85].includes(setup.lens)?setup.lens:null;
    const exposure=between(setup.exposure,-1,1)?setup.exposure:null;
    const direction=directions.includes(dir)?dir:null;
    const question=source.review.observations.find(o=>o.evidence?.index===beat.index)?.question;
    const questions=[{area:"dramaturgy",text:question||"Hva endrer denne replikken i scenen?"}];
    if(direction)questions.push({area:"director",text:"Støtter den registrerte spillestilen replikkens hensikt, eller bør den stå i kontrast?"});
    if(camera)questions.push({area:"camera",text:camera===l.role?"Er det viktigst å se den som snakker, eller den som mottar replikken?":camera==="wide"?"Tydeliggjør oversiktsbildet relasjonen, eller trengs et reaksjonsbilde?":"Gir bildet av medspilleren riktig vekt til reaksjonen?"});
    if(exposure!==null)questions.push({area:"lighting",text:"Understøtter det registrerte lyset øyeblikkets hensikt? Vurder bildet i avspilling."});
    questions.push({area:"editing",text:"Har replikken og reaksjonen nok tid før neste klipp?"});
    questions.push({area:"sound",text:"Kontroller at replikkens mening er hørbar, og at eventuell musikk ikke overdøver den."});
    rows.push({takeId:c.source,clipId:c.id,shot:beat.index+1,role:l.role,kind:beat.kind,label:kinds[beat.kind],quote:l.text,sourceStart:start,sourceEnd:end,filmStart:offset+start-c.start,filmEnd:offset+end-c.start,settings:{direction,camera,lens,exposure},questions,requiresHumanReview:true});
   }
  }
  offset+=c.end-c.start;
 }
 return {...base,status:!reviewedClips?"missing":reviewedClips===clips.length?"reviewed":"partial",coverage:{totalClips:clips.length,reviewedClips},partialCues,rows,character:buildCharacterTimeline(segments),limitations};
}
