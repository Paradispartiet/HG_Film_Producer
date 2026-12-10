import { NorwegianCanonSpecialStudio } from "./NorwegianCanonSpecialStudio";
import { useEffect, useRef, useState } from "react";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import { ORIGINAL_EDIT, moveEditingShot, editingOrderKey, DEFAULT_EDITING_DURATIONS, EDITING_DURATION_MIN, EDITING_DURATION_MAX, changeEditingDuration, editingTimeline, editingTotalDuration, editingShotAtTime, type EditingDurations, type EditingLabKind, type EditingOrder, type EditingShot } from "../../core/norwegianCanonEditingLab";

type ShotText = Readonly<Record<EditingShot,string>>;
type Copy = {title:string;note:string;earlier:string;later:string;reset:string;position:string;opening:string;ending:string;chronology:ShotText;suspense:ShotText;chronologyFirst:ShotText;suspenseFirst:ShotText};
const labels: Record<FilmWorkLanguage,Copy> = {
 en:{title:"Interactive editing bench",note:"Move the three original storyboard shots. The images stay identical; change order and duration in the studio. This is an invented exercise, not an edit of the film.",earlier:"Move earlier",later:"Move later",reset:"Restore original order",position:"Shot",opening:"Opening",ending:"Ending",chronology:{a:"A letter is written",b:"A walk to the door",c:"An empty desk"},suspense:{a:"An unexplained footprint",b:"A neutral face",c:"An empty landscape"},chronologyFirst:{a:"Starting with writing establishes an action before its aftermath.",b:"Starting with departure creates a question about what preceded it.",c:"Starting with the empty desk suggests an absence before its possible cause."},suspenseFirst:{a:"The clue appears before a response, inviting the viewer to interpret the face in relation to it.",b:"The face comes first, leaving the viewer to search for what it might be responding to.",c:"The empty landscape establishes a space before the viewer knows what to look for."}},
 nb:{title:"Interaktivt klippebord",note:"Flytt de tre egne storyboardbildene. Bildene er identiske; du kan endre rekkefølge og varighet i studioet. Dette er en oppdiktet øvelse, ikke et omklipp av filmen.",earlier:"Flytt tidligere",later:"Flytt senere",reset:"Gjenopprett rekkefølgen",position:"Bilde",opening:"Åpning",ending:"Avslutning",chronology:{a:"Et brev skrives",b:"En person går mot døren",c:"Et tomt skrivebord"},suspense:{a:"Et uforklarlig fotavtrykk",b:"Et nøytralt ansikt",c:"Et tomt landskap"},chronologyFirst:{a:"Å begynne med skrivingen etablerer en handling før ettervirkningen.",b:"Å begynne med avreisen skaper et spørsmål om hva som gikk forut.",c:"Å begynne med det tomme skrivebordet antyder et fravær før en mulig årsak."},suspenseFirst:{a:"Sporet vises før reaksjonen; publikum kan tolke ansiktet i lys av sporet.",b:"Ansiktet vises først, og publikum må lete etter hva personen kan reagere på.",c:"Det tomme landskapet etablerer et rom før publikum vet hva de skal se etter."}},
 fr:{title:"Table de montage interactive",note:"Déplacez trois images de storyboard originales. Les images restent identiques ; modifiez leur ordre et leur durée dans le studio. Exercice inventé, sans remontage du film.",earlier:"Déplacer avant",later:"Déplacer après",reset:"Rétablir l’ordre initial",position:"Plan",opening:"Ouverture",ending:"Fin",chronology:{a:"Une lettre est écrite",b:"Une personne va vers la porte",c:"Un bureau vide"},suspense:{a:"Une empreinte inexpliquée",b:"Un visage neutre",c:"Un paysage vide"},chronologyFirst:{a:"Commencer par l’écriture établit une action avant ses suites.",b:"Commencer par le départ pose la question de ce qui le précède.",c:"Commencer par le bureau vide suggère une absence avant sa cause possible."},suspenseFirst:{a:"L’indice précède la réaction et invite à interpréter le visage en fonction de lui.",b:"Le visage vient en premier, invitant à chercher ce qui pourrait provoquer sa réaction.",c:"Le paysage vide établit un espace avant que le public sache quoi chercher."}},
 pt:{title:"Mesa de montagem interativa",note:"Mova três imagens originais de storyboard. As imagens mantêm-se iguais; altere a ordem e a duração no estúdio. Exercício inventado, não uma remontagem do filme.",earlier:"Mover para antes",later:"Mover para depois",reset:"Repor ordem inicial",position:"Plano",opening:"Abertura",ending:"Final",chronology:{a:"Uma carta é escrita",b:"Uma pessoa vai até à porta",c:"Uma secretária vazia"},suspense:{a:"Uma pegada inexplicada",b:"Um rosto neutro",c:"Uma paisagem vazia"},chronologyFirst:{a:"Começar pela escrita estabelece uma ação antes das suas consequências.",b:"Começar pela partida levanta a questão do que a precedeu.",c:"Começar pela secretária vazia sugere uma ausência antes da sua possível causa."},suspenseFirst:{a:"A pista precede a reação e convida a interpretar o rosto em função dela.",b:"O rosto vem primeiro, convidando a procurar o que pode provocar a reação.",c:"A paisagem vazia estabelece um espaço antes de o público saber o que procurar."}},
};
function ShotDrawing({kind,shot,preview=false}:{kind:EditingLabKind;shot:EditingShot;preview?:boolean}) {
 return <svg viewBox="0 0 160 100" data-special-art={preview?undefined:kind+":"+shot} data-edit-preview-art={preview?shot:undefined} aria-hidden="true" focusable="false">
  <rect width="160" height="100" fill={kind==="chronology"?"#52635f":"#474f56"}/><path d="M0 0H160V7H0ZM0 93H160V100H0Z" fill="#242b2c"/>
  {kind==="chronology" ? (shot==="b" ? <>
   <path d="M0 100L57 66H110L160 100Z" fill="#a2957d"/><rect x="14" y="15" width="35" height="48" fill="#a8b6ad" stroke="#384947" strokeWidth="2"/><rect x="105" y="9" width="39" height="83" fill="#806c57" stroke="#c8b397" strokeWidth="3"/><circle cx="136" cy="51" r="2.5" fill="#e6d3a0"/>
   <circle cx="69" cy="25" r="10" fill="#dbc1a2"/><path d="M69 36V64L54 89M69 64L91 84M69 40L88 51" stroke="#d1a569" strokeWidth="6" strokeLinecap="round" fill="none"/>
  </> : <>
   <path d="M0 57H160V100H0Z" fill="#94785f"/>
   {shot==="a" && <><path d="M47 61L95 51L112 84L62 94Z" fill="#e9e0cc"/><path d="M67 67L94 61M70 73L97 67M73 79L94 74" stroke="#697687" strokeWidth="2"/><path d="M110 53L82 75" stroke="#d6ae83" strokeWidth="9" strokeLinecap="round"/><path d="M98 63L84 76" stroke="#202733" strokeWidth="3"/></>}
   <rect x="15" y="17" width="42" height="28" fill="#94afc2" stroke="#506878" strokeWidth="3"/><path d="M36 17V45M15 31H57" stroke="#506878" strokeWidth="1.5"/><path d="M0 85H160" stroke="#53483c" strokeWidth="1"/>
  </>) : (shot==="a" ? <>
   <rect width="160" height="100" fill="#bdc7cb"/><path d="M5 15L45 7M113 10L150 27M5 83L38 71M118 83L151 73" stroke="#8b9699" strokeWidth="1" opacity=".6"/>
   <g transform="translate(80 52) rotate(-25)" fill="#53677a"><ellipse cy="-13" rx="12" ry="20"/><ellipse cy="14" rx="8" ry="10"/></g>
  </> : shot==="b" ? <>
   <ellipse cx="80" cy="49" rx="34" ry="40" fill="#d2b39a"/><path d="M49 31Q50 8 80 8Q107 10 112 35L96 22L65 24Z" fill="#51463e"/><path d="M65 45H71M89 45H95M74 65H86" stroke="#39414b" strokeWidth="3" strokeLinecap="round"/>
  </> : <>
   <path d="M0 59L41 24L73 52L115 14L160 59V100H0Z" fill="#91a2ae"/><path d="M41 24L54 43L42 37L31 45ZM115 14L133 35L115 30L105 39Z" fill="#e1e5e3"/><path d="M0 75L65 62L160 71V100H0Z" fill="#d7dfe0"/><path d="M0 86L34 79M112 78L160 83" stroke="#b0b9bd" fill="none"/>
  </>)}
 </svg>;
}
const previewLabels:Record<FilmWorkLanguage,{viewer:string;play:string;pause:string;previous:string;next:string;timeline:string;duration:string;reflection:string}> = {
 nb:{viewer:"Forhåndsvisning",play:"Spill sekvens",pause:"Pause",previous:"Forrige",next:"Neste",timeline:"Klipptidslinje",duration:"4,5 sekunder · tre like lange bilder",reflection:"Faglig refleksjon"},
 en:{viewer:"Preview",play:"Play sequence",pause:"Pause",previous:"Previous",next:"Next",timeline:"Editing timeline",duration:"4.5 seconds · three equal shots",reflection:"Craft reflection"},
 fr:{viewer:"Aperçu",play:"Lire la séquence",pause:"Pause",previous:"Précédent",next:"Suivant",timeline:"Chronologie du montage",duration:"4,5 secondes · trois plans de même durée",reflection:"Réflexion sur le montage"},
 pt:{viewer:"Pré-visualização",play:"Reproduzir sequência",pause:"Pausa",previous:"Anterior",next:"Seguinte",timeline:"Linha de montagem",duration:"4,5 segundos · três planos de igual duração",reflection:"Reflexão sobre a montagem"}
};
const rhythmLabels:Record<FilmWorkLanguage,{shorter:string;longer:string;position:string;seconds:string;rhythm:string;even:string;uneven:string}> = {
 nb:{shorter:"Kortere",longer:"Lengre",position:"Avspillingsposisjon",seconds:"sek",rhythm:"Rytme",even:"Like lange bilder gir en jevn grunnrytme.",uneven:"Ulik bildelengde endrer rytmen og tiden publikum får til å lese hvert motiv."},
 en:{shorter:"Shorter",longer:"Longer",position:"Playback position",seconds:"s",rhythm:"Rhythm",even:"Equal shot lengths establish a regular rhythm.",uneven:"Unequal shot lengths change the rhythm and the time viewers have to read each image."},
 fr:{shorter:"Plus court",longer:"Plus long",position:"Position de lecture",seconds:"s",rhythm:"Rythme",even:"Des plans de même durée établissent un rythme régulier.",uneven:"Des durées différentes modifient le rythme et le temps de lecture de chaque image."},
 pt:{shorter:"Mais curto",longer:"Mais longo",position:"Posição de reprodução",seconds:"s",rhythm:"Ritmo",even:"Planos de igual duração estabelecem um ritmo regular.",uneven:"Durações diferentes alteram o ritmo e o tempo para interpretar cada imagem."}
};
export function NorwegianCanonEditingLab({kind,language}:{readonly kind:EditingLabKind;readonly language:FilmWorkLanguage}) {
 const [order,setOrder]=useState<EditingOrder>(ORIGINAL_EDIT);
 const [durations,setDurations]=useState<EditingDurations>(DEFAULT_EDITING_DURATIONS);
 const [elapsed,setElapsed]=useState(0);
 const [playing,setPlaying]=useState(false);
 const timeRef=useRef(0);
 const preview=previewLabels[language], rhythm=rhythmLabels[language];
 const timeline=editingTimeline(order,durations);
 const total=editingTotalDuration(order,durations);
 const cursor=editingShotAtTime(order,durations,elapsed);
 const activeShot=order[cursor]??order[0];
 const format=(ms:number)=>(ms/1000).toLocaleString(language==="nb"?"nb-NO":language,{minimumFractionDigits:1,maximumFractionDigits:1});
 const setTime=(ms:number)=>{timeRef.current=ms;setElapsed(ms);};
 useEffect(()=>{
   if(!playing)return;
   let frame=0;
   const start=performance.now()-timeRef.current;
   const tick=(now:number)=>{
     const position=Math.min(total,Math.max(0,now-start));
     timeRef.current=position;setElapsed(position);
     if(position>=total)setPlaying(false);
     else frame=window.requestAnimationFrame(tick);
   };
   frame=window.requestAnimationFrame(tick);
   return ()=>window.cancelAnimationFrame(frame);
 },[playing,total]);
 const seek=(index:number)=>{setPlaying(false);setTime(timeline[Math.max(0,Math.min(2,index))]?.start??0);};
 const changeOrder=(index:number,direction:-1|1)=>{setPlaying(false);setTime(0);setOrder(old=>moveEditingShot(old,index,direction));};
 const changeDuration=(shot:EditingShot,delta:-1|1)=>{setPlaying(false);setTime(0);setDurations(old=>changeEditingDuration(old,shot,delta));};
 const reset=()=>{setPlaying(false);setTime(0);setOrder(ORIGINAL_EDIT);setDurations(DEFAULT_EDITING_DURATIONS);};
 const startPreview=()=>{if(playing){setPlaying(false);return;}if(timeRef.current>=total)setTime(0);setPlaying(true);};
 const ui=labels[language], shots=ui[kind], first=kind==="chronology"?ui.chronologyFirst:ui.suspenseFirst;
 return <details className="norwegian-editing-lab" data-editing-kind={kind} onToggle={e=>{if(!e.currentTarget.open)setPlaying(false);}}>
  <summary>{ui.title}</summary>
   <NorwegianCanonSpecialStudio title={ui.title} language={language} onModeChange={()=>setPlaying(false)}><p>{ui.note}</p>
  <section className="norwegian-edit-preview" aria-label={preview.viewer} data-edit-preview-state={playing?"playing":"paused"} data-edit-total-ms={total} data-edit-elapsed-ms={Math.floor(elapsed)}>
   <div className="norwegian-edit-preview__screen" data-edit-preview-shot={activeShot}><ShotDrawing kind={kind} shot={activeShot} preview/><p aria-live="off">{ui.position} {cursor+1}/3 · {shots[activeShot]}</p></div>
   <div className="norwegian-edit-preview__transport" role="group" aria-label={preview.viewer}>
    <button type="button" data-edit-preview-prev disabled={cursor===0} onClick={()=>seek(cursor-1)}>{preview.previous}</button>
    <button type="button" data-edit-preview-play onClick={startPreview}>{playing?preview.pause:preview.play}</button>
    <button type="button" data-edit-preview-next disabled={cursor===2} onClick={()=>seek(cursor+1)}>{preview.next}</button>
   </div>
   <label className="norwegian-edit-preview__scrub">{rhythm.position}<input type="range" min={0} max={total} step={50} value={Math.min(total,Math.round(elapsed/50)*50)} aria-label={rhythm.position} data-edit-scrub onChange={e=>{setPlaying(false);setTime(Number(e.currentTarget.value));}}/></label>
   <p className="norwegian-edit-preview__duration">{format(elapsed)} / {format(total)} {rhythm.seconds}</p>
   <div className="norwegian-edit-preview__ruler" aria-label={preview.timeline}>
    {timeline.map((clip,index)=><button key={clip.shot} type="button" data-edit-ruler={clip.shot} style={{flexGrow:clip.duration}} aria-pressed={cursor===index} onClick={()=>seek(index)}>{format(clip.duration)} {rhythm.seconds}</button>)}
   </div>
  </section>
  <div className="norwegian-editing-lab__strip" data-editing-order={editingOrderKey(order)}>
   {order.map((shot,index)=><div className="norwegian-editing-lab__shot" key={shot} data-shot={shot} data-editing-active={cursor===index?"true":"false"}>
    <ShotDrawing kind={kind} shot={shot}/>
    <button type="button" className="norwegian-edit-preview__seek" data-edit-seek={index} aria-pressed={cursor===index} onClick={()=>seek(index)}>{ui.position} {index+1} · {shots[shot]}</button>
    <strong>{ui.position} {index+1} · {shots[shot]}</strong>
    <div className="norwegian-edit-preview__length">
     <button type="button" data-edit-duration="shorter" aria-label={rhythm.shorter+": "+shots[shot]} disabled={durations[shot]<=EDITING_DURATION_MIN} onClick={()=>changeDuration(shot,-1)}>−</button>
     <output data-edit-duration-ms={durations[shot]}>{format(durations[shot])} {rhythm.seconds}</output>
     <button type="button" data-edit-duration="longer" aria-label={rhythm.longer+": "+shots[shot]} disabled={durations[shot]>=EDITING_DURATION_MAX} onClick={()=>changeDuration(shot,1)}>+</button>
    </div>
    <div className="norwegian-visual-lab__controls">
     <button type="button" data-move="earlier" disabled={index===0} onClick={()=>changeOrder(index,-1)}>{ui.earlier}</button>
     <button type="button" data-move="later" disabled={index===2} onClick={()=>changeOrder(index,1)}>{ui.later}</button>
    </div>
   </div>)}
  </div>
  <div className="norwegian-visual-lab__controls"><button type="button" data-editing-reset onClick={reset}>{ui.reset}</button></div>
  <p className="norwegian-editing-lab__status" role="status" aria-live="polite">{ui.opening}: {shots[order[0]]}. {first[order[0]]} {ui.ending}: {shots[order[2]]}.</p>
  <p className="norwegian-edit-preview__rhythm" data-edit-rhythm>{rhythm.rhythm}: {new Set(Object.values(durations)).size===1?rhythm.even:rhythm.uneven}</p>
 </NorwegianCanonSpecialStudio>
  </details>;
}
