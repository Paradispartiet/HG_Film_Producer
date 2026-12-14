import {BACKUP_LIMIT,parseWorkspaceBackup,exportWorkspaceBackup,restoreWorkspaceBackup} from "./filmwork-workspace-backup.mjs";
import {workspaceHref} from "./filmwork-isolated-workspace.mjs";
export function mountWorkspaceBackup({host,context,models,storage,locks}){
 const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const section=el("section");section.setAttribute("aria-label","Sikkerhetskopi av filmprosjekt");
 const status=el("p");status.setAttribute("aria-live","polite");
 const download=el("button","Last ned prosjektkopi");download.type="button";download.disabled=!context.id;
 const upload=el("input");upload.type="file";upload.accept=".json,application/json";upload.setAttribute("aria-label","Åpne prosjektkopi");
 const restore=el("button","Gjenopprett som nytt prosjekt");restore.type="button";restore.disabled=true;
 let selected=null,busy=false,sequence=0;
 download.onclick=()=>{try{
  const raw=exportWorkspaceBackup({context,models}),url=URL.createObjectURL(new Blob([raw],{type:"application/json"})),a=el("a");a.href=url;a.download="filmwork-project-"+context.id+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);status.textContent="Prosjektkopi opprettet. Lydfiler og eksportert video er ikke inkludert.";
 }catch(e){status.textContent=e.message;}};
 upload.onchange=async()=>{const token=++sequence;selected=null;restore.disabled=true;const file=upload.files?.[0];if(!file)return;
  try{if(file.size>BACKUP_LIMIT)throw Error("Prosjektkopien er for stor.");const raw=await file.text(),r=parseWorkspaceBackup(raw,models);if(token!==sequence)return;selected=raw;restore.disabled=false;status.textContent=r.backup.title+" · "+r.summary.takes+" opptak · "+r.summary.clips+" klipp · "+r.summary.films+" arkiverte filmoppsett. Gjenoppretting krever ny kinokontroll. Lydfiler er ikke med.";}
  catch(e){if(token===sequence)status.textContent=e.message;}
 };
 restore.onclick=async()=>{if(busy||selected===null)return;busy=true;restore.disabled=true;upload.disabled=true;try{
  const r=await restoreWorkspaceBackup({raw:selected,storage,models,locks,makeId:()=>"fw-"+crypto.randomUUID()});location.assign(workspaceHref("./production-studio.html",r.row.id));
 }catch(e){status.textContent=e.message;}finally{busy=false;restore.disabled=selected===null;upload.disabled=false;}};
 section.append(el("h2","Prosjektkopi"),el("p","Last ned lagret manus, sceneoppsett, opptak, klipp, miksinnstillinger, AI-historikk og arkiverte filmoppsett. Filen er ukryptert og inneholder ikke innspilt dialog eller eksportert video. En import oppretter alltid et nytt prosjekt, aldri en overskriving."),download,upload,restore,status);host.append(section);
}
