import {useState} from "react";
import type {FilmWorkLanguage} from "../../core/filmWorkLanguage";
import type {FilmProject} from "../../core/filmPersonalProjects";
import {PROJECT_CREDITS_LIMIT,PROJECT_PITCH_LIMIT,presentationText,type ProjectPresentation} from "../../core/filmProjectPresentation";
import {downloadLocalBlob} from "./filmPosterDownload";
const copy={
  "nb": {
    "title": "Rulletekst og presentasjon",
    "pitch": "Pitch / kort presentasjon",
    "credits": "Rulletekst – rolle og navn, én linje per oppføring",
    "download": "Last ned presentasjon og rulletekst",
    "local": "Eksporteres bare når du trykker på knappen. Bruk kun navn du har tillatelse til å dele.",
    "failed": "Kunne ikke eksportere."
  },
  "en": {
    "title": "Credits and presentation",
    "pitch": "Pitch / short presentation",
    "credits": "Credits – role and name, one entry per line",
    "download": "Download presentation and credits",
    "local": "Exported only when you press the button. Use names you have permission to share.",
    "failed": "Export failed."
  },
  "fr": {
    "title": "Générique et présentation",
    "pitch": "Pitch / courte présentation",
    "credits": "Générique – rôle et nom, une entrée par ligne",
    "download": "Télécharger présentation et générique",
    "local": "Export uniquement sur demande. Utilisez des noms que vous êtes autorisé à partager.",
    "failed": "Échec de l’export."
  },
  "pt": {
    "title": "Créditos e apresentação",
    "pitch": "Pitch / apresentação breve",
    "credits": "Créditos – função e nome, uma entrada por linha",
    "download": "Descarregar apresentação e créditos",
    "local": "Exportação apenas ao premir o botão. Use nomes que tem autorização para partilhar.",
    "failed": "Falha na exportação."
  }
} as const;
export function FilmProjectPresentation({project,language,title,formatLabel,onChange}:{readonly project:FilmProject;readonly language:FilmWorkLanguage;readonly title:string;readonly formatLabel:string;readonly onChange:(value:ProjectPresentation)=>void}){
 const t=copy[language],value=project.presentation??{pitch:"",credits:""},[failed,setFailed]=useState(false);
 function download(){try{downloadLocalBlob(new Blob([presentationText(title,formatLabel,value,t)],{type:"text/plain;charset=utf-8"}),"filmwork-presentation-"+project.id+".txt");setFailed(false);}catch{setFailed(true);}}
 return <section className="film-capstone film-project-presentation"><h4>{t.title}</h4>
 <label>{t.pitch}<textarea data-project-pitch="true" maxLength={PROJECT_PITCH_LIMIT} value={value.pitch} onChange={e=>onChange({...value,pitch:e.target.value})}/></label>
 <label>{t.credits}<textarea data-project-credits="true" maxLength={PROJECT_CREDITS_LIMIT} value={value.credits} onChange={e=>onChange({...value,credits:e.target.value})}/></label>
 <button type="button" data-download-presentation="true" className="filmverket-secondary-action" onClick={download}>{t.download}</button><p>{t.local}</p>{failed&&<p role="alert">{t.failed}</p>}</section>;
}
