import {useRef, useState} from "react";
import { NorwegianCanonStoryboardArt } from "./NorwegianCanonStoryboardArt";
import { getNorwegianStoryboardArt } from "../../core/norwegianCanonStoryboardArt";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import { comparisonLayout, type ComparisonLab, type ComparisonVariant } from "../../core/norwegianCanonComparisonLab";
type Pair=readonly [string,string];
const labels:Record<FilmWorkLanguage,{title:string;note:string;hide:Pair;order:Pair;focus:Pair;overlap:Pair;mix:Pair;pause:Pair}>={
 nb:{title:"Interaktiv storyboardstudie",note:"Egne symbolske bilder og visuelle modeller, ikke filmklipp eller lydopptak.",hide:["Vis alle elementer","Utelat midterste element"],order:["Opprinnelig åpning","Bytt de to første"],focus:["Fremhev første motiv","Fremhev siste motiv"],overlap:["Separate replikker","Overlappende replikker"],mix:["Sterkere miljølyd","Svakere miljølyd"],pause:["Kort pause","Lang pause"]},
 en:{title:"Interactive storyboard study",note:"Original symbolic images and visual models, not film footage or sound recordings.",hide:["Show all elements","Omit middle element"],order:["Original opening","Swap first two"],focus:["Emphasize first subject","Emphasize last subject"],overlap:["Separate lines","Overlapping lines"],mix:["Stronger ambience","Weaker ambience"],pause:["Short pause","Long pause"]},
 fr:{title:"Étude interactive de storyboard",note:"Images symboliques et modèles visuels originaux, sans extraits ni enregistrements du film.",hide:["Afficher tous les éléments","Omettre l’élément central"],order:["Ouverture initiale","Inverser les deux premiers"],focus:["Privilégier le premier motif","Privilégier le dernier motif"],overlap:["Répliques séparées","Répliques superposées"],mix:["Ambiance plus forte","Ambiance plus faible"],pause:["Pause courte","Pause longue"]},
 pt:{title:"Estudo interativo de storyboard",note:"Imagens simbólicas e modelos visuais originais, sem excertos ou gravações do filme.",hide:["Mostrar todos os elementos","Omitir o elemento central"],order:["Abertura inicial","Trocar os dois primeiros"],focus:["Destacar o primeiro motivo","Destacar o último motivo"],overlap:["Falas separadas","Falas sobrepostas"],mix:["Ambiente mais forte","Ambiente mais fraco"],pause:["Pausa curta","Pausa longa"]},
};
const studioLabels:Record<FilmWorkLanguage,{open:string;title:string;close:string;previous:string;next:string;timeline:string;reflection:string;hideReflection:string;shot:string;versions:string}>={
 nb:{open:"Åpne filmstudio",title:"Storyboardstudio",close:"Lukk studio",previous:"Forrige bilde",next:"Neste bilde",timeline:"Bildesekvens",reflection:"Vis faglig refleksjon",hideReflection:"Skjul refleksjon",shot:"Bilde",versions:"Sammenlign versjoner"},
 en:{open:"Open film studio",title:"Storyboard studio",close:"Close studio",previous:"Previous shot",next:"Next shot",timeline:"Shot sequence",reflection:"Show craft reflection",hideReflection:"Hide reflection",shot:"Shot",versions:"Compare versions"},
 fr:{open:"Ouvrir le studio",title:"Studio de storyboard",close:"Fermer le studio",previous:"Plan précédent",next:"Plan suivant",timeline:"Séquence de plans",reflection:"Afficher la réflexion",hideReflection:"Masquer la réflexion",shot:"Plan",versions:"Comparer les versions"},
 pt:{open:"Abrir estúdio",title:"Estúdio de storyboard",close:"Fechar estúdio",previous:"Plano anterior",next:"Plano seguinte",timeline:"Sequência de planos",reflection:"Mostrar reflexão",hideReflection:"Ocultar reflexão",shot:"Plano",versions:"Comparar versões"}
};
function Motif({icon,level}:{icon:string;level:number}){
 const people=["person","face","gesture","group"].includes(icon);
 return <svg viewBox="0 0 120 80" aria-hidden="true" focusable="false">
 <rect width="120" height="80" rx="4" fill="#293949"/>
 {people?<>{(icon==="group"?[30,60,90]:[60]).map(x=><g key={x} transform={`translate(${x} 35)`}><circle cy="-10" r={icon==="face"?19:10} fill="#dec0a0"/>{icon==="face"?<path d="M-8 -13H-5M5 -13H8M-5 0H5" stroke="#39434b" strokeWidth="2"/>:<path d={icon==="gesture"?"M0 2V23M0 5L-20 -7M0 5L20 -7":"M0 2V25M0 6L-12 19M0 6L12 19"} stroke="#d1a56a" strokeWidth="5" fill="none" strokeLinecap="round"/>}</g>)}</>:
 icon==="landscape"||icon==="city"?<>{icon==="landscape"?<path d="M0 59L36 24L55 48L88 15L120 59V80H0Z" fill="#91a8b5"/>:<path d="M5 66V35H29V15H51V48H70V26H93V43H114V80H5Z" fill="#8da4b8"/>}<path d="M0 68H120V80H0Z" fill="#b7b9a9"/></>:
 icon==="speech"||icon==="text"||icon==="document"?<><rect x="19" y="16" width="82" height="42" rx={icon==="speech"?10:2} fill="#d4c7a9"/>{icon==="speech"&&<path d="M31 57V69L48 57" fill="#d4c7a9"/>}{[28,36,44].map(y=><path key={y} d={`M30 ${y}H87`} stroke="#526476" strokeWidth="2"/>)}</>:
 icon==="wave"?<path d={Array.from({length:100},(_,i)=>`${i===0?"M":"L"}${10+i} ${40+level*20*Math.sin(i*.92)*Math.sin(i*.17)}`).join(" ")} stroke="#8bc2db" strokeWidth="2" fill="none"/>:
 icon==="clock"?<><circle cx="60" cy="40" r="26" fill="none" stroke="#d3c097" strokeWidth="3"/><path d="M60 20V40L77 48" stroke="#d3c097" strokeWidth="3" fill="none"/></>:
 icon==="camera"?<><rect x="25" y="25" width="58" height="35" rx="5" fill="#a0b0bd"/><circle cx="54" cy="42" r="12" fill="#293949"/><path d="M83 35L105 25V60L83 50Z" fill="#a0b0bd"/></>:
 icon==="boat"?<><path d="M14 51H106L89 67H31Z" fill="#c7a275"/><path d="M57 51V15L86 45H57Z" fill="#d9d9cf"/><path d="M0 72H120" stroke="#82b7d1" strokeWidth="3"/></>:
 icon==="map"?<><path d="M18 15L47 24L77 15L102 24V65L77 56L47 65L18 56Z" fill="#d8c8a2"/><path d="M26 44L45 33L70 49L93 30" stroke="#697f91" strokeWidth="3" fill="none" strokeDasharray="4 3"/></>:
 icon==="door"?<><rect x="40" y="10" width="40" height="63" fill="#9d8065" stroke="#dbc6a3" strokeWidth="3"/><circle cx="70" cy="41" r="3" fill="#ecd8a4"/></>:
 icon==="ball"?<><circle cx="60" cy="41" r="19" fill="#d7ad6f"/><path d="M18 41H35M25 32H38" stroke="#b9c8d1" strokeWidth="2"/></>:
 icon==="art"?<><rect x="25" y="12" width="70" height="54" fill="#d2c2a6" stroke="#8c6e50" strokeWidth="4"/><path d="M33 55L51 27L68 49L85 31" stroke="#587d91" strokeWidth="5" fill="none"/></>:
 icon==="basket"?<><path d="M30 35H90L80 65H40Z" fill="#c49a64"/><path d="M42 35Q60 1 78 35" stroke="#c49a64" strokeWidth="4" fill="none"/></>:
 icon==="room"?<><path d="M0 80L35 45H85L120 80Z" fill="#a59079"/><path d="M35 0V45H85V0" fill="none" stroke="#91a4b5" strokeWidth="2"/></>:
 <><rect x="39" y="26" width="42" height="32" rx="4" fill="#c6a77e"/><path d="M39 26L60 15L81 26" fill="#dac4a1"/></>}
 </svg>;
}
export function NorwegianCanonComparisonLab({lab,language,scenarioId}:{readonly lab:ComparisonLab;readonly language:FilmWorkLanguage;readonly scenarioId:string}){
 const [variant,setVariant]=useState<ComparisonVariant>("a");
 const dialog=useRef<HTMLDialogElement>(null);
 const opener=useRef<HTMLButtonElement>(null);
 const [studioOpen,setStudioOpen]=useState(false);
 const [position,setPosition]=useState(0);
 const [showReflection,setShowReflection]=useState(false);
 const studio=studioLabels[language];
 const art=getNorwegianStoryboardArt(scenarioId);
 const ui=labels[language], copy=lab.copy[language], layout=comparisonLayout(lab.mode,variant);
 const activePosition=Math.min(position,layout.order.length-1);
 const activeShot=layout.order[activePosition] ?? 0;
 const renderShot=(i:0|1|2)=>art ? <NorwegianCanonStoryboardArt art={art} shot={i} scenarioId={scenarioId} {...(lab.mode==="mix" && lab.icons[i]==="wave" ? {waveLevel:layout.level} : {})}/> : <Motif icon={lab.icons[i]} level={layout.level}/>;
 const changeVariant=(v:ComparisonVariant)=>{setVariant(v);setPosition(0);};
 const openStudio=()=>{
  if(!dialog.current || dialog.current.open) return;
  setPosition(0);setShowReflection(false);setStudioOpen(true);
  dialog.current.showModal();
 };
 return <details className="norwegian-comparison-lab" data-comparison-mode={lab.mode}>
  <summary>{ui.title}</summary><p>{ui.note}</p>
  <button type="button" ref={opener} className="norwegian-studio__launch" data-studio-open onClick={openStudio}>{studio.open}</button>
  <div className="norwegian-visual-lab__controls" role="group" aria-label={ui.title}>
   {(["a","b"] as const).map((v,i)=><button type="button" key={v} data-comparison-variant={v} aria-pressed={variant===v} onClick={()=>changeVariant(v)}>{ui[lab.mode][i]}</button>)}
  </div>
  <div className={"norwegian-comparison-lab__strip"+(layout.overlap?" is-overlap":"")} data-comparison-order={layout.order.join("")} data-comparison-level={layout.level} data-comparison-widths={layout.widths.join(",")}>
   {layout.order.map(i=><div key={i} className="norwegian-comparison-lab__shot" data-comparison-shot={i} style={{flexGrow:layout.widths[i]}}>
    {art ? <NorwegianCanonStoryboardArt art={art} shot={i} scenarioId={scenarioId} {...(lab.mode==="mix" && lab.icons[i]==="wave" ? {waveLevel:layout.level} : {})}/> : <Motif icon={lab.icons[i]} level={layout.level}/>}<strong>{copy.shots[i]}</strong>
   </div>)}
  </div>
  <p className="norwegian-comparison-lab__status" role="status" aria-live="polite" data-comparison-selected={variant}>{ui[lab.mode][variant==="a"?0:1]}. {copy.reflection}</p>
  <dialog ref={dialog} className="norwegian-studio norwegian-storyboard-studio" aria-label={studio.title} onClose={()=>{setStudioOpen(false);opener.current?.focus();}}>
   <header className="norwegian-studio__header">
    <h4>{studio.title}</h4>
    <button type="button" data-studio-close onClick={()=>dialog.current?.close()}>{studio.close}</button>
   </header>
   {studioOpen && <div className="norwegian-studio__body norwegian-storyboard-studio__body">
    <div className="norwegian-studio__versions" role="group" aria-label={studio.versions}>
     {(["a","b"] as const).map((v,i)=><button type="button" key={v} data-studio-variant={v} aria-pressed={variant===v} onClick={()=>changeVariant(v)}><span>{v.toUpperCase()}</span> {ui[lab.mode][i]}</button>)}
    </div>
    <div className="norwegian-studio__viewer" data-studio-shot={activeShot}>
     {renderShot(activeShot)}
     <div className="norwegian-studio__caption" role="status" aria-live="polite">{studio.shot} {activePosition+1}/{layout.order.length} · {copy.shots[activeShot]}</div>
    </div>
    <div className="norwegian-studio__navigation">
     <button type="button" data-studio-prev disabled={activePosition===0} onClick={()=>setPosition(activePosition-1)}>{studio.previous}</button>
     <button type="button" data-studio-next disabled={activePosition===layout.order.length-1} onClick={()=>setPosition(activePosition+1)}>{studio.next}</button>
    </div>
    <div className={"norwegian-studio__timeline"+(layout.overlap?" is-overlap":"")} data-studio-order={layout.order.join("")} role="group" aria-label={studio.timeline}>
     {layout.order.map((i,index)=><button type="button" key={i} data-studio-frame={i} aria-pressed={activePosition===index} style={{flexGrow:layout.widths[i]}} onClick={()=>setPosition(index)}>{renderShot(i)}<span>{index+1}. {copy.shots[i]}</span></button>)}
    </div>
    <button type="button" className="norwegian-studio__reflection-toggle" data-studio-reflection aria-expanded={showReflection} onClick={()=>setShowReflection(v=>!v)}>{showReflection?studio.hideReflection:studio.reflection}</button>
    {showReflection && <p className="norwegian-studio__reflection" data-studio-reflection-text>{copy.reflection}</p>}
    <p className="norwegian-studio__note">{ui.note}</p>
   </div>}
  </dialog>
 </details>;
}
