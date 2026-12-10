import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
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

const candidateFeedback: Record<FilmWorkLanguage, { readonly supported: string; readonly reconsider: string }> = {
  en: { supported: "Recommended choice in this draft exercise", reconsider: "Consider the recommended choice in this draft exercise" },
  nb: { supported: "Anbefalt valg i denne utkastøvelsen", reconsider: "Vurder det anbefalte valget i denne utkastøvelsen" },
  fr: { supported: "Choix recommandé dans cet exercice provisoire", reconsider: "Examiner le choix recommandé dans cet exercice provisoire" },
  pt: { supported: "Escolha recomendada neste exercício provisório", reconsider: "Considerar a escolha recomendada neste exercício provisório" },
};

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
  const feedback = workshopOverride ? candidateFeedback[language] : ui;

  return (
    <section className="scenario-source-workshop" aria-label={ui.title}>
      <div className="scenario-source-workshop__heading">
        <h4>{ui.title}</h4>
        <p>{ui.intro}</p>
      </div>
      <p className="scenario-source-workshop__intro">{workshop.introduction[language]}</p>

      <div className="scenario-source-workshop__questions">
        {workshop.questions.map((question, index) => {
          const selected = selections[question.id];
          const supported = selected ? isBestSupportedWorkshopOption(question, selected) : null;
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
                  <p>{question.explanation[language]}</p>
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
      <p className="scenario-source-workshop__caveat">{ui.caveat}</p>
      {practice && <StudioPractice question={practice} language={language} onClose={() => setPractice(null)} />}
    </section>
  );
}
