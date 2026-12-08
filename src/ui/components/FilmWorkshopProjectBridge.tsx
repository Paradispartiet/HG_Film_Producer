import { useState } from "react";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import {projectDisplayTitle} from "../../core/filmProjectIdentity";
import { attachWorkshopReference, MAX_REFERENCES, type FilmProject } from "../../core/filmPersonalProjects";

const copy = {
 nb:{title:"Bruk det du har lært i din egen film",intro:"Legg filmen til som inspirasjon i et eget prosjekt. Verkstedsvar og refleksjoner beholdes i porteføljen.",project:"Velg prosjekt",attach:"Overfør til mitt filmstudio",studio:"Åpne mitt filmstudio",empty:"Opprett et prosjekt i filmstudioet først.",linked:"Allerede lagt til",full:"Fullt",short:"Kortfilm",feature:"Spillefilm",documentary:"Dokumentar",animation:"Animasjon"},
 en:{title:"Use what you learned in your own film",intro:"Add this film as inspiration for your own project. Workshop answers and reflections remain in the portfolio.",project:"Choose project",attach:"Transfer to my film studio",studio:"Open my film studio",empty:"Create a project in the studio first.",linked:"Already added",full:"Full",short:"Short film",feature:"Feature film",documentary:"Documentary",animation:"Animation"},
 fr:{title:"Appliquez vos acquis à votre propre film",intro:"Ajoutez ce film comme référence à votre projet. Les réponses et réflexions restent dans le portfolio.",project:"Choisir un projet",attach:"Transférer vers mon studio",studio:"Ouvrir mon studio",empty:"Créez d’abord un projet dans le studio.",linked:"Déjà ajouté",full:"Complet",short:"Court métrage",feature:"Long métrage",documentary:"Documentaire",animation:"Animation"},
 pt:{title:"Aplique o que aprendeu ao seu próprio filme",intro:"Adicione este filme como inspiração para o seu projeto. As respostas e reflexões permanecem no portefólio.",project:"Escolher projeto",attach:"Transferir para o meu estúdio",studio:"Abrir o meu estúdio",empty:"Crie primeiro um projeto no estúdio.",linked:"Já adicionado",full:"Cheio",short:"Curta-metragem",feature:"Longa-metragem",documentary:"Documentário",animation:"Animação"}
} satisfies Record<FilmWorkLanguage,Record<string,string>>;

export function FilmWorkshopProjectBridge({language,projects,workshopId,onTransfer,onStudio}:{
 readonly language:FilmWorkLanguage;readonly projects:readonly FilmProject[];readonly workshopId:string;
 readonly onTransfer:(next:readonly FilmProject[],projectId:string)=>void;readonly onStudio:()=>void;
}){
 const t=copy[language];
 const [projectId,setProjectId]=useState("");
 const selected=projects.find(p=>p.id===projectId);
 const canAttach=Boolean(selected&&!selected.references.includes(workshopId)&&selected.references.length<MAX_REFERENCES);
 return <section className="film-workshop-progress film-workshop-project-bridge">
   <h3>{t.title}</h3><p>{t.intro}</p>
   {projects.length===0?<p>{t.empty}</p>:<div className="film-study-picker">
     <label>{t.project}<select data-workshop-project="true" value={projectId} onChange={e=>setProjectId(e.target.value)}>
       <option value="">{t.project}</option>
       {projects.map((p,i)=>{const linked=p.references.includes(workshopId);const full=p.references.length>=MAX_REFERENCES;return <option key={p.id} value={p.id} disabled={linked||full}>{projectDisplayTitle(p)||String(i+1)} · {t[p.format]} · {p.references.length}/{MAX_REFERENCES}{linked?" · "+t.linked:full?" · "+t.full:""}</option>;})}
     </select></label>
     <button type="button" className="filmverket-secondary-action" data-workshop-transfer="true" disabled={!canAttach} onClick={()=>{const next=attachWorkshopReference(projects,projectId,workshopId);if(next!==projects)onTransfer(next,projectId);}}>{t.attach}</button>
   </div>}
   <button type="button" className="filmverket-secondary-action" onClick={onStudio}>{t.studio}</button>
 </section>;
}
