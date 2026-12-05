import {useMemo,useState} from "react";
import type {FilmWorkLanguage} from "../../core/filmWorkLanguage";
import type {StudyPlanRow} from "../../core/filmAcademyStudyPlan";
import type {StudyJournal} from "../../core/filmAcademyJournal";
import type {FilmNotes} from "../../core/filmWorkshopStudy";
import type {FilmProject} from "../../core/filmPersonalProjects";
import {TIMELINE_FILTERS,buildHistoryTimeline,filterHistoryTimeline,type TimelineFilter} from "../../core/filmAcademyTimeline";
const copy={
 nb:{title:"Min filmhistoriske tidslinje",intro:"Følg filmene du har arbeidet med, sortert etter utgivelsesår.",all:"All aktivitet",active:"Påbegynt",completed:"Gjennomført",archived:"Arkivert",noted:"Med notater",project:"Prosjektreferanse",allDecades:"Alle tiår",decades:"Velg tiår",progress:"Utforskede verksteder",open:"Åpne verksted",empty:"Ingen aktivitet med disse filtrene.",more:"Vis flere",missing:"Referanser uten tilgjengelig verksted",notice:"Årstallene er filmenes utgivelsesår, ikke datoene du arbeidet med dem. Tidslinjen viser ikke seerhistorikk."},
 en:{title:"My film-history timeline",intro:"Follow the films you have worked on, ordered by release year.",all:"All activity",active:"In progress",completed:"Completed",archived:"Archived",noted:"With notes",project:"Project reference",allDecades:"All decades",decades:"Select decade",progress:"Explored workshops",open:"Open workshop",empty:"No activity matches these filters.",more:"Show more",missing:"References without an available workshop",notice:"Years are film release years, not activity dates. This is not viewing history."},
 fr:{title:"Ma frise de l’histoire du cinéma",intro:"Suivez les films étudiés par année de sortie.",all:"Toute l’activité",active:"En cours",completed:"Terminé",archived:"Archivé",noted:"Avec notes",project:"Référence de projet",allDecades:"Toutes les décennies",decades:"Choisir une décennie",progress:"Ateliers explorés",open:"Ouvrir l’atelier",empty:"Aucune activité pour ces filtres.",more:"Afficher plus",missing:"Références sans atelier disponible",notice:"Les années correspondent aux sorties des films, non aux dates d’activité. Ce n’est pas un historique de visionnage."},
 pt:{title:"A minha cronologia do cinema",intro:"Acompanhe os filmes estudados por ano de estreia.",all:"Toda a atividade",active:"Em curso",completed:"Concluído",archived:"Arquivado",noted:"Com notas",project:"Referência de projeto",allDecades:"Todas as décadas",decades:"Selecionar década",progress:"Oficinas exploradas",open:"Abrir oficina",empty:"Sem atividade para estes filtros.",more:"Mostrar mais",missing:"Referências sem oficina disponível",notice:"Os anos são os de estreia dos filmes, não as datas de atividade. Não é um histórico de visionamento."}
} satisfies Record<FilmWorkLanguage,Record<string,string>>;
export function FilmAcademyTimeline({language,rows,notes,journal,projects,onOpen}:{readonly language:FilmWorkLanguage;readonly rows:readonly StudyPlanRow[];readonly notes:FilmNotes;readonly journal:StudyJournal;readonly projects:readonly FilmProject[];readonly onOpen:(id:string)=>void}){
 const t=copy[language],timeline=useMemo(()=>buildHistoryTimeline(rows,notes,journal,projects),[rows,notes,journal,projects]);
 const [decade,setDecade]=useState<number|"all">("all"),[filter,setFilter]=useState<TimelineFilter>("all"),[limit,setLimit]=useState(16);
 const films=useMemo(()=>filterHistoryTimeline(timeline,decade,filter),[timeline,decade,filter]);
 return <section className="film-workshop-progress film-academy-timeline"><h3>{t.title}</h3><p>{t.intro}</p>
 <label>{t.decades}<select value={decade} onChange={e=>{setDecade(e.target.value==="all"?"all":Number(e.target.value));setLimit(16);}}><option value="all">{t.allDecades}</option>{timeline.decades.map(d=><option key={d.decade} value={d.decade}>{d.decade}–{d.decade+9} · {d.active}/{d.available}</option>)}</select></label>
 <div className="film-guide-filters" role="group" aria-label={t.title}>{TIMELINE_FILTERS.map(f=><button key={f} type="button" aria-pressed={filter===f} onClick={()=>{setFilter(f);setLimit(16);}}>{t[f]}</button>)}</div>
 <p role="status">{films.length}</p>
 {films.length?<ol className="film-academy-timeline-list">{films.slice(0,limit).map(f=><li key={f.workshopId}><strong>{f.year} · {f.title}</strong><span>{f.answered}/{f.total}</span><small>{[f.status==="started"?t.active:f.status==="completed"?t.completed:"",f.archived?t.archived:"",f.noted?t.noted:"",f.linked?t.project:""].filter(Boolean).join(" · ")}</small><button type="button" className="filmverket-secondary-action" onClick={()=>onOpen(f.id)}>{t.open}</button></li>)}</ol>:<p>{t.empty}</p>}
 {limit<films.length&&<button type="button" className="filmverket-secondary-action" onClick={()=>setLimit(n=>n+16)}>{t.more}</button>}
 {timeline.missing>0&&<p>{t.missing}: {timeline.missing}</p>}<p className="film-workshop-notice">{t.notice}</p></section>;
}
