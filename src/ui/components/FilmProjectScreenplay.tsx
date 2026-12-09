import {useState} from "react";
import {countProjectShots} from "../../core/filmProjectShots";
import {FilmProjectStoryboard,storyboardExportLines} from "./FilmProjectStoryboard";
import type {FilmWorkLanguage} from "../../core/filmWorkLanguage";
import type {FilmProject} from "../../core/filmPersonalProjects";
import {MAX_PROJECT_SCENES,SCENE_TITLE_LIMIT,SCENE_DESCRIPTION_LIMIT,SCENE_BEATS,addProjectScene,updateProjectScene,moveProjectScene,sceneOutlineForExport,type ProjectScene} from "../../core/filmProjectScenes";
export const screenplayCopy={
  "nb": {
    "title": "Manusverksted",
    "intro": "Bygg en sceneoversikt for filmen. Velg dramaturgisk funksjon der det er nyttig; dokumentar og eksperimentell film trenger ikke følge en fast modell.",
    "add": "Legg til scene",
    "scene": "Scene",
    "name": "Scenetittel",
    "description": "Scenebeskrivelse",
    "hint": "Hva skjer, hva forandrer seg, og hva skal publikum oppleve?",
    "beat": "Dramaturgisk funksjon",
    "up": "Flytt opp",
    "down": "Flytt ned",
    "remove": "Slett scene",
    "confirm": "Bekreft sletting",
    "cancel": "Avbryt",
    "empty": "Ingen scener ennå.",
    "local": "Manus lagres lokalt og inkluderes bare i prosjekteksporten når du velger det.",
    "include": "Inkluder private scener i prosjekteksporten",
    "beats": {
      "unassigned": "Ikke valgt",
      "setup": "Etablering",
      "turn": "Vendepunkt",
      "development": "Utvikling",
      "climax": "Klimaks",
      "resolution": "Avslutning"
    }
  },
  "en": {
    "title": "Screenplay workshop",
    "intro": "Build an outline for your film. Assign a dramatic function when useful; documentaries and experimental films need not follow a fixed model.",
    "add": "Add scene",
    "scene": "Scene",
    "name": "Scene title",
    "description": "Scene description",
    "hint": "What happens, what changes, and what should the audience experience?",
    "beat": "Dramatic function",
    "up": "Move up",
    "down": "Move down",
    "remove": "Delete scene",
    "confirm": "Confirm deletion",
    "cancel": "Cancel",
    "empty": "No scenes yet.",
    "local": "The outline is stored locally and included in the project export only when you choose it.",
    "include": "Include private scenes in project export",
    "beats": {
      "unassigned": "Not assigned",
      "setup": "Setup",
      "turn": "Turning point",
      "development": "Development",
      "climax": "Climax",
      "resolution": "Resolution"
    }
  },
  "fr": {
    "title": "Atelier de scénario",
    "intro": "Construisez le plan de votre film. Choisissez une fonction dramatique si utile ; le documentaire et le cinéma expérimental n’imposent pas de modèle fixe.",
    "add": "Ajouter une scène",
    "scene": "Scène",
    "name": "Titre de la scène",
    "description": "Description de la scène",
    "hint": "Que se passe-t-il, qu’est-ce qui change et que doit ressentir le public ?",
    "beat": "Fonction dramatique",
    "up": "Monter",
    "down": "Descendre",
    "remove": "Supprimer la scène",
    "confirm": "Confirmer la suppression",
    "cancel": "Annuler",
    "empty": "Aucune scène.",
    "local": "Le scénario est stocké localement et exporté uniquement sur votre choix.",
    "include": "Inclure les scènes privées dans l’export du projet",
    "beats": {
      "unassigned": "Non définie",
      "setup": "Mise en place",
      "turn": "Tournant",
      "development": "Développement",
      "climax": "Point culminant",
      "resolution": "Dénouement"
    }
  },
  "pt": {
    "title": "Oficina de argumento",
    "intro": "Crie o esquema de cenas do filme. Escolha a função dramática quando for útil; documentários e filmes experimentais não exigem um modelo fixo.",
    "add": "Adicionar cena",
    "scene": "Cena",
    "name": "Título da cena",
    "description": "Descrição da cena",
    "hint": "O que acontece, o que muda e o que deve sentir o público?",
    "beat": "Função dramática",
    "up": "Mover para cima",
    "down": "Mover para baixo",
    "remove": "Eliminar cena",
    "confirm": "Confirmar eliminação",
    "cancel": "Cancelar",
    "empty": "Ainda não há cenas.",
    "local": "O argumento fica guardado localmente e só é exportado se escolher incluí-lo.",
    "include": "Incluir cenas privadas na exportação do projeto",
    "beats": {
      "unassigned": "Não definida",
      "setup": "Introdução",
      "turn": "Ponto de viragem",
      "development": "Desenvolvimento",
      "climax": "Clímax",
      "resolution": "Desfecho"
    }
  }
} as const;
export function screenplayExportLines(project:FilmProject,language:FilmWorkLanguage,include:boolean):string[]{
 const scenes=sceneOutlineForExport(project.scenes,include),t=screenplayCopy[language];
 return scenes?.length?["",t.title,...scenes.flatMap((s,i)=>["",t.scene+" "+(i+1)+(s.title.trim()?" — "+s.title:""),t.beat+": "+t.beats[s.beat],s.description,...storyboardExportLines(s.shots,language)])]:[];
}
export function FilmProjectScreenplay({project,language,onChange}:{readonly project:FilmProject;readonly language:FilmWorkLanguage;readonly onChange:(scenes:readonly ProjectScene[])=>void}){
 const t=screenplayCopy[language],scenes=project.scenes??[];
 const [confirm,setConfirm]=useState(""),[expanded,setExpanded]=useState("");
 return <section className="film-capstone film-project-screenplay"><h4>{t.title}</h4><p>{t.intro}</p>
 <button type="button" className="filmverket-secondary-action" data-add-scene="true" disabled={scenes.length>=MAX_PROJECT_SCENES} onClick={()=>{const id="s_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,10);const next=addProjectScene(scenes,id);if(next!==scenes){onChange(next);setExpanded(id);setConfirm("");}}}>{t.add} ({scenes.length}/{MAX_PROJECT_SCENES})</button>
 {!scenes.length&&<p>{t.empty}</p>}
 {scenes.map((s,i)=><article key={s.id} data-screenplay-scene={s.id}>
 <button type="button" className="filmverket-secondary-action" data-open-scene="true" aria-expanded={expanded===s.id} onClick={()=>{setExpanded(expanded===s.id?"":s.id);setConfirm("");}}>{t.scene} {i+1}{s.title.trim()?" — "+s.title:""} · {t.beats[s.beat]}</button>
 {expanded===s.id&&<>
 <label>{t.name}<input type="text" data-scene-title="true" maxLength={SCENE_TITLE_LIMIT} value={s.title} onChange={e=>onChange(updateProjectScene(scenes,s.id,{title:e.target.value}))}/></label>
 <label>{t.beat}<select data-scene-beat="true" value={s.beat} onChange={e=>{const beat=SCENE_BEATS.find(b=>b===e.target.value);if(beat)onChange(updateProjectScene(scenes,s.id,{beat}));}}>{SCENE_BEATS.map(b=><option key={b} value={b}>{t.beats[b]}</option>)}</select></label>
 <label>{t.description}<textarea data-scene-description="true" maxLength={SCENE_DESCRIPTION_LIMIT} value={s.description} onChange={e=>onChange(updateProjectScene(scenes,s.id,{description:e.target.value}))}/></label><p>{t.hint}</p>
 <FilmProjectStoryboard key={s.id} shots={s.shots??[]} projectCount={countProjectShots(scenes)} language={language} onChange={shots=>onChange(updateProjectScene(scenes,s.id,{shots}))}/>
 <div className="film-guide-filters"><button type="button" data-scene-up="true" disabled={i===0} onClick={()=>onChange(moveProjectScene(scenes,s.id,-1))}>{t.up}</button><button type="button" data-scene-down="true" disabled={i===scenes.length-1} onClick={()=>onChange(moveProjectScene(scenes,s.id,1))}>{t.down}</button>
 {confirm===s.id?<><button type="button" data-confirm-scene-delete="true" onClick={()=>{onChange(scenes.filter(x=>x.id!==s.id));setConfirm("");setExpanded("");}}>{t.confirm}</button><button type="button" onClick={()=>setConfirm("")}>{t.cancel}</button></>:<button type="button" data-delete-scene="true" onClick={()=>setConfirm(s.id)}>{t.remove}</button>}</div>
 </>}</article>)}
 <p className="film-workshop-notice">{t.local}</p></section>;
}
