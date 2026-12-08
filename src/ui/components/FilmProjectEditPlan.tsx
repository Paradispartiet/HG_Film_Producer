import {useState} from "react";
import type {FilmWorkLanguage} from "../../core/filmWorkLanguage";
import type {FilmProject} from "../../core/filmPersonalProjects";
import {MAX_EDIT_CLIPS,MAX_CLIP_SECONDS,EDIT_NOTE_LIMIT,EDIT_TRANSITIONS,EDIT_AUDIO,editSources,editPlanSummary,editTimeline,addEditClip,updateEditClip,moveEditClip,editClipsForExport,type EditClip} from "../../core/filmProjectEditPlan";
export const editCopy={
  "nb": {
    "title": "Klippeverksted",
    "intro": "Sett sammen en planlagt klipperekkefølge. Bruk hele scener eller enkelte storyboardinnstillinger, gjerne flere ganger. Dette er en klippeplan, ikke videoredigering.",
    "add": "Legg til klipp",
    "clip": "Klipp",
    "scene": "Scene",
    "shot": "Innstilling",
    "source": "Kilde",
    "unassigned": "Velg kilde",
    "missing": "Kilde mangler - velg en ny",
    "length": "Planlagt lengde i sekunder (0 = ukjent)",
    "duration": "Sum registrert klipplengde",
    "timed": "Klipp med lengde",
    "unlinked": "Klipp uten gyldig kilde",
    "transition": "Overgang inn i klippet",
    "audio": "Lydplan",
    "note": "Klippenotat",
    "up": "Flytt opp",
    "down": "Flytt ned",
    "remove": "Slett klipp",
    "confirm": "Bekreft sletting",
    "cancel": "Avbryt",
    "include": "Inkluder privat klippeplan i eksporten",
    "local": "Lagres lokalt. Summen er et grovt anslag uten overlapp i overganger. Slettede kilder beholdes som uavklarte klipp.",
    "transitions": [
      "Rett klipp",
      "Overtoning",
      "Inn- eller uttoning",
      "Match cut",
      "Jump cut"
    ],
    "audios": [
      "Originallyd",
      "Dialog",
      "Miljølyd",
      "Musikk",
      "Fortellerstemme",
      "Stillhet"
    ]
  },
  "en": {
    "title": "Editing workshop",
    "intro": "Build a planned edit order using whole scenes or storyboard shots, including repeats. This is an edit plan, not a video editor.",
    "add": "Add clip",
    "clip": "Clip",
    "scene": "Scene",
    "shot": "Shot",
    "source": "Source",
    "unassigned": "Choose source",
    "missing": "Source missing - choose a new one",
    "length": "Planned length in seconds (0 = unknown)",
    "duration": "Total recorded clip lengths",
    "timed": "Clips with length",
    "unlinked": "Clips without a valid source",
    "transition": "Transition into clip",
    "audio": "Audio plan",
    "note": "Editing note",
    "up": "Move up",
    "down": "Move down",
    "remove": "Delete clip",
    "confirm": "Confirm deletion",
    "cancel": "Cancel",
    "include": "Include private edit plan in export",
    "local": "Stored locally. Duration is an estimate without transition overlap. Deleted sources leave unresolved clips.",
    "transitions": [
      "Cut",
      "Dissolve",
      "Fade",
      "Match cut",
      "Jump cut"
    ],
    "audios": [
      "Original sound",
      "Dialogue",
      "Ambience",
      "Music",
      "Voice-over",
      "Silence"
    ]
  },
  "fr": {
    "title": "Atelier de montage",
    "intro": "Construisez un ordre de montage avec des scènes entières ou des plans du storyboard, y compris des répétitions. Ce plan ne monte pas la vidéo.",
    "add": "Ajouter un clip",
    "clip": "Clip",
    "scene": "Scène",
    "shot": "Plan",
    "source": "Source",
    "unassigned": "Choisir une source",
    "missing": "Source manquante : choisissez-en une autre",
    "length": "Durée prévue en secondes (0 = inconnue)",
    "duration": "Somme des durées saisies",
    "timed": "Clips avec durée",
    "unlinked": "Clips sans source valide",
    "transition": "Transition vers le clip",
    "audio": "Plan sonore",
    "note": "Note de montage",
    "up": "Monter",
    "down": "Descendre",
    "remove": "Supprimer le clip",
    "confirm": "Confirmer la suppression",
    "cancel": "Annuler",
    "include": "Inclure le plan de montage privé dans l’export",
    "local": "Stocké localement. La durée est estimée sans chevauchement des transitions. Une source supprimée laisse un clip à réaffecter.",
    "transitions": [
      "Coupe",
      "Fondu enchaîné",
      "Fondu",
      "Raccord",
      "Faux raccord"
    ],
    "audios": [
      "Son original",
      "Dialogue",
      "Ambiance",
      "Musique",
      "Voix off",
      "Silence"
    ]
  },
  "pt": {
    "title": "Oficina de montagem",
    "intro": "Crie uma ordem de montagem com cenas completas ou planos do storyboard, incluindo repetições. É um plano, não um editor de vídeo.",
    "add": "Adicionar clipe",
    "clip": "Clipe",
    "scene": "Cena",
    "shot": "Plano",
    "source": "Fonte",
    "unassigned": "Escolher fonte",
    "missing": "Fonte em falta - escolha outra",
    "length": "Duração prevista em segundos (0 = desconhecida)",
    "duration": "Soma das durações registadas",
    "timed": "Clipes com duração",
    "unlinked": "Clipes sem fonte válida",
    "transition": "Transição para o clipe",
    "audio": "Plano sonoro",
    "note": "Nota de montagem",
    "up": "Mover para cima",
    "down": "Mover para baixo",
    "remove": "Eliminar clipe",
    "confirm": "Confirmar eliminação",
    "cancel": "Cancelar",
    "include": "Incluir plano de montagem privado na exportação",
    "local": "Guardado localmente. A duração é uma estimativa sem sobreposição das transições. Fontes eliminadas deixam clipes por associar.",
    "transitions": [
      "Corte",
      "Dissolvência",
      "Fade",
      "Match cut",
      "Jump cut"
    ],
    "audios": [
      "Som original",
      "Diálogo",
      "Ambiente",
      "Música",
      "Voz off",
      "Silêncio"
    ]
  }
} as const;
const timelineCopy={
  "nb": {
    "title": "Klippetidslinje",
    "tracks": "Bilde / lydplan",
    "unknown": "Ukjent lengde",
    "uncertain": "Uavklart starttid",
    "zoom": "Visning",
    "compact": "Kompakt",
    "expanded": "Utvidet",
    "hint": "Trykk på et klipp for å redigere. Korte klipp har minstebredde, lange klipp er begrenset. Lydfelt viser planlagte lydtyper, ikke lydopptak.",
    "empty": "Legg til et klipp for å begynne."
  },
  "en": {
    "title": "Editing timeline",
    "tracks": "Picture / sound plan",
    "unknown": "Unknown length",
    "uncertain": "Uncertain start",
    "zoom": "View",
    "compact": "Compact",
    "expanded": "Expanded",
    "hint": "Select a clip to edit. Short clips have a minimum width; long clips are capped. Sound blocks indicate planned audio types, not recordings.",
    "empty": "Add a clip to begin."
  },
  "fr": {
    "title": "Chronologie du montage",
    "tracks": "Image / plan sonore",
    "unknown": "Durée inconnue",
    "uncertain": "Début incertain",
    "zoom": "Affichage",
    "compact": "Compact",
    "expanded": "Développé",
    "hint": "Sélectionnez un clip pour le modifier. La largeur des clips courts et longs est limitée. Les blocs sonores indiquent les types de sons prévus, pas des enregistrements.",
    "empty": "Ajoutez un clip pour commencer."
  },
  "pt": {
    "title": "Linha temporal de montagem",
    "tracks": "Imagem / plano sonoro",
    "unknown": "Duração desconhecida",
    "uncertain": "Início incerto",
    "zoom": "Vista",
    "compact": "Compacta",
    "expanded": "Expandida",
    "hint": "Selecione um clipe para editar. A largura dos clipes curtos e longos tem limites. Os blocos sonoros indicam tipos de som planeados, não gravações.",
    "empty": "Adicione um clipe para começar."
  }
} as const;
function duration(seconds:number){return Math.floor(seconds/60)+":"+String(seconds%60).padStart(2,"0");}
function sourceLabel(s:ReturnType<typeof editSources>[number],t:typeof editCopy[FilmWorkLanguage],includeTitle:boolean){return t.scene+" "+s.scene+(s.shot?" · "+t.shot+" "+s.shot:"")+(includeTitle&&s.title.trim()?" — "+s.title:"");}
export function editPlanExportLines(project:FilmProject,language:FilmWorkLanguage,include:boolean,includeSceneTitles:boolean):string[]{
 const clips=editClipsForExport(project.editClips,include),t=editCopy[language];if(!clips?.length)return [];
 const scenes=project.scenes??[],sources=editSources(scenes),summary=editPlanSummary(clips,scenes);
 return ["",t.title,t.duration+": "+duration(summary.seconds),t.timed+": "+summary.timed+"/"+summary.total,...clips.flatMap((c,i)=>{const src=sources.find(s=>s.value===c.source);return [t.clip+" "+(i+1)+" · "+(src?sourceLabel(src,t,includeSceneTitles):t.missing),t.length+": "+c.seconds,t.transition+": "+t.transitions[EDIT_TRANSITIONS.indexOf(c.transition)],t.audio+": "+t.audios[EDIT_AUDIO.indexOf(c.audio)],c.note];}),t.local];
}
export function FilmProjectEditPlan({project,language,onChange}:{readonly project:FilmProject;readonly language:FilmWorkLanguage;readonly onChange:(clips:readonly EditClip[])=>void}){
 const t=editCopy[language],clips=project.editClips??[],scenes=project.scenes??[],sources=editSources(scenes),s=editPlanSummary(clips,scenes);
 const [expanded,setExpanded]=useState(""),[confirm,setConfirm]=useState(""),[wide,setWide]=useState(false);
 const timeline=editTimeline(clips),v=timelineCopy[language];
 return <section className="film-capstone film-project-edit-plan"><h4>{t.title}</h4><p>{t.intro}</p>
 <p>{t.duration}: <strong data-edit-seconds={s.seconds}>{duration(s.seconds)}</strong></p><p data-edit-timed={s.timed}>{s.timed}/{s.total} · {t.timed}</p><p data-edit-missing={s.missing}>{s.missing} · {t.unlinked}</p>
 <button type="button" className="filmverket-secondary-action" data-add-edit-clip="true" disabled={clips.length>=MAX_EDIT_CLIPS} onClick={()=>{const id="clip_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,10);const next=addEditClip(clips,id,"");if(next!==clips){onChange(next);setExpanded(id);setConfirm("");}}}>{t.add} ({clips.length}/{MAX_EDIT_CLIPS})</button>
 <section className="film-edit-timeline" aria-label={v.title}><div className="film-edit-timeline-heading"><h4>{v.title}</h4><button type="button" className="filmverket-secondary-action" data-edit-zoom="true" aria-pressed={wide} onClick={()=>setWide(x=>!x)}>{v.zoom}: {wide?v.expanded:v.compact}</button></div>
 <p>{v.hint}</p>
 {!clips.length?<p>{v.empty}</p>:<><p className="film-edit-track-labels">{v.tracks}</p><div className="film-edit-timeline-scroll" data-edit-timeline="true" tabIndex={0} aria-label={v.title}><div className="film-edit-timeline-strip">{timeline.map(row=>{const c=clips[row.index]!;const src=sources.find(s=>s.value===c.source),label=src?sourceLabel(src,t,true):t.missing;const width=row.seconds===null?104:Math.max(92,Math.min(wide?480:320,row.seconds*(wide?12:6)));return <button key={c.id} type="button" className="film-edit-timeline-clip" data-timeline-clip={c.id} data-clip-start={row.knownStart??"unknown"} data-clip-seconds={row.seconds??"unknown"} data-audio-type={c.audio} data-source-missing={!src} aria-pressed={expanded===c.id} style={{width}} onClick={()=>{setExpanded(c.id);setConfirm("");}}><span className="film-edit-timeline-time">{row.knownStart===null?v.uncertain:duration(row.knownStart)}</span><span className="film-edit-timeline-picture"><strong>{t.clip} {row.index+1}</strong><span>{label}</span><small>{row.seconds===null?v.unknown:duration(row.seconds)} · {t.transitions[EDIT_TRANSITIONS.indexOf(c.transition)]}</small></span><span className="film-edit-timeline-audio">{t.audios[EDIT_AUDIO.indexOf(c.audio)]}</span></button>;})}</div></div></>}
 </section>
 {clips.map((c,i)=>{const src=sources.find(s=>s.value===c.source);return <article key={c.id} data-edit-clip={c.id} style={{minWidth:0,overflowWrap:"anywhere"}}>
 <button type="button" className="filmverket-secondary-action" data-open-edit-clip="true" aria-expanded={expanded===c.id} onClick={()=>{setExpanded(expanded===c.id?"":c.id);setConfirm("");}}>{t.clip} {i+1} · {src?sourceLabel(src,t,true):t.missing}</button>
 <p>{c.seconds?duration(c.seconds):"—"} · {t.transitions[EDIT_TRANSITIONS.indexOf(c.transition)]} · {t.audios[EDIT_AUDIO.indexOf(c.audio)]}</p>
 {expanded===c.id&&<>
 <label>{t.source}<select data-edit-source="true" value={src?c.source:""} onChange={e=>onChange(updateEditClip(clips,c.id,{source:e.target.value}))}><option value="">{c.source&&!src?t.missing:t.unassigned}</option>{sources.map(source=><option key={source.value} value={source.value}>{sourceLabel(source,t,true)}</option>)}</select></label>
 <label>{t.length}<input type="number" data-edit-length="true" min="0" max={MAX_CLIP_SECONDS} step="1" value={c.seconds||""} onChange={e=>{const v=Number(e.target.value);if(Number.isInteger(v)&&v>=0&&v<=MAX_CLIP_SECONDS)onChange(updateEditClip(clips,c.id,{seconds:v}));}}/></label>
 <label>{t.transition}<select data-edit-transition="true" value={c.transition} onChange={e=>{const transition=EDIT_TRANSITIONS.find(v=>v===e.target.value);if(transition)onChange(updateEditClip(clips,c.id,{transition}));}}>{EDIT_TRANSITIONS.map((v,j)=><option key={v} value={v}>{t.transitions[j]}</option>)}</select></label>
 <label>{t.audio}<select data-edit-audio="true" value={c.audio} onChange={e=>{const audio=EDIT_AUDIO.find(v=>v===e.target.value);if(audio)onChange(updateEditClip(clips,c.id,{audio}));}}>{EDIT_AUDIO.map((v,j)=><option key={v} value={v}>{t.audios[j]}</option>)}</select></label>
 <label>{t.note}<textarea data-edit-note="true" maxLength={EDIT_NOTE_LIMIT} value={c.note} onChange={e=>onChange(updateEditClip(clips,c.id,{note:e.target.value}))}/></label>
 <div className="film-guide-filters"><button type="button" data-edit-up="true" disabled={i===0} onClick={()=>onChange(moveEditClip(clips,c.id,-1))}>{t.up}</button><button type="button" data-edit-down="true" disabled={i===clips.length-1} onClick={()=>onChange(moveEditClip(clips,c.id,1))}>{t.down}</button>
 {confirm===c.id?<><button type="button" data-confirm-edit-delete="true" onClick={()=>{onChange(clips.filter(x=>x.id!==c.id));setExpanded("");setConfirm("");}}>{t.confirm}</button><button type="button" onClick={()=>setConfirm("")}>{t.cancel}</button></>:<button type="button" data-delete-edit-clip="true" onClick={()=>setConfirm(c.id)}>{t.remove}</button>}</div>
 </>}</article>;})}
 <p className="film-workshop-notice">{t.local}</p></section>;
}
