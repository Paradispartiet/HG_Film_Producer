import { useMemo,useState } from "react";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import { WORKSHOP_AREAS } from "../../core/filmWorkshopLearning";
import { PROJECTS_KEY,PROJECT_FORMATS,PROJECT_PHASES,MAX_PROJECTS,MAX_REFERENCES,addFilmProject,updateFilmProject,recommendProjectReferences,type FilmProject,type ProjectFormat,type ProjectPhase,type InspirationFilm } from "../../core/filmPersonalProjects";
import { searchStudyFilms } from "../../core/filmWorkshopStudy";
import {FilmAcademyCapstone} from "./FilmAcademyCapstone";
import {FilmProjectPractice} from "./FilmProjectPractice";
import {FilmProjectProductionPlan,productionPlanExportLines} from "./FilmProjectProductionPlan";
import {FilmProjectIdentity,projectIdentityCopy,projectIdentityExportLines} from "./FilmProjectIdentity";
import {projectDisplayTitle} from "../../core/filmProjectIdentity";
import {FilmProjectScreenplay,screenplayCopy,screenplayExportLines} from "./FilmProjectScreenplay";
import {FilmProjectShootingSchedule,shootingCopy,shootingExportLines} from "./FilmProjectShootingSchedule";
import {FilmProjectBudget,budgetCopy,budgetExportLines} from "./FilmProjectBudget";
import {FilmProjectEditPlan,editCopy,editPlanExportLines} from "./FilmProjectEditPlan";
import {productionSummary} from "../../core/filmProjectProductionPlan";
import {countProjectShots} from "../../core/filmProjectShots";
import {shootingCoverage} from "../../core/filmProjectShootingSchedule";
import {FilmProjectLibrary} from "./FilmProjectLibrary";
import {FilmProjectPoster} from "./FilmProjectPoster";
import {FilmProjectPresentation} from "./FilmProjectPresentation";

