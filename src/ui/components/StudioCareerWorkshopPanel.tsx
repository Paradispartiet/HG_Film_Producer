import { useMemo, useState } from "react";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import type { StudioCareerActivePhase } from "../../core/studioCareerFlow";
import type { WorkshopArea } from "../../core/filmWorkshopLearning";
import { getCareerWorkshopAreas } from "../../core/studioCareerWorkshopLearning";
import { getClassicFilmScenarios } from "../data/filmScenarios";
import { FilmWorkshopCatalogue } from "./FilmWorkshopCatalogue";
import "./filmWorkshopCatalogue.css";

const copy = {
  nb: { title: "Filmverksteder i Studio Career", intro: "Fordyp deg i filmhistoriske produksjonsvalg som er relevante for denne fasen. Frivillig øving – påvirker ikke budsjett, poeng, omdømme eller karrierefremdrift.", close: "Tilbake til karrieren", camera: "Filmfoto", sound: "Lyd", editing: "Klipping", animation: "Animasjon", research: "Research og produksjon" },
  en: { title: "Film workshops in Studio Career", intro: "Explore historical production choices relevant to this phase. Optional practice – no effect on budget, score, reputation or career progression.", close: "Back to career", camera: "Cinematography", sound: "Sound", editing: "Editing", animation: "Animation", research: "Research and production" },
  fr: { title: "Ateliers de cinéma dans Studio Career", intro: "Explorez les choix de production historiques liés à cette phase. Exercices facultatifs, sans effet sur le budget, le score, la réputation ou la progression de carrière.", close: "Retour à la carrière", camera: "Image", sound: "Son", editing: "Montage", animation: "Animation", research: "Recherche et production" },
  pt: { title: "Oficinas de cinema em Studio Career", intro: "Explore escolhas históricas de produção relevantes para esta fase. Prática facultativa, sem efeitos no orçamento, pontuação, reputação ou progresso da carreira.", close: "Voltar à carreira", camera: "Fotografia", sound: "Som", editing: "Montagem", animation: "Animação", research: "Investigação e produção" },
} satisfies Record<FilmWorkLanguage, Record<string, string>>;

function CareerWorkshopWorkspace({ area, language }: { readonly area: WorkshopArea; readonly language: FilmWorkLanguage }) {
  const scenarios = useMemo(() => getClassicFilmScenarios(), []);
  return <FilmWorkshopCatalogue scenarios={scenarios} language={language} initialArea={area} />;
}

export function StudioCareerWorkshopPanel({ phase, language }: { readonly phase: StudioCareerActivePhase; readonly language: FilmWorkLanguage }) {
  const [openArea, setOpenArea] = useState<WorkshopArea | null>(null);
  const ui = copy[language];
  const areas = getCareerWorkshopAreas(phase);
  return <section className="panel studio-career-workshop-panel" aria-label={ui.title}>
    <h3>{ui.title}</h3><p>{ui.intro}</p>
    <div className="film-guide-filters" role="group" aria-label={ui.title}>{areas.map(area => <button key={area} type="button" aria-pressed={openArea === area} onClick={() => setOpenArea(current => current === area ? null : area)}>{ui[area]}</button>)}</div>
    {openArea !== null && <div className="studio-career-workshop-workspace">
      <button type="button" className="secondary-button" onClick={() => setOpenArea(null)}>← {ui.close}</button>
      <CareerWorkshopWorkspace key={openArea} area={openArea} language={language} />
      <button type="button" className="secondary-button" onClick={() => setOpenArea(null)}>← {ui.close}</button>
    </div>}
  </section>;
}
