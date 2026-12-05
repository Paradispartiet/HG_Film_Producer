import { useState } from "react";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import { clampVisualLabFrame, motionPosition, timingState, VISUAL_LAB_FRAME_COUNT, type VisualLabKind, type VisualLabVariant } from "../../core/norwegianCanonVisualLab";

const labels = {
  en: {title:"Interactive visual experiment",prev:"Previous frame",next:"Next frame",reset:"First frame",frame:"Frame",original:"Original teaching diagram, not footage from the film.", motion:["Equal spacing","Increasing spacing","Compare distances between consecutive frames. Both versions cover the same distance in twelve frames."], timing:["Gesture before reaction","Gesture after reaction","The reaction stays on frames 6–7. Compare how moving the gesture changes the order of the comic beat."], gesture:"Gesture",reaction:"Reaction",idle:"Neutral",active:"Visible",inactive:"Not visible"},
  nb: {title:"Interaktivt visuelt eksperiment",prev:"Forrige bilde",next:"Neste bilde",reset:"Første bilde",frame:"Bilde",original:"Egen pedagogisk illustrasjon, ikke opptak fra filmen.", motion:["Jevn bildeavstand","Økende bildeavstand","Sammenlign avstanden mellom påfølgende bilder. Begge versjoner tilbakelegger samme strekning på tolv bilder."], timing:["Gest før reaksjon","Gest etter reaksjon","Reaksjonen ligger fast på bilde 6–7. Sammenlign hvordan plasseringen av gesten endrer rekkefølgen i det komiske poenget."], gesture:"Gest",reaction:"Reaksjon",idle:"Nøytral",active:"Synlig",inactive:"Ikke synlig"},
  fr: {title:"Expérience visuelle interactive",prev:"Image précédente",next:"Image suivante",reset:"Première image",frame:"Image",original:"Schéma pédagogique original, sans extrait du film.", motion:["Espacement régulier","Espacement croissant","Comparez les distances entre les images successives. Les deux versions parcourent la même distance en douze images."], timing:["Geste avant la réaction","Geste après la réaction","La réaction reste aux images 6–7. Comparez comment la position du geste change l’ordre du temps comique."], gesture:"Geste",reaction:"Réaction",idle:"Neutre",active:"Visible",inactive:"Invisible"},
  pt: {title:"Experiência visual interativa",prev:"Fotograma anterior",next:"Fotograma seguinte",reset:"Primeiro fotograma",frame:"Fotograma",original:"Esquema pedagógico original, sem imagens do filme.", motion:["Espaçamento uniforme","Espaçamento crescente","Compare as distâncias entre fotogramas consecutivos. As duas versões percorrem a mesma distância em doze fotogramas."], timing:["Gesto antes da reação","Gesto depois da reação","A reação mantém-se nos fotogramas 6–7. Compare como a posição do gesto altera a ordem do momento cómico."], gesture:"Gesto",reaction:"Reação",idle:"Neutra",active:"Visível",inactive:"Invisível"},
} as const;

export function NorwegianCanonVisualLab({ kind, language }: { readonly kind: VisualLabKind; readonly language: FilmWorkLanguage }) {
  const [variant, setVariant] = useState<VisualLabVariant>("a");
  const [frame, setFrame] = useState(0);
  const ui = labels[language];
  const copy = ui[kind];
  const state = timingState(frame, variant);
  return (
    <details className="norwegian-visual-lab" data-kind={kind}>
      <summary>{ui.title}</summary>
      <p>{ui.original}</p>
      <div className="norwegian-visual-lab__controls" role="group" aria-label={ui.title}>
        {(["a", "b"] as const).map((v, i) => <button type="button" key={v} data-variant={v} aria-pressed={variant === v} onClick={() => setVariant(v)}>{copy[i]}</button>)}
      </div>
      <svg viewBox="0 0 280 116" className="norwegian-visual-lab__image" aria-hidden="true" focusable="false">
        <rect width="280" height="116" rx="8" fill="#202a36"/>
        {kind === "motion" ? <>
          <path d="M20 92H260" stroke="#9aabbc" strokeWidth="2"/>
          {Array.from({ length: VISUAL_LAB_FRAME_COUNT }, (_, i) => <circle key={i} cx={motionPosition(i, variant)+14} cy="98" r="2.2" fill={i <= frame ? "#f2c06b" : "#536477"}/>)}
          <g data-motion-position={motionPosition(frame, variant)} transform={`translate(${motionPosition(frame, variant)} 61)`}>
            <path d="M0 12H6L12 1H23L31 12H36V25H0Z" fill="#f2c06b"/>
            <circle cx="8" cy="25" r="5" fill="#121820" stroke="#e6edf4"/><circle cx="28" cy="25" r="5" fill="#121820" stroke="#e6edf4"/>
          </g>
        </> : <>
          <rect x="12" y="12" width="122" height="92" rx="6" fill="#35475c"/>
          <rect x="146" y="12" width="122" height="92" rx="6" fill="#304052"/>
          <g data-gesture={String(state.gesture)} transform="translate(73 55)">
            <circle cy="-15" r="10" fill="#f2c06b"/><path d="M0 -4V19M-12 25L0 19L12 25" stroke="#f2c06b" strokeWidth="4" strokeLinecap="round" fill="none"/>
            <path d={state.gesture ? "M0 3L-18 -16M0 3L18 -16" : "M0 3L-12 15M0 3L12 15"} stroke="#f2c06b" strokeWidth="4" strokeLinecap="round"/>
          </g>
          <g data-reaction={String(state.reaction)} transform="translate(207 58)">
            <circle r="29" fill="#c8d9e8"/><circle cx="-9" cy="-7" r={state.reaction ? 4 : 2.5} fill="#202a36"/><circle cx="9" cy="-7" r={state.reaction ? 4 : 2.5} fill="#202a36"/>
            {state.reaction ? <ellipse cy="10" rx="7" ry="9" fill="#202a36"/> : <path d="M-8 10H8" stroke="#202a36" strokeWidth="3" strokeLinecap="round"/>}
          </g>
        </>}
      </svg>
      <div className="norwegian-visual-lab__controls">
        <button type="button" data-action="previous" disabled={frame === 0} onClick={() => setFrame(f => clampVisualLabFrame(f-1))}>{ui.prev}</button>
        <button type="button" data-action="next" disabled={frame === VISUAL_LAB_FRAME_COUNT-1} onClick={() => setFrame(f => clampVisualLabFrame(f+1))}>{ui.next}</button>
        <button type="button" data-action="reset" onClick={() => setFrame(0)}>{ui.reset}</button>
      </div>
      <p className="norwegian-visual-lab__status" role="status" aria-live="polite" data-frame={frame}>{ui.frame} {frame+1}/{VISUAL_LAB_FRAME_COUNT} · {copy[variant === "a" ? 0 : 1]}{kind === "timing" ? ` · ${ui.gesture}: ${state.gesture ? ui.active : ui.inactive} · ${ui.reaction}: ${state.reaction ? ui.active : ui.idle}` : ""}</p>
      <p>{copy[2]}</p>
    </details>
  );
}