const copy={
 nb:{title:"Mitt filmstudio",intro:"Planlegg egne filmer og samle historiske referanser. Dine valg er en kreativ plan, ikke en spilloppgave.",create:"Nytt prosjekt",project:"Prosjekt",format:"Format",phase:"Produksjonsfase",focus:"Faglige fokusområder",refs:"Mine inspirasjonsfilmer",suggest:"Forslag fra filmhistorien",why:"Forslag basert på valgte fagområder i verkstedene.",search:"Søk film, år eller regissør",pick:"Velg inspirasjonsfilm",add:"Legg til",remove:"Fjern",open:"Åpne verksted",del:"Slett prosjekt",confirm:"Bekreft sletting",cancel:"Avbryt",none:"Ingen prosjekter ennå.",noRefs:"Ingen inspirasjonsfilmer ennå.",local:"Lagres lokalt på denne enheten. Påvirker ikke karrierespillet.",failed:"Lokal lagring mislyktes. Endringene beholdes i denne økten.",unavailable:"Filmen finnes ikke i denne katalogen.",short:"Kortfilm",feature:"Spillefilm",documentary:"Dokumentar",animation:"Animasjon",idea:"Idé",research:"Research",planning:"Planlegging",production:"Opptak",editing:"Etterarbeid",finished:"Ferdig",camera:"Filmfoto",sound:"Lyd",export:"Eksporter prosjektplan",downloadError:"Kunne ikke eksportere planen."},
 en:{title:"My film studio",intro:"Plan your own films and collect historical references. Your choices form a creative plan, not a game task.",create:"New project",project:"Project",format:"Format",phase:"Production phase",focus:"Craft focus",refs:"My inspiration films",suggest:"Film history suggestions",why:"Suggestions based on selected workshop crafts.",search:"Search title, year or director",pick:"Choose inspiration film",add:"Add",remove:"Remove",open:"Open workshop",del:"Delete project",confirm:"Confirm deletion",cancel:"Cancel",none:"No projects yet.",noRefs:"No inspiration films yet.",local:"Stored locally on this device. No effect on career gameplay.",failed:"Local storage failed. Changes remain in this session.",unavailable:"Film unavailable in this catalogue.",short:"Short film",feature:"Feature film",documentary:"Documentary",animation:"Animation",idea:"Idea",research:"Research",planning:"Planning",production:"Production",editing:"Post-production",finished:"Finished",camera:"Cinematography",sound:"Sound",export:"Export project plan",downloadError:"Could not export plan."},
 fr:{title:"Mon studio de cinéma",intro:"Planifiez vos films et rassemblez des références historiques. Vos choix forment un projet créatif, pas une mission de jeu.",create:"Nouveau projet",project:"Projet",format:"Format",phase:"Phase de production",focus:"Domaines de travail",refs:"Mes films de référence",suggest:"Suggestions historiques",why:"Suggestions selon les domaines choisis dans les ateliers.",search:"Titre, année ou réalisation",pick:"Choisir un film",add:"Ajouter",remove:"Retirer",open:"Ouvrir l’atelier",del:"Supprimer le projet",confirm:"Confirmer la suppression",cancel:"Annuler",none:"Aucun projet.",noRefs:"Aucun film de référence.",local:"Stockage local sur cet appareil, sans effet sur la carrière.",failed:"Échec du stockage local. Modifications conservées pendant cette session.",unavailable:"Film absent de ce catalogue.",short:"Court métrage",feature:"Long métrage",documentary:"Documentaire",animation:"Animation",idea:"Idée",research:"Recherche",planning:"Préparation",production:"Tournage",editing:"Postproduction",finished:"Terminé",camera:"Image",sound:"Son",export:"Exporter le plan",downloadError:"Impossible d’exporter le plan."},
 pt:{title:"O meu estúdio de cinema",intro:"Planeie os seus filmes e reúna referências históricas. As escolhas formam um plano criativo, não uma tarefa do jogo.",create:"Novo projeto",project:"Projeto",format:"Formato",phase:"Fase de produção",focus:"Áreas de trabalho",refs:"Filmes de inspiração",suggest:"Sugestões da história do cinema",why:"Sugestões baseadas nas áreas escolhidas nas oficinas.",search:"Título, ano ou realização",pick:"Escolher filme",add:"Adicionar",remove:"Remover",open:"Abrir oficina",del:"Eliminar projeto",confirm:"Confirmar eliminação",cancel:"Cancelar",none:"Ainda não há projetos.",noRefs:"Ainda não há filmes de inspiração.",local:"Guardado neste dispositivo, sem efeitos na carreira.",failed:"Falha no armazenamento local. Alterações mantidas nesta sessão.",unavailable:"Filme indisponível neste catálogo.",short:"Curta-metragem",feature:"Longa-metragem",documentary:"Documentário",animation:"Animação",idea:"Ideia",research:"Investigação",planning:"Planeamento",production:"Rodagem",editing:"Pós-produção",finished:"Concluído",camera:"Fotografia",sound:"Som",export:"Exportar plano",downloadError:"Não foi possível exportar o plano."},
} satisfies Record<FilmWorkLanguage,Record<string,string>>;
const craftCopy={nb:{editing:"Klipping",research:"Research og produksjon"},en:{editing:"Editing",research:"Research and production"},fr:{editing:"Montage",research:"Recherche et production"},pt:{editing:"Montagem",research:"Investigação e produção"}};
const STUDIO_SECTIONS=["overview","screenplay","shooting","budget","editing","references","learning","export"] as const;
type StudioSection=typeof STUDIO_SECTIONS[number];
const studioCopy={
  "nb": {
    "nav": "Arbeidsområder",
    "overview": "Prosjektoversikt",
    "screenplay": "Manus og storyboard",
    "shooting": "Opptaksplan",
    "budget": "Budsjett",
    "editing": "Klipping og lyd",
    "references": "Filminspirasjon",
    "learning": "Øvelser og refleksjon",
    "export": "Eksport og prosjektvalg",
    "tasks": "Planoppgaver",
    "milestones": "Milepæler",
    "scenes": "Scener",
    "shots": "Innstillinger",
    "scheduled": "Scener med opptaksdag",
    "clips": "Planlagte klipp",
    "untitled": "Uten arbeidstittel",
    "current": "Valgt fase",
    "saved": "Personlig prosjekt · lokal lagring"
  },
  "en": {
    "nav": "Workspaces",
    "overview": "Project overview",
    "screenplay": "Screenplay and storyboard",
    "shooting": "Shooting schedule",
    "budget": "Budget",
    "editing": "Editing and sound",
    "references": "Film inspiration",
    "learning": "Exercises and reflection",
    "export": "Export and project settings",
    "tasks": "Planning tasks",
    "milestones": "Milestones",
    "scenes": "Scenes",
    "shots": "Shots",
    "scheduled": "Scheduled scenes",
    "clips": "Planned clips",
    "untitled": "Untitled project",
    "current": "Selected phase",
    "saved": "Personal project · local storage"
  },
  "fr": {
    "nav": "Espaces de travail",
    "overview": "Vue du projet",
    "screenplay": "Scénario et storyboard",
    "shooting": "Plan de tournage",
    "budget": "Budget",
    "editing": "Montage et son",
    "references": "Inspiration cinéma",
    "learning": "Exercices et réflexion",
    "export": "Export et paramètres",
    "tasks": "Tâches du plan",
    "milestones": "Jalons",
    "scenes": "Scènes",
    "shots": "Plans",
    "scheduled": "Scènes planifiées",
    "clips": "Clips prévus",
    "untitled": "Projet sans titre",
    "current": "Phase choisie",
    "saved": "Projet personnel · stockage local"
  },
  "pt": {
    "nav": "Áreas de trabalho",
    "overview": "Visão do projeto",
    "screenplay": "Argumento e storyboard",
    "shooting": "Plano de rodagem",
    "budget": "Orçamento",
    "editing": "Montagem e som",
    "references": "Inspiração de cinema",
    "learning": "Exercícios e reflexão",
    "export": "Exportação e definições",
    "tasks": "Tarefas do plano",
    "milestones": "Marcos",
    "scenes": "Cenas",
    "shots": "Planos",
    "scheduled": "Cenas planeadas",
    "clips": "Clipes planeados",
    "untitled": "Projeto sem título",
    "current": "Fase selecionada",
    "saved": "Projeto pessoal · armazenamento local"
  }
} as const;
type Row=InspirationFilm & {readonly directors:readonly string[]};

