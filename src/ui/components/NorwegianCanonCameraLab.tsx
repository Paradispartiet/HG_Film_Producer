import { NorwegianCanonSpecialStudio } from "./NorwegianCanonSpecialStudio";
import { useState } from "react";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import { cameraLabScene, type CameraLabKind, type CameraLabVariant } from "../../core/norwegianCanonCameraLab";

type Pair = readonly [string,string,string,string];
const labels: Record<FilmWorkLanguage, {title:string; note:string; framing:Pair; height:Pair; distance:Pair}> = {
 en:{title:"Interactive camera laboratory",note:"Original schematic composition, not a film still or optical simulation.",framing:["Obstructed view","Open view","Foreground edges restrict the visible space around the seated figure.","The same figure and room are visible without foreground obstruction."],height:["Lower eye line","Higher eye line","The low vanishing point makes nearby furniture rise above the viewer’s eye line.","The higher vanishing point reveals more of the floor and upper surfaces."],distance:["Wide shot","Closer crop","Both figures and their surroundings share attention.","The crop emphasizes one figure’s expression and removes surrounding information."]},
 nb:{title:"Interaktivt kameralaboratorium",note:"Egen skjematisk komposisjon, ikke filmstillbilde eller optisk simulering.",framing:["Blokkert utsnitt","Åpent utsnitt","Kanter i forgrunnen begrenser det synlige rommet rundt den sittende personen.","Den samme personen og rommet er synlige uten hindringer i forgrunnen."],height:["Lav øyehøyde","Høy øyehøyde","Det lave forsvinningspunktet får møblene i nærheten til å rage over blikket.","Det høyere forsvinningspunktet lar oss se mer av gulvet og oversidene."],distance:["Totalbilde","Tettere utsnitt","Begge personer og omgivelsene deler oppmerksomheten.","Utsnittet fremhever den ene personens uttrykk og fjerner informasjon om omgivelsene."]},
 fr:{title:"Laboratoire de cadrage interactif",note:"Composition schématique originale, ni photogramme du film ni simulation optique.",framing:["Cadre obstrué","Cadre ouvert","Les bords au premier plan limitent l’espace visible autour de la personne assise.","La même personne et la pièce sont visibles sans obstacle au premier plan."],height:["Regard bas","Regard haut","Le point de fuite bas place les meubles proches au-dessus du regard.","Le point de fuite plus haut révèle davantage le sol et les surfaces supérieures."],distance:["Plan large","Recadrage serré","Les deux personnes et le décor partagent l’attention.","Le cadre privilégie l’expression d’une personne et retire des informations sur le décor."]},
 pt:{title:"Laboratório de enquadramento interativo",note:"Composição esquemática original, não um fotograma do filme nem uma simulação ótica.",framing:["Plano obstruído","Plano aberto","As margens em primeiro plano limitam o espaço visível em torno da pessoa sentada.","A mesma pessoa e a divisão são visíveis sem obstáculos em primeiro plano."],height:["Olhar baixo","Olhar alto","O ponto de fuga baixo coloca os móveis próximos acima da linha do olhar.","O ponto de fuga mais alto revela mais do chão e das superfícies superiores."],distance:["Plano geral","Enquadramento mais fechado","As duas pessoas e o espaço partilham a atenção.","O enquadramento destaca a expressão de uma pessoa e retira informação sobre o espaço."]},
};
export function NorwegianCanonCameraLab({kind,language}:{readonly kind:CameraLabKind;readonly language:FilmWorkLanguage}) {
 const [variant,setVariant]=useState<CameraLabVariant>("a");
 const ui=labels[language];
 const pair=ui[kind];
 const scene=cameraLabScene(kind,variant);
 const h=scene.horizon;
 return (
  <details className="norwegian-camera-lab" data-camera-kind={kind}>
   <summary>{ui.title}</summary>
   <NorwegianCanonSpecialStudio title={ui.title} language={language}>
   <p>{ui.note}</p>
   <div className="norwegian-visual-lab__controls" role="group" aria-label={ui.title}>
    <button type="button" data-camera-variant="a" aria-pressed={variant==="a"} onClick={()=>setVariant("a")}>{pair[0]}</button>
    <button type="button" data-camera-variant="b" aria-pressed={variant==="b"} onClick={()=>setVariant("b")}>{pair[1]}</button>
   </div>
   <svg viewBox={scene.viewBox} data-special-art={kind} className="norwegian-visual-lab__image" aria-hidden="true" focusable="false" data-camera-viewbox={scene.viewBox} data-camera-horizon={h} data-camera-occluded={String(scene.occluded)}>
    <rect width="320" height="180" fill={kind==="framing"?"#777b78":kind==="height"?"#98917c":"#637e7c"}/>
    <path d="M0 0H320V12H0Z" fill="#303b3c" opacity=".7"/>
    <path d="M0 52H320M0 94H320" stroke="#c1b6a1" opacity=".18"/>
    <path d={`M0 180L120 ${h}H200L320 180Z`} fill="#9d8570"/>
    {[0,1,2,3].map(i=><path key={i} d={`M${i*90-25} 180L${135+i*18} ${h}`} stroke="#665c50" opacity=".35" fill="none"/> )}
    <path d={`M0 0L120 ${h}H200L320 0M120 ${h}L0 180M200 ${h}L320 180`} stroke="#8293a3" strokeWidth="1.5" fill="none"/>
    {kind==="height" ? <>
      <path d={h===116?"M31 92H104L122 101H45Z":"M31 92H104L122 73H49Z"} fill="#c1a078"/>
      <path d="M31 92V162M104 92V162M122 101V151" stroke="#493e35" strokeWidth="5"/>
      <path d={`M0 ${h}H320`} stroke="#e6c57a" strokeDasharray="5 4" opacity=".9"/>
      <rect x="225" y="20" width="62" height="140" fill="#303e4b" stroke="#afbdc9" strokeWidth="4"/>
      <circle cx="272" cy="90" r="3" fill="#e6c57a"/><path d="M234 30H278V75H234ZM234 101H278V147H234Z" stroke="#65716c" strokeWidth="2" fill="none"/>
    </> : <>
      {kind==="framing" ? <>
        <circle cx="160" cy="36" r="24" fill="#3b4c51" stroke="#c3b9a5" strokeWidth="5"/>
        <circle cx="160" cy="36" r="17" fill="#adbfbd"/>
        <path d="M145 42Q160 32 175 42" stroke="#677e80" strokeWidth="3" fill="none"/>
      </> : <>
        <rect x="117" y="16" width="86" height="45" fill="#a5bacd" stroke="#34475a" strokeWidth="3"/>
        <path d="M160 16V61M117 38H203" stroke="#34475a" strokeWidth="2"/>
        <path d="M23 18H94V48H23Z" fill="#e1d8bd" opacity=".75"/>
        <path d="M31 25H84M31 31H70M31 37H80" stroke="#7c8b82" strokeWidth="1.5"/>
      </>}
      <rect x="137" y="116" width="47" height="7" fill="#c7aa86"/>
      <path d="M141 123V158M180 123V158" stroke="#493e35" strokeWidth="4"/>
      <g transform="translate(160 80)">
       <circle cy="-12" r="15" fill="#e2c5a8"/><path d="M-16 5Q0 -5 16 5L20 40H-20Z" fill={kind==="framing"?"#706961":"#b16a53"}/>
       <path d="M-15 -15Q-18 -34 0 -30Q17 -30 15 -13L4 -23L-11 -20Z" fill="#4b4039"/>
       <path d="M-8 9L0 16L8 9" stroke="#dac9b1" strokeWidth="1.5" fill="none"/>
       <circle cx="-5" cy="-13" r="2" fill="#283744"/><circle cx="5" cy="-13" r="2" fill="#283744"/><path d="M-5 -5H5" stroke="#283744" strokeWidth="1.5"/>
      </g>
      {kind==="distance" && <g transform="translate(65 80)"><circle cy="-12" r="15" fill="#cda888"/><path d="M-16 5Q0 -5 16 5L20 40H-20Z" fill="#617f82"/></g>}
      {scene.occluded && <><path d="M0 0H90V180H0Z" fill="#282e31"/><path d="M238 0H320V180H238Z" fill="#282e31"/><path d="M90 0H238V20H90Z" fill="#282e31"/><path d="M84 0V180M244 0V180M90 18H238" stroke="#5d5a50" strokeWidth="4"/><path d="M20 0V180M55 0V180M266 0V180M302 0V180" stroke="#4a4540" opacity=".6"/></>}
    </>}
   </svg>
   <p role="status" aria-live="polite" className="norwegian-camera-lab__status" data-camera-selected={variant}>{pair[variant==="a"?2:3]}</p>
  </NorwegianCanonSpecialStudio>
  </details>
 );
}
