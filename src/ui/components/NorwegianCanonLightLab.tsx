import { NorwegianCanonSpecialStudio } from "./NorwegianCanonSpecialStudio";
import { useState } from "react";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import { lightLabScene, type LightLabKind, type LightLabVariant } from "../../core/norwegianCanonLightLab";
type Pair = readonly [string,string,string,string];
const labels: Record<FilmWorkLanguage,{title:string;note:string;direction:Pair;contrast:Pair}> = {
 en:{title:"Interactive lighting laboratory",note:"Original schematic lighting study; not a film still, historical reconstruction or calibrated photometric simulation.",direction:["Front light","Side light","Front lighting flattens visible texture; the cast shadow falls behind the subject.","Side lighting reveals volume and creates a lateral cast shadow."],contrast:["More fill light","Less fill light","Fill light lifts the dark side and lowers the apparent contrast.","Reducing fill deepens the shadow side while the direction of the key light stays fixed."]},
 nb:{title:"Interaktivt lyslaboratorium",note:"Egen skjematisk lysstudie, ikke filmstillbilde, historisk rekonstruksjon eller kalibrert lysmåling.",direction:["Frontlys","Sidelys","Frontlys demper synlig tekstur; slagskyggen faller bak motivet.","Sidelys fremhever volum og gir en slagskygge til siden."],contrast:["Mer utfyllingslys","Mindre utfyllingslys","Utfyllingslys løfter skyggesiden og demper den synlige kontrasten.","Mindre utfyllingslys gir dypere skygger, mens hovedlysets retning er uendret."]},
 fr:{title:"Laboratoire interactif de lumière",note:"Étude schématique originale, ni photogramme ni reconstitution historique ni simulation photométrique calibrée.",direction:["Lumière frontale","Lumière latérale","La lumière frontale atténue le relief visible; l’ombre portée tombe derrière le sujet.","La lumière latérale souligne le volume et produit une ombre portée sur le côté."],contrast:["Plus de lumière d’appoint","Moins de lumière d’appoint","L’appoint éclaircit le côté sombre et réduit le contraste apparent.","Réduire l’appoint approfondit les ombres sans changer la direction de la lumière principale."]},
 pt:{title:"Laboratório de iluminação interativo",note:"Estudo esquemático original, não um fotograma, uma reconstituição histórica nem uma simulação fotométrica calibrada.",direction:["Luz frontal","Luz lateral","A luz frontal atenua o relevo visível; a sombra projetada cai atrás do motivo.","A luz lateral realça o volume e produz uma sombra projetada lateralmente."],contrast:["Mais luz de preenchimento","Menos luz de preenchimento","O preenchimento clareia o lado escuro e reduz o contraste aparente.","Reduzir o preenchimento aprofunda as sombras sem mudar a direção da luz principal."]},
};
export function NorwegianCanonLightLab({kind,language}:{readonly kind:LightLabKind;readonly language:FilmWorkLanguage}) {
 const [variant,setVariant]=useState<LightLabVariant>("a");
 const ui=labels[language], pair=ui[kind], scene=lightLabScene(kind,variant);
 const side=scene.direction==="side";
 return (
  <details className="norwegian-light-lab" data-light-kind={kind}>
   <summary>{ui.title}</summary>
   <NorwegianCanonSpecialStudio title={ui.title} language={language}><p>{ui.note}</p>
   <div className="norwegian-visual-lab__controls" role="group" aria-label={ui.title}>
    <button type="button" data-light-variant="a" aria-pressed={variant==="a"} onClick={()=>setVariant("a")}>{pair[0]}</button>
    <button type="button" data-light-variant="b" aria-pressed={variant==="b"} onClick={()=>setVariant("b")}>{pair[1]}</button>
   </div>
   <svg viewBox="0 0 320 180" data-special-art={kind} className="norwegian-visual-lab__image" aria-hidden="true" focusable="false" data-light-direction={scene.direction} data-shadow-opacity={scene.shadowOpacity}>
    <rect width="320" height="180" fill={kind==="direction"?"#777671":"#57434f"}/>
    <ellipse cx="160" cy="85" rx="132" ry="78" fill={kind==="direction"?"#a7a59c":"#8e687a"} opacity=".35"/>
    <path d="M0 120H320V180H0Z" fill={kind==="direction"?"#98968b":"#8d7470"}/>
    <path d="M0 120H320M0 152H320" stroke="#5c5350" opacity=".45"/>
    {side ? <path d="M143 133L175 136L278 166L225 173Z" fill="#171b22" opacity={scene.shadowOpacity}/> : <ellipse cx="160" cy="136" rx="39" ry="11" fill="#171b22" opacity={scene.shadowOpacity}/>}
    {kind==="direction" ? <>
     <path d="M133 60H181V102H133Z" fill="#c5b9a6" stroke="#6d665c" strokeWidth="1"/><path d="M140 65V98M151 65V98M162 65V98M174 65V98" stroke="#8f8270" strokeWidth="1.4"/>
     <path d="M133 102H181L193 116H121Z" fill="#c29b75"/>
     <path d="M127 115V151M185 115V151M137 101V132M177 101V132" stroke="#b08c67" strokeWidth="6"/>
     {side && <><path d="M157 60H181V102H157Z M157 102H181L193 116H157Z" fill="#171b22" opacity={scene.shadowOpacity}/><path d="M185 115V151M177 101V132" stroke="#171b22" strokeWidth="6" opacity={scene.shadowOpacity}/></>}
    </> : <>
     <rect x="102" y="23" width="116" height="113" rx="53" fill="#969096" stroke="#bca081" strokeWidth="5"/>
     <rect x="108" y="29" width="104" height="101" rx="47" fill="none" stroke="#dac09b" strokeWidth="1.4"/>
     <path d="M120 136H200L215 151H105Z" fill="#9e7776"/>
     <path d="M118 132H202" stroke="#d6b4a1" strokeWidth="2"/>
     <path d="M127 120Q160 92 193 120L201 130H119Z" fill="#b99492"/>
     <ellipse cx="160" cy="77" rx="29" ry="36" fill="#e4c3a7"/><path d="M132 74Q119 41 160 36Q197 36 190 73L171 51L147 58Z" fill="#65464b"/>
     <path d="M160 41A29 36 0 0 1 160 113Z" fill="#25232e" opacity={scene.shadowOpacity}/>
     <path d="M148 75H152M168 75H172M154 92H166" stroke="#463d3b" strokeWidth="2.5" strokeLinecap="round"/>
    </>}
    <g fill="#f2d68c" stroke="#f2d68c" strokeWidth="2">
     {side?<><circle cx="32" cy="31" r="9"/><path d="M42 37L107 65M99 57L107 65L96 66" fill="none"/></>:<><circle cx="160" cy="18" r="9"/><path d="M160 29V51M155 45L160 51L165 45" fill="none"/></>}
    </g>
   </svg>
   <p className="norwegian-light-lab__status" role="status" aria-live="polite" data-light-selected={variant}>{pair[variant==="a"?2:3]}</p>
  </NorwegianCanonSpecialStudio>
  </details>
 );
}
