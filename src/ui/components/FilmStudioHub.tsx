import { useState } from "react";
import type { FilmverketRoute } from "../../core/filmverketRoutes";
import { useFilmWorkLanguage } from "../filmWorkLanguage";
import "./filmStudioHub.css";

const rooms = ["set", "production", "academy", "archive", "editing", "sound"] as const;
type Room = typeof rooms[number];
const copy = {
 nb: { title:"Filmstudio", classic:"Klassisk visning", rooms:"Velg rom", enter:"Gå inn", resume:"Fortsett produksjonen", pilot:"Spillpilot · studioøvelsene er på norsk", labels:["Filmsettet","Produksjonen","Filmakademiet","Filmarkivet","Klipperommet","Lydstudioet"], descriptions:["Regisser en scene. Form lys, kamera og skuespill.","Bygg din egen filmproduksjon.","Lær filmhåndverket og prøv det i praksis.","Utforsk filmer, filmhistorie og referanser.","Sett sammen opptak og skap filmens rytme.","Miks romlyd, pulstoner og effekter."] },
 en: { title:"Film studio", classic:"Classic view", rooms:"Choose a room", enter:"Enter", resume:"Resume production", pilot:"Game pilot · studio exercises are in Norwegian", labels:["Film set","Production","Film academy","Film archive","Editing room","Sound studio"], descriptions:["Direct a scene. Shape light, camera and performance.","Build your own film production.","Learn the craft and put it into practice.","Explore films, film history and references.","Assemble takes and shape the rhythm of the scene.","Mix ambience, pulse and sound effects."] },
 fr: { title:"Studio de cinéma", classic:"Vue classique", rooms:"Choisir une salle", enter:"Entrer", resume:"Reprendre la production", pilot:"Prototype · exercices du studio en norvégien", labels:["Plateau","Production","Académie","Archives","Salle de montage","Studio sonore"], descriptions:["Réalisez une scène : lumière, caméra et jeu.","Construisez votre propre production.","Apprenez le métier et pratiquez-le.","Explorez les films, leur histoire et les références.","Assemblez les prises et créez le rythme.","Mixez ambiance, pulsations et effets."] },
 pt: { title:"Estúdio de cinema", classic:"Vista clássica", rooms:"Escolher sala", enter:"Entrar", resume:"Retomar produção", pilot:"Protótipo · exercícios do estúdio em norueguês", labels:["Plateau de filmagem","Produção","Academia de cinema","Arquivo de cinema","Sala de montagem","Estúdio de som"], descriptions:["Realize uma cena: luz, câmara e interpretação.","Construa a sua própria produção.","Aprenda o ofício e pratique-o.","Explore filmes, história e referências.","Combine planos e defina o ritmo da cena.","Misture ambiente, pulsação e efeitos."] },
} as const;

