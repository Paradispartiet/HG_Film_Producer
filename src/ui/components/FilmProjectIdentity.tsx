import type {FilmWorkLanguage} from "../../core/filmWorkLanguage";
import type {FilmProject} from "../../core/filmPersonalProjects";
import {PROJECT_TITLE_LIMIT,PROJECT_DESCRIPTION_LIMIT,exportProjectIdentity,type ProjectIdentity} from "../../core/filmProjectIdentity";
export const projectIdentityCopy={
  "nb": {
    "title": "Prosjektidentitet",
    "name": "Arbeidstittel",
    "description": "Kreativ prosjektbeskrivelse",
    "hint": "Beskriv filmens idé, tematikk, målgruppe og ønskede uttrykk.",
    "local": "Tekstene lagres lokalt. Prosjektbeskrivelse og arbeidstittel inkluderes bare i eksport når du velger det.",
    "include": "Inkluder arbeidstittel og privat prosjektbeskrivelse i eksporten"
  },
  "en": {
    "title": "Project identity",
    "name": "Working title",
    "description": "Creative project description",
    "hint": "Describe the idea, themes, audience and intended expression.",
    "local": "Text stays on this device. The working title and description are included in exports only when you choose to include them.",
    "include": "Include working title and private project description in export"
  },
  "fr": {
    "title": "Identité du projet",
    "name": "Titre de travail",
    "description": "Présentation créative du projet",
    "hint": "Décrivez l’idée, les thèmes, le public et l’expression souhaitée.",
    "local": "Les textes restent sur cet appareil. Le titre et la présentation ne sont exportés que sur votre choix.",
    "include": "Inclure le titre et la présentation privée dans l’export"
  },
  "pt": {
    "title": "Identidade do projeto",
    "name": "Título provisório",
    "description": "Descrição criativa do projeto",
    "hint": "Descreva a ideia, os temas, o público e a expressão pretendida.",
    "local": "Os textos ficam neste dispositivo. O título e a descrição só são exportados se escolher incluí-los.",
    "include": "Incluir título e descrição privada na exportação"
  }
} as const;
export function projectIdentityExportLines(project:FilmProject,language:FilmWorkLanguage,include:boolean):string[]{
 const identity=exportProjectIdentity(project,include),t=projectIdentityCopy[language];
 return identity?["",t.name+": "+identity.title,t.description+": "+identity.description]:[];
}
export function FilmProjectIdentity({project,language,onChange}:{readonly project:FilmProject;readonly language:FilmWorkLanguage;readonly onChange:(identity:ProjectIdentity)=>void}){
 const t=projectIdentityCopy[language],identity=project.identity??{title:"",description:""};
 return <section className="film-capstone film-project-identity">
 <h4>{t.title}</h4>
 <label>{t.name}<input type="text" data-project-title="true" maxLength={PROJECT_TITLE_LIMIT} value={identity.title} onChange={e=>onChange({...identity,title:e.target.value})}/></label>
 <label>{t.description}<textarea data-project-description="true" maxLength={PROJECT_DESCRIPTION_LIMIT} value={identity.description} onChange={e=>onChange({...identity,description:e.target.value})}/></label>
 <p>{t.hint}</p><p className="film-workshop-notice">{t.local}</p>
 </section>;
}
