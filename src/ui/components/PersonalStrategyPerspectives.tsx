import {PERSONAL_DIALOGUE_COPY,type StrategyPerspective} from "../../core/studioCareerPersonalDialogue";
import {useFilmWorkLanguage} from "../filmWorkLanguage";
export function PersonalStrategyPerspectives({perspectives,confirmed=false}:{readonly perspectives:readonly StrategyPerspective[]|undefined;readonly confirmed?:boolean}){
 const [language]=useFilmWorkLanguage();const copy=PERSONAL_DIALOGUE_COPY[language];if(!perspectives?.length)return null;
 return <section className="personal-strategy-perspectives" data-perspective-mode={confirmed?"confirmed":"preview"}><h3>{copy.perspectives}</h3><p>{confirmed?copy.confirmed:copy.preview}</p><div>{perspectives.map(p=><article key={p.person.id} data-perspective-person={p.person.id} data-perspective-reaction={p.reaction}><strong>{p.person.name}</strong><p>{copy[p.concern]}</p><p>{copy[p.reaction]}</p><small>{p.concern==="craft"?copy.quality:copy.delay}: {p.change>0?"+":""}{p.change}</small></article>)}</div></section>;
}
