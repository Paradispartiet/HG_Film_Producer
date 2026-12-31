import { norwegianCanonSourceWorkshops } from "../data/scenarioProductionSourceWorkshopsNorwegianCanon";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { NorwegianCanonVisualLab } from "./NorwegianCanonVisualLab";
import { NorwegianCanonCameraLab } from "./NorwegianCanonCameraLab";
import { NorwegianCanonLightLab } from "./NorwegianCanonLightLab";
import { NorwegianCanonEditingLab } from "./NorwegianCanonEditingLab";
import { NorwegianCanonSoundLab } from "./NorwegianCanonSoundLab";
import { NorwegianCanonComparisonLab } from "./NorwegianCanonComparisonLab";
import { getNorwegianComparisonLab } from "../../core/norwegianCanonComparisonLab";
import { getNorwegianSoundLab } from "../../core/norwegianCanonSoundLab";
import { getNorwegianEditingLab } from "../../core/norwegianCanonEditingLab";
import { getNorwegianLightLab } from "../../core/norwegianCanonLightLab";
import { getNorwegianCameraLab } from "../../core/norwegianCanonCameraLab";
import { getNorwegianVisualLab } from "../../core/norwegianCanonVisualLab";
import { getNorwegianCanonPracticalExercise } from "../data/norwegianCanonPracticalExercises";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import {
  getSourceBackedCaseWorkshop,
  isBestSupportedWorkshopOption,
  type SourceBackedCaseWorkshop,
  type WorkshopQuestion,
} from "../data/scenarioProductionSourceWorkshops";
import "../productionCaseSourceWorkshop.css";

const copy: Record<FilmWorkLanguage, {
  readonly title: string;
  readonly intro: string;
  readonly supported: string;
  readonly reconsider: string;
  readonly sources: string;
  readonly caveat: string;
}> = {
  en: {
    title: "Source-backed production workshop",
    intro: "Choose a historically defensible craft decision, then read why. This is an optional lesson: it does not change the case's approval status or your saved mission progress.",
    supported: "Supported by the cited production evidence",
    reconsider: "The sources point to a different production choice",
    sources: "Check the sources",
    caveat: "Film-specific learning material under editorial review — not a verified playable Production Case.",
  },
  nb: {
    title: "Kildebasert produksjonsverksted",
    intro: "Velg et filmhistorisk forsvarlig produksjonsgrep, og les hvorfor. Dette er en frivillig øvelse som ikke endrer godkjenningen eller den lagrede framgangen din.",
    supported: "Valget støttes av de oppgitte produksjonskildene",
    reconsider: "Kildene peker mot et annet produksjonsvalg",
    sources: "Undersøk kildene",
    caveat: "Filmspesifikt lærestoff under redaksjonell kontroll – ikke et ferdig kildegodkjent produksjonsscenario.",
  },
  fr: {
    title: "Atelier de production documenté",
    intro: "Choisissez une méthode fondée sur les sources, puis lisez l'explication. Cet exercice facultatif ne change ni la validation du cas ni votre progression sauvegardée.",
    supported: "Choix confirmé par les sources de production",
    reconsider: "Les sources indiquent un autre choix de production",
    sources: "Consulter les sources",
    caveat: "Exercice propre au film en révision éditoriale, non un cas de production validé.",
  },
  pt: {
    title: "Oficina de produção baseada em fontes",
    intro: "Escolha uma técnica sustentada por fontes e leia a explicação. Este exercício facultativo não altera a aprovação do caso nem o progresso guardado.",
    supported: "Escolha sustentada pelas fontes de produção",
    reconsider: "As fontes indicam outra escolha de produção",
    sources: "Consultar fontes",
    caveat: "Material específico do filme em revisão editorial; não é um caso de produção aprovado.",
  },
};

