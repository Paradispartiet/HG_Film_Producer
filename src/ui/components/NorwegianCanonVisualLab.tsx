import { NorwegianCanonSpecialStudio } from "./NorwegianCanonSpecialStudio";
import { useEffect, useState } from "react";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import { clampVisualLabFrame, motionPosition, timingState, VISUAL_LAB_FRAME_COUNT, VISUAL_LAB_PLAYBACK_RATES, visualLabFrameDuration, visualLabAdvance, type VisualLabPlaybackRate, type VisualLabKind, type VisualLabVariant } from "../../core/norwegianCanonVisualLab";

const labels = {
  en: {title:"Interactive visual experiment",prev:"Previous frame",next:"Next frame",reset:"First frame",frame:"Frame",original:"Original teaching diagram, not footage from the film.", motion:["Equal spacing","Increasing spacing","Compare distances between consecutive frames. Both versions cover the same distance in twelve frames."], timing:["Gesture before reaction","Gesture after reaction","The reaction stays on frames 6–7. Compare how moving the gesture changes the order of the comic beat."], gesture:"Gesture",reaction:"Reaction",idle:"Neutral",active:"Visible",inactive:"Not visible"},
  nb: {title:"Interaktivt visuelt eksperiment",prev:"Forrige bilde",next:"Neste bilde",reset:"Første bilde",frame:"Bilde",original:"Egen pedagogisk illustrasjon, ikke opptak fra filmen.", motion:["Jevn bildeavstand","Økende bildeavstand","Sammenlign avstanden mellom påfølgende bilder. Begge versjoner tilbakelegger samme strekning på tolv bilder."], timing:["Gest før reaksjon","Gest etter reaksjon","Reaksjonen ligger fast på bilde 6–7. Sammenlign hvordan plasseringen av gesten endrer rekkefølgen i det komiske poenget."], gesture:"Gest",reaction:"Reaksjon",idle:"Nøytral",active:"Synlig",inactive:"Ikke synlig"},
  fr: {title:"Expérience visuelle interactive",prev:"Image précédente",next:"Image suivante",reset:"Première image",frame:"Image",original:"Schéma pédagogique original, sans extrait du film.", motion:["Espacement régulier","Espacement croissant","Comparez les distances entre les images successives. Les deux versions parcourent la même distance en douze images."], timing:["Geste avant la réaction","Geste après la réaction","La réaction reste aux images 6–7. Comparez comment la position du geste change l’ordre du temps comique."], gesture:"Geste",reaction:"Réaction",idle:"Neutre",active:"Visible",inactive:"Invisible"},
  pt: {title:"Experiência visual interativa",prev:"Fotograma anterior",next:"Fotograma seguinte",reset:"Primeiro fotograma",frame:"Fotograma",original:"Esquema pedagógico original, sem imagens do filme.", motion:["Espaçamento uniforme","Espaçamento crescente","Compare as distâncias entre fotogramas consecutivos. As duas versões percorrem a mesma distância em doze fotogramas."], timing:["Gesto antes da reação","Gesto depois da reação","A reação mantém-se nos fotogramas 6–7. Compare como a posição do gesto altera a ordem do momento cómico."], gesture:"Gesto",reaction:"Reação",idle:"Neutra",active:"Visível",inactive:"Invisível"},
} as const;

