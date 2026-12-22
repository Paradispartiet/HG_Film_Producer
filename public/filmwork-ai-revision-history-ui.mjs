import {readRevisionHistory} from "./filmwork-ai-revision-history.mjs";
import {workspaceHref} from "./filmwork-isolated-workspace.mjs";
export function mountRevisionHistory({host,context,storage,onCompare}){
 if(!context.id)return null;
 const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const root=el("section");root.setAttribute("aria-label","Filmens revisjonshistorikk");
 const status=el("p");status.setAttribute("aria-live","polite");const result=el("div"),refresh=el("button","Oppdater revisjonshistorikk");refresh.type="button";
 const kinds={production:"Produksjonsvariant",targeted:"Målrettet revisjon",dramaturgic:"Dramaturgisk revisjon",artistic:"Kunstnerisk bearbeiding"};
 const states={unchanged:"Samsvarer med kvitteringen",changed:"Endret etter kvitteringen",missing:"Prosjektet mangler"};
 const format=v=>v===null?"ukjent":typeof v==="boolean"?v?"ja":"nei":String(v);
 const clip=c=>c?c.source+" · "+c.start+"–"+c.end+" s":"ikke med";
 let sequence=0;
 function render(h){
  const byId=new Map(h.nodes.map(n=>[n.id,n]));
  const related=new Set(h.chain),link=(id,title)=>{const a=el("a",title);a.href=workspaceHref("./production-studio.html",id);return a;};
  result.replaceChildren(el("h3","Registrert revisjonsforløp"),el("p",h.chain.map(id=>byId.get(id).title).join(" → ")));
  if(h.termination==="cycle")result.append(el("p","Ugyldig sirkulær historikk. Ingen videre avstamning antas."));
  else if(h.termination==="missing-parent")result.append(el("p","Et tidligere kildeprosjekt finnes ikke på denne enheten."));
  else if(h.termination==="invalid-receipt")result.append(el("p","En eldre kvittering kan ikke valideres. Historikken stopper der."));
  else result.append(el("p","Ingen eldre registrert opprinnelse for første prosjekt i kjeden."));
  function node(n){
   const d=el("details");d.open=n.id===context.id;
   d.append(el("summary",n.title+(n.id===context.id?" · Aktiv film":"")+(n.receipt?" · "+kinds[n.receipt.kind]:"")));
   d.append(link(n.id,"Åpne produksjonsplan"));
   if(n.status!=="recorded"){d.append(el("p",n.status==="invalid"?"Lokal kvittering er ugyldig.":"Ingen registrert variantkvittering."));return d;}
   const r=n.receipt,c=n.changes;
   d.append(el("p",r.optionTitle+" · "+r.at),el("p","Kilde: "+r.source.title+" · "+states[n.sourceState]),el("p","Variant: "+states[n.resultState]));
   if(r.baseline)d.append(el("p","Sammenligningsgrunnlag: "+r.baseline.title+" · "+states[n.baselineState]));
   if(n.intermediateChanges)d.append(el("p","Kildeprosjektet var bearbeidet videre etter sin egen opprettelse. Denne revisjonen bygger på de senere lagrede verdiene."));
   d.append(el("p","Filmlengde: "+format(c.durationBefore)+" → "+format(c.durationAfter)+" s · Manusrevisjon: "+format(c.revisionBefore)+" → "+format(c.revisionAfter)+" · Opptak: "+c.takeCountBefore+" → "+c.takeCountAfter));
   for(const x of c.clips)d.append(el("p","Klipp "+x.id+": "+clip(x.before)+" → "+clip(x.after)+" · Plassering "+format(x.orderBefore)+" → "+format(x.orderAfter)));
   for(const x of c.bindings)d.append(el("p","Scenekobling "+x.sceneId+": "+format(x.before)+" → "+format(x.after)));
   if(c.sceneChanges.length){const settings=el("details");settings.append(el("summary",c.sceneChanges.length+" registrerte regi-, kamera- og lysendringer"));for(const x of c.sceneChanges)settings.append(el("p",x.sceneId+" · segment "+x.segment+" · "+x.field+": "+format(x.before)+" → "+format(x.after)));d.append(settings);}
   if(c.mix===null)d.append(el("p","Minst én miks var ikke lagret ved opprettelsen."));
   else for(const x of c.mix)d.append(el("p","Lyd "+x.field+": "+format(x.before)+" → "+format(x.after)));
   if(n.sourceState!=="missing"){
    d.append(link(r.source.id,"Åpne kildeprosjektet"));
    if(onCompare){
     const b=el("button","Sammenlign med kildeprosjektet");b.type="button";b.onclick=()=>onCompare(r.source.id,n.id);d.append(b);
    }
   }
   return d;
  }
  for(const id of h.chain)result.append(node(byId.get(id)));
  const branches=h.nodes.filter(n=>!related.has(n.id));
  if(branches.length){result.append(el("h3","Andre registrerte grener"));for(const n of branches)result.append(node(n));}
  for(const l of h.limitations)result.append(el("p",l));
 }
 async function update(){
  const token=++sequence;refresh.disabled=true;status.textContent="Kontrollerer lokale revisjonskvitteringer.";
  try{const h=await readRevisionHistory({storage,workspaceId:context.id});if(token!==sequence)return;render(h);status.textContent=h.nodes.filter(n=>n.receipt).length+" registrerte revisjonskvitteringer. Ingen produksjonsdata er endret.";}
  catch(e){if(token===sequence){result.replaceChildren();status.textContent=e.message;}}
  finally{if(token===sequence)refresh.disabled=false;}
 }
 refresh.onclick=update;root.append(el("h2","FilmMaker AI · Revisjonshistorikk"),refresh,status,result);host.append(root);update();return root;
}
