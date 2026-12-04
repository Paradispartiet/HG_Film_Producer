import {useMemo} from "react";
import type {FilmWorkLanguage} from "../../core/filmWorkLanguage";
import type {ReviewRow} from "../../core/filmAcademyReview";
import type {FilmProject} from "../../core/filmPersonalProjects";
import type {FilmNotes} from "../../core/filmWorkshopStudy";
import type {StudyJournal} from "../../core/filmAcademyJournal";
import {buildLearningReport} from "../../core/filmAcademyReport";
import {GOAL_TARGETS,resolveLearningGoals,updateLearningGoal,type LearningGoals} from "../../core/filmAcademyGoals";
const copy={
 nb:{title:"Mine læringsmål",intro:"Velg langsiktige mål i ditt eget tempo.",workshops:"Gjennomførte verksteder",exercises:"Besvarte oppgaver",decades:"Utforskede filmtiår",projects:"Avsluttede filmprosjekter",target:"Mål",none:"Ingen mål",done:"Mål nådd",remaining:"Gjenstår",unavailable:"Målet overstiger dagens tilgjengelige katalog.",failed:"Kun lagret i denne økten.",notice:"Målene følger din nåværende fremdrift på denne enheten. De er uavhengige av ukeplanen og er ikke karakterer."},
 en:{title:"My learning goals",intro:"Choose long-term goals at your own pace.",workshops:"Completed workshops",exercises:"Answered exercises",decades:"Explored film decades",projects:"Finished film projects",target:"Target",none:"No target",done:"Goal reached",remaining:"Remaining",unavailable:"Target exceeds the current catalogue.",failed:"Saved for this session only.",notice:"Goals follow current activity on this device. They are independent of the weekly plan, not grades."},
 fr:{title:"Mes objectifs d’apprentissage",intro:"Choisissez des objectifs à long terme à votre rythme.",workshops:"Ateliers terminés",exercises:"Exercices répondus",decades:"Décennies explorées",projects:"Projets de film terminés",target:"Objectif",none:"Sans objectif",done:"Objectif atteint",remaining:"Restant",unavailable:"Objectif supérieur au catalogue actuel.",failed:"Conservé pour cette session seulement.",notice:"Objectifs liés à votre activité actuelle sur cet appareil, indépendants du plan hebdomadaire et sans notes."},
 pt:{title:"Os meus objetivos de aprendizagem",intro:"Escolha objetivos de longo prazo ao seu ritmo.",workshops:"Oficinas concluídas",exercises:"Exercícios respondidos",decades:"Décadas exploradas",projects:"Projetos de cinema concluídos",target:"Objetivo",none:"Sem objetivo",done:"Objetivo atingido",remaining:"Restam",unavailable:"Objetivo superior ao catálogo atual.",failed:"Guardado apenas nesta sessão.",notice:"Os objetivos seguem a atividade atual neste dispositivo, independentemente do plano semanal e sem classificações."}
} satisfies Record<FilmWorkLanguage,Record<string,string>>;
export function FilmAcademyGoals({language,rows,notes,journal,projects,goals,onChange,failed}:{readonly language:FilmWorkLanguage;readonly rows:readonly ReviewRow[];readonly notes:FilmNotes;readonly journal:StudyJournal;readonly projects:readonly FilmProject[];readonly goals:LearningGoals;readonly onChange:(goals:LearningGoals)=>void;readonly failed:boolean}){
 const t=copy[language],report=useMemo(()=>buildLearningReport(rows,notes,journal,projects),[rows,notes,journal,projects]),items=resolveLearningGoals(goals,report);
 return <section className="film-workshop-progress film-academy-goals"><h3>{t.title}</h3><p>{t.intro}</p>
 <div className="film-academy-journey-grid">{items.map(item=><article key={item.kind}><h4>{t[item.kind]}</h4><label>{t.target}<select value={item.target} onChange={e=>onChange(updateLearningGoal(goals,item.kind,Number(e.target.value)))}><option value={0}>{t.none}</option>{GOAL_TARGETS[item.kind].map(n=><option key={n} value={n}>{n}</option>)}</select></label>
 <strong>{item.target?item.current+"/"+item.target:item.current}</strong>{item.target>0&&<><progress value={Math.min(item.current,item.target)} max={item.target} aria-label={t[item.kind]}/><small>{item.done?t.done:t.remaining+": "+item.remaining}</small>{!item.available&&<small>{t.unavailable}</small>}</>}</article>)}</div>
 {failed&&<p role="alert">{t.failed}</p>}<p className="film-workshop-notice">{t.notice}</p></section>;
}