const transportCopy:Record<FilmWorkLanguage,{play:string;pause:string;speed:string;fps:string;loop:string;duration:string}> = {
 nb:{play:"Spill animasjon",pause:"Pause",speed:"Visningshastighet",fps:"bilder/s",loop:"Gjenta",duration:"Nominell varighet"},
 en:{play:"Play animation",pause:"Pause",speed:"Playback rate",fps:"frames/s",loop:"Repeat",duration:"Nominal duration"},
 fr:{play:"Lire l’animation",pause:"Pause",speed:"Vitesse de lecture",fps:"images/s",loop:"Répéter",duration:"Durée nominale"},
 pt:{play:"Reproduzir animação",pause:"Pausa",speed:"Velocidade de reprodução",fps:"fotogramas/s",loop:"Repetir",duration:"Duração nominal"}
};
export function NorwegianCanonVisualLab({ kind, language }: { readonly kind: VisualLabKind; readonly language: FilmWorkLanguage }) {
  const [variant, setVariant] = useState<VisualLabVariant>("a");
  const [frame, setFrame] = useState(0);
  const [playing,setPlaying]=useState(false);
  const [rate,setRate]=useState<VisualLabPlaybackRate>(4);
  const [loop,setLoop]=useState(false);
  const transport=transportCopy[language];
  useEffect(()=>{
    if(!playing)return;
    const timer=window.setTimeout(()=>{
      const next=visualLabAdvance(frame,loop);
      setFrame(next.frame);
      if(next.finished)setPlaying(false);
    },visualLabFrameDuration(rate));
    return ()=>window.clearTimeout(timer);
  },[playing,frame,rate,loop]);
  const seek=(next:number)=>{setPlaying(false);setFrame(clampVisualLabFrame(next));};
  const togglePlayback=()=>{
    if(playing){setPlaying(false);return;}
    if(frame===VISUAL_LAB_FRAME_COUNT-1)setFrame(0);
    setPlaying(true);
  };
  const ui = labels[language];
  const copy = ui[kind];
  const state = timingState(frame, variant);
  return (
    <details className="norwegian-visual-lab" data-kind={kind} onToggle={event=>{if(!event.currentTarget.open)setPlaying(false);}}>
      <summary>{ui.title}</summary>
   <NorwegianCanonSpecialStudio title={ui.title} language={language} onModeChange={()=>setPlaying(false)}>
      <p>{ui.original}</p>
      <div className="norwegian-visual-lab__controls" role="group" aria-label={ui.title}>
        {(["a", "b"] as const).map((v, i) => <button type="button" key={v} data-variant={v} aria-pressed={variant === v} onClick={() => {setPlaying(false);setVariant(v);}}>{copy[i]}</button>)}
      </div>
      <svg viewBox="0 0 280 116" data-special-art={kind} className="norwegian-visual-lab__image" aria-hidden="true" focusable="false">
        <rect width="280" height="116" rx="8" fill="#202a36"/>
        {kind === "motion" ? <>
          <path d="M0 56L37 23L76 44L119 15L161 48L205 21L280 55V90H0Z" fill="#52665d"/>
          <path d="M0 57L56 45L111 60L175 41L280 64V90H0Z" fill="#879078"/>
          <path d="M0 80H280V116H0Z" fill="#4a4946"/>
          <path d="M0 89H280M0 109H280" stroke="#9f937c" strokeWidth="1"/>
          <path d="M20 92H260" stroke="#9aabbc" strokeWidth="2"/>
          {Array.from({length:9},(_,i)=><path key={i} d={`M${i*34} 104h15`} stroke="#d7c9a6" opacity=".55" strokeWidth="1.5"/> )}
          {Array.from({ length: VISUAL_LAB_FRAME_COUNT }, (_, i) => <circle key={i} cx={motionPosition(i, variant)+14} cy="98" r="2.2" fill={i <= frame ? "#f2c06b" : "#536477"}/>)}
          <g data-motion-position={motionPosition(frame, variant)} transform={`translate(${motionPosition(frame, variant)} 61)`}>
            <path d="M-3 24H39L35 27H0Z" fill="#191b1e"/>
            <path d="M0 12H6L12 1H23L31 12H36V25H0Z" fill="#b77c3f" stroke="#e7c18a" strokeWidth=".7"/>
            <path d="M13 4H22L28 12H9Z" fill="#a5c4c6" stroke="#384b4b" strokeWidth=".6"/>
            <path d="M2 15H34M17 13V24" stroke="#dfb77b" strokeWidth="1"/>
            <rect x="32" y="17" width="4" height="4" fill="#efe1a4"/>
            <circle cx="8" cy="25" r="5" fill="#121820" stroke="#e6edf4"/><circle cx="28" cy="25" r="5" fill="#121820" stroke="#e6edf4"/>
          </g>
        </> : <>
          <rect x="12" y="12" width="122" height="92" rx="6" fill="#d8c8ad"/>
          <path d="M20 28H126M20 43H126M20 58H126M20 73H126M20 88H126" stroke="#9a8a76" opacity=".35"/>
          <rect x="146" y="12" width="122" height="92" rx="6" fill="#6f8880"/>
          <path d="M152 82L263 68V98H152Z" fill="#52675e"/>
          <rect x="237" y="18" width="24" height="48" fill="#b5c4b4" opacity=".65"/>
          <g data-gesture={String(state.gesture)} transform="translate(73 55)">
            <circle cy="-15" r="10" fill="#deb77b" stroke="#51463a" strokeWidth="1.5"/><path d="M-3 -18H-1M3 -18H5M-3 -12H4" stroke="#51463a" strokeWidth="1.2"/><path d="M0 -4V19M-12 25L0 19L12 25" stroke="#51463a" strokeWidth="4" strokeLinecap="round" fill="none"/>
            <path d={state.gesture ? "M0 3L-18 -16M0 3L18 -16" : "M0 3L-12 15M0 3L12 15"} stroke="#51463a" strokeWidth="4" strokeLinecap="round"/>
          </g>
          <g data-reaction={String(state.reaction)} transform="translate(207 58)">
            <path d="M-43 45Q-35 18 0 17Q35 18 43 45Z" fill="#455e60"/>
            <circle r="29" fill="#dec1a7"/><path d="M-27 -10Q-32 -40 0 -33Q29 -33 29 -9L12 -21L-7 -17Z" fill="#5c4339"/><circle cx="-9" cy="-7" r={state.reaction ? 4 : 2.5} fill="#202a36"/><circle cx="9" cy="-7" r={state.reaction ? 4 : 2.5} fill="#202a36"/>
            {state.reaction ? <ellipse cy="10" rx="7" ry="9" fill="#202a36"/> : <path d="M-8 10H8" stroke="#202a36" strokeWidth="3" strokeLinecap="round"/>}
          </g>
        </>}
      </svg>
      <div className="norwegian-visual-lab__controls">
        <button type="button" data-action="previous" disabled={frame === 0} onClick={() => seek(frame-1)}>{ui.prev}</button>
        <button type="button" data-action="next" disabled={frame === VISUAL_LAB_FRAME_COUNT-1} onClick={() => seek(frame+1)}>{ui.next}</button>
        <button type="button" data-action="reset" onClick={() => seek(0)}>{ui.reset}</button>
      </div>
      <section className="norwegian-animation-transport" data-animation-state={playing?"playing":"paused"} data-animation-rate={rate}>
        <div className="norwegian-animation-transport__row">
          <button type="button" data-animation-play onClick={togglePlayback}>{playing?transport.pause:transport.play}</button>
          <button type="button" data-animation-loop aria-pressed={loop} onClick={()=>{setPlaying(false);setLoop(old=>!old);}}>{transport.loop}</button>
        </div>
        <div className="norwegian-animation-transport__row" role="group" aria-label={transport.speed}>
          {VISUAL_LAB_PLAYBACK_RATES.map(value=><button type="button" key={value} data-animation-speed={value} aria-pressed={rate===value} onClick={()=>{setPlaying(false);setRate(value);}}>{value} {transport.fps}</button>)}
        </div>
        <p>{transport.duration}: {(VISUAL_LAB_FRAME_COUNT/rate).toLocaleString(language==="nb"?"nb-NO":language)} s</p>
      </section>
      <div className="norwegian-special-studio__frames" role="group" aria-label={ui.frame}>
       {Array.from({length:VISUAL_LAB_FRAME_COUNT},(_,index)=><button type="button" key={index} data-frame-jump={index} aria-label={ui.frame+" "+(index+1)} aria-pressed={frame===index} onClick={()=>seek(index)}>{index+1}</button>)}
      </div>
      <p className="norwegian-visual-lab__status" role="status" aria-live={playing?"off":"polite"} data-frame={frame}>{ui.frame} {frame+1}/{VISUAL_LAB_FRAME_COUNT} · {copy[variant === "a" ? 0 : 1]}{kind === "timing" ? ` · ${ui.gesture}: ${state.gesture ? ui.active : ui.inactive} · ${ui.reaction}: ${state.reaction ? ui.active : ui.idle}` : ""}</p>
      <p>{copy[2]}</p>
    </NorwegianCanonSpecialStudio>
  </details>
  );
}
