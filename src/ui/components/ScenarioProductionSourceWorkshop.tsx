import { norwegianCanonSourceWorkshops } from "../data/scenarioProductionSourceWorkshopsNorwegianCanon";
import { useState } from "react";
import { internationalWorkshopDepth } from "../data/internationalWorkshopDepth";
import { evaluateWorkshopStrategy } from "../data/workshopStrategyEvaluation";
import { evaluateNorwegianCanonStrategy } from "../data/norwegianCanonStrategyEvaluation";
import { norwegianCanonStrategyReflection } from "../data/norwegianCanonStrategyReflection";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import {
  getSourceBackedCaseWorkshop,
  isBestSupportedWorkshopOption,
  type SourceBackedCaseWorkshop,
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

const comparisonCopy: Record<FilmWorkLanguage, { readonly title: string; readonly chosen: string; readonly recommended: string; readonly rationale: string }> = {
  en: { title: "Compare all three production choices", chosen: "Your choice", recommended: "Recommended for this goal", rationale: "See the reasoning above for the recommended approach." },
  nb: { title: "Sammenlign de tre produksjonsvalgene", chosen: "Ditt valg", recommended: "Anbefalt for dette målet", rationale: "Se begrunnelsen ovenfor for det anbefalte grepet." },
  fr: { title: "Comparer les trois choix de production", chosen: "Votre choix", recommended: "Recommandé pour cet objectif", rationale: "Voir le raisonnement ci-dessus pour l’approche recommandée." },
  pt: { title: "Comparar as três escolhas de produção", chosen: "A sua escolha", recommended: "Recomendado para este objetivo", rationale: "Consulte a justificação acima para a abordagem recomendada." },
};

const strategyCopy: Record<FilmWorkLanguage, { readonly title: string; readonly progress: string; readonly reflection: string; readonly revise: string }> = {
  en: { title: "Your production strategy", progress: "Decisions considered", reflection: "Connect your three choices", revise: "Consider whether your choices reinforce or contradict each other. Change any choice above to explore a different strategy." },
  nb: { title: "Din produksjonsstrategi", progress: "Produksjonsvalg besvart", reflection: "Se de tre valgene i sammenheng", revise: "Vurder om valgene dine forsterker eller motarbeider hverandre. Endre et valg ovenfor for å utforske en annen strategi." },
  fr: { title: "Votre stratégie de production", progress: "Décisions examinées", reflection: "Relier vos trois choix", revise: "Examinez si vos choix se renforcent ou se contredisent. Modifiez un choix ci-dessus pour explorer une autre stratégie." },
  pt: { title: "A sua estratégia de produção", progress: "Decisões consideradas", reflection: "Relacionar as três escolhas", revise: "Avalie se as escolhas se reforçam ou se contradizem. Altere uma escolha acima para explorar outra estratégia." },
};

const evaluationCopy: Record<FilmWorkLanguage, Record<"title" | "aligned" | "mixed" | "alternative" | "reference" | "revisions" | "selected" | "recommendation" | "caveat", string>> = {
  en: { title: "Assessment of your strategy", aligned: "Your three choices align with the exercise goals.", mixed: "Some choices align with the exercise goals; examine the trade-offs in the others.", alternative: "Your choices follow a different approach from the exercise goals; examine the trade-offs before deciding.", reference: "How the reference strategy works together", revisions: "Choices worth reconsidering", selected: "Your choice", recommendation: "Suggested revision", caveat: "This is feedback against the stated exercise goals, not an artistic grade or proof of historical methods." },
  nb: { title: "Faglig vurdering av strategien din", aligned: "Alle tre valgene samsvarer med øvelsens mål.", mixed: "Noen valg samsvarer med øvelsens mål. Undersøk avveiningene i de øvrige.", alternative: "Du har valgt en annen tilnærming enn øvelsens mål tilsier. Undersøk avveiningene før du bestemmer deg.", reference: "Slik virker den anbefalte strategien sammen", revisions: "Valg det er verdt å revurdere", selected: "Ditt valg", recommendation: "Forslag til endring", caveat: "Dette er tilbakemelding ut fra øvelsens mål, ikke en karakter på kunstnerisk kvalitet eller bevis for historiske metoder." },
  fr: { title: "Évaluation de votre stratégie", aligned: "Vos trois choix correspondent aux objectifs de l’exercice.", mixed: "Certains choix correspondent aux objectifs ; examinez les compromis des autres.", alternative: "Vos choix suivent une autre approche que celle proposée par l’exercice ; examinez les compromis avant de décider.", reference: "Comment fonctionne la stratégie de référence", revisions: "Choix à reconsidérer", selected: "Votre choix", recommendation: "Révision suggérée", caveat: "Ce retour se réfère aux objectifs de l’exercice, non à une note artistique ni à une preuve historique." },
  pt: { title: "Avaliação da sua estratégia", aligned: "As três escolhas correspondem aos objetivos do exercício.", mixed: "Algumas escolhas correspondem aos objetivos; examine os compromissos das restantes.", alternative: "As suas escolhas seguem outra abordagem que a proposta pelo exercício; examine os compromissos antes de decidir.", reference: "Como funciona a estratégia de referência", revisions: "Escolhas a reconsiderar", selected: "A sua escolha", recommendation: "Revisão sugerida", caveat: "Este retorno refere-se aos objetivos do exercício, não a uma nota artística nem a uma prova histórica." },
};

const atlasStrategyCopy: Record<FilmWorkLanguage, Record<"reference" | "reflection" | "missingConsequence" | "reason", string>> = {
  en: { reference: "Reference choices and existing source-based reasoning", reflection: "How would your three choices work together in a single scene? Which department would you coordinate with first, and what would you test before committing?", missingConsequence: "An individual consequence has not yet been authored for this alternative.", reason: "Existing reasoning for the recommended choice" },
  nb: { reference: "Anbefalte valg og eksisterende kildebegrunnelser", reflection: "Hvordan ville de tre valgene fungere sammen i én scene? Hvilken fagavdeling ville du samarbeide med først, og hva ville du teste før du bestemmer deg?", missingConsequence: "En individuell konsekvensforklaring er ennå ikke skrevet for dette alternativet.", reason: "Eksisterende begrunnelse for det anbefalte valget" },
  fr: { reference: "Choix de référence et justifications documentées existantes", reflection: "Comment vos trois choix fonctionneraient-ils dans une même scène ? Avec quel département collaboreriez-vous en premier et que testeriez-vous avant de décider ?", missingConsequence: "Une conséquence individuelle n’a pas encore été rédigée pour cette option.", reason: "Justification existante du choix recommandé" },
  pt: { reference: "Escolhas de referência e justificações documentadas existentes", reflection: "Como funcionariam as três escolhas numa única cena? Com que departamento colaboraria primeiro e o que testaria antes de decidir?", missingConsequence: "Ainda não foi redigida uma consequência individual para esta alternativa.", reason: "Justificação existente da escolha recomendada" },
};

export function ScenarioProductionSourceWorkshop({
  scenarioId,
  language,
  workshopOverride,
  savedSelections,
  onSelectOption,
}: {
  readonly scenarioId: string;
  readonly language: FilmWorkLanguage;
  readonly workshopOverride?: SourceBackedCaseWorkshop;
  readonly savedSelections?: Readonly<Record<string, string>>;
  readonly onSelectOption?: (questionId: string, optionId: string) => void;
}) {
  const workshop = workshopOverride ?? getSourceBackedCaseWorkshop(scenarioId);
  const [localSelections, setSelections] = useState<Record<string, string>>({});
  const selections = savedSelections ?? localSelections;
  if (!workshop) return null;
  const ui = copy[language];
  const isNorwegianDraft = norwegianCanonSourceWorkshops.some(candidate => candidate.scenarioId === workshop.scenarioId);
  const feedback = workshopOverride || isNorwegianDraft ? candidateFeedback[language] : ui;
  const authoredDepth = !workshopOverride && !isNorwegianDraft ? internationalWorkshopDepth[workshop.scenarioId] : undefined;
  const strategyReflection = isNorwegianDraft ? norwegianCanonStrategyReflection[workshop.scenarioId] : authoredDepth?.reflection;
  // Only registered atlas workshops receive the international extension. Studio overrides retain existing behavior.
  const isInternationalAtlas = !isNorwegianDraft && !workshopOverride && workshop.questions.length === 3;
  const norwegianEvaluation = isNorwegianDraft ? evaluateNorwegianCanonStrategy(workshop, selections) : null;
  const evaluation = norwegianEvaluation ?? (isInternationalAtlas ? evaluateWorkshopStrategy(workshop, selections) : null);
  const strategyEnabled = Boolean(strategyReflection) || isInternationalAtlas;
  const strategyDecisions = workshop.questions.map(question => ({ question, option: question.options.find(option => option.id === selections[question.id]) }));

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
          const consequence = strategyEnabled ? selectedOption?.consequence?.[language] : undefined;
          const recommended = question.options.find(option => option.id === question.bestSupportedOptionId);
          const sourceLinks = question.sourceIds.map((id) =>
            workshop.sources.find((source) => source.id === id)
          ).filter((source) => source !== undefined);
          return (
            <article className="scenario-source-workshop__question" key={question.id}>
              <div className="scenario-source-workshop__number">{index + 1} / {workshop.questions.length}</div>
              <h5>{question.prompt[language]}</h5>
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
              {strategyEnabled && selectedOption && (
                <details className="scenario-source-workshop__comparison">
                  <summary>{comparisonCopy[language].title}</summary>
                  <ol>
                    {question.options.map(option => (
                      <li key={option.id} data-option-id={option.id}>
                        <div className="scenario-source-workshop__comparison-label">{option.label[language]}</div>
                        {option.id === selected && <small className="scenario-source-workshop__comparison-chosen">{comparisonCopy[language].chosen}</small>}
                        {option.id === question.bestSupportedOptionId && <small className="scenario-source-workshop__comparison-recommended">{comparisonCopy[language].recommended}</small>}
                        <p>{option.id === question.bestSupportedOptionId ? comparisonCopy[language].rationale : option.consequence?.[language] ?? atlasStrategyCopy[language].missingConsequence}</p>
                      </li>
                    ))}
                  </ol>
                </details>
              )}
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
      {strategyEnabled && (
        <section className="scenario-source-workshop__strategy" aria-label={strategyCopy[language].title}>
          <h5>{strategyCopy[language].title}</h5>
          <p className="scenario-source-workshop__strategy-progress" role="status">{strategyCopy[language].progress}: {strategyDecisions.filter(decision => decision.option).length} / {strategyDecisions.length}</p>
          {strategyDecisions.every(decision => decision.option) && (
            <div className="scenario-source-workshop__strategy-complete">
              <ol>
                {strategyDecisions.map(({ question, option }) => (
                  <li key={question.id} data-question-id={question.id}>
                    <p className="scenario-source-workshop__strategy-question">{question.prompt[language]}</p>
                    <p className="scenario-source-workshop__strategy-choice">{option?.label[language]}</p>
                    {option?.consequence?.[language] && <p className="scenario-source-workshop__strategy-impact">{option.consequence[language]}</p>}
                  </li>
                ))}
              </ol>
              {evaluation && (
                <section className="scenario-source-workshop__evaluation" aria-label={evaluationCopy[language].title}>
                  <h6>{evaluationCopy[language].title}</h6>
                  <p className="scenario-source-workshop__evaluation-alignment" data-alignment={evaluation.alignment} role="status">{evaluationCopy[language][evaluation.alignment]}</p>
                  {norwegianEvaluation ? (
                    <>
                      <h6>{evaluationCopy[language].reference}</h6>
                      <p className="scenario-source-workshop__evaluation-reference">{norwegianEvaluation.reference[language]}</p>
                    </>
                  ) : (
                    <>
                      {authoredDepth && (
                        <>
                          <h6>{evaluationCopy[language].reference}</h6>
                          <p className="scenario-source-workshop__evaluation-reference">{authoredDepth.reference[language]}</p>
                        </>
                      )}
                      <h6>{atlasStrategyCopy[language].reference}</h6>
                      <ol className="scenario-source-workshop__evaluation-source-references">
                        {evaluation.decisions.map(({ question, recommended }) => (
                          <li key={question.id} data-question-id={question.id}>
                            <p className="scenario-source-workshop__evaluation-reference-choice">{recommended.label[language]}</p>
                            <p className="scenario-source-workshop__evaluation-reference-reason">{question.explanation[language]}</p>
                            {question.sourceIds.map(id => workshop.sources.find(source => source.id === id)).filter(source => source !== undefined).map(source => (
                              <a key={source.id} href={source.url} target="_blank" rel="noreferrer">{source.title}</a>
                            ))}
                          </li>
                        ))}
                      </ol>
                    </>
                  )}
                  {evaluation.revisions.length > 0 && (
                    <>
                      <h6>{evaluationCopy[language].revisions}</h6>
                      <ul className="scenario-source-workshop__evaluation-revisions">
                        {evaluation.revisions.map(({ question, selected, recommended }) => (
                          <li key={question.id} data-question-id={question.id}>
                            <p className="scenario-source-workshop__evaluation-selected">{evaluationCopy[language].selected}: {selected.label[language]}</p>
                            {selected.consequence ? <p className="scenario-source-workshop__evaluation-impact">{selected.consequence[language]}</p> : <p className="scenario-source-workshop__evaluation-existing-reason"><small>{atlasStrategyCopy[language].reason}</small> {question.explanation[language]}</p>}
                            <p className="scenario-source-workshop__evaluation-recommendation">{evaluationCopy[language].recommendation}: {recommended.label[language]}</p>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  <p className="scenario-source-workshop__evaluation-caveat">{evaluationCopy[language].caveat}</p>
                </section>
              )}
              <h6>{strategyCopy[language].reflection}</h6>
              <p className="scenario-source-workshop__strategy-reflection">{strategyReflection?.[language] ?? atlasStrategyCopy[language].reflection}</p>
              <p>{strategyCopy[language].revise}</p>
            </div>
          )}
        </section>
      )}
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
      <p className="scenario-source-workshop__caveat">{ui.caveat}</p>
    </section>
  );
}
