// Local draft checkpoints, deliberately not a film-wide project journal.
import {createFilmAnalysis} from "./filmwork-director-ai-review.mjs";
export const SCENE_JOURNAL_KEY="filmwork-ai-scene-journal-v1";
const areas=["director","camera","lighting"],copy=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
const category=f=>JSON.stringify([f.area,f.kind,f.code]);
export function reviewSceneSettings(scene){
 const actor="local-director",project="current-scene",revision=0;
 const analysis=createFilmAnalysis({read:()=>({state:{scene:copy(scene)},revision}),authorize:(a,k,c)=>a===actor&&c.project===project&&c.world==="film"&&["film:workspace","film:analysis:read",...areas.map(x=>"film:analysis:"+x)].includes(k),copy,scriptReview:()=>{throw Error("no film manuscript");}});
 const r=analysis.analyze({actor,project,revision});
 const rows=new Map();
 for(const f of r.findings){const k=category(f),row=rows.get(k)||{area:f.area,kind:f.kind,code:f.code,message:f.message,count:0};row.count++;rows.set(k,row);}
 return {coverage:Object.fromEntries(areas.map(a=>[a,r.coverage[a]])),findings:[...rows.values()]};
}
export function compareSceneReviews(before,after){
 const b=new Map(before.findings.map(f=>[category(f),f])),a=new Map(after.findings.map(f=>[category(f),f]));
 const keys=[...new Set([...b.keys(),...a.keys()])];
 return keys.map(k=>{
  const old=b.get(k),current=a.get(k),f=current||old,area=f.area;
  const covered=before.coverage[area]==="reviewed"&&after.coverage[area]==="reviewed"&&!after.findings.some(x=>x.area===area&&x.kind==="missing");
  let status="requires-review";
  if(covered&&current&&old)status="still-observed";
  else if(covered&&current)status="new-observation";
  else if(covered&&old.kind==="technical")status="not-observed-on-recheck";
  return {...f,before:old?.count||0,after:current?.count||0,status};
 });
}
export function createSavedSceneJournal({storage,getScene,getSavedScene,normalizeScene,makeId,now=()=>new Date().toISOString(),analyze=reviewSceneSettings}){
 let active=null;
 const signature=s=>JSON.stringify(normalizeScene(copy(s)));
 function read(){
  const raw=storage.getItem(SCENE_JOURNAL_KEY),data=raw===null?{version:1,logs:[]}:JSON.parse(raw);
  if(data.version!==1||!Array.isArray(data.logs)||data.logs.length>10||new Set(data.logs.map(l=>l.id)).size!==data.logs.length||data.logs.some(l=>typeof l.id!=="string"||typeof l.lastScene!=="string"||!Array.isArray(l.entries)||!l.entries.length||l.entries.length>30))throw Error("Revisjonsloggen har et ugyldig format.");
  return {raw,data};
 }
 function save(s,data){
  const raw=JSON.stringify(data);if(raw.length>500000)throw Error("Det lokale revisjonslageret er fullt.");
  if(storage.getItem(SCENE_JOURNAL_KEY)!==s.raw)throw Error("Revisjonsloggen er endret i en annen fane.");
  storage.setItem(SCENE_JOURNAL_KEY,raw);
 }
 function savedSignature(){const s=getSavedScene();return s?signature(s):null;}
 function requireSaved(){const s=signature(getScene());if(savedSignature()!==s)throw Error("Lagre den aktive scenen først.");return s;}
 function find(s){const log=s.data.logs.find(l=>l.id===active);if(!log)throw Error("Start eller åpne en revisjonslogg først.");return log;}
 function entry(scene){return {at:now(),review:analyze(copy(scene))};}
 function list(){const s=read(),saved=savedSignature(),current=signature(getScene());return s.data.logs.map(l=>({id:l.id,title:l.title,count:l.entries.length,resumable:saved!==null&&saved===current&&current===l.lastScene}));}
 function begin(){
  const sig=requireSaved(),s=read();if(s.data.logs.length>=10)throw Error("Maksimalt ti lokale revisjonslogger.");
  const id=makeId();if(typeof id!=="string"||!id||s.data.logs.some(l=>l.id===id))throw Error("Ugyldig logg-ID.");
  const scene=JSON.parse(sig),log={id,title:scene.title,lastScene:sig,entries:[entry(scene)]};
  save(s,{...s.data,logs:[...s.data.logs,log]});active=id;return view();
 }
 function resume(id){const s=read(),log=s.data.logs.find(l=>l.id===id);if(!log||requireSaved()!==log.lastScene)throw Error("Den lagrede scenen samsvarer ikke med siste kontrollpunkt.");active=id;return view();}
 function view(){const l=find(read());return {id:l.id,title:l.title,entries:copy(l.entries)};}
 function compare(){const l=find(read()),current=analyze(copy(getScene()));return {current,comparison:compareSceneReviews(l.entries.at(-1).review,current)};}
 function checkpoint(){
  const sig=requireSaved(),s=read(),l=find(s);if(l.lastScene===sig)return {status:"no-change",...view()};
  if(l.entries.length>=30)throw Error("Maksimalt 30 kontrollpunkter per logg.");
  const next={...l,lastScene:sig,entries:[...l.entries,entry(JSON.parse(sig))]};
  save(s,{...s.data,logs:s.data.logs.map(x=>x.id===l.id?next:x)});return {status:"recorded",...view()};
 }
 return {list,begin,resume,view,compare,checkpoint,detach:()=>{active=null;}};
}
export function mountSavedSceneJournal({host,journal}){
 const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const section=el("section");section.className="muted";
 section.append(el("h2","Lokal scenerevisjon"),el("p","Lagre scenen før du registrerer et kontrollpunkt. Loggen gjelder dette sceneutkastet, ikke hele filmen."));
 const status=el("p");status.setAttribute("aria-live","polite");const result=el("div"),select=el("select");select.setAttribute("aria-label","Lagret revisjonslogg");
 const btn=(label,fn)=>{const b=el("button",label);b.type="button";b.onclick=()=>{try{fn();refresh();}catch(e){status.textContent=e.message;}};return b;};
 function refresh(){select.replaceChildren();for(const l of journal.list()){const o=el("option",l.title+" · "+l.count+" kontrollpunkter");o.value=l.id;o.disabled=!l.resumable;select.append(o);}}
 function show(view){result.replaceChildren(...view.entries.map((e,i)=>el("p","Kontroll "+(i+1)+" · "+e.review.findings.length+" funnkategorier")));status.textContent="Revisjonslogg: "+view.title+" · "+view.entries.length+" kontrollpunkter.";}
 const labels={"still-observed":"Fortsatt observert","new-observation":"Nytt funn","not-observed-on-recheck":"Ikke observert ved ny kontroll","requires-review":"Krever videre vurdering"};
 section.append(btn("Start lokal revisjonslogg",()=>show(journal.begin())),select,btn("Åpne valgt logg",()=>show(journal.resume(select.value))),btn("Kontroller sceneutkast",()=>{const r=journal.compare();result.replaceChildren(...r.comparison.map(f=>el("p",labels[f.status]+": "+f.message+" ("+f.before+" → "+f.after+")")));status.textContent="Ny innstillingskontroll. Ingen sceneendringer utført.";if(!r.comparison.length)result.append(el("p","Ingen registrerte funnkategorier. Dette er ikke en kvalitetsvurdering."));}),btn("Lagre scenekontroll",()=>{const r=journal.checkpoint();show(r);if(r.status==="no-change")status.textContent="Sceneutkastet er uendret.";}),btn("Vis lokal historikk",()=>show(journal.view())),status,result);
 host.append(section);try{refresh();}catch(e){status.textContent=e.message;}
 return {detach(){journal.detach();result.replaceChildren();status.textContent="Ny scene: tidligere revisjonslogg frakoblet.";},refresh};
}
