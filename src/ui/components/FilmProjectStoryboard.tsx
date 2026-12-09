import {useState} from "react";
import type {FilmWorkLanguage} from "../../core/filmWorkLanguage";
import {MAX_PROJECT_SHOTS,MAX_SCENE_SHOTS,SHOT_NOTE_LIMIT,SHOT_FRAMINGS,SHOT_ANGLES,SHOT_MOVEMENTS,addProjectShot,updateProjectShot,moveProjectShot,type ProjectShot} from "../../core/filmProjectShots";
const copy={
  "nb": {
    "title": "Storyboard og opptaksplan",
    "intro": "Planlegg innstillingene i scenen. Skissene viser bare utsnitt, ikke en ferdig illustrasjon.",
    "shot": "Innstilling",
    "add": "Legg til innstilling",
    "framing": "Bildeutsnitt",
    "angle": "Kameravinkel",
    "movement": "Kamerabevegelse",
    "note": "Opptaksnotat",
    "up": "Flytt opp",
    "down": "Flytt ned",
    "remove": "Slett innstilling",
    "confirm": "Bekreft sletting",
    "cancel": "Avbryt",
    "project": "Innstillinger i prosjektet",
    "empty": "Ingen innstillinger ennå.",
    "framings": [
      "Supertotal",
      "Total",
      "Halvnær",
      "Nærbilde",
      "Ultranær"
    ],
    "angles": [
      "Øyehøyde",
      "Høy vinkel",
      "Lav vinkel"
    ],
    "movements": [
      "Statisk",
      "Panorering",
      "Tilt",
      "Kamerakjøring",
      "Håndholdt"
    ]
  },
  "en": {
    "title": "Storyboard and shot list",
    "intro": "Plan the scene's shots. Diagrams show framing only, not finished artwork.",
    "shot": "Shot",
    "add": "Add shot",
    "framing": "Framing",
    "angle": "Camera angle",
    "movement": "Camera movement",
    "note": "Shot note",
    "up": "Move up",
    "down": "Move down",
    "remove": "Delete shot",
    "confirm": "Confirm deletion",
    "cancel": "Cancel",
    "project": "Shots in project",
    "empty": "No shots yet.",
    "framings": [
      "Extreme wide",
      "Wide",
      "Medium close",
      "Close-up",
      "Extreme close-up"
    ],
    "angles": [
      "Eye level",
      "High angle",
      "Low angle"
    ],
    "movements": [
      "Static",
      "Pan",
      "Tilt",
      "Tracking",
      "Handheld"
    ]
  },
  "fr": {
    "title": "Storyboard et plan de prises de vues",
    "intro": "Planifiez les plans de la scène. Les schémas montrent uniquement le cadrage, pas une illustration finale.",
    "shot": "Plan",
    "add": "Ajouter un plan",
    "framing": "Cadrage",
    "angle": "Angle de caméra",
    "movement": "Mouvement de caméra",
    "note": "Note de tournage",
    "up": "Monter",
    "down": "Descendre",
    "remove": "Supprimer le plan",
    "confirm": "Confirmer la suppression",
    "cancel": "Annuler",
    "project": "Plans du projet",
    "empty": "Aucun plan.",
    "framings": [
      "Très grand ensemble",
      "Plan large",
      "Plan rapproché",
      "Gros plan",
      "Très gros plan"
    ],
    "angles": [
      "Hauteur des yeux",
      "Plongée",
      "Contre-plongée"
    ],
    "movements": [
      "Fixe",
      "Panoramique horizontal",
      "Panoramique vertical",
      "Travelling",
      "Caméra portée"
    ]
  },
  "pt": {
    "title": "Storyboard e plano de filmagem",
    "intro": "Planeie os planos da cena. Os esquemas mostram apenas o enquadramento, não uma ilustração final.",
    "shot": "Plano",
    "add": "Adicionar plano",
    "framing": "Enquadramento",
    "angle": "Ângulo de câmara",
    "movement": "Movimento de câmara",
    "note": "Nota de rodagem",
    "up": "Mover para cima",
    "down": "Mover para baixo",
    "remove": "Eliminar plano",
    "confirm": "Confirmar eliminação",
    "cancel": "Cancelar",
    "project": "Planos no projeto",
    "empty": "Ainda não há planos.",
    "framings": [
      "Grande plano geral",
      "Plano geral",
      "Plano médio fechado",
      "Grande plano",
      "Plano de pormenor"
    ],
    "angles": [
      "Ao nível dos olhos",
      "Ângulo alto",
      "Ângulo baixo"
    ],
    "movements": [
      "Fixo",
      "Panorâmica horizontal",
      "Panorâmica vertical",
      "Travelling",
      "Câmara à mão"
    ]
  }
} as const;
function framingLabel(t:typeof copy[FilmWorkLanguage],s:ProjectShot){return t.framings[SHOT_FRAMINGS.indexOf(s.framing)];}
function angleLabel(t:typeof copy[FilmWorkLanguage],s:ProjectShot){return t.angles[SHOT_ANGLES.indexOf(s.angle)];}
function movementLabel(t:typeof copy[FilmWorkLanguage],s:ProjectShot){return t.movements[SHOT_MOVEMENTS.indexOf(s.movement)];}
export function storyboardExportLines(shots:readonly ProjectShot[]|undefined,language:FilmWorkLanguage):string[]{
 const t=copy[language];
 return shots?.length?[t.title,...shots.flatMap((s,i)=>[t.shot+" "+(i+1)+" · "+framingLabel(t,s)+" · "+angleLabel(t,s)+" · "+movementLabel(t,s),s.note])]:[];
}
const frameLayout={extremeWide:{size:.32,y:38},wide:{size:.82,y:13},medium:{size:1.55,y:19},close:{size:2.8,y:36},extremeClose:{size:6,y:45}};
function Frame({shot,label}:{readonly shot:ProjectShot;readonly label:string}){
 const {size,y}=frameLayout[shot.framing];
 // Diagram only: a centered generic silhouette with a framing-dependent crop.
 return <svg viewBox="0 0 160 90" role="img" aria-label={label} data-shot-frame={shot.framing} className="film-storyboard-frame">
 <svg x="0" y="0" width="160" height="90" viewBox="0 0 160 90" overflow="hidden">
 <rect width="160" height="90" fill="#dfe7ed"/><path d="M0 62 H160 V90 H0 Z" fill="#c4ced6"/><path d="M53 0 V90 M107 0 V90 M0 30 H160 M0 60 H160" stroke="#8e9da8" strokeWidth=".6" strokeDasharray="3 3" fill="none"/>
 <g transform={"translate(80 "+y+") scale("+size+")"} fill="#40505d">
 <circle cx="0" cy="0" r="10"/><path d="M-19 25 Q-19 12 0 12 Q19 12 19 25 L14 48 L9 48 L9 78 L1 78 L0 49 L-1 78 L-9 78 L-9 48 L-14 48 Z"/>
 </g>
 </svg><rect x=".5" y=".5" width="159" height="89" rx="5" stroke="#657581" fill="none"/>
 </svg>;
}
export function FilmProjectStoryboard({shots,projectCount,language,onChange}:{readonly shots:readonly ProjectShot[];readonly projectCount:number;readonly language:FilmWorkLanguage;readonly onChange:(shots:readonly ProjectShot[])=>void}){
 const t=copy[language],[expanded,setExpanded]=useState(""),[confirm,setConfirm]=useState("");
 return <section className="film-capstone film-project-storyboard"><h4>{t.title}</h4><p>{t.intro}</p>
 <p>{projectCount}/{MAX_PROJECT_SHOTS} · {t.project}</p>
 <button type="button" className="filmverket-secondary-action" data-add-shot="true" disabled={shots.length>=MAX_SCENE_SHOTS||projectCount>=MAX_PROJECT_SHOTS} onClick={()=>{const id="shot_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,10);const next=addProjectShot(shots,id,projectCount);if(next!==shots){onChange(next);setExpanded(id);setConfirm("");}}}>{t.add} ({shots.length}/{MAX_SCENE_SHOTS})</button>
 {!shots.length&&<p>{t.empty}</p>}
 <div className="film-storyboard-grid">{shots.map((s,i)=><article key={s.id} data-storyboard-shot={s.id} className="film-storyboard-card" data-expanded={expanded===s.id}>
 <Frame shot={s} label={framingLabel(t,s)??s.framing}/>
 <button type="button" className="filmverket-secondary-action" data-open-shot="true" aria-expanded={expanded===s.id} onClick={()=>{setExpanded(expanded===s.id?"":s.id);setConfirm("");}}>{t.shot} {i+1} · {framingLabel(t,s)}</button>
 <div className="film-storyboard-meta"><small>{angleLabel(t,s)}</small><small>{movementLabel(t,s)}</small></div>
 {expanded===s.id&&<>
 <label>{t.framing}<select data-shot-framing="true" value={s.framing} onChange={e=>{const framing=SHOT_FRAMINGS.find(v=>v===e.target.value);if(framing)onChange(updateProjectShot(shots,s.id,{framing}));}}>{SHOT_FRAMINGS.map((v,j)=><option key={v} value={v}>{t.framings[j]}</option>)}</select></label>
 <label>{t.angle}<select data-shot-angle="true" value={s.angle} onChange={e=>{const angle=SHOT_ANGLES.find(v=>v===e.target.value);if(angle)onChange(updateProjectShot(shots,s.id,{angle}));}}>{SHOT_ANGLES.map((v,j)=><option key={v} value={v}>{t.angles[j]}</option>)}</select></label>
 <label>{t.movement}<select data-shot-movement="true" value={s.movement} onChange={e=>{const movement=SHOT_MOVEMENTS.find(v=>v===e.target.value);if(movement)onChange(updateProjectShot(shots,s.id,{movement}));}}>{SHOT_MOVEMENTS.map((v,j)=><option key={v} value={v}>{t.movements[j]}</option>)}</select></label>
 <label>{t.note}<textarea data-shot-note="true" maxLength={SHOT_NOTE_LIMIT} value={s.note} onChange={e=>onChange(updateProjectShot(shots,s.id,{note:e.target.value}))}/></label>
 <div className="film-guide-filters"><button type="button" data-shot-up="true" disabled={i===0} onClick={()=>onChange(moveProjectShot(shots,s.id,-1))}>{t.up}</button><button type="button" data-shot-down="true" disabled={i===shots.length-1} onClick={()=>onChange(moveProjectShot(shots,s.id,1))}>{t.down}</button>
 {confirm===s.id?<><button type="button" data-confirm-shot-delete="true" onClick={()=>{onChange(shots.filter(x=>x.id!==s.id));setExpanded("");setConfirm("");}}>{t.confirm}</button><button type="button" onClick={()=>setConfirm("")}>{t.cancel}</button></>:<button type="button" data-delete-shot="true" onClick={()=>setConfirm(s.id)}>{t.remove}</button>}</div>
 </>}
 </article>)}</div></section>;
}
