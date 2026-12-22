import {listWorkspaces,workspaceHref} from "./filmwork-isolated-workspace.mjs";
import {compareFilmVersions} from "./filmwork-ai-variant-review.mjs";
export function mountVariantReview({host,context,storage,models}){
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
 }
 compare.onclick=()=>{result.replaceChildren();try{const r=compareFilmVersions({storage,baselineId:base.value,variantId:variant.value,models});render(r);status.textContent="Sammenligning klar. Ingen produksjonsdata er endret.";}catch(e){status.textContent=e.message;}};
 root.append(el("h2","FilmMaker AI · Sammenlign filmvarianter"),el("p","Velg to lokale prosjekter med lagrede tidslinjer. Ingen slektskap eller beste film antas automatisk."),base,variant,compare,refresh,status,result);
 host.append(root);try{populate();}catch(e){compare.disabled=true;status.textContent=e.message;}return root;
}
