import {useMemo,useState} from "react";
import type {FilmWorkLanguage} from "../../core/filmWorkLanguage";
import {WORKSHOP_AREAS,type WorkshopArea} from "../../core/filmWorkshopLearning";
import {buildReviewRoom,type ReviewRow,type ReviewFocus} from "../../core/filmAcademyReview";
const copy={
 nb:{title:"Mitt fordypningsrom",intro:"Gå tilbake til produksjonsvalg som skiller seg fra det kildeunderbygde alternativet. Les begrunnelsen og utforsk andre muligheter.",all:"Alle fag",choices:"Valg til fordypning",films:"Filmverksteder",open:"Åpne verksted",empty:"Ingen besvarte valg til fordypning i dette faget.",more:"Vis flere",notice:"Ikke en karakter eller vurdering av kompetanse. Du kan beholde eller endre valget ditt i verkstedet."},
 en:{title:"My review room",intro:"Revisit production choices that differ from the source-supported option. Read the reasoning and explore alternatives.",all:"All crafts",choices:"Choices for further study",films:"Workshops",open:"Open workshop",empty:"No answered choices for further study in this craft.",more:"Show more",notice:"Not a grade or skills assessment. Keep or change your choice in the workshop."},
 fr:{title:"Mon espace d’approfondissement",intro:"Revenez aux choix de production qui diffèrent de l’option étayée. Lisez les explications et explorez les alternatives.",all:"Tous les domaines",choices:"Choix à approfondir",films:"Ateliers",open:"Ouvrir l’atelier",empty:"Aucun choix répondu à approfondir dans ce domaine.",more:"Afficher plus",notice:"Ni note ni évaluation des compétences. Conservez ou modifiez votre choix dans l’atelier."},
 pt:{title:"O meu espaço de aprofundamento",intro:"Reveja escolhas de produção diferentes da opção fundamentada. Leia a justificação e explore alternativas.",all:"Todas as áreas",choices:"Escolhas a aprofundar",films:"Oficinas",open:"Abrir oficina",empty:"Sem escolhas respondidas a aprofundar nesta área.",more:"Mostrar mais",notice:"Não é uma classificação nem avaliação de competências. Mantenha ou altere a escolha na oficina."}
} satisfies Record<FilmWorkLanguage,Record<string,string>>;
export function FilmAcademyReview({language,rows,areaLabel,onOpen}:{readonly language:FilmWorkLanguage;readonly rows:readonly ReviewRow[];readonly areaLabel:(area:WorkshopArea)=>string;readonly onOpen:(id:string)=>void}){
 const t=copy[language], [focus,setFocus]=useState<ReviewFocus>("all"),[limit,setLimit]=useState(12);
 const room=useMemo(()=>buildReviewRoom(rows,focus),[rows,focus]);
 return <section className="film-workshop-progress film-academy-review"><h3>{t.title}</h3><p>{t.intro}</p>
 <div className="film-guide-filters" role="group" aria-label={t.title}>{(["all",...WORKSHOP_AREAS] as const).map(a=><button key={a} type="button" aria-pressed={focus===a} onClick={()=>{setFocus(a);setLimit(12);}}>{a==="all"?t.all:areaLabel(a)}</button>)}</div>
 <p role="status">{room.count} · {t.choices} / {room.items.length} · {t.films}</p>
 {room.items.length?<div className="film-academy-journey-grid">{room.items.slice(0,limit).map(item=><article key={item.workshopId}><h4>{item.title} ({item.year})</h4><span>{item.areas.map(areaLabel).join(" · ")}</span><small>{item.count} · {t.choices}</small><button type="button" className="filmverket-secondary-action" onClick={()=>onOpen(item.id)}>{t.open}</button></article>)}</div>:<p>{t.empty}</p>}
 {limit<room.items.length&&<button type="button" className="filmverket-secondary-action" onClick={()=>setLimit(n=>n+12)}>{t.more}</button>}<p className="film-workshop-notice">{t.notice}</p></section>;
}
