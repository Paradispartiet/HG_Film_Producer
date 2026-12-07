import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import { ACADEMY_VIEWS,type AcademyView,type buildAcademySummary } from "../../core/filmAcademy";
export const ACADEMY_TITLE = {nb:"Filmakademiet",en:"Film Academy",fr:"Académie du cinéma",pt:"Academia de cinema"} as const;
const copy={
 nb:{intro:"Les filmhistorie, lær filmhåndverket, øv på produksjonsvalg og bruk det du lærer i egne prosjekter.",overview:"Oversikt",workshops:"Verksteder",portfolio:"Min portefølje",learning:"Læringsstier og fagkart",study:"Notater og sammenligning",studio:"Mitt filmstudio",library:"Mitt filmbibliotek",calendar:"Min filmkalender",reviewRoom:"Fordypningsrom",report:"Læringsrapport",timeline:"Min filmhistorie",goals:"Mine læringsmål",history:"Filmhistorieboken",school:"Filmskolen",answered:"Besvarte oppgaver",completed:"Gjennomførte verksteder",started:"Påbegynte",review:"Valg til fordypning",notes:"Filmer med notater",resume:"Fortsett å lære",discover:"Utforsk neste verksted",local:"Fremdrift på denne enheten, ikke en kompetansevurdering eller formell utdanning."},
 en:{intro:"Read film history, learn the craft, practise production choices and apply what you learn to your own projects.",overview:"Overview",workshops:"Workshops",portfolio:"My portfolio",learning:"Learning paths and craft map",study:"Notes and comparison",studio:"My film studio",library:"My film library",calendar:"My film calendar",reviewRoom:"Review room",report:"Learning report",timeline:"My film history",goals:"My learning goals",history:"Film history book",school:"Film school",answered:"Answered exercises",completed:"Completed workshops",started:"In progress",review:"Choices for further study",notes:"Films with notes",resume:"Resume learning",discover:"Explore next workshop",local:"Progress on this device, not a competence assessment or formal qualification."},
 fr:{intro:"Lisez l’histoire du cinéma, étudiez les métiers, exercez-vous aux choix de production et appliquez vos acquis à vos projets.",overview:"Vue d’ensemble",workshops:"Ateliers",portfolio:"Mon portfolio",learning:"Parcours et carte des domaines",study:"Notes et comparaison",studio:"Mon studio",library:"Ma filmothèque",calendar:"Mon calendrier cinéma",reviewRoom:"Espace d’approfondissement",report:"Bilan d’apprentissage",timeline:"Mon histoire du cinéma",goals:"Mes objectifs",history:"Livre d’histoire du cinéma",school:"École de cinéma",answered:"Exercices répondus",completed:"Ateliers terminés",started:"En cours",review:"Choix à approfondir",notes:"Films avec notes",resume:"Reprendre",discover:"Découvrir un atelier",local:"Progression sur cet appareil, sans évaluation des compétences ni diplôme."},
 pt:{intro:"Leia a história do cinema, aprenda as técnicas, pratique escolhas de produção e aplique o que aprende aos seus projetos.",overview:"Visão geral",workshops:"Oficinas",portfolio:"O meu portefólio",learning:"Percursos e mapa de áreas",study:"Notas e comparação",studio:"O meu estúdio",library:"A minha filmoteca",calendar:"O meu calendário de cinema",reviewRoom:"Espaço de aprofundamento",report:"Relatório de aprendizagem",timeline:"A minha história do cinema",goals:"Os meus objetivos",history:"Livro de história do cinema",school:"Escola de cinema",answered:"Exercícios respondidos",completed:"Oficinas concluídas",started:"Em curso",review:"Escolhas a aprofundar",notes:"Filmes com notas",resume:"Retomar aprendizagem",discover:"Explorar próxima oficina",local:"Progresso neste dispositivo, sem avaliação de competências nem qualificação formal."},
} satisfies Record<FilmWorkLanguage,Record<string,string>>;
export function FilmAcademyDashboard({language,view,onView,summary,next,onOpen,history,school}:{readonly language:FilmWorkLanguage;readonly view:AcademyView;readonly onView:(v:AcademyView)=>void;readonly summary:ReturnType<typeof buildAcademySummary>;readonly next?:{readonly id:string;readonly title:string;readonly started:boolean}|undefined;readonly onOpen:(id:string)=>void;readonly history?:()=>void;readonly school?:()=>void}){
 const ui=copy[language];
 return <section className="film-workshop-progress film-academy-dashboard" aria-label={ACADEMY_TITLE[language]}>
  <span className="filmverket-kicker">FilmWork 4.5</span><h2>{ACADEMY_TITLE[language]}</h2><p>{ui.intro}</p>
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
  <div className="film-academy-navigation" role="group" aria-label={ACADEMY_TITLE[language]}>{ACADEMY_VIEWS.map(v=><button type="button" key={v} aria-pressed={view===v} className="filmverket-secondary-action" onClick={()=>onView(v)}>{v==="review"?ui.reviewRoom:ui[v]}</button>)}
  {history&&<button type="button" className="filmverket-secondary-action" onClick={history}>{ui.history} →</button>}
  {school&&<button type="button" className="filmverket-secondary-action" onClick={school}>{ui.school} →</button>}</div>
 </section>;
}