/** Original stylised architectural artwork; the hub is navigation, not the 3D simulation. */
function RoomScene({room}: {room:Room}) {
 return <svg className="studio-hub-art" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs>
  <linearGradient id="hub-wall" x2="0" y2="1"><stop stopColor="#333942"/><stop offset="1" stopColor="#10141a"/></linearGradient>
  <linearGradient id="hub-floor" x2="0" y2="1"><stop stopColor="#30343a"/><stop offset="1" stopColor="#101318"/></linearGradient>
  <linearGradient id="hub-window" x2="1" y2="1"><stop stopColor="#a6bbc5"/><stop offset="1" stopColor="#364c63"/></linearGradient>
  <radialGradient id="hub-glow"><stop stopColor={room==="academy"?"#e6bc75":"#8daed3"} stopOpacity=".40"/><stop offset="1" stopColor="#000" stopOpacity="0"/></radialGradient>
  <radialGradient id="hub-vignette"><stop offset=".25" stopColor="#03070c" stopOpacity="0"/><stop offset="1" stopColor="#03070c" stopOpacity=".75"/></radialGradient>
 </defs>
 <rect width="960" height="540" fill="url(#hub-wall)"/>
 <path d="M0 0L190 70H770L960 0V385L770 335H190L0 385Z" fill="#202730"/>
 <path d="M190 70H770V335H190Z" fill="#333840"/>
 <path d="M0 385L190 335H770L960 385V540H0Z" fill="url(#hub-floor)"/>
 <g stroke="#090e14" opacity=".6" strokeWidth="3">
 {[0,160,320,480,640,800,960].map(x=><path key={x} d={`M480 335L${x} 540`}/>)}
 {[370,410,465,525].map(y=><path key={y} d={`M0 ${y}H960`}/>)}
 </g>
 <ellipse cx="480" cy="250" rx="410" ry="270" fill="url(#hub-glow)"/>
 {room==="set"&&<g>
  <rect x="218" y="94" width="176" height="212" fill="#101923" stroke="#57616d" strokeWidth="8"/>
  <rect x="230" y="106" width="152" height="188" fill="url(#hub-window)"/>
  <path d="M306 106V294M230 200H382" stroke="#202b35" strokeWidth="9"/>
  <path d="M235 110L382 112L590 445L373 445Z" fill="#d6e0e0" opacity=".08"/>
  <ellipse cx="569" cy="436" rx="150" ry="22" fill="#080b10" opacity=".7"/>
  <path d="M524 416L537 298Q567 280 601 300L627 416Z" fill="#171d25"/>
  <ellipse cx="574" cy="258" rx="31" ry="40" fill="#977b64"/>
  <path d="M543 254Q533 216 572 215Q608 218 606 247L589 235L555 249Z" fill="#272523"/>
  <path d="M530 417L520 460M613 417L622 460" stroke="#0b0e12" strokeWidth="14"/>
  <g stroke="#10151b" strokeWidth="8"><path d="M705 188V431M705 431L668 472M705 431L742 472"/><path d="M314 275V445M314 445L273 484M314 445L356 484"/></g>
  <path d="M675 166L733 183L724 222L662 202Z" fill="#d9c8a2" stroke="#161b21" strokeWidth="6"/>
  <path d="M278 251H340V293H278ZM340 262L369 247V296L340 282Z" fill="#171b20" stroke="#606d78" strokeWidth="4"/>
 </g>}
 {room==="production"&&<g>
  <rect x="236" y="101" width="488" height="204" rx="5" fill="#171d25" stroke="#545e68" strokeWidth="7"/>
  {[0,1,2,3,4,5].map(i=><g key={i}><rect x={258+i%3*150} y={121+Math.floor(i/3)*85} width="134" height="72" rx="3" fill={i%2?"#293e4c":"#584b3b"}/><path d={`M${270+i%3*150} ${178+Math.floor(i/3)*85}h105`} stroke="#9a9ca0" strokeWidth="4"/></g>)}
  <path d="M265 362H695L785 460H175Z" fill="#574b3f" stroke="#252527" strokeWidth="8"/>
  <path d="M175 460V497M785 460V497" stroke="#111820" strokeWidth="12"/>
  <path d="M371 382L501 366L553 412L421 434Z" fill="#c9c2ad"/>
  <path d="M387 391L490 380M398 402L507 390M415 414L520 402" stroke="#666d70" strokeWidth="3"/>
  <rect x="605" y="377" width="70" height="42" rx="3" fill="#1a2128" transform="rotate(-8 605 377)"/>
 </g>}
 {room==="academy"&&<g>
  <rect x="270" y="96" width="420" height="201" rx="4" fill="#11171e" stroke="#777268" strokeWidth="8"/>
  <path d="M296 122H664V272H296Z" fill="#857c66"/>
  <path d="M296 234L433 164L502 225L569 149L664 216V272H296Z" fill="#34404a"/>
  <circle cx="568" cy="163" r="19" fill="#d1b175"/>
  {[0,1,2].map(row=><g key={row}>{[0,1,2,3,4].map(col=><rect key={col} x={205+col*112-row*18} y={352+row*55} width={94+row*9} height="42" rx="9" fill={row%2?"#473c32":"#564738"} stroke="#22262b" strokeWidth="4"/>)}</g>)}
 </g>}
 {room==="archive"&&<g>
  {[0,1,2].map(i=><g key={i}><rect x={214+i*180} y="90" width="170" height="248" fill="#222b31" stroke="#69615a" strokeWidth="7"/>{[0,1,2].map(j=><g key={j}><path d={`M${218+i*180} ${167+j*78}h162`} stroke="#796956" strokeWidth="6"/>{[0,1,2,3,4,5].map(k=><rect key={k} x={230+i*180+k*24} y={110+j*78} width={18+k%2*2} height="51" rx="2" fill={["#88745c","#4d6973","#79634c","#544b59"][ (i+j+k)%4 ]}/>)}</g>)}</g>)}
  <ellipse cx="480" cy="445" rx="160" ry="45" fill="#4a4036"/>
  <ellipse cx="480" cy="425" rx="160" ry="45" fill="#786651"/>
  <circle cx="480" cy="422" r="29" fill="#242a30" stroke="#a2a0a0" strokeWidth="3"/>
  <circle cx="480" cy="422" r="6" fill="#a2a0a0"/>
 </g>}
 {room==="editing"&&<g>
  <path d="M160 352H800L887 455H73Z" fill="#30343d" stroke="#15191e" strokeWidth="8"/>
  <rect x="200" y="92" width="270" height="166" rx="6" fill="#151b24" stroke="#606b77" strokeWidth="7"/>
  <rect x="490" y="92" width="270" height="166" rx="6" fill="#151b24" stroke="#606b77" strokeWidth="7"/>
  <path d="M214 106H456V244H214Z" fill="#4a6070"/>
  <path d="M504 106H746V244H504Z" fill="#6a584b"/>
  <ellipse cx="340" cy="157" rx="27" ry="35" fill="#a2876d"/><path d="M290 244L303 200Q340 184 377 200L390 244Z" fill="#18222c"/>
  <ellipse cx="626" cy="170" rx="60" ry="72" fill="#ad8870"/><path d="M595 160H612M640 160H657" stroke="#23252b" strokeWidth="8"/>
  <path d="M335 258V293M625 258V293" stroke="#171b21" strokeWidth="14"/>
  <rect x="241" y="305" width="478" height="104" rx="5" fill="#151b24" stroke="#4c5560" strokeWidth="5"/>
  {[0,1,2,3].map(i=><rect key={i} x={255+i*113} y="329" width="105" height="26" rx="3" fill={["#456a84","#887358","#5b547b","#456a84"][i]}/>)}
  <path d="M256 375H704M256 390H704" stroke="#526478" strokeWidth="8"/><path d="M490 315V400" stroke="#efe6d6" strokeWidth="3"/>
 </g>}
 {room==="sound"&&<g>
 <rect x="252" y="96" width="456" height="180" rx="6" fill="#171d25" stroke="#626c75" strokeWidth="7"/>
 <rect x="272" y="116" width="416" height="140" fill="#344657"/>
 <ellipse cx="480" cy="171" rx="33" ry="43" fill="#9e816a"/><path d="M422 256Q430 214 480 215Q530 214 538 256Z" fill="#212630"/>
 {[0,1].map(i=><g key={i}><rect x={i?738:146} y="122" width="76" height="160" rx="6" fill="#171b21" stroke="#515762" strokeWidth="5"/><circle cx={i?776:184} cy="167" r="20" fill="#444b53"/><circle cx={i?776:184} cy="233" r="28" fill="#444b53"/></g>)}
 <path d="M213 320H747L840 460H120Z" fill="#292f36" stroke="#12161c" strokeWidth="8"/>
 {[0,1,2,3,4,5,6,7].map(i=><g key={i}><path d={`M${254+i*64} 350L${220+i*74} 431`} stroke="#12161c" strokeWidth="7"/><rect x={236+i*68} y={365+(i%3)*17} width="24" height="12" rx="3" fill="#d3c4a9"/><circle cx={254+i*64} cy="335" r="5" fill={i%2?"#77a9a0":"#d4b276"}/></g>)}
 </g>}
 <rect width="960" height="540" fill="url(#hub-vignette)"/>
 </svg>;
}

