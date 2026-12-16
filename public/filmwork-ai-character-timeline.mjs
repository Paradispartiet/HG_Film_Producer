// Character evidence in the edited film, not a semantic or psychological diagnosis.
// Inputs are validated source segments supplied by the production connections adapter.
import {reviewCharacterDynamics} from "./aha-film-ai/film-character-dynamics.mjs";
const near=(a,b)=>Math.abs(a-b)<1e-8;
const goalKey=(role,target)=>JSON.stringify([role,target]);
export function buildCharacterTimeline(segments){
 const declarations=[],events=[],cache=new Map();
 let previous=null,lastByGoal=new Map(),completeLines=0,partialLines=0;
 const reset=()=>{previous=null;lastByGoal=new Map();};
 for(const segment of segments){
  const {source,takeId,clipId,start,end,offset}=segment;
  if(!source){reset();continue;}
  if(!cache.has(takeId)){
   const report=reviewCharacterDynamics(source.scene);
   if(report.status!=="review"){reset();continue;}
   cache.set(takeId,new Map(Object.values(report.roles).flatMap(r=>r.declarations).map(d=>[d.index,d])));
  }
  const goals=cache.get(takeId);
  for(const beat of source.review.beats){
   const a=Math.max(start,beat.start),b=Math.min(end,beat.end);
   if(b<=a)continue;
   if(!near(a,beat.start)||!near(b,beat.end)){partialLines++;reset();continue;}
   const line=source.scene.lines[beat.index];
   const evidence={takeId,clipId,shot:beat.index+1,role:beat.role,quote:line.text,filmStart:offset+a-start,filmEnd:offset+b-start};
   if(previous&&(previous.evidence.takeId!==takeId||!near(previous.evidence.filmEnd,evidence.filmStart)))reset();
   completeLines++;
   const declared=goals.get(beat.index),goal=declared?{target:declared.target,polarity:declared.polarity}:null;
   if(goal)declarations.push({...evidence,...goal,source:"literal-declaration"});
   const event=(kind,prior,question,extra={})=>events.push({kind,certainty:"possible",takeId,evidence:[prior,evidence],question,...extra,requiresHumanReview:true});
   if(previous?.goal&&goal&&previous.evidence.role!==evidence.role&&previous.goal.target===goal.target&&previous.goal.polarity!==goal.polarity)
    event("opposing-statements",previous.evidence,"Er de uttalte ønskene i konflikt, eller ligger det ulike motiver bak?",{target:goal.target});
   if(previous?.kind==="question"&&beat.kind==="explicit-refusal"&&previous.evidence.role!==evidence.role)
    event("question-followed-by-refusal",previous.evidence,"Holder rollen noe tilbake, eller vegrer rollen seg for å svare?",{alternatives:[{direction:"guarded",interpretation:"Holder informasjon tilbake."},{direction:"uneasy",interpretation:"Vegrer seg for å svare."}]});
   if(goal){
    const key=goalKey(evidence.role,goal.target),prior=lastByGoal.get(key);
    if(prior&&prior.goal.polarity!==goal.polarity)event("changed-statement",prior.evidence,"Hva kan forklare at det uttalte standpunktet endres i denne klipperekkefølgen?",{target:goal.target,role:evidence.role});
    lastByGoal.set(key,{goal,evidence});
   }
   previous={kind:beat.kind,goal,evidence};
  }
 }
 return {readOnly:true,method:"edited-literal-character-statements",identityScope:"same-source-take-only",completeLines,partialLines,declarations,events,limitations:["A og B er lokale roller i ett kildeopptak, ikke bekreftede karakter-ID-er på tvers av scener.","Bare hele planlagte replikksegmenter brukes. Ukjente og delvis klippede segmenter bryter sammenhengen.","Uttalte mål kan være løgn, strategi eller ironi. Ingen sikker slutning om indre motivasjon eller undertekst.","Ingen analyse av innspilt dialog, skuespillerprestasjon eller automatisk endring."]};
}
