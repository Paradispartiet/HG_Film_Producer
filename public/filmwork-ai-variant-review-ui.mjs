import {buildArtisticRevisions,prepareArtisticVariant,createArtisticVariant} from "./filmwork-ai-artistic-revision.mjs";
import {buildRevisionProposals,prepareRevisionVariant,createRevisionVariant} from "./filmwork-ai-revision-proposals.mjs";
import {listWorkspaces,workspaceHref} from "./filmwork-isolated-workspace.mjs";
import {compareFilmVersions} from "./filmwork-ai-variant-review.mjs";
export function mountVariantReview({host,context,storage,models,locks}){
 if(!context.id)return null;
 const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const root=el("section");root.setAttribute("aria-label","Sammenlign filmvarianter");
 const status=el("p");status.setAttribute("aria-live","polite");
 const result=el("div"),base=el("select"),variant=el("select");
 base.setAttribute("aria-label","Grunnfilm");variant.setAttribute("aria-label","Filmvariant");
 const compare=el("button","Sammenlign valgte filmer"),refresh=el("button","Oppdater prosjektliste");
 compare.type=refresh.type="button";
 const clear=()=>{result.replaceChildren();status.textContent="Velg to forskjellige prosjekter.";compare.disabled=!base.value||!variant.value||base.value===variant.value;};
 function populate(){
  const rows=listWorkspaces(storage),a=base.value||context.id,b=variant.value;
  for(const [select,selected] of [[base,a],[variant,b]]){
   select.replaceChildren();const empty=el("option","Velg filmprosjekt");empty.value="";select.append(empty);
   for(const r of rows){const o=el("option",r.title+" · "+r.id.slice(-8));o.value=r.id;select.append(o);}
   select.value=rows.some(r=>r.id===selected)?selected:"";
  }clear();
 }
 base.onchange=variant.onchange=clear;
 refresh.onclick=()=>{try{populate();}catch(e){result.replaceChildren();compare.disabled=true;status.textContent=e.message;}};
 const coverage={complete:"Hel replikk i ett klipp",fragmented:"Fordelt over flere klipp",partial:"Delvis brukt",absent:"Utelatt",unknown:"Ukjent"};
 const orders={"planned-order":"Planlagt rekkefølge","changed-order":"Endret rekkefølge","ambiguous-repeat":"Tvetydig gjentakelse",incomplete:"Ufullstendig dekning",unknown:"Ukjent"};
 const priorities={check:"Kontroller",missing:"Mangler grunnlag",review:"Vurder",observation:"Observasjon"};
 const scriptStatus={"same-dialogue-and-roles":"Samme replikk- og rollegrunnlag","changed-dialogue-or-roles":"Endret replikk- eller rollegrunnlag",added:"Ny scene",removed:"Fjernet scene"};
 const sourceStatus={"exact-recipe":"Identisk opptaksoppskrift","different-recipe":"Ulik opptaksoppskrift",unverified:"Ubekreftet opptaksgrunnlag"};
 const cues={"outside-timeline":"Utenfor tidslinjen","cut-boundary":"Over klippgrense eller slutt","unverified-source":"Ubekreftet kilde","planned-dialogue":"Over planlagt dialog","planned-silence":"Planlagt stille segment"};
 const fields={camera:"Kameramotiv",lens:"Objektiv",direction:"Spillestil",mode:"Kameramodus",distance:"Avstand",exposure:"Eksponering",softness:"Lysmykhet",fillPower:"Utfyllingslys",motion:"Handling",gestureA:"Gest A",gestureB:"Gest B",master:"Hovednivå",cue:"Effekttid","room.level":"Romlydnivå","room.mute":"Romlyd dempet","pulse.level":"Pulstonenivå","pulse.mute":"Pulstone dempet","effect.level":"Effektnivå","effect.mute":"Effekt dempet"};
 const val=v=>v===null||v===undefined?"ukjent":typeof v==="boolean"?v?"ja":"nei":String(v);
 const signed=v=>v>0?"+"+v:String(v);
 function summary(s){
  const d=el("section");d.append(el("h4",s.title),el("p","Manusrevisjon "+s.revision+" · "+s.clipCount+" klipp · "+s.duration+" s · "+s.confirmedScenes+" bekreftede scener"),el("p",s.screened?"Lagret prøvevisning samsvarer med filmoppskriften.":"Ingen samsvarende prøvevisningsgodkjenning."));
  d.append(el("p",s.cue?"Aktiv lydeffekt "+s.cue.time+" s · "+cues[s.cue.status]:s.mix?"Ingen aktiv lydeffekt.":"Lydgrunnlag ukjent."));
  const a=el("a","Åpne "+s.title+" i kinoen");a.href=workspaceHref("./editing-room.html?room=cinema",s.id);d.append(a);return d;
 }
 function sameComparison(r,review){return JSON.stringify(r)===JSON.stringify(review.comparison);}
 function renderProposals(review){
  const section=el("section");section.setAttribute("aria-label","Intelligente revisjonsforslag");
  section.append(el("h3","Intelligente revisjonsforslag"),el("p",review.proposals.length+" gjennomførbare alternativer · "+review.manual.length+" manuelle vurderingspunkter."));
  const chooser=el("select");chooser.setAttribute("aria-label","Velg revisjonsforslag");
  for(const p of review.proposals){
   const o=el("option",p.title);o.value=p.id;chooser.append(o);
   const d=el("details");d.append(el("summary",p.title),el("p",p.description),el("p","Varighet: "+p.durationBefore+" → "+p.durationAfter+" s."));
   for(const t of p.targets)d.append(el("p",t.text));
   if(p.dramaturgy){
    const g=p.dramaturgy;
    const sequence=s=>s.scenes.map(x=>x.title+" ("+x.start+"–"+x.end+" s)").join(" → ");
    d.append(el("p","Fortellingsforsøk · ikke en automatisk kvalitetsvurdering"),el("p","Før: "+sequence(g.before)),el("p","Forslag: "+sequence(g.after)),el("p",g.preservedClips+" klipp med identiske kildeintervaller. Alle replikksegmenters dekning er uendret."));
    if(g.evidence)d.append(el("p","Grunnlag for alternativ åpning: "+g.evidence.characterId+": "+g.evidence.quote));
    const beats=el("details");beats.append(el("summary","Vendepunktmarkører før og etter"));
    for(const b of g.before.markers){
     const a=g.after.markers.find(x=>x.sceneId===b.sceneId&&x.segment===b.segment);
     if(a)beats.append(el("p",b.title+" · "+b.quote+" · "+b.filmStart+" → "+a.filmStart+" s"));
    }
    d.append(beats);
    for(const e of g.after.characterEvents){
     const old=g.before.characterEvents.find(x=>x.characterId===e.characterId&&x.kind===e.kind&&JSON.stringify(x.evidence.map(v=>[v.sceneId,v.segment]))===JSON.stringify(e.evidence.map(v=>[v.sceneId,v.segment])));
     d.append(el("p","Karakterforløp: "+e.characterId+" · "+(orders[old?.order]||"Ukjent")+" → "+orders[e.order]));
     for(const v of e.evidence)d.append(el("p",v.quote+" · "+val(v.filmStart)+" s"));
    }
    for(const risk of g.risks)d.append(el("p","Kontroller endret karakterrekkefølge: "+risk.characterId+". "+risk.question));
   }
   for(const clip of p.clips){
    const old=review.comparison.variantTimeline.find(c=>c.id===clip.id);
    if(old&&(old.start!==clip.start||old.end!==clip.end))d.append(el("p","Klipp "+clip.id+" · "+clip.source+": "+old.start+"–"+old.end+" s → "+clip.start+"–"+clip.end+" s i kildeopptaket."));
   }
   const originalMix=review.comparison.variant.mix;
   if(originalMix){
    if(originalMix.cue!==p.mix.cue)d.append(el("p","Effektstart: "+originalMix.cue+" → "+p.mix.cue+" s."));
    if(originalMix.effect.mute!==p.mix.effect.mute)d.append(el("p","Effekt dempet: "+val(originalMix.effect.mute)+" → "+val(p.mix.effect.mute)+"."));
   }
   d.append(el("p","Effekt: "+(p.cueBefore?p.cueBefore.time+" s":"ingen aktiv")+" → "+(p.cueAfter?p.cueAfter.time+" s":"ingen aktiv")));
   section.append(d);
  }
  if(review.dramaturgy?.reason)section.append(el("p","Dramaturgiske alternativer: "+review.dramaturgy.reason));
  for(const f of review.manual)section.append(el("p","Manuell kontroll: "+f.text+" "+f.reason));
  const prepare=el("button","Forbered revisjonsvariant"),apply=el("button","Opprett godkjent revisjonsvariant"),title=el("input"),info=el("p"),links=el("div");
  prepare.type=apply.type="button";title.maxLength=100;title.setAttribute("aria-label","Navn på revisjonsvariant");info.setAttribute("aria-live","polite");
  prepare.disabled=!review.proposals.length||typeof locks?.request!=="function";apply.disabled=true;
  let approved=null,busy=false;
  chooser.onchange=()=>{approved=null;apply.disabled=true;info.textContent="Forbered valgt alternativ.";links.replaceChildren();};
  prepare.onclick=()=>{if(busy)return;approved=null;apply.disabled=true;links.replaceChildren();try{
   approved=prepareRevisionVariant({storage,review,proposalId:chooser.value,models});title.value=approved.title;
   info.textContent="Kontroller valgt alternativ: "+approved.duration+" s. Originalprosjektene og innspilt dialog beholdes uendret. Ny prøvevisning kreves.";apply.disabled=false;
  }catch(e){info.textContent=e.message;}};
  apply.onclick=async()=>{if(!approved||busy)return;busy=true;section.inert=true;apply.disabled=true;try{
   const r=await createRevisionVariant({storage,approved,models,locks,makeId:()=>"fw-"+crypto.randomUUID(),title:title.value});
   const a=el("a","Åpne revidert film i klipperommet");a.href=workspaceHref("./editing-room.html",r.row.id);
   const b=el("a","Åpne revidert produksjonsplan");b.href=workspaceHref("./production-studio.html",r.row.id);
   links.replaceChildren(a,el("p",""),b);info.textContent="Revisjonsvariant opprettet. Begge sammenlignede filmer er uendret.";approved=null;
  }catch(e){approved=null;info.textContent=e.message;}finally{busy=false;section.inert=false;}};
  if(review.proposals.length)section.append(chooser,prepare,title,apply,info,links);
  for(const l of review.limitations)section.append(el("p",l));return section;
 }
 function renderArtistic(review){
  const section=el("section");section.setAttribute("aria-label","Samordnet kunstnerisk bearbeiding");
  section.append(el("h3","Samordnet kunstnerisk bearbeiding"),el("p","Stilforsøk som samordner faktiske virtuelle sceneoppskrifter, klipp og syntetisk lyd. Ingen automatisk endring."));
  if(review.reason)section.append(el("p",review.reason));
  for(const u of review.unavailable)section.append(el("p","Ikke tilgjengelig: "+u.reason));
  const chooser=el("select");chooser.setAttribute("aria-label","Velg kunstnerisk stilforsøk");
  for(const p of review.options){
   const o=el("option",p.title);o.value=p.id;chooser.append(o);
   const d=el("details");d.append(el("summary",p.title),el("p",p.description),el("p","Filmlengde "+p.durationBefore+" → "+p.durationAfter+" s · "+p.derived.length+" nye virtuelle opptaksoppskrifter · "+p.geometrySamples+" numeriske kamerapunkter."));
   const name=id=>review.comparison.scenes.find(s=>s.sceneId===id)?.title||id;
   d.append(el("p","Scenerekkefølge: "+p.sceneOrderBefore.map(name).join(" → ")+" / "+p.sceneOrderAfter.map(name).join(" → ")));
   for(const s of p.derived){
    const box=el("details");box.append(el("summary",s.title+" · "+s.changes.length+" innstillinger"),el("p","Original "+s.originalTakeId+" beholdes. Ny oppskrift: "+s.newTakeId));
    if(s.protectedShots.length)box.append(el("p","Beskyttede segmenter: "+s.protectedShots.join(", ")));
    for(const c of s.changes)box.append(el("p","Segment "+c.segment+" · "+(fields[c.field]||c.field)+": "+val(c.before)+" → "+val(c.after)));
    d.append(box);
   }
   for(const clip of p.clips){
    const old=review.comparison.variantTimeline.find(c=>c.id===clip.id);
    if(old&&(old.start!==clip.start||old.end!==clip.end))d.append(el("p","Kildeintervall "+clip.id+": "+old.start+"–"+old.end+" → "+clip.start+"–"+clip.end+" s"));
   }
   const before=review.comparison.variant.mix;
   for(const track of ["room","pulse","effect"])for(const field of ["level","mute"])if(before[track][field]!==p.mix[track][field])d.append(el("p",(fields[track+"."+field]||track+"."+field)+": "+val(before[track][field])+" → "+val(p.mix[track][field])));
   d.append(el("p","Effektplassering: "+(p.cueBefore?p.cueBefore.time+" s":"ingen aktiv")+" → "+(p.cueAfter?p.cueAfter.time+" s":"ingen aktiv")));
   for(const e of p.characterEvents){d.append(el("p",e.characterId+" · "+orders[e.order]+" · "+e.question));for(const v of e.evidence)d.append(el("p",v.quote+" · "+val(v.filmStart)+" s"));}
   section.append(d);
  }
  let approved=null,busy=false;
  const prepare=el("button","Forbered kunstnerisk variant"),apply=el("button","Opprett godkjent kunstnerisk variant"),title=el("input"),info=el("p"),links=el("div");
  prepare.type=apply.type="button";prepare.disabled=typeof locks?.request!=="function";apply.disabled=true;title.maxLength=100;title.setAttribute("aria-label","Navn på kunstnerisk variant");info.setAttribute("aria-live","polite");
  chooser.onchange=()=>{approved=null;apply.disabled=true;links.replaceChildren();info.textContent="Forbered valgt stilforsøk."};
  prepare.onclick=()=>{if(busy)return;approved=null;apply.disabled=true;links.replaceChildren();try{
   approved=prepareArtisticVariant({storage,review,profileId:chooser.value,models});title.value=approved.title;info.textContent="Godkjenn en separat arbeidsfilm på "+approved.duration+" s. Originaler og tidligere opptak beholdes. Innspilt dialog kopieres ikke.";apply.disabled=false;
  }catch(e){info.textContent=e.message;}};
  apply.onclick=async()=>{if(!approved||busy)return;busy=true;section.inert=true;apply.disabled=true;try{
   const r=await createArtisticVariant({storage,approved,models,locks,makeId:()=>"fw-"+crypto.randomUUID(),title:title.value});
   const a=el("a","Åpne kunstnerisk variant i klipperommet");a.href=workspaceHref("./editing-room.html",r.row.id);
   const b=el("a","Åpne variantens produksjonsplan");b.href=workspaceHref("./production-studio.html",r.row.id);
   links.replaceChildren(a,el("p",""),b);info.textContent="Kunstnerisk variant opprettet. Originalprosjektene er uendret.";approved=null;
  }catch(e){approved=null;info.textContent=e.message;}finally{busy=false;section.inert=false;}};
  if(review.options.length)section.append(chooser,prepare,title,apply,info,links);
  for(const l of review.limitations)section.append(el("p",l));
  return section;
 }
 function render(r){
  result.replaceChildren(el("h3","Sammenligning av lagrede filmoppskrifter"),summary(r.baseline),summary(r.variant));
  result.append(el("p","Forskjell: "+signed(r.durationDelta)+" s · "+signed(r.clipDelta)+" klipp · "+r.sharedRevisions+" identiske innledende manusrevisjoner."),el("p",r.samePlan?"Identisk lagret manusplan.":"Manusplanene er forskjellige."));
  result.append(el("h4","Revisjonspunkter"));
  if(!r.findings.length)result.append(el("p","Ingen forskjeller flagget av disse reglene. Det betyr ikke at filmene er kunstnerisk likeverdige."));
  for(const f of r.findings){
   const scene=r.scenes.find(s=>s.sceneId===f.sceneId),box=el("p",(priorities[f.priority]||f.priority)+" · "+(scene?scene.title+(f.segment?" · segment "+f.segment:"")+" · ":"")+f.text);result.append(box);
  }
  result.append(el("h4","Scener og replikkdekning"));
  for(const s of r.scenes){
   const d=el("details");d.append(el("summary",s.title+" · "+scriptStatus[s.scriptStatus]),el("p","Manusrekkefølge "+val(s.baselineOrder)+" → "+val(s.variantOrder)+" · "+sourceStatus[s.sourceMatch]));
   if(s.planChanges.length)d.append(el("p","Endrede manusfelt: "+s.planChanges.join(", ")));
   for(const t of s.segments){
    const part=el("section");part.append(el("h5","Segment "+t.number+" · "+t.characterId+": "+(t.text||"(stille segment)")));
    for(const [label,row] of [["Grunnfilm",t.baseline],["Variant",t.variant]]){
     part.append(el("p",label+": "+coverage[row.coverage]+(row.uniqueSeconds===null?"":" · "+row.uniqueSeconds+" s unik kildedekning · "+row.playedSeconds+" s visningstid")));
     for(const o of row.occurrences||[])part.append(el("p",o.filmStart+"–"+o.filmEnd+" s i filmen · klipp "+o.clipId));
    }
    for(const c of t.settingChanges)part.append(el("p",(fields[c.field]||c.field)+": "+val(c.before)+" → "+val(c.after)));
    d.append(part);
   }result.append(d);
  }
  result.append(el("h4","Karakterforløp"));
  for(const [label,events] of [["Grunnfilm",r.baselineCharacterEvents],["Variant",r.variantCharacterEvents]]){
   const d=el("details");d.append(el("summary",label+" · "+events.length+" mulige sammenhenger"));
   for(const e of events){d.append(el("p",e.characterId+" · "+orders[e.order]),el("p",e.question));for(const v of e.evidence)d.append(el("p",v.quote+" · "+coverage[v.coverage]));}result.append(d);
  }
  result.append(el("h4","Lydinnstillinger"));
  if(r.soundChanges===null)result.append(el("p","Minst én lydmiks er ukjent."));
  else if(!r.soundChanges.length)result.append(el("p","Identiske registrerte miksinnstillinger."));
  else for(const s of r.soundChanges)result.append(el("p",(fields[s.field]||s.field)+": "+val(s.before)+" → "+val(s.after)));
  for(const l of r.limitations)result.append(el("p",l));
  try{
   const review=buildRevisionProposals({storage,baselineId:r.baseline.id,variantId:r.variant.id,models});
   if(!sameComparison(r,review))throw Error("Sammenlign på nytt før revisjon.");
   result.append(renderProposals(review));
  }catch(e){result.append(el("p","Revisjonsforslag: "+e.message));}
  try{
   const artistic=buildArtisticRevisions({storage,baselineId:r.baseline.id,variantId:r.variant.id,models});
   if(JSON.stringify(r)!==JSON.stringify(artistic.comparison))throw Error("Sammenlign på nytt.");
   result.append(renderArtistic(artistic));
  }catch(e){result.append(el("p","Kunstnerisk bearbeiding: "+e.message));}


 }
 compare.onclick=()=>{result.replaceChildren();try{const r=compareFilmVersions({storage,baselineId:base.value,variantId:variant.value,models});render(r);status.textContent="Sammenligning klar. Ingen produksjonsdata er endret.";}catch(e){status.textContent=e.message;}};
 root.append(el("h2","FilmMaker AI · Sammenlign filmvarianter"),el("p","Velg to lokale prosjekter med lagrede tidslinjer. Ingen slektskap eller beste film antas automatisk."),base,variant,compare,refresh,status,result);
 host.append(root);try{populate();}catch(e){compare.disabled=true;status.textContent=e.message;}
 root.compareProjects=(baselineId,variantId)=>{try{
  populate();base.value=baselineId;variant.value=variantId;clear();
  if(compare.disabled)throw Error("Velg to tilgjengelige, forskjellige filmprosjekter.");
  compare.click();root.scrollIntoView({block:"start",behavior:"smooth"});
 }catch(e){status.textContent=e.message;}};
 return root;
}
