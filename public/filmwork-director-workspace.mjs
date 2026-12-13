// Reparent the existing editors rather than duplicating controls or changing their data.
export function mountWorkspace(){
 if(new URLSearchParams(location.search).get("layout")==="classic")return null;
 const main=document.querySelector("main"),work=document.querySelector(".work"),stage=work.querySelector("section"),toolbar=document.querySelector(".toolbar"),roles=document.querySelector(".roles"),scenery=document.getElementById("sceneryPanel"),lines=document.getElementById("lines"),title=lines.previousElementSibling,add=document.getElementById("add"),help=add.nextElementSibling;
 document.body.classList.add("studio-game");
 const dock=document.createElement("aside");dock.className="game-dock";dock.setAttribute("aria-label","Verktøy");
 const tabs=document.createElement("nav");tabs.className="game-tabs";tabs.setAttribute("aria-label","Verksteder");dock.append(tabs);
 const panels={},buttons={};
 for(const [id,label] of [["script","Manus"],["cast","Roller"],["motion","Bevegelse"],["scenery","Kulisser"],["setup","Scene"],["ai","AI"]]){
  const b=document.createElement("button");b.type="button";b.textContent=label;b.dataset.panel=id;b.setAttribute("aria-controls","panel-"+id);tabs.append(b);buttons[id]=b;
  const p=document.createElement("section");p.id="panel-"+id;p.className="game-panel";p.setAttribute("aria-label",label);p.hidden=true;dock.append(p);panels[id]=p;
 }
 panels.script.append(title,lines,add,help);
 panels.cast.append(roles);panels.motion.append(document.getElementById("stageMap"),document.getElementById("movementHint"));
 panels.scenery.append(scenery);scenery.open=true;
 for(const l of [...toolbar.querySelectorAll("label")])panels.setup.append(l);
 const hint=document.createElement("p");hint.className="muted";hint.textContent="Innstillingene gjelder hele scenen.";panels.setup.append(hint);
 work.append(dock);
 let active="script";
 function select(id){if(!panels[id])return;active=id;for(const k of Object.keys(panels)){panels[k].hidden=k!==id;buttons[k].setAttribute("aria-pressed",String(k===id));}}
 for(const [k,b] of Object.entries(buttons))b.onclick=()=>select(k);
 const chooser=document.createElement("label");chooser.className="game-all-lines";const toggle=document.createElement("input");toggle.type="checkbox";toggle.id="allLines";chooser.append(toggle,document.createTextNode("Vis alle klipp"));panels.script.insertBefore(chooser,lines);
 let index=0;function highlight(i){index=i;for(const row of lines.children){const on=Number(row.dataset.index)===index;row.classList.toggle("current-line",on);row.hidden=!toggle.checked&&!on;}}
 toggle.onchange=()=>highlight(index);select("script");
 document.getElementById("classicLayout").hidden=false;
 return {select,highlight,active:()=>active,aiHost:panels.ai};
}