const draftIntro: Record<FilmWorkLanguage, string> = {
  en: "Explore an editorial draft exercise inspired by the film. Sources establish context, not necessarily the exact historical production method.",
  nb: "Utforsk en redaksjonell utkastøvelse inspirert av filmen. Kildene gir kontekst, men dokumenterer ikke nødvendigvis den eksakte historiske produksjonsmetoden.",
  fr: "Explorez un exercice provisoire inspiré du film. Les sources établissent le contexte, pas nécessairement la méthode historique exacte.",
  pt: "Explore um exercício provisório inspirado no filme. As fontes estabelecem o contexto, não necessariamente o método histórico exato.",
};
const candidateFeedback: Record<FilmWorkLanguage, { readonly supported: string; readonly reconsider: string }> = {
  en: { supported: "Recommended choice in this draft exercise", reconsider: "Consider the recommended choice in this draft exercise" },
  nb: { supported: "Anbefalt valg i denne utkastøvelsen", reconsider: "Vurder det anbefalte valget i denne utkastøvelsen" },
  fr: { supported: "Choix recommandé dans cet exercice provisoire", reconsider: "Examiner le choix recommandé dans cet exercice provisoire" },
  pt: { supported: "Escolha recomendada neste exercício provisório", reconsider: "Considerar a escolha recomendada neste exercício provisório" },
};

const consequenceCopy: Record<FilmWorkLanguage, { readonly impact: string; readonly recommended: string }> = {
  en: { impact: "Possible consequence of your choice", recommended: "Recommended alternative for this exercise" },
  nb: { impact: "Mulig konsekvens av valget ditt", recommended: "Anbefalt alternativ i denne øvelsen" },
  fr: { impact: "Conséquence possible de votre choix", recommended: "Autre choix recommandé pour cet exercice" },
  pt: { impact: "Possível consequência da sua escolha", recommended: "Alternativa recomendada para este exercício" },
};

const canonProductionPilots = new Set(["scenario_wives_1975","scenario_hope_2019","scenario_uno_2004","scenario_hunger_1966","scenario_reprise_2006","scenario_cold_tracks_1962"]);
const canonProductionLabel = {
 nb:"Lag din egen kortfilm i FilmMaker",
 en:"Make your own short film in FilmMaker (Norwegian pilot)",
 fr:"Créez votre court métrage dans FilmMaker (prototype en norvégien)",
 pt:"Crie a sua curta-metragem no FilmMaker (protótipo em norueguês)",
} as const;
const studioCopy = {
  nb: { open:"Prøv i filmstudioet", start:"Start øvelsen", close:"Tilbake til verkstedet", note:"Praktisk forsøk med en generell modellscene, ikke en gjenskaping av filmen. Øvelsen er på norsk og endrer ikke verkstedsvaret ditt." },
  en: { open:"Try in the film studio", start:"Start practice", close:"Return to workshop", note:"Practice on a generic model scene, not a reconstruction of the film. The pilot is in Norwegian and does not change your workshop answer." },
  fr: { open:"Essayer au studio", start:"Commencer", close:"Retour à l’atelier", note:"Exercice sur une scène générique, sans reconstitution du film. Le prototype est en norvégien et ne modifie pas votre réponse." },
  pt: { open:"Experimentar no estúdio", start:"Iniciar exercício", close:"Voltar à oficina", note:"Exercício numa cena genérica, não uma reconstrução do filme. O protótipo está em norueguês e não altera a sua resposta." },
} as const;

