import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
const copy = {
 nb:{title:"Fra film til filmhåndverk",intro:"Sett filmen i historisk sammenheng, studer teknikkene og prøv produksjonsvalgene selv.",history:"Les filmhistorie",school:"Lær i filmskolen",workshop:"Åpne filmens verksted"},
 en:{title:"From film to filmmaking",intro:"Explore the historical context, study the craft and try production choices yourself.",history:"Read film history",school:"Learn in film school",workshop:"Open this film’s workshop"},
 fr:{title:"Du film à la pratique",intro:"Explorez le contexte historique, étudiez les techniques et exercez-vous aux choix de production.",history:"Lire l’histoire du cinéma",school:"Étudier à l’école de cinéma",workshop:"Ouvrir l’atelier de ce film"},
 pt:{title:"Do filme à realização",intro:"Explore o contexto histórico, estude as técnicas e experimente escolhas de produção.",history:"Ler a história do cinema",school:"Aprender na escola de cinema",workshop:"Abrir a oficina deste filme"},
} satisfies Record<FilmWorkLanguage,Record<string,string>>;

export function FilmLearningBridge({language,onHistory,onSchool,onWorkshop}:{
 readonly language: FilmWorkLanguage;
 readonly onHistory:()=>void;
 readonly onSchool:()=>void;
 readonly onWorkshop?:()=>void;
}){
 const t=copy[language];
 return <section className="film-learning-section film-learning-bridge">
  <div><span className="filmverket-card-kicker">FilmWork 4.7</span><h3>{t.title}</h3><p>{t.intro}</p></div>
  <div className="film-learning-bridge-actions" style={{display:"flex",flexWrap:"wrap",gap:"0.65rem"}}>
   <button type="button" className="filmverket-secondary-action" data-learning-destination="history" onClick={onHistory}>{t.history}</button>
   <button type="button" className="filmverket-secondary-action" data-learning-destination="school" onClick={onSchool}>{t.school}</button>
   {onWorkshop && <button type="button" className="filmverket-primary-action" data-learning-destination="workshop" onClick={onWorkshop}>{t.workshop}</button>}
  </div>
 </section>;
}