export function FilmStudioHub({onClassic,navigate,hasSave,onContinue,savedProjectTitle}: {
 readonly onClassic:()=>void;
 readonly navigate:(route:FilmverketRoute)=>void;
 readonly hasSave:boolean;
 readonly onContinue:()=>void;
 readonly savedProjectTitle?:string|undefined;
}) {
 const [language,setLanguage]=useFilmWorkLanguage();
 const [room,setRoom]=useState<Room>("set");
 const ui=copy[language], index=rooms.indexOf(room);
 function enter(){
  if(room==="set"){window.location.assign(import.meta.env.BASE_URL+"lighting-game.html?renderer=3d&from=hub");return;}
  if(room==="editing"||room==="sound"){window.location.assign(import.meta.env.BASE_URL+"editing-room.html"+(room==="sound"?"?room=sound":""));return;}
  navigate({section:room==="production"?"producer":room==="academy"?"school":"atlas"});
 }
 return <main className="studio-hub" aria-label={ui.title}>
  <header className="studio-hub-top">
   <strong>FilmWork</strong>
   <span className="studio-hub-title">{ui.title}</span>
   <select aria-label="Language / Språk" value={language} onChange={event=>setLanguage(event.target.value as typeof language)}><option value="nb">NO</option><option value="en">EN</option><option value="fr">FR</option><option value="pt">PT</option></select>
  </header>
  <section className="studio-hub-stage" aria-label={ui.labels[index]}>
   <RoomScene room={room}/>
   <div className="studio-hub-caption"><h1>{ui.labels[index]}</h1><p>{ui.descriptions[index]}</p><button type="button" className="studio-hub-enter" onClick={enter}>{ui.enter} <span aria-hidden="true">→</span></button>{room==="set"&&<button type="button" className="studio-hub-actor" onClick={()=>window.location.assign(import.meta.env.BASE_URL+"lighting-game.html?renderer=actor&from=hub")}>{({nb:"Prøv ny skuespiller",en:"Try new actor",fr:"Essayer le nouvel acteur",pt:"Experimentar novo ator"})[language]}</button>}{room==="set"&&<button type="button" className="studio-hub-actor" onClick={()=>window.location.assign(import.meta.env.BASE_URL+"director-studio.html")}>{({nb:"Regiverksted · pilot",en:"Director studio · pilot",fr:"Atelier de réalisation · prototype",pt:"Oficina de realização · protótipo"})[language]}</button>}</div>
  </section>
  <nav className="studio-hub-rooms" aria-label={ui.rooms}>{rooms.map((id,i)=><button type="button" key={id} aria-pressed={room===id} onClick={()=>setRoom(id)}>{ui.labels[i]}</button>)}</nav>
  <footer className="studio-hub-bottom">
   <button type="button" onClick={()=>window.location.assign(import.meta.env.BASE_URL+"production-studio.html")}>{({nb:"Lag film · pilot",en:"Make a film · pilot",fr:"Créer un film · prototype",pt:"Criar filme · protótipo"})[language]}</button>
   {hasSave && <button type="button" className="studio-hub-resume" onClick={onContinue} title={savedProjectTitle}>{ui.resume}</button>}
   <button type="button" onClick={()=>window.location.assign(import.meta.env.BASE_URL+"studio-portfolio.html")}>{({nb:"Mine filmer",en:"My films",fr:"Mes films",pt:"Os meus filmes"})[language]}</button>
   <button type="button" onClick={onClassic}>{ui.classic}</button>
   <span>{ui.pilot}</span>
  </footer>
 </main>;
}
