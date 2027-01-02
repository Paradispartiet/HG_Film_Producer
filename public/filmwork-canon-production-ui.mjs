import {canonStarter,createCanonProject} from "./filmwork-canon-production.mjs";
import {workspaceHref} from "./filmwork-isolated-workspace.mjs";
const $=id=>document.getElementById(id),query=new URLSearchParams(location.search);
const ids=query.getAll("canon"),starter=ids.length===1?canonStarter(ids[0]):null;
const button=$("create"),status=$("status");
if(starter){
 $("film").textContent=starter.film;
 $("title").textContent=starter.title;
 $("goal").textContent=starter.goal;
 const list=$("lines");
 for(const line of starter.scene.lines){
  const li=document.createElement("li"),role=document.createElement("strong"),copy=document.createElement("span");
  role.textContent=line.role;copy.textContent=line.text||"(Stillhet)";
  li.append(role,copy);list.append(li);
 }
 button.disabled=false;
 button.addEventListener("click",async()=>{
  button.disabled=true;status.textContent="Oppretter et nytt lokalt prosjekt …";
  try{
   const models={takes:window.FilmWorkTakes,editing:window.FilmWorkEditing,sound:window.FilmWorkSound,portfolio:window.FilmWorkPortfolio};
   const result=await createCanonProject({id:starter.id,storage:window.localStorage,models,locks:navigator.locks,makeId:()=>"fw-"+crypto.randomUUID()});
   location.assign(workspaceHref("./director-studio.html",result.row.id));
  }catch(err){status.textContent=err instanceof Error?err.message:"Kunne ikke opprette prosjektet.";button.disabled=false;}
 });
}else{
 $("title").textContent="Ukjent kanonøvelse";
 $("goal").textContent="Gå tilbake til filmverkstedet og velg en tilgjengelig øvelse.";
 status.textContent="Ingen prosjektdata er endret.";
}