function StudioPractice({question, language, onClose}: {
  question: WorkshopQuestion;
  language: FilmWorkLanguage;
  onClose: () => void;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const [started, setStarted] = useState(false);
  const ui = studioCopy[language];
  useEffect(() => {
    const dialog = modal.current;
    const previous = document.activeElement;
    dialog?.showModal();
    const receive = (event: MessageEvent) => {
      if (event.origin === window.location.origin && frame.current && event.source === frame.current.contentWindow
          && event.data?.type === "filmwork-practice-close") closeRef.current();
    };
    window.addEventListener("message", receive);
    return () => {
      window.removeEventListener("message", receive);
      if (dialog?.open) dialog.close();
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, []);
  return createPortal(
    <dialog ref={modal} className="workshop-studio-dialog" aria-label={ui.open}
      onCancel={event => { event.preventDefault(); onClose(); }}>
      {started ? (
        <iframe ref={frame} title={ui.open} src={`${import.meta.env.BASE_URL}lighting-game.html?renderer=3d&practice=${question.area}`} />
      ) : (
        <div className="workshop-studio-intro">
          <h2>{ui.open}</h2>
          <p>{question.prompt[language]}</p>
          <p className="workshop-studio-note">{ui.note}</p>
          <button type="button" onClick={() => setStarted(true)}>{ui.start}</button>
          <button type="button" onClick={onClose}>{ui.close}</button>
        </div>
      )}
    </dialog>, document.body);
}

export function ScenarioProductionSourceWorkshop({
  scenarioId,
  language,
  workshopOverride,
  enableStudioPractice = false,
  savedSelections,
  onSelectOption,
}: {
  readonly scenarioId: string;
  readonly language: FilmWorkLanguage;
  readonly workshopOverride?: SourceBackedCaseWorkshop;
  readonly enableStudioPractice?: boolean;
  readonly savedSelections?: Readonly<Record<string, string>>;
  readonly onSelectOption?: (questionId: string, optionId: string) => void;
}) {
  const workshop = workshopOverride ?? getSourceBackedCaseWorkshop(scenarioId);
  const [localSelections, setSelections] = useState<Record<string, string>>({});
  const selections = savedSelections ?? localSelections;
  const [practice, setPractice] = useState<WorkshopQuestion | null>(null);
  if (!workshop) return null;
  const ui = copy[language];
  const isNorwegianDraft = norwegianCanonSourceWorkshops.some(candidate => candidate.scenarioId === workshop.scenarioId);
  const practical = isNorwegianDraft ? getNorwegianCanonPracticalExercise(workshop.scenarioId) : undefined;
  const visualLab = isNorwegianDraft ? getNorwegianVisualLab(workshop.scenarioId) : undefined;
  const cameraLab = isNorwegianDraft ? getNorwegianCameraLab(workshop.scenarioId) : undefined;
  const lightLab = isNorwegianDraft ? getNorwegianLightLab(workshop.scenarioId) : undefined;
  const editingLab = isNorwegianDraft ? getNorwegianEditingLab(workshop.scenarioId) : undefined;
  const soundLab = isNorwegianDraft ? getNorwegianSoundLab(workshop.scenarioId) : undefined;
  const comparisonLab = isNorwegianDraft ? getNorwegianComparisonLab(workshop.scenarioId) : undefined;
  const feedback = workshopOverride || isNorwegianDraft ? candidateFeedback[language] : ui;

  return (
    <section className="scenario-source-workshop" aria-label={ui.title}>
      <div className="scenario-source-workshop__heading">
        <h4>{ui.title}</h4>
        <p>{isNorwegianDraft ? draftIntro[language] : ui.intro}</p>
      </div>
      <p className="scenario-source-workshop__intro">{workshop.introduction[language]}</p>

      <div className="scenario-source-workshop__questions">
        {workshop.questions.map((question, index) => {
          const selected = selections[question.id];
          const supported = selected ? isBestSupportedWorkshopOption(question, selected) : null;
          const selectedOption = question.options.find(option => option.id === selected);
          const consequence = isNorwegianDraft ? selectedOption?.consequence?.[language] : undefined;
          const recommended = question.options.find(option => option.id === question.bestSupportedOptionId);
          const sourceLinks = question.sourceIds.map((id) =>
            workshop.sources.find((source) => source.id === id)
          ).filter((source) => source !== undefined);
          return (
            <article className="scenario-source-workshop__question" key={question.id}>
              <div className="scenario-source-workshop__number">{index + 1} / {workshop.questions.length}</div>
              <h5>{question.prompt[language]}</h5>
              {enableStudioPractice && (question.area === "camera" || question.area === "sound") && <button type="button" className="workshop-studio-launch" onClick={() => setPractice(question)}>{studioCopy[language].open}</button>}
              <div className="scenario-source-workshop__choices" role="group" aria-label={question.prompt[language]}>
                {question.options.map((option) => (
                  <button
                    className={`scenario-source-workshop__choice${selected === option.id ? " is-selected" : ""}`}
                    type="button"
                    aria-pressed={selected === option.id}
                    key={option.id}
                    onClick={() => onSelectOption ? onSelectOption(question.id, option.id) : setSelections((old) => ({ ...old, [question.id]: option.id }))}
                  >
                    {option.label[language]}
                  </button>
                ))}
              </div>
              {selected ? (
                <div className="scenario-source-workshop__feedback" role="status" aria-live="polite">
                  <strong>{supported ? feedback.supported : feedback.reconsider}</strong>
                  {consequence && (
                    <div className="scenario-source-workshop__choice-impact">
                      <span className="scenario-source-workshop__impact-label">{consequenceCopy[language].impact}</span>
                      <p>{consequence}</p>
                      {!supported && recommended && (
                        <div className="scenario-source-workshop__recommended">
                          <span className="scenario-source-workshop__impact-label">{consequenceCopy[language].recommended}</span>
                          <p>{recommended.label[language]}</p>
                        </div>
                      )}
                    </div>
                  )}
                  <p className="scenario-source-workshop__explanation">{question.explanation[language]}</p>
                </div>
              ) : null}
              <details className="scenario-source-workshop__sources">
                <summary>{ui.sources} ({sourceLinks.length})</summary>
                <ul>
                  {sourceLinks.map((source) => (
                    <li key={source.id}>
                      <a href={source.url} target="_blank" rel="noreferrer">{source.title}</a>
                      <small>{source.publisher}</small>
                    </li>
                  ))}
                </ul>
              </details>
            </article>
          );
        })}
      </div>
      {isNorwegianDraft && workshop.sources.some(source => !workshop.questions.some(question => question.sourceIds.includes(source.id))) && (
        <details className="scenario-source-workshop__sources">
          <summary>{({"en":"Additional film context (not proof of each production recommendation)","nb":"Supplerende filmhistoriske kilder (ikke bevis for hvert produksjonsvalg)","fr":"Sources contextuelles supplémentaires (sans preuve de chaque choix de production)","pt":"Fontes contextuais adicionais (não comprovam cada escolha de produção)"})[language]}</summary>
          <ul>
            {workshop.sources.filter(source => !workshop.questions.some(question => question.sourceIds.includes(source.id))).map(source => (
              <li key={source.id}><a href={source.url} target="_blank" rel="noreferrer">{source.title}</a><small>{source.publisher}</small></li>
            ))}
          </ul>
        </details>
      )}
      {practical && (
        <details className="scenario-source-workshop__practical">
          <summary>{({ en: "Try it yourself · practical experiment", nb: "Prøv selv · praktisk eksperiment", fr: "À vous de jouer · expérience pratique", pt: "Experimente · exercício prático" })[language]}</summary>
          <p>{practical[language]}</p>
        </details>
      )}
      {visualLab && <NorwegianCanonVisualLab key={workshop.scenarioId} kind={visualLab} language={language} />}
      {cameraLab && <NorwegianCanonCameraLab key={workshop.scenarioId} kind={cameraLab} language={language} />}
      {lightLab && <NorwegianCanonLightLab key={workshop.scenarioId} kind={lightLab} language={language} />}
      {editingLab && <NorwegianCanonEditingLab key={workshop.scenarioId} kind={editingLab} language={language} />}
      {soundLab && <NorwegianCanonSoundLab key={workshop.scenarioId} kind={soundLab} language={language} />}
      {comparisonLab && <NorwegianCanonComparisonLab key={workshop.scenarioId} scenarioId={workshop.scenarioId} lab={comparisonLab} language={language} />}
      {isNorwegianDraft && canonProductionPilots.has(workshop.scenarioId) && (
        <a className="workshop-studio-launch" href={`${import.meta.env.BASE_URL}canon-production.html?canon=${encodeURIComponent(workshop.scenarioId)}`} target="_blank" rel="noopener noreferrer">{canonProductionLabel[language]}</a>
      )}
      <p className="scenario-source-workshop__caveat">{ui.caveat}</p>
      {practice && <StudioPractice question={practice} language={language} onClose={() => setPractice(null)} />}
    </section>
  );
}
