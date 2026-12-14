import {exportWorkspaceBackup} from "./filmwork-workspace-backup.mjs";
import {MEDIA_BACKUP_LIMIT,parsePortableBackup,exportPortableBackup,restorePortableBackup} from "./filmwork-workspace-media-backup.mjs";
import {openDialogueLibrary} from "./filmwork-director-dialogue-library.mjs";
import {workspaceHref} from "./filmwork-isolated-workspace.mjs";
export function mountWorkspaceBackup({host,context,models,storage,locks}){
 const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const section=el("section");section.setAttribute("aria-label","Sikkerhetskopi av filmprosjekt");
 const status=el("p");status.setAttribute("aria-live","polite");
 const download=el("button","Last ned prosjektkopi");download.type="button";download.disabled=!context.id;
 const audioLabel=el("label","Ta med lagret dialog (opptil 20 MiB) ");const audio=el("input");audio.type="checkbox";audio.disabled=!context.id;audioLabel.append(audio);
 const ready=el("a","Last ned kopi med dialog");ready.hidden=true;let readyUrl=null;
 const upload=el("input");upload.type="file";upload.accept=".json,application/json";upload.setAttribute("aria-label","Åpne prosjektkopi");
 const restore=el("button","Gjenopprett som nytt prosjekt");restore.type="button";restore.disabled=true;
 let selected=null,busy=false,sequence=0;
 download.onclick=async()=>{download.disabled=true;audio.disabled=true;ready.hidden=true;if(readyUrl)URL.revokeObjectURL(readyUrl);readyUrl=null;try{
  if(audio.checked){const raw=await exportPortableBackup({context,models,includeDialogue:true,openLibrary:openDialogueLibrary});readyUrl=URL.createObjectURL(new Blob([raw],{type:"application/json"}));ready.href=readyUrl;ready.download="filmwork-project-"+context.id+"-dialogue.json";ready.hidden=false;status.textContent="Kopi med dialog er klar. Bruk nedlastingslenken.";return;}
  const raw=exportWorkspaceBackup({context,models}),url=URL.createObjectURL(new Blob([raw],{type:"application/json"})),a=el("a");a.href=url;a.download="filmwork-project-"+context.id+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);status.textContent="Prosjektkopi opprettet. Lydfiler og eksportert video er ikke inkludert.";
 }catch(e){status.textContent=e.message;}finally{download.disabled=!context.id;audio.disabled=!context.id;}};
 upload.onchange=async()=>{const token=++sequence;selected=null;restore.disabled=true;const file=upload.files?.[0];if(!file)return;
  try{if(file.size>MEDIA_BACKUP_LIMIT)throw Error("Prosjektkopien er for stor.");const raw=await file.text(),r=parsePortableBackup(raw,models);if(token!==sequence)return;selected=raw;restore.disabled=false;status.textContent=r.backup.title+" · "+r.summary.takes+" opptak · "+r.summary.clips+" klipp · "+r.summary.films+" arkiverte filmoppsett. Gjenoppretting krever ny kinokontroll. Dialogspor: "+r.summary.audioTracks+".";}
  catch(e){if(token===sequence)status.textContent=e.message;}
 };
 restore.onclick=async()=>{if(busy||selected===null)return;busy=true;restore.disabled=true;upload.disabled=true;try{
  const r=await restorePortableBackup({raw:selected,storage,models,locks,openLibrary:openDialogueLibrary,makeId:()=>"fw-"+crypto.randomUUID()});location.assign(workspaceHref("./production-studio.html",r.row.id));
 }catch(e){status.textContent=e.message;}finally{busy=false;restore.disabled=selected===null;upload.disabled=false;}};
 section.append(el("h2","Prosjektkopi"),el("p","Last ned lagret manus, sceneoppsett, opptak, klipp, miksinnstillinger, AI-historikk og arkiverte filmoppsett. Filen er ukryptert. Velg eventuelt dialog fra aktiv tidslinje og arkiverte filmer. Gamle klippevarianter og eksportert video er ikke med. En import oppretter alltid et nytt prosjekt, aldri en overskriving."),audioLabel,download,ready,upload,restore,status);host.append(section);
 window.addEventListener("pagehide",()=>{if(readyUrl)URL.revokeObjectURL(readyUrl);});
}
