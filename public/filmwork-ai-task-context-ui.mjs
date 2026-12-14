import {readTaskRequest,mountTaskContext} from "./filmwork-ai-production-task.mjs";
const request=readTaskRequest(location.search);
if(request){
 const host=document.querySelector("main")||document.body;
 const query=new URLSearchParams(location.search),director=location.pathname.endsWith("/director-studio.html");
 const room=director?"director":query.get("room")==="sound"?"sound":query.get("room")==="cinema"?"cinema":"editing";
 try{
  if(!window.FilmWorkTakes)await import("./filmwork-takes.js");
  if(!window.FilmWorkEditing)await import("./filmwork-editing.js");
  if(!window.FilmWorkSound)await import("./filmwork-sound.js");
  const {createProductionIndex,readProductionSnapshot}=await import("./filmwork-ai-production-index.mjs");
  const index=createProductionIndex({storage:localStorage,makeId:()=>crypto.randomUUID(),readSnapshot:()=>readProductionSnapshot({storage:localStorage,takesModel:window.FilmWorkTakes,editingModel:window.FilmWorkEditing,soundModel:window.FilmWorkSound})});
  const context=mountTaskContext({host,request,resolve:r=>{
   if(query.has("sample")||query.has("film")||query.has("take"))return {status:"blocked",message:"En annen scene eller film er valgt i verkstedet."};
   return index.resolveTask({...r,room});
  }});
  window.addEventListener("storage",()=>context?.refresh());
  window.addEventListener("pageshow",()=>context?.refresh());
 }catch{mountTaskContext({host,request,resolve:()=>({status:"blocked",message:"Produksjonsgrunnlaget er utilgjengelig."})});}
}
