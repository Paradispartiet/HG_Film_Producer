// Explicit handoff from saved review to an existing workshop. Never applies a change.
import {buildProductionRevisionPlan} from "./filmwork-ai-production-review.mjs";
const routes={director:"./director-studio.html",editing:"./editing-room.html",sound:"./editing-room.html?room=sound",cinema:"./editing-room.html?room=cinema"};
const labels={director:"Regiverkstedet",editing:"Klipperommet",sound:"Lydstudioet",cinema:"Kino og dialogopptak"};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const reject=message=>({status:"blocked",message});
export function resolveProductionTask({projects,projectId,revision,taskId,activeSnapshot,room}){
 const project=projects.find(p=>p.id===projectId),saved=project?.revisions?.at(-1);
 if(!saved||saved.number!==revision)return reject("Kontrollpunktet er ikke lenger gjeldende. Lag en ny revisjonsplan.");
 const plan=buildProductionRevisionPlan(project,revision),task=plan.tasks.find(t=>t.id===taskId);
 if(!task)return reject("Oppgaven finnes ikke i dette kontrollpunktet.");
 if(!activeSnapshot||!same(activeSnapshot,saved.snapshot))return reject("Lagrede produksjonsdata samsvarer ikke med kontrollpunktet. Registrer og kontroller riktig filmversjon først.");
 let target;
 if(task.area==="post"||task.code==="dialogue-unverified")target="cinema";
 else if(task.area==="sound")target="sound";
 else if(task.area==="editing")target="editing";
 else if(["script","director","camera","lighting"].includes(task.area)){
  const linked=saved.snapshot.sceneLink;
  if(linked?.status!=="exact-match"||!linked.takeIds?.length)return reject("Ingen sikker kobling til den aktive regisscenen. Velg riktig scene manuelt.");
  if(!["production","timeline"].includes(task.scope)&&!linked.takeIds.includes(task.scope))return reject("Oppgaven gjelder et annet kildeopptak enn den aktive regisscenen.");
  target="director";
 }else return reject("Ingen direkte verkstedkobling er tilgjengelig.");
 if(room&&room!==target)return reject("Oppgaven tilhører et annet verksted.");
 const query=new URLSearchParams({aiProject:projectId,aiRevision:String(revision),aiTask:taskId});
 return {status:"ready",project:project.title,revision,task,room:target,label:labels[target],href:routes[target]+(routes[target].includes("?")?"&":"?")+query.toString(),message:"Oppgaven gjelder registrerte innstillinger. Verkstedet bruker fortsatt lokale arbeidsdata; kontroller scenen og opptakene før du endrer noe."};
}
export function readTaskRequest(search){
 const q=new URLSearchParams(search);
 if(!q.has("aiTask")&&!q.has("aiProject")&&!q.has("aiRevision"))return null;
 const projectId=q.get("aiProject"),taskId=q.get("aiTask"),raw=q.get("aiRevision");
 if(!projectId||projectId.length>128||!/^review-[1-9][0-9]*$/.test(taskId||"")||!/^([1-9][0-9]*)$/.test(raw||"")||!Number.isSafeInteger(Number(raw)))return {invalid:true};
 return {projectId,taskId,revision:Number(raw)};
}
export function mountTaskContext({host,request,resolve,backHref="./production-studio.html"}){
 if(!request)return null;
 const el=(tag,t)=>{const n=document.createElement(tag);n.textContent=t;return n;};
 const section=document.createElement("section");section.setAttribute("aria-label","AI-revisjonsoppgave");section.className="muted";
 const details=document.createElement("div");
 const back=el("a","Til produksjonsplanen");back.href=backHref;
 function refresh(){
  let r;try{r=request.invalid?reject("Ugyldig oppgavereferanse."):resolve(request);}catch{r=reject("Produksjonsgrunnlaget kan ikke kontrolleres.");}
  details.replaceChildren(el("p",r.status==="ready"?r.project+" · kontroll "+r.revision:"Oppgaven er ikke aktiv"),el("h3",r.status==="ready"?r.task.title:r.message));
  if(r.status==="ready"){if(r.task.question)details.append(el("p",r.task.question));details.append(el("p",r.message));}
  details.append(el("p","Ingen endringer eller godkjenning utføres av denne koblingen."));
 }
 const check=el("button","Kontroller oppgavegrunnlaget");check.type="button";check.onclick=refresh;
 section.append(el("h2","FilmMaker AI · Oppfølging"),details,check,back);host.prepend(section);refresh();return {refresh};
}