export function FilmPersonalStudio({rows,language,onOpen,projects,onProjectsChange,initialProjectId="",onActiveProjectChange,transferFailed=false}:{readonly rows:readonly Row[];readonly language:FilmWorkLanguage;readonly onOpen:(id:string)=>void;readonly projects:readonly FilmProject[];readonly onProjectsChange:(projects:readonly FilmProject[])=>void;readonly initialProjectId?:string;readonly onActiveProjectChange?:(id:string)=>void;readonly transferFailed?:boolean}){
 const ui=copy[language],t=studioCopy[language];
 const [section,setSection]=useState<StudioSection>("overview");
 const [active,setActive]=useState(initialProjectId);
 const [identityExportProjectId,setIdentityExportProjectId]=useState("");
 const [sceneExportProjectId,setSceneExportProjectId]=useState("");
 const [shootingExportProjectId,setShootingExportProjectId]=useState("");
 const [budgetExportProjectId,setBudgetExportProjectId]=useState("");
 const [editExportProjectId,setEditExportProjectId]=useState("");
 function selectProject(id:string){setEditExportProjectId("");setBudgetExportProjectId("");setShootingExportProjectId("");setSceneExportProjectId("");setIdentityExportProjectId("");setActive(id);onActiveProjectChange?.(id);}

 const [format,setFormat]=useState<ProjectFormat>("short");
 const [query,setQuery]=useState("");
 const [candidate,setCandidate]=useState("");
 const [confirmDelete,setConfirmDelete]=useState(false);
 const [failed,setFailed]=useState(false);
 const [exportFailed,setExportFailed]=useState(false);
 const selected=projects.find(p=>p.id===active)??projects[0];
 const progress=productionSummary(selected??{}),scenes=selected?.scenes??[],coverage=shootingCoverage(selected?.shootingDays??[],scenes);
 const matches=useMemo(()=>searchStudyFilms(rows,query),[rows,query]);
 const byId=useMemo(()=>new Map(rows.map(row=>[row.workshopId,row])),[rows]);
 function persist(next:readonly FilmProject[]){onProjectsChange([...next]);try{window.localStorage.setItem(PROJECTS_KEY,JSON.stringify(next));setFailed(false);}catch{setFailed(true);}}
 function edit(change:Parameters<typeof updateFilmProject>[2]){if(selected)persist(updateFilmProject(projects,selected.id,change));}
 function attach(id:string){if(selected&&byId.has(id)&&selected.references.length<MAX_REFERENCES){edit({references:[...selected.references,id]});setCandidate("");}}
 function craft(area:typeof WORKSHOP_AREAS[number]){return area==="editing"||area==="research"?craftCopy[language][area]:ui[area];}
 function exportPlan(){
   if(!selected)return;
   try{
     const lines=[ui.title,...projectIdentityExportLines(selected,language,identityExportProjectId===selected.id),ui.format+": "+ui[selected.format],ui.phase+": "+ui[selected.phase],ui.focus+": "+selected.areas.map(craft).join(", "),ui.refs+":",...selected.references.map(id=>{const row=byId.get(id);return row?row.title+" ("+row.year+") — "+row.directors.join(", "):id;}),...productionPlanExportLines(selected,language),...screenplayExportLines(selected,language,sceneExportProjectId===selected.id),...shootingExportLines(selected,language,shootingExportProjectId===selected.id,sceneExportProjectId===selected.id),...budgetExportLines(selected,language,budgetExportProjectId===selected.id),...editPlanExportLines(selected,language,editExportProjectId===selected.id,sceneExportProjectId===selected.id)];
     const url=URL.createObjectURL(new Blob([lines.join("\n")],{type:"text/plain;charset=utf-8"}));
     const link=document.createElement("a");link.href=url;link.download="filmwork-project-"+selected.id+".txt";document.body.appendChild(link);link.click();link.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);setExportFailed(false);
   }catch{setExportFailed(true);}
 }
 return <section className="film-workshop-progress film-personal-studio"><h3>{ui.title}</h3><p>{ui.intro}</p><p className="film-workshop-notice">{ui.local}</p>
 <div className="film-study-picker"><label>{ui.format}<select value={format} onChange={e=>{const v=PROJECT_FORMATS.find(f=>f===e.target.value);if(v)setFormat(v);}}>{PROJECT_FORMATS.map(f=><option key={f} value={f}>{ui[f]}</option>)}</select></label><button type="button" className="filmverket-secondary-action" disabled={projects.length>=MAX_PROJECTS} onClick={()=>{const id="p_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,10);persist(addFilmProject(projects,id,format));selectProject(id);setSection("overview");setConfirmDelete(false);setCandidate("");}}>{ui.create} ({projects.length}/{MAX_PROJECTS})</button></div>
 {projects.length>0&&<label className="film-study-picker">{ui.project}<select data-studio-project="true" value={selected?.id??""} onChange={e=>{selectProject(e.target.value);setConfirmDelete(false);setCandidate("");}}>{projects.map((p,i)=><option key={p.id} value={p.id}>{projectDisplayTitle(p)||ui.project+" "+(i+1)} · {ui[p.format]}</option>)}</select></label>}
 <FilmProjectLibrary projects={projects} selectedId={selected?.id??""} language={language} onOpen={id=>{selectProject(id);setSection("overview");setConfirmDelete(false);setCandidate("");}}/>
 {!selected?<p>{ui.none}</p>:<>
 <header className="film-studio-project-header"><small>{t.saved}</small><h3>{projectDisplayTitle(selected)||t.untitled}</h3><p>{ui[selected.format]} · {t.current}: {ui[selected.phase]}</p><div className="film-studio-project-metrics"><span><strong>{progress.completed}/{progress.total}</strong>{t.tasks}</span><span><strong>{progress.milestones}/{progress.milestoneTotal}</strong>{t.milestones}</span><span><strong>{scenes.length}</strong>{t.scenes}</span><span><strong>{countProjectShots(scenes)}</strong>{t.shots}</span><span><strong>{coverage.scheduled}/{coverage.total}</strong>{t.scheduled}</span><span><strong>{selected.editClips?.length??0}</strong>{t.clips}</span></div></header>
 <div className="film-studio-workspace"><nav className="film-studio-workspace-nav" aria-label={t.nav}>{STUDIO_SECTIONS.map((id,i)=><button key={id} type="button" data-studio-section={id} aria-current={section===id?"page":undefined} onClick={()=>setSection(id)}><small>{String(i+1).padStart(2,"0")}</small><span>{t[id]}</span></button>)}</nav>
 <div className="film-studio-workspace-content">
 <div className="film-studio-section" data-studio-panel="overview" hidden={section!=="overview"}>
 <h4 className="film-studio-section-title">{t.overview}</h4>
 <FilmProjectIdentity key={"identity:"+selected.id} project={selected} language={language} onChange={identity=>edit({identity})}/>
 <FilmProjectPoster key={"poster:"+selected.id} project={selected} language={language} title={projectDisplayTitle(selected)||t.untitled} formatLabel={ui[selected.format]} onChange={poster=>edit({poster})}/>
 <div className="film-study-picker"><label>{ui.phase}<select value={selected.phase} onChange={e=>{const phase=PROJECT_PHASES.find(p=>p===e.target.value);if(phase)edit({phase});}}>{PROJECT_PHASES.map(p=><option key={p} value={p}>{ui[p]}</option>)}</select></label></div>
 <FilmProjectProductionPlan key={"plan:"+selected.id} project={selected} language={language} onChange={productionTasks=>edit({productionTasks})}/>
 </div>
 <div className="film-studio-section" data-studio-panel="screenplay" hidden={section!=="screenplay"}>
 <FilmProjectScreenplay key={"screenplay:"+selected.id} project={selected} language={language} onChange={scenes=>edit({scenes})}/>
 </div>
 <div className="film-studio-section" data-studio-panel="shooting" hidden={section!=="shooting"}>
 <FilmProjectShootingSchedule key={"shooting:"+selected.id} project={selected} language={language} onChange={shootingDays=>edit({shootingDays})}/>
 </div>
 <div className="film-studio-section" data-studio-panel="budget" hidden={section!=="budget"}>
 <FilmProjectBudget key={"budget:"+selected.id} project={selected} language={language} onChange={budget=>edit({budget})}/>
 </div>
 <div className="film-studio-section" data-studio-panel="editing" hidden={section!=="editing"}>
 <FilmProjectEditPlan key={"edit:"+selected.id} project={selected} language={language} onChange={editClips=>edit({editClips})}/>
 </div>
 <div className="film-studio-section" data-studio-panel="references" hidden={section!=="references"}>
 <h4>{ui.focus}</h4><div className="film-guide-filters">{WORKSHOP_AREAS.map(a=><button type="button" key={a} aria-pressed={selected.areas.includes(a)} onClick={()=>edit({areas:selected.areas.includes(a)?selected.areas.filter(x=>x!==a):[...selected.areas,a]})}>{craft(a)}</button>)}</div>
 <h4>{ui.refs} ({selected.references.length}/{MAX_REFERENCES})</h4>
 {!selected.references.length&&<p>{ui.noRefs}</p>}
 <div className="film-studio-references">{selected.references.map(id=>{const row=byId.get(id);return <article key={id}><strong>{row?row.title+" ("+row.year+")":ui.unavailable}</strong><div className="film-guide-filters">{row&&<button type="button" onClick={()=>onOpen(row.id)}>{ui.open}</button>}<button type="button" onClick={()=>edit({references:selected.references.filter(x=>x!==id)})}>{ui.remove}</button></div></article>;})}</div>
 <div className="film-study-picker"><label>{ui.search}<input type="search" value={query} onChange={e=>{setQuery(e.target.value);setCandidate("");}}/></label><label>{ui.pick}<select value={candidate} onChange={e=>setCandidate(e.target.value)}><option value="">{ui.pick}</option>{matches.filter(r=>!selected.references.includes(r.workshopId)).map(r=><option key={r.workshopId} value={r.workshopId}>{r.title} ({r.year})</option>)}</select></label><button type="button" className="filmverket-secondary-action" disabled={!candidate||selected.references.length>=MAX_REFERENCES} onClick={()=>attach(candidate)}>{ui.add}</button></div>
 <h4>{ui.suggest}</h4><p>{ui.why}</p><div className="film-studio-references">{recommendProjectReferences(selected,rows).map(row=><article key={row.workshopId}><strong>{row.title} ({row.year})</strong><small>{selected.areas.filter(a=>row.areas.includes(a)).map(craft).join(" · ")}</small><div className="film-guide-filters"><button type="button" onClick={()=>onOpen(row.id)}>{ui.open}</button><button type="button" disabled={selected.references.length>=MAX_REFERENCES} onClick={()=>attach(row.workshopId)}>{ui.add}</button></div></article>)}</div>
 </div>
 <div className="film-studio-section" data-studio-panel="learning" hidden={section!=="learning"}>
 <FilmProjectPractice key={"practice:"+selected.id} project={selected} rows={rows} language={language} onOpen={onOpen} onChange={practiceCompleted=>edit({practiceCompleted})}/>
 <FilmAcademyCapstone key={selected.id} project={selected} language={language} rows={rows} onOpen={onOpen} onChange={capstone=>edit({capstone})}/>
 </div>
 <div className="film-studio-section" data-studio-panel="export" hidden={section!=="export"}><h4 className="film-studio-section-title">{t.export}</h4>
 <label className="capstone-check"><input type="checkbox" data-export-edit="true" checked={editExportProjectId===selected.id} onChange={e=>setEditExportProjectId(e.target.checked?selected.id:"")}/>{editCopy[language].include}</label>
 <label className="capstone-check"><input type="checkbox" data-export-budget="true" checked={budgetExportProjectId===selected.id} onChange={e=>setBudgetExportProjectId(e.target.checked?selected.id:"")}/>{budgetCopy[language].include}</label>
 <label className="capstone-check"><input type="checkbox" data-export-shooting="true" checked={shootingExportProjectId===selected.id} onChange={e=>setShootingExportProjectId(e.target.checked?selected.id:"")}/>{shootingCopy[language].include}</label>
 <label className="capstone-check"><input type="checkbox" data-export-screenplay="true" checked={sceneExportProjectId===selected.id} onChange={e=>setSceneExportProjectId(e.target.checked?selected.id:"")}/>{screenplayCopy[language].include}</label>
 <label className="capstone-check"><input type="checkbox" data-export-project-identity="true" checked={identityExportProjectId===selected.id} onChange={e=>setIdentityExportProjectId(e.target.checked?selected.id:"")}/>{projectIdentityCopy[language].include}</label>
 <FilmProjectPresentation key={"presentation:"+selected.id} project={selected} language={language} title={projectDisplayTitle(selected)||t.untitled} formatLabel={ui[selected.format]} onChange={presentation=>edit({presentation})}/>
 <button type="button" className="filmverket-secondary-action" data-export-project-plan="true" onClick={exportPlan}>{ui.export}</button>{exportFailed&&<p role="alert">{ui.downloadError}</p>}
 <div className="film-guide-filters">{confirmDelete?<><button type="button" onClick={()=>{persist(projects.filter(p=>p.id!==selected.id));selectProject("");setConfirmDelete(false);setCandidate("");}}>{ui.confirm}</button><button type="button" onClick={()=>setConfirmDelete(false)}>{ui.cancel}</button></>:<button type="button" onClick={()=>setConfirmDelete(true)}>{ui.del}</button>}</div>
 </div></div></div>
 </>}{(failed||transferFailed)&&<p role="alert">{ui.failed}</p>}</section>;
}
