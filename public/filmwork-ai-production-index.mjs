import {buildDirectorBrief} from "./filmwork-ai-director-brief.mjs";
import {validateCharacterLinks,carryCharacterLinks} from "./filmwork-ai-character-links.mjs";
import {buildProductionConnections} from "./filmwork-ai-production-connections.mjs";
import {buildProductionOverview} from "./filmwork-ai-production-overview.mjs";
import {validateFollowups,startProductionFollowup,changeProductionFollowup,productionFollowupReport} from "./filmwork-ai-production-followup.mjs";
import {resolveProductionTask} from "./filmwork-ai-production-task.mjs";
import {captureTakeReviews,buildProductionRevisionPlan} from "./filmwork-ai-production-review.mjs";
// Explicit production snapshots; never rebind or mutate the legacy active workspaces.
import {normalizeScene} from "./filmwork-director-timeline.mjs";
export const PROJECT_INDEX_KEY="filmwork-ai-production-index-v1";
const clone=x=>JSON.parse(JSON.stringify(x));
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const validId=x=>typeof x==="string"&&x.length>0&&x.length<=128;
// Exact normalized take content, not a lossy hash or a title-based identity.
const takeStamp=t=>JSON.stringify(t);
export function readProductionSnapshot({storage,takesModel,editingModel,soundModel}){
 const takeList=takesModel.read(storage);
 const raw=storage.getItem("filmwork-editing-pilot-v1"),mixRaw=storage.getItem("filmwork-sound-pilot-v1"),sceneRaw=storage.getItem("filmwork-director-v1");
 if(raw===null)throw Error("Lagre en klippetidslinje først.");
 const clips=editingModel.validate(JSON.parse(raw),takeList);
 if(!clips.length)throw Error("Tidslinjen er tom.");
 const ids=[...new Set(clips.map(c=>c.source))],takeIds=ids.filter(id=>takeList.some(t=>t.id===id));
 if(!takeIds.length)throw Error("Legg minst ett eget opptak inn i tidslinjen.");
 const stockIds=ids.filter(id=>!takeIds.includes(id));
 const sources=takeIds.map(id=>{const t=takeList.find(t=>t.id===id);return {takeId:id,label:t.label,duration:t.director?.duration??6,kind:t.director?"director":"legacy",contentStamp:takeStamp(t)};});
 const scene=sceneRaw===null?null:normalizeScene(JSON.parse(sceneRaw));
 const sceneTakeIds=scene?takeList.filter(t=>takeIds.includes(t.id)&&t.director&&same(normalizeScene(t.director.scene),scene)).map(t=>t.id):[];
 let mix=null;
 if(mixRaw!==null){
  const rawMix=JSON.parse(mixRaw),normalized=soundModel.normalize(rawMix);
  if(!rawMix||!Object.keys(normalized).every(k=>same(normalized[k],rawMix[k])))throw Error("Ugyldige lagrede lydinnstillinger.");
  mix=normalized;
 }
 return {sources,stockIds,takeReviews:captureTakeReviews(takeList,sources),clips:clone(clips),duration:editingModel.duration(clips),sceneLink:{status:sceneTakeIds.length?"exact-match":"unlinked",takeIds:sceneTakeIds},mix,coverage:{editing:"saved",sound:mix?"saved-settings":"missing",recordedDialogue:"not-inspected",renderedMedia:"not-inspected"},limitations:["Øyeblikksbilde av lagrede opplysninger, ikke et isolert redigeringsprosjekt.","Lydinnstillinger er ikke lydfiler eller bekreftet synkronisering.","Sceneidentitet utledes ikke av navn eller skuespillermodell."]};
}
export function createProductionIndex({storage,readSnapshot,makeId,now=()=>new Date().toISOString()}){
 function read(){
  const raw=storage.getItem(PROJECT_INDEX_KEY),data=raw===null?{version:1,projects:[]}:JSON.parse(raw);
  if(data.version!==1||!Array.isArray(data.projects)||data.projects.length>10||new Set(data.projects.map(p=>p.id)).size!==data.projects.length||data.projects.some(p=>!validId(p.id)||typeof p.title!=="string"||!Array.isArray(p.revisions)||!p.revisions.length||p.revisions.length>20||p.revisions.some((r,i)=>r.number!==i+1||!Array.isArray(r.snapshot?.sources))))throw Error("Ugyldig produksjonsregister.");
  for(const p of data.projects){validateFollowups(p);for(const r of p.revisions)if(r.characterLinks!==undefined)validateCharacterLinks(r.snapshot,r.characterLinks);}
  return {raw,data};
 }
 function commit(s,projects){
  const next=JSON.stringify({version:1,projects});
  if(next.length>500000)throw Error("Produksjonsregisteret er fullt.");
  if(storage.getItem(PROJECT_INDEX_KEY)!==s.raw)throw Error("Registeret er endret i en annen fane.");
  storage.setItem(PROJECT_INDEX_KEY,next);
 }
 const sourceIds=s=>s.sources.map(t=>t.takeId);
 function checkOwnership(projects,snapshot,except){
  const ids=new Set(sourceIds(snapshot));
  if(projects.some(p=>p.id!==except&&p.revisions.some(r=>sourceIds(r.snapshot).some(id=>ids.has(id)))))throw Error("Minst ett opptak er allerede registrert i et annet prosjekt.");
 }
 function create(title){
  if(typeof title!=="string"||!title.trim()||title.trim().length>100)throw Error("Velg et prosjektnavn.");
  const s=read();if(s.data.projects.length>=10)throw Error("Maksimalt ti prosjekter i piloten.");
  const snapshot=readSnapshot();checkOwnership(s.data.projects,snapshot);
  const id=makeId();if(!validId(id)||s.data.projects.some(p=>p.id===id))throw Error("Ugyldig prosjekt-ID.");
  const p={id,title:title.trim(),revisions:[{number:1,at:now(),snapshot}]};
  commit(s,[...s.data.projects,p]);return clone(p);
 }
 function verifySourceContinuity(previous,snapshot){
  const known=new Map();for(const r of previous.revisions)for(const source of r.snapshot.sources)if(typeof source.contentStamp==="string")known.set(source.takeId,source.contentStamp);
  for(const source of snapshot.sources)if(known.has(source.takeId)&&known.get(source.takeId)!==source.contentStamp)throw Error("Et registrert opptak er endret under samme ID. Opprett et nytt opptak før du fortsetter.");
 }
 function checkpoint(id,expectedRevision){
  const s=read(),p=s.data.projects.find(x=>x.id===id);if(!p)throw Error("Velg et prosjekt.");
  if(expectedRevision!==undefined&&p.revisions.at(-1).number!==expectedRevision)throw Error("Kontrollpunktet er ikke lenger gjeldende.");
  const snapshot=readSnapshot(),previous=p.revisions.at(-1).snapshot,old=new Set(sourceIds(previous));
  if(!sourceIds(snapshot).some(id=>old.has(id)))throw Error("Ingen opptak samsvarer med prosjektets siste kontrollpunkt.");
  checkOwnership(s.data.projects,snapshot,id);
  verifySourceContinuity(p,snapshot);
  if(same(snapshot,previous))return {status:"no-change",project:clone(p)};
  if(p.revisions.length>=20)throw Error("Maksimalt 20 kontrollpunkter.");
  const links=p.revisions.at(-1).characterLinks;
  const characterLinks=links?.length?carryCharacterLinks(previous,links,snapshot):[];
  const next={...p,revisions:[...p.revisions,{number:p.revisions.length+1,at:now(),snapshot,...(characterLinks.length?{characterLinks}:{})}]};
  commit(s,s.data.projects.map(x=>x.id===id?next:x));return {status:"recorded",project:clone(next)};
 }
 function setCharacterLinks({projectId,revision,links}){
  const s=read(),p=s.data.projects.find(x=>x.id===projectId),prior=p?.revisions.at(-1);
  if(!prior||!Number.isSafeInteger(revision)||prior.number!==revision){const e=Error("Kontrollpunktet er ikke lenger gjeldende.");e.code="STALE_CHARACTER_LINKS";throw e;}
  if(!Array.isArray(links))throw Error("Velg eksplisitte karakterkoblinger.");
  if(buildProductionConnections(p,revision).status==="invalid-timeline")throw Error("Ugyldig tidslinje. Karakterkoblingene ble ikke endret.");
  const characterLinks=validateCharacterLinks(prior.snapshot,links),old=validateCharacterLinks(prior.snapshot,prior.characterLinks);
  if(same(characterLinks,old))return {status:"no-change",project:clone(p)};
  if(p.revisions.length>=20)throw Error("Maksimalt 20 kontrollpunkter.");
  const next={...p,revisions:[...p.revisions,{number:prior.number+1,at:now(),snapshot:clone(prior.snapshot),characterLinks}]};
  commit(s,s.data.projects.map(x=>x.id===p.id?next:x));return {status:"recorded",project:clone(next)};
 }
 function resolveTask(request){return resolveProductionTask({...request,projects:read().data.projects,activeSnapshot:readSnapshot()});}
 function followupAction(request,start){
  const s=read(),p=s.data.projects.find(x=>x.id===request.projectId);if(!p)throw Error("Velg et prosjekt.");
  const r=(start?startProductionFollowup:changeProductionFollowup)(p,{...request,at:now()});
  if(r.status==="recorded")commit(s,s.data.projects.map(x=>x.id===p.id?r.project:x));
  return r;
 }
 function overview(id){
  const p=read().data.projects.find(x=>x.id===id);if(!p)throw Error("Velg et prosjekt.");
  let activeSnapshot=null;try{activeSnapshot=readSnapshot();}catch{}
  return buildProductionOverview(p,{activeSnapshot});
 }
 return {create,checkpoint,setCharacterLinks,resolveTask,overview,startFollowup:r=>followupAction(r,true),changeFollowup:r=>followupAction(r,false),list:()=>clone(read().data.projects)};
}
export function mountProductionIndex({host,index,link=href=>href}){
 const el=(tag,t)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;return n;};
 const section=el("section");section.setAttribute("aria-label","AI-produksjonsregister");
 const title=el("input");title.placeholder="Prosjektnavn";title.maxLength=100;title.setAttribute("aria-label","Prosjektnavn");
 const select=el("select");select.setAttribute("aria-label","Registrert filmprosjekt");
 const result=el("div"),status=el("p");status.setAttribute("aria-live","polite");
 let busy=false;
 async function writeAction(fn){
  if(busy)return;
  if(index.writeAvailable===false){status.textContent="Nettleseren støtter ikke sikker samtidig registerlagring. Historikken kan fortsatt leses.";return;}
  busy=true;section.inert=true;section.setAttribute("aria-busy","true");
  try{await fn();}catch(e){status.textContent=e.message;}finally{busy=false;section.inert=false;section.removeAttribute("aria-busy");}
 }
 async function writeFollowup(p,action,successMessage){
  try{const next=await action();showPlan(next.project);status.textContent=successMessage(next.status);}
  catch(e){
   if(e?.code!=="STALE_REVIEW")throw e;
   const current=index.list().find(x=>x.id===p.id);if(!current)throw e;
   refresh(p.id);showPlan(current);
   status.textContent="Oppfølgingen ble ikke endret. Revisjonsplanen er oppdatert. Vurder handlingen på nytt.";
  }
 }
 function refresh(id){select.replaceChildren();for(const p of index.list()){const o=el("option",p.title+" · "+p.revisions.length+" kontrollpunkter");o.value=p.id;select.append(o);}if(id)select.value=id;}
 function show(p){
  const r=p.revisions.at(-1),s=r.snapshot;result.replaceChildren(el("h3",p.title+" · kontroll "+r.number),el("p",s.sources.length+" egne opptak · "+s.clips.length+" klipp · "+s.duration+" sekunder"),el("p",s.sceneLink.status==="exact-match"?"Lagret regisscene samsvarer med et brukt opptak.":"Ingen sikker kobling til aktiv regisscene."),el("p",s.mix?"Lagret lydmiks registrert. Dialogopptak er ikke kontrollert.":"Ingen lagret lydmiks."),el("p","Ingen endringer i originalprosjektet."));
  for(const x of s.sources)result.append(el("p",x.label+" · "+x.takeId+" · "+x.duration+" s"));
 }
 const phaseLabels={foundation:"Tekniske problemer",story:"Manus og dramaturgi",shooting:"Regi, kamera og lys",editing:"Klipping",sound:"Lyd",delivery:"Visning og levering"};
 function showPlan(p){
  const r=buildProductionRevisionPlan(p);result.replaceChildren(el("h3","Revisjonsplan · "+p.title+" · kontroll "+r.revision),el("p",r.coverage.takeReviews.reviewed+" av "+r.coverage.takeReviews.total+" egne opptak med registrert innstillingsanalyse."));
  for(const phase of r.phases){result.append(el("h3",phaseLabels[phase.id]));for(const t of r.tasks.filter(t=>t.phase===phase.id)){result.append(el("p",t.title+" · "+({technical:"Teknisk avvik",missing:"Mangler kontrollgrunnlag",creative:"Kreativt spørsmål"}[t.kind]||t.kind)+(t.scope!=="production"&&t.scope!=="timeline"?" · "+t.scope:"")));if(t.question)result.append(el("p",t.question));
   const action=el("button","Åpne oppgave i verksted");action.type="button";action.className="action";action.onclick=()=>{try{const next=index.resolveTask({projectId:p.id,revision:r.revision,taskId:t.id});if(next.status!=="ready"){status.textContent=next.message;return;}location.assign(link(next.href));}catch(e){status.textContent=e.message;}};result.append(action);
   const track=el("button","Følg opp oppgaven");track.type="button";track.onclick=()=>writeAction(()=>writeFollowup(p,()=>index.startFollowup({projectId:p.id,revision:r.revision,taskId:t.id}),state=>state==="already-tracked"?"Funnkategorien følges allerede opp.":"Oppfølging registrert."));result.append(track);
  }}
  const tracked=productionFollowupReport(p);
  const states={"in-progress":"Påbegynt","ready-for-review":"Klar for kontroll","reviewed-by-user":"Vurdert av bruker"};
  const assessments={"awaiting-checkpoint":"Avventer nytt kontrollpunkt","still-observed":"Fortsatt observert","not-observed-on-recheck":"Ikke observert ved ny kontroll","requires-review":"Krever videre vurdering"};
  if(tracked.length)result.append(el("h3","Aktive og tidligere oppfølginger"));
  for(const row of tracked){
   const box=el("section");box.append(el("h4",row.title),el("p",states[row.status]+" · "+assessments[row.assessment]),el("p","Kontroll "+row.originRevision+" → "+row.currentRevision+" · funnkategori "+row.before+" → "+row.after));
   for(const target of (row.status==="reviewed-by-user"?["in-progress"]:row.status==="in-progress"?["ready-for-review","reviewed-by-user"]:["in-progress","reviewed-by-user"])){
    const b=el("button",states[target]);b.type="button";b.onclick=()=>writeAction(()=>writeFollowup(p,()=>index.changeFollowup({projectId:p.id,revision:r.revision,followupKey:row.key,status:target,expectedEventCount:row.events.length}),state=>state==="no-change"?"Ingen ny statusendring.":"Oppfølgingsstatus lagret."));box.append(b);
   }
   result.append(box);
  }
  const cross=buildProductionConnections(p,r.revision);
  result.append(el("h3","Dramaturgi og filmatiske virkemidler"),el("p",cross.coverage.reviewedClips+" av "+cross.coverage.totalClips+" klipp med analyserbare lagrede regiscener."));
  if(!cross.rows.length)result.append(el("p","Ingen hele, eksplisitte replikkmarkører funnet i den klippede tidslinjen."));
  for(const row of cross.rows){
   const box=el("section");box.append(el("h4",row.filmStart+"–"+row.filmEnd+" s · "+row.label+" · Rolle "+row.role),el("p",row.quote),el("p","Regi: "+(row.settings.direction??"ukjent")+" · Kamera: "+(row.settings.camera??"ukjent")+" · Objektiv: "+(row.settings.lens??"ukjent")+" · Eksponering: "+(row.settings.exposure??"ukjent")));
   for(const q of row.questions)box.append(el("p",({dramaturgy:"Dramaturgi",director:"Regi",camera:"Kamera",lighting:"Lys",editing:"Klipp",sound:"Lyd"}[q.area]||q.area)+": "+q.text));
   result.append(box);
  }
  if(cross.partialCues)result.append(el("p",cross.partialCues+" delvis klippede replikkmarkører utelatt."));
  const character=cross.character;
  result.append(el("h3","Karakterenes uttalte mål og mulige konflikter"),el("p",character.completeLines+" hele replikksegmenter · "+character.declarations.length+" uttalte mål · "+character.events.length+" mulige sammenhenger."));
  if(!character.events.length)result.append(el("p","Ingen sikre slutninger om karakterenes motivasjon kan trekkes fra registrerte replikkmarkører."));
  const evidenceText=e=>e.filmStart+"–"+e.filmEnd+" s · "+e.takeId+" · Rolle "+e.role+": "+e.quote;
  for(const d of character.declarations)result.append(el("p",evidenceText(d)+" · "+(d.polarity==="for"?"For: ":"Mot: ")+d.target));
  for(const event of character.events){
   const box=el("section"),labels={"opposing-statements":"Mulig målkonflikt","changed-statement":"Endret uttalt standpunkt","question-followed-by-refusal":"Spørsmål etterfulgt av avvisning"};
   box.append(el("h4",labels[event.kind]),...event.evidence.map(e=>el("p",evidenceText(e))),el("p",event.question));
   for(const a of event.alternatives||[])box.append(el("p","Mulig tolkning: "+a.interpretation));
   result.append(box);
  }
  for(const l of character.limitations)result.append(el("p",l));
  const arcs=cross.arcs;
  result.append(el("h3","Karakterforløp på tvers av opptak"),el("p",arcs.coverage.linkedRoles+" av "+arcs.coverage.eligibleRoles+" roller har brukergodkjent karakter-ID. Bruk samme ID for samme karakter i ulike opptak. Tomt felt betyr ukjent."));
  if(cross.status==="invalid-timeline")result.append(el("p","Ugyldig tidslinje. Karakterkoblingene kan ikke endres."));
  if(cross.status!=="invalid-timeline"&&arcs.eligible.length){
   const fields=arcs.eligible.map(role=>{
    const input=el("input");input.maxLength=40;input.placeholder="F.eks. Ada";input.setAttribute("aria-label","Karakter-ID "+role.takeId+" "+role.role);
    input.value=arcs.links.find(l=>l.takeId===role.takeId&&l.role===role.role)?.characterId??"";
    const label=el("label",role.title+" · "+role.takeId+" · Rolle "+role.role+" ");label.append(input);result.append(label);
    return {role,input};
   });
   const save=el("button","Lagre karakterkoblinger");save.type="button";save.disabled=index.writeAvailable===false;
   save.onclick=()=>writeAction(async()=>{
    const links=fields.filter(f=>f.input.value.trim()).map(({role,input})=>({takeId:role.takeId,role:role.role,characterId:input.value.trim().normalize("NFC")}));
    try{const next=await index.setCharacterLinks({projectId:p.id,revision:r.revision,links});refresh(p.id);showPlan(next.project);status.textContent=next.status==="no-change"?"Ingen endring i karakterkoblingene.":"Karakterkoblinger lagret i nytt kontrollpunkt.";}
    catch(e){if(e?.code!=="STALE_CHARACTER_LINKS")throw e;const current=index.list().find(x=>x.id===p.id);if(!current)throw e;refresh(p.id);showPlan(current);status.textContent="Karakterkoblingene ble ikke endret. Planen er oppdatert; vurder koblingene på nytt.";}
   });result.append(save);
  }
  for(const g of arcs.characters)result.append(el("p",g.characterId+" · "+g.declarations.length+" uttalte mål i "+g.sourceCount+" kildeopptak"));
  for(const event of arcs.events){const box=el("section");box.append(el("h4","Mulig karakterutvikling · "+event.characterId),...event.evidence.map(e=>el("p",evidenceText(e))),el("p",event.question));result.append(box);}
  for(const l of arcs.limitations)result.append(el("p",l));
  for(const l of cross.limitations)result.append(el("p",l));
  for(const l of r.limitations)result.append(el("p",l));
 }
 function showBrief(id,preserve=[]){
  const p=index.list().find(x=>x.id===id);if(!p)throw Error("Velg et prosjekt.");
  const b=buildDirectorBrief(p,undefined,{preserve}),active=index.overview(id).activeMatches;
  result.replaceChildren(el("h3","Helhetlig regissørbrief · "+p.title+" · kontroll "+b.revision),el("p",active?"Aktive lagrede data samsvarer med kontrollpunktet.":"Viser lagret kontrollpunkt; aktive data avviker eller er utilgjengelige."));
  const lockFields=[["director","Behold regi"],["camera","Behold kamera"],["lighting","Behold lys"]].map(([k,title])=>{const input=el("input");input.type="checkbox";input.checked=preserve.includes(k);const label=el("label",title+" ");label.append(input);return {k,input,label};});
  result.append(...lockFields.map(x=>x.label),button("Oppdater regissørbrief",()=>showBrief(id,lockFields.filter(x=>x.input.checked).map(x=>x.k))));
  result.append(el("h4","Teknikk og manglende kontrollgrunnlag"),el("p",b.technicalTasks.length+" tekniske oppgaver · "+b.missingTasks.length+" manglende kontroller"));
  for(const t of [...b.technicalTasks,...b.missingTasks]){const box=el("div");box.append(el("p",t.title),button("Åpne kontrolloppgave",()=>{const r=index.resolveTask({projectId:id,revision:b.revision,taskId:t.id});if(r.status!=="ready"){status.textContent=r.message;return;}location.assign(link(r.href));}));result.append(box);}
  result.append(el("h4","Dramaturgiske øyeblikk"),el("p",b.moments.length+" registrerte øyeblikk med replikkmarkører, mål eller mulige karaktersammenhenger."));
  if(b.timelineStatus==="invalid-timeline")result.append(el("p","Ugyldig tidslinje. Ingen kreative alternativer vises."));
  const labels={dramaturgy:"Dramaturgi",director:"Regi",camera:"Kamera",lighting:"Lys",editing:"Klipp",sound:"Lyd"};
  for(const m of b.moments){
   const details=el("details"),summary=el("summary",m.filmStart+"–"+m.filmEnd+" s · "+(m.characterId||"Rolle "+m.role)+" · "+m.quote);
   details.append(summary,el("p","Kildeopptak: "+m.takeId+" · Klipp: "+m.clipId+" · Kildesegment "+m.shot));
   if(m.settings)details.append(el("p","Regi: "+(m.settings.direction??"ukjent")+" · Kamera: "+(m.settings.camera??"ukjent")+" · Objektiv: "+(m.settings.lens??"ukjent")+" · Eksponering: "+(m.settings.exposure??"ukjent")));
   for(const g of m.goals)details.append(el("p","Uttalt mål: "+(g.polarity==="for"?"for ":"mot ")+g.target));
   for(const q of m.questions)details.append(el("p",(labels[q.area]||q.area)+": "+q.text));
   for(const x of m.connections){details.append(el("p",x.question));for(const e of x.evidence)details.append(el("p",e.filmStart+"–"+e.filmEnd+" s · "+e.takeId+" · "+e.quote));}
   if(m.soundCue)details.append(el("p","Registrert effekt ved "+m.soundCue.time+" s. "+m.soundCue.question));result.append(details);
  }
  result.append(el("h4","Lydgrunnlag"),el("p",b.sound.status==="settings-only"?"Lagrede lydinnstillinger · Hovednivå "+b.sound.master+" · Innspilt dialog ikke kontrollert.":"Lydinnstillinger mangler eller er ugyldige."));
  if(b.sound.effectCue)result.append(el("p","Registrert effekt ved "+b.sound.effectCue.time+" s"+(b.sound.effectCue.inTimeline?".":" – utenfor tidslinjen.")));
  result.append(el("h4","Alternative regigrep per kildeopptak"),el("p","Sammenlign originalen med forslagene. Forslagene er ikke utførbare her."));
  for(const t of b.takes){
   const box=el("section");box.append(el("h4",t.title+" · "+t.takeId),el("p","Hele kildeopptaket · "+t.clips.length+" brukte klipp"));
   if(t.status==="unavailable")box.append(el("p","Ingen validerte alternativer for dette opptaket."));
   for(const a of t.alternatives){
    const d=el("details");d.append(el("summary",a.title+" · "+(a.status==="available"?a.changes.length+" innstillingsendringer":a.status==="no-change"?"ingen endring":"utilgjengelig")),el("p",a.aim),el("p",a.tradeoff));
    if(a.status==="available"){d.append(el("p","Berørte kildesegmenter i tidslinjen: "+(a.usedShots.join(", ")||"ingen")+" · Utenfor tidslinjen: "+(a.unusedShots.join(", ")||"ingen")));for(const c of a.changes)d.append(el("p","Kildesegment "+(Number(c.path[2])+1)+" · "+c.path.at(-1)+": "+c.before+" → "+c.after));}box.append(d);
   }result.append(box);
  }
  for(const l of b.limitations)result.append(el("p",l));
  status.textContent="Regissørbrief klar. Ingen produksjonsdata er endret.";
 }
 function showOverview(id){
  const o=index.overview(id),s=o.summary;
  result.replaceChildren(el("h3","Produksjonsoversikt · "+o.title+" · kontroll "+o.revision),el("p",o.activeMatches?"Aktive lagrede data samsvarer med kontrollpunktet.":"Aktive data avviker eller kan ikke leses."));
  const metrics=el("div");metrics.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;";
  for(const [label,value] of [["Tekniske funnkategorier",s.technical],["Manglende kontrollgrunnlag",s.missing],["Kreative spørsmål",s.creative],["Påbegynt",s.inProgress],["Klar for kontroll",s.readyForReview],["Vurdert av bruker",s.reviewedByUser]]){
   const m=el("div");m.style.cssText="padding:12px;background:#1b252f;border-radius:8px";m.append(el("strong",String(value)),el("p",label));metrics.append(m);
  }
  result.append(metrics,el("h3","Anbefalt neste oppgave"),el("p",o.next.title),el("p",o.next.reason));
  if(o.next.type==="task"){
   const b=el("button","Åpne anbefalt oppgave");b.type="button";b.className="action";b.onclick=()=>{try{const r=index.resolveTask({projectId:o.project,revision:o.revision,taskId:o.next.taskId});if(r.status!=="ready"){status.textContent=r.message;return;}location.assign(link(r.href));}catch(e){status.textContent=e.message;}};result.append(b);
  }
  const planButton=el("button","Vis alle revisjonsoppgaver");planButton.type="button";planButton.onclick=()=>{try{const p=index.list().find(x=>x.id===id);if(!p)throw Error("Velg et prosjekt.");showPlan(p);}catch(e){status.textContent=e.message;}};result.append(planButton,el("h3","Produksjonshistorikk"));
  for(const h of o.history)result.append(el("p","Kontroll "+h.revision+" · "+h.takes+" opptak · "+h.clips+" klipp · "+h.duration+" s · "+h.technical+" tekniske · "+h.missing+" manglende · "+h.creative+" kreative"));
  if(o.followups.length)result.append(el("h3","Oppfølgingshistorikk"));
  const stateLabels={"in-progress":"Påbegynt","ready-for-review":"Klar for kontroll","reviewed-by-user":"Vurdert av bruker"};
  for(const row of o.followups){result.append(el("h4",row.title));for(const e of row.events)result.append(el("p","Kontroll "+e.revision+" · "+stateLabels[e.status]+" · "+e.at));}
  for(const l of o.limitations)result.append(el("p",l));
 }
 const button=(label,fn)=>{const b=el("button",label);b.type="button";b.className="action";b.onclick=async()=>{try{await fn();}catch(e){status.textContent=e.message;}};return b;};
 section.append(el("h2","FilmMaker AI · Produksjonsregister"),el("p","Registrer et eksplisitt øyeblikksbilde av lagrede opptak, klipp og lydinnstillinger. Ingen automatisk flytting eller endring av prosjektdata."),title,button("Registrer filmprosjekt",()=>writeAction(async()=>{const p=await index.create(title.value);refresh(p.id);show(p);status.textContent="Filmprosjekt registrert.";})),select,button("Lagre produksjonskontroll",()=>writeAction(async()=>{const id=select.value,p=index.list().find(x=>x.id===id);if(!p)throw Error("Velg et prosjekt.");const r=await index.checkpoint(id,p.revisions.at(-1).number);refresh(r.project.id);show(r.project);status.textContent=r.status==="no-change"?"Ingen nye endringer.":"Produksjonskontroll lagret.";})),button("Vis prosjektkontroll",()=>{const p=index.list().find(x=>x.id===select.value);if(!p)throw Error("Velg et prosjekt.");show(p);}),button("Lag revisjonsplan",()=>{const p=index.list().find(x=>x.id===select.value);if(!p)throw Error("Velg et prosjekt.");showPlan(p);}),button("Vis produksjonsoversikt",()=>showOverview(select.value)),button("Vis helhetlig regissørbrief",()=>showBrief(select.value)),status,result);
 select.addEventListener("change",()=>{result.replaceChildren();status.textContent="Velg Vis prosjektkontroll eller Lag revisjonsplan."});
 host.append(section);try{refresh();}catch(e){status.textContent=e.message;}
}
