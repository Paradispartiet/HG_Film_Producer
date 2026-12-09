import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import { useEffect,useId,useState } from "react";
import { ACADEMY_GROUPS,academyGroupFor,type AcademyGroup,type AcademyView,type buildAcademySummary } from "../../core/filmAcademy";
export const ACADEMY_TITLE = {nb:"Filmakademiet",en:"Film Academy",fr:"Académie du cinéma",pt:"Academia de cinema"} as const;
const copy={
 nb:{intro:"Les filmhistorie, lær filmhåndverket, øv på produksjonsvalg og bruk det du lærer i egne prosjekter.",overview:"Oversikt",workshops:"Verksteder",portfolio:"Min portefølje",learning:"Læringsstier og fagkart",study:"Notater og sammenligning",studio:"Mitt filmstudio",library:"Mitt filmbibliotek",calendar:"Min filmkalender",reviewRoom:"Fordypningsrom",report:"Læringsrapport",timeline:"Min filmhistorie",goals:"Mine læringsmål",history:"Filmhistorieboken",school:"Filmskolen",answered:"Besvarte oppgaver",completed:"Gjennomførte verksteder",started:"Påbegynte",review:"Valg til fordypning",notes:"Filmer med notater",resume:"Fortsett å lære",discover:"Utforsk neste verksted",local:"Fremdrift på denne enheten, ikke en kompetansevurdering eller formell utdanning."},
 en:{intro:"Read film history, learn the craft, practise production choices and apply what you learn to your own projects.",overview:"Overview",workshops:"Workshops",portfolio:"My portfolio",learning:"Learning paths and craft map",study:"Notes and comparison",studio:"My film studio",library:"My film library",calendar:"My film calendar",reviewRoom:"Review room",report:"Learning report",timeline:"My film history",goals:"My learning goals",history:"Film history book",school:"Film school",answered:"Answered exercises",completed:"Completed workshops",started:"In progress",review:"Choices for further study",notes:"Films with notes",resume:"Resume learning",discover:"Explore next workshop",local:"Progress on this device, not a competence assessment or formal qualification."},
 fr:{intro:"Lisez l’histoire du cinéma, étudiez les métiers, exercez-vous aux choix de production et appliquez vos acquis à vos projets.",overview:"Vue d’ensemble",workshops:"Ateliers",portfolio:"Mon portfolio",learning:"Parcours et carte des domaines",study:"Notes et comparaison",studio:"Mon studio",library:"Ma filmothèque",calendar:"Mon calendrier cinéma",reviewRoom:"Espace d’approfondissement",report:"Bilan d’apprentissage",timeline:"Mon histoire du cinéma",goals:"Mes objectifs",history:"Livre d’histoire du cinéma",school:"École de cinéma",answered:"Exercices répondus",completed:"Ateliers terminés",started:"En cours",review:"Choix à approfondir",notes:"Films avec notes",resume:"Reprendre",discover:"Découvrir un atelier",local:"Progression sur cet appareil, sans évaluation des compétences ni diplôme."},
 pt:{intro:"Leia a história do cinema, aprenda as técnicas, pratique escolhas de produção e aplique o que aprende aos seus projetos.",overview:"Visão geral",workshops:"Oficinas",portfolio:"O meu portefólio",learning:"Percursos e mapa de áreas",study:"Notas e comparação",studio:"O meu estúdio",library:"A minha filmoteca",calendar:"O meu calendário de cinema",reviewRoom:"Espaço de aprofundamento",report:"Relatório de aprendizagem",timeline:"A minha história do cinema",goals:"Os meus objetivos",history:"Livro de história do cinema",school:"Escola de cinema",answered:"Exercícios respondidos",completed:"Oficinas concluídas",started:"Em curso",review:"Escolhas a aprofundar",notes:"Filmes com notas",resume:"Retomar aprendizagem",discover:"Explorar próxima oficina",local:"Progresso neste dispositivo, sem avaliação de competências nem qualificação formal."},
} satisfies Record<FilmWorkLanguage,Record<string,string>>;
const groupCopy={
 nb:{history:"Filmhistorie",school:"Filmskolen",workshops:"Filmverksteder",studio:"Mitt filmstudio",library:"Mitt filmbibliotek",development:"Min utvikling",current:"Valgt visning"},
 en:{history:"Film history",school:"Film school",workshops:"Film workshops",studio:"My film studio",library:"My film library",development:"My development",current:"Current view"},
 fr:{history:"Histoire du cinéma",school:"École de cinéma",workshops:"Ateliers de cinéma",studio:"Mon studio",library:"Ma filmothèque",development:"Ma progression",current:"Vue actuelle"},
 pt:{history:"História do cinema",school:"Escola de cinema",workshops:"Oficinas de cinema",studio:"O meu estúdio",library:"A minha filmoteca",development:"O meu progresso",current:"Vista atual"},
} satisfies Record<FilmWorkLanguage,Record<AcademyGroup|"current",string>>;
export function FilmAcademyDashboard({language,view,onView,summary,next,onOpen,history,school}:{readonly language:FilmWorkLanguage;readonly view:AcademyView;readonly onView:(v:AcademyView)=>void;readonly summary:ReturnType<typeof buildAcademySummary>;readonly next?:{readonly id:string;readonly title:string;readonly started:boolean}|undefined;readonly onOpen:(id:string)=>void;readonly history?:()=>void;readonly school?:()=>void}){
 const ui=copy[language],groups=groupCopy[language];
 const activeGroup=academyGroupFor(view);
 const [openGroup,setOpenGroup]=useState<AcademyGroup|null>(activeGroup);
 const navigationId=useId();
 useEffect(()=>setOpenGroup(activeGroup),[view,activeGroup]);
 const viewLabel=(v:AcademyView)=>v==="review"?ui.reviewRoom:ui[v];
 const destination=(v:AcademyView)=><button type="button" key={v} data-academy-view={v} aria-pressed={view===v} className="filmverket-secondary-action" onClick={()=>{onView(v);if(v==="overview")setOpenGroup(null);}}>{viewLabel(v)}</button>;
 return <section className="film-workshop-progress film-academy-dashboard" aria-label={ACADEMY_TITLE[language]}>
  <span className="filmverket-kicker">FilmWork 5.1</span><h2>{ACADEMY_TITLE[language]}</h2><p>{ui.intro}</p>
  <div className="film-academy-metrics">
    <div><strong>{summary.answered}/{summary.total}</strong><small>{ui.answered}</small></div>
    <div><strong>{summary.completed}/{summary.workshops}</strong><small>{ui.completed}</small></div>
    <div><strong>{summary.started}</strong><small>{ui.started}</small></div>
    <div><strong>{summary.review}</strong><small>{ui.review}</small></div>
    <div><strong>{summary.noted}</strong><small>{ui.notes}</small></div>
  </div>
  <progress value={summary.answered} max={Math.max(1,summary.total)} aria-label={ui.answered}/>
  <p className="film-workshop-notice">{ui.local}</p>
  {next&&<button type="button" className="filmverket-primary-action" onClick={()=>onOpen(next.id)}>{next.started?ui.resume:ui.discover} · {next.title}</button>}
  <nav className="film-academy-navigation" aria-label={ACADEMY_TITLE[language]}>
    <div className="film-academy-nav-home">{destination("overview")}<p className="film-academy-current" role="status">{groups.current}: <strong>{viewLabel(view)}</strong></p></div>
    <div className="film-academy-nav-groups">
      {ACADEMY_GROUPS.map(group=><button type="button" className="filmverket-secondary-action film-academy-group-button" key={group.id} data-academy-group={group.id} data-active={activeGroup===group.id} aria-expanded={openGroup===group.id} aria-controls={navigationId+"-"+group.id} onClick={()=>setOpenGroup(previous=>previous===group.id?null:group.id)}>{groups[group.id]}<span aria-hidden="true">{openGroup===group.id?"−":"+"}</span></button>)}
    </div>
    {ACADEMY_GROUPS.map(group=><div key={group.id} id={navigationId+"-"+group.id} className="film-academy-nav-destinations" hidden={openGroup!==group.id}>
      {group.id==="history"&&history&&<button type="button" className="filmverket-secondary-action" data-academy-external="history" onClick={history}>{ui.history} →</button>}
      {group.id==="school"&&school&&<button type="button" className="filmverket-secondary-action" data-academy-external="school" onClick={school}>{ui.school} →</button>}
      {group.views.map(destination)}
    </div>)}
  </nav>
 </section>;
}
