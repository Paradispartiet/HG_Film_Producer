// Opt-in, URL-bound workspaces. Legacy storage is never migrated or switched globally.
export const WORKSPACE_DIRECTORY_KEY="filmwork-isolated-workspaces-v1";
export const WORKSPACE_LOCK="filmwork-isolated-workspaces-directory";
const validId=id=>typeof id==="string"&&/^fw-[a-z0-9-]{8,80}$/.test(id);
export function listWorkspaces(storage){
 const raw=storage.getItem(WORKSPACE_DIRECTORY_KEY),rows=raw===null?[]:JSON.parse(raw);
 if(!Array.isArray(rows)||rows.length>20||rows.some(x=>!validId(x?.id)||typeof x.title!=="string"||!x.title.trim()||x.title.length>100)||new Set(rows.map(x=>x.id)).size!==rows.length)throw Error("Ugyldig prosjektkatalog.");
 return rows;
}
export function createWorkspace(storage,{id,title}){
 if(!validId(id)||typeof title!=="string"||!title.trim()||title.trim().length>100)throw Error("Ugyldig prosjektidentitet.");
 const rows=listWorkspaces(storage);if(rows.length>=20||rows.some(x=>x.id===id))throw Error("Prosjektkatalogen er full eller ID finnes.");
 const row={id,title:title.trim()};storage.setItem(WORKSPACE_DIRECTORY_KEY,JSON.stringify([...rows,row]));return row;
}
export function selectWorkspace(storage,search){
 const q=new URLSearchParams(search);
 if(!q.has("workspace"))return {id:null,title:"Tidligere lokalt arbeidsområde",storage};
 const values=q.getAll("workspace");
 if(values.length!==1||!validId(values[0]))throw Error("Ugyldig prosjektadresse.");
 const row=listWorkspaces(storage).find(x=>x.id===values[0]);if(!row)throw Error("Prosjektet finnes ikke på denne enheten.");
 const namespace="filmwork-workspace:"+row.id+":";
 const scoped={getItem:k=>storage.getItem(namespace+k),setItem:(k,v)=>storage.setItem(namespace+k,v),removeItem:k=>storage.removeItem(namespace+k)};
 return {...row,storage:scoped};
}
export function workspaceHref(href,id){
 if(!id)return href;
 const [path,hash]=href.split("#",2),[file,query]=path.split("?",2);
 const q=new URLSearchParams(query||"");q.set("workspace",id);
 return file+"?"+q.toString()+(hash!==undefined?"#"+hash:"");
}
export function openBrowserWorkspace(){
 try{return selectWorkspace(window.localStorage,window.location.search);}
 catch(e){const root=document.querySelector("main")||document.body,notice=document.createElement("p");notice.setAttribute("role","alert");notice.textContent=e.message+" Ingen data er åpnet eller endret.";root.replaceChildren(notice);throw e;}
}
export function mountWorkspaceContext(context){
 if(!context.id)return;
 const host=document.querySelector("main")||document.body,p=document.createElement("p");p.setAttribute("role","status");p.textContent="Isolert filmprosjekt: "+context.title;p.style.cssText="padding:8px 12px;font-weight:600;overflow-wrap:anywhere";p.className="isolated-project-context";const header=host.querySelector(":scope > header");if(header){header.append(p);p.style.flexBasis="100%";p.style.margin="0";}else host.prepend(p);
 for(const a of document.querySelectorAll("a[href]")){
  const href=a.getAttribute("href");
  if(/^(\.\/)?(production-studio|director-studio|editing-room)\.html(?:\?|$)/.test(href)||href.startsWith("?"))a.href=workspaceHref(href,context.id);
  else if(/studio-portfolio\.html|lighting-game\.html|\.\/\?studio=/.test(href)){a.hidden=true;a.removeAttribute("href");}
 }
 const back=document.createElement("a");back.href=workspaceHref("./production-studio.html",context.id);back.textContent="Til dette prosjektets produksjon";p.append(" · ",back);
}
export function mountWorkspaceDirectory({host,storage,locks,context}){
 const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const section=el("section");section.setAttribute("aria-label","Isolerte filmprosjekter");
 const title=el("input");title.maxLength=100;title.placeholder="Navn på nytt prosjekt";title.setAttribute("aria-label","Nytt isolert prosjekt");
 const select=el("select");select.setAttribute("aria-label","Velg isolert prosjekt");
 const status=el("p");status.setAttribute("aria-live","polite");
 function refresh(){select.replaceChildren(...listWorkspaces(storage).map(p=>{const o=el("option",p.title);o.value=p.id;return o;}));if(context.id)select.value=context.id;}
 const create=el("button","Opprett isolert filmprosjekt");create.type="button";create.onclick=async()=>{if(!locks?.request){status.textContent="Sikker lokal prosjektlagring støttes ikke.";return;}create.disabled=true;try{const name=title.value;const p=await locks.request(WORKSPACE_LOCK,{mode:"exclusive"},()=>createWorkspace(storage,{id:"fw-"+crypto.randomUUID(),title:name}));location.assign(workspaceHref("./production-studio.html",p.id));}catch(e){status.textContent=e.message;}finally{create.disabled=false;}};
 const open=el("button","Åpne isolert prosjekt");open.type="button";open.onclick=()=>{if(select.value)location.assign(workspaceHref("./production-studio.html",select.value));};
 const legacy=el("a","Åpne tidligere lokale arbeidsområde");legacy.href="./production-studio.html";
 section.append(el("h2","Filmprosjekter"),el("p","Nye filmprosjekter har egen lokal lagring. Ingen tidligere filmdata flyttes automatisk."),title,create,select,open,legacy,status);host.prepend(section);try{refresh();}catch(e){status.textContent=e.message;}
}
