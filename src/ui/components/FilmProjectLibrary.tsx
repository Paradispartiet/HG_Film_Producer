import {useState} from "react";
import type {FilmWorkLanguage} from "../../core/filmWorkLanguage";
import {PROJECT_FORMATS,PROJECT_PHASES,type FilmProject,type ProjectFormat,type ProjectPhase} from "../../core/filmPersonalProjects";
import {projectLibraryRows} from "../../core/filmProjectLibrary";
const copy={
  "nb": {
    "title": "Prosjektbibliotek",
    "search": "Søk etter arbeidstittel",
    "format": "Filmformat",
    "phase": "Produksjonsfase",
    "all": "Alle",
    "show": "Vis prosjekter",
    "hide": "Skjul prosjekter",
    "open": "Åpne prosjekt",
    "selected": "Valgt prosjekt",
    "empty": "Ingen prosjekter matcher søket.",
    "untitled": "Uten arbeidstittel",
    "tasks": "Planoppgaver",
    "milestones": "Milepæler",
    "scenes": "Scener",
    "shots": "Innstillinger",
    "scheduled": "Planlagte scener",
    "matches": "Viste prosjekter",
    "formats": [
      "Kortfilm",
      "Spillefilm",
      "Dokumentar",
      "Animasjon"
    ],
    "phases": [
      "Idé",
      "Research",
      "Planlegging",
      "Opptak",
      "Etterarbeid",
      "Ferdig"
    ]
  },
  "en": {
    "title": "Project library",
    "search": "Search working titles",
    "format": "Film format",
    "phase": "Production phase",
    "all": "All",
    "show": "Show projects",
    "hide": "Hide projects",
    "open": "Open project",
    "selected": "Selected project",
    "empty": "No matching projects.",
    "untitled": "Untitled project",
    "tasks": "Planning tasks",
    "milestones": "Milestones",
    "scenes": "Scenes",
    "shots": "Shots",
    "scheduled": "Scheduled scenes",
    "matches": "Shown projects",
    "formats": [
      "Short film",
      "Feature film",
      "Documentary",
      "Animation"
    ],
    "phases": [
      "Idea",
      "Research",
      "Planning",
      "Production",
      "Post-production",
      "Finished"
    ]
  },
  "fr": {
    "title": "Bibliothèque de projets",
    "search": "Rechercher un titre de travail",
    "format": "Format du film",
    "phase": "Phase de production",
    "all": "Tous",
    "show": "Afficher les projets",
    "hide": "Masquer les projets",
    "open": "Ouvrir le projet",
    "selected": "Projet choisi",
    "empty": "Aucun projet correspondant.",
    "untitled": "Projet sans titre",
    "tasks": "Tâches du plan",
    "milestones": "Jalons",
    "scenes": "Scènes",
    "shots": "Plans",
    "scheduled": "Scènes planifiées",
    "matches": "Projets affichés",
    "formats": [
      "Court métrage",
      "Long métrage",
      "Documentaire",
      "Animation"
    ],
    "phases": [
      "Idée",
      "Recherche",
      "Préparation",
      "Tournage",
      "Postproduction",
      "Terminé"
    ]
  },
  "pt": {
    "title": "Biblioteca de projetos",
    "search": "Pesquisar títulos provisórios",
    "format": "Formato do filme",
    "phase": "Fase de produção",
    "all": "Todos",
    "show": "Mostrar projetos",
    "hide": "Ocultar projetos",
    "open": "Abrir projeto",
    "selected": "Projeto selecionado",
    "empty": "Nenhum projeto correspondente.",
    "untitled": "Projeto sem título",
    "tasks": "Tarefas do plano",
    "milestones": "Marcos",
    "scenes": "Cenas",
    "shots": "Planos",
    "scheduled": "Cenas planeadas",
    "matches": "Projetos apresentados",
    "formats": [
      "Curta-metragem",
      "Longa-metragem",
      "Documentário",
      "Animação"
    ],
    "phases": [
      "Ideia",
      "Investigação",
      "Planeamento",
      "Rodagem",
      "Pós-produção",
      "Concluído"
    ]
  }
} as const;
export function FilmProjectLibrary({projects,selectedId,language,onOpen}:{readonly projects:readonly FilmProject[];readonly selectedId:string;readonly language:FilmWorkLanguage;readonly onOpen:(id:string)=>void}){
 const t=copy[language];
 const [open,setOpen]=useState(false),[query,setQuery]=useState(""),[format,setFormat]=useState<ProjectFormat|"all">("all"),[phase,setPhase]=useState<ProjectPhase|"all">("all");
 const rows=projectLibraryRows(projects,{query,format,phase});
 if(!projects.length)return null;
 return <section className="film-project-library"><div className="film-project-library-heading"><h4>{t.title} ({projects.length})</h4><button type="button" className="filmverket-secondary-action" data-toggle-project-library="true" aria-expanded={open} onClick={()=>setOpen(x=>!x)}>{open?t.hide:t.show}</button></div>
 <div hidden={!open} className="film-project-library-body">
 <div className="film-project-library-filters"><label>{t.search}<input type="search" data-project-library-search="true" value={query} onChange={e=>setQuery(e.target.value)}/></label><label>{t.format}<select data-project-library-format="true" value={format} onChange={e=>setFormat(PROJECT_FORMATS.find(v=>v===e.target.value)??"all")}><option value="all">{t.all}</option>{PROJECT_FORMATS.map((v,i)=><option key={v} value={v}>{t.formats[i]}</option>)}</select></label><label>{t.phase}<select data-project-library-phase="true" value={phase} onChange={e=>setPhase(PROJECT_PHASES.find(v=>v===e.target.value)??"all")}><option value="all">{t.all}</option>{PROJECT_PHASES.map((v,i)=><option key={v} value={v}>{t.phases[i]}</option>)}</select></label></div>
 <p role="status">{rows.length}/{projects.length} · {t.matches}</p>
 {!rows.length&&<p>{t.empty}</p>}
 <div className="film-project-library-grid">{rows.map(row=><article key={row.id} className="film-project-library-card" data-project-card={row.id} data-active={row.id===selectedId}>
 <div className="film-project-cover" data-format={row.format}><svg viewBox="0 0 120 160" aria-hidden="true" focusable="false"><rect x="8" y="8" width="104" height="144" rx="2" fill="none" stroke="currentColor" strokeWidth=".7" opacity=".45"/><path d="M8 108L112 24M8 132L112 48" fill="none" stroke="currentColor" strokeWidth="2" opacity=".15"/><circle cx="93" cy="36" r="21" fill="currentColor" opacity=".1"/></svg><small>{t.formats[PROJECT_FORMATS.indexOf(row.format)]}</small><strong>{row.title||t.untitled+" "+(row.index+1)}</strong></div>
 <p className="film-project-card-phase">{t.phases[PROJECT_PHASES.indexOf(row.phase)]}</p><label>{t.tasks}: {row.completed}/{row.total}<progress value={row.completed} max={row.total}/></label><small>{row.milestones}/{row.milestoneTotal} · {t.milestones}</small><small>{row.scenes} · {t.scenes} / {row.shots} · {t.shots}</small><small>{row.scheduled}/{row.scenes} · {t.scheduled}</small>
 <button type="button" className="filmverket-secondary-action" data-open-project-card={row.id} aria-current={row.id===selectedId?"true":undefined} onClick={()=>{onOpen(row.id);setOpen(false);}}>{row.id===selectedId?t.selected:t.open}</button></article>)}</div>
 </div></section>;
}
