import {useMemo} from "react";
import type {FilmWorkLanguage} from "../../core/filmWorkLanguage";
import type {StudyPlanRow} from "../../core/filmAcademyStudyPlan";
import type {StudyJournal} from "../../core/filmAcademyJournal";
import type {WorkshopArea} from "../../core/filmWorkshopLearning";
import {buildCompetenceMap} from "../../core/filmAcademyCompetence";
const copy={
 nb:{title:"Mitt kompetansekart",intro:"Se hvor du har øvd, og finn neste fagoppgave.",answered:"Besvarte fagoppgaver",completed:"Verksteder med alle fagoppgaver besvart",started:"Påbegynt i faget",archived:"Tidligere arkivert",next:"Fortsett med",empty:"Ingen fagoppgaver tilgjengelig",done:"Alle tilgjengelige fagoppgaver er besvart",browse:"Se fagets verksteder",notice:"Kartet viser egen øving, ikke karakterer eller målt kompetanse. Arkivert fremdrift er separat."},
 en:{title:"My craft progress map",intro:"See where you have practised and find your next craft exercise.",answered:"Craft exercises answered",completed:"Workshops with all craft exercises answered",started:"In progress in this craft",archived:"Previously archived",next:"Continue with",empty:"No craft exercises available",done:"All available craft exercises answered",browse:"Browse craft workshops",notice:"This map shows practice, not grades or assessed competence. Archived progress is separate."},
 fr:{title:"Ma carte de progression",intro:"Visualisez votre pratique et trouvez votre prochain exercice.",answered:"Exercices du domaine répondus",completed:"Ateliers avec tous les exercices du domaine répondus",started:"En cours dans ce domaine",archived:"Archivés précédemment",next:"Continuer avec",empty:"Aucun exercice disponible",done:"Tous les exercices disponibles sont répondus",browse:"Voir les ateliers du domaine",notice:"Cette carte montre la pratique, pas des notes ni des compétences évaluées. Les archives sont séparées."},
 pt:{title:"O meu mapa de progresso",intro:"Veja a sua prática e encontre o próximo exercício.",answered:"Exercícios da área respondidos",completed:"Oficinas com todos os exercícios da área respondidos",started:"Em curso nesta área",archived:"Arquivadas anteriormente",next:"Continuar com",empty:"Sem exercícios disponíveis",done:"Todos os exercícios disponíveis foram respondidos",browse:"Ver oficinas da área",notice:"O mapa mostra a prática, não classificações nem competências avaliadas. O progresso arquivado é separado."}
} satisfies Record<FilmWorkLanguage,Record<string,string>>;
export function FilmAcademyCompetence({language,rows,journal,areaLabel,onOpen,onBrowse}:{readonly language:FilmWorkLanguage;readonly rows:readonly StudyPlanRow[];readonly journal:StudyJournal;readonly areaLabel:(area:WorkshopArea)=>string;readonly onOpen:(id:string)=>void;readonly onBrowse:(area:WorkshopArea)=>void}){
 const t=copy[language],map=useMemo(()=>buildCompetenceMap(rows,journal),[rows,journal]);
 return <section className="film-workshop-progress film-academy-competence"><h3>{t.title}</h3><p>{t.intro}</p>
 <div className="film-academy-journey-grid">{map.map(c=><article key={c.area}>
 <h4>{areaLabel(c.area)}</h4>
 {c.total>0?<><progress value={c.answered} max={c.total} aria-label={areaLabel(c.area)+" · "+t.answered}/><strong>{c.answered}/{c.total} · {Math.round(c.answered/c.total*100)}%</strong><small>{t.answered}</small><span>{c.completed}/{c.available} · {t.completed}</span><span>{c.started} · {t.started}</span></>:<p>{t.empty}</p>}
 <span>{c.archived} · {t.archived}</span>
 {c.next?<button type="button" className="filmverket-primary-action" onClick={()=>onOpen(c.next!.id)}>{t.next}: {c.next.title} ({c.next.year})</button>:c.total>0?<p>{t.done}</p>:null}
 <button type="button" className="filmverket-secondary-action" disabled={!c.available} onClick={()=>onBrowse(c.area)}>{t.browse}</button>
 </article>)}</div><p className="film-workshop-notice">{t.notice}</p></section>;
}
