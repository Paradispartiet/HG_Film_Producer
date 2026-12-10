import {FilmFinancingPanel} from "./FilmFinancingPanel";
import {calculateProductionFinance} from "../../core/studioCareerProductionFinance";
import {createReleasePlan} from "../../core/createReleasePlan";
import {ProductionFinancePanel} from "./ProductionFinancePanel";
import { useState } from "react";
import { getStudioCareerFestivalInputName, getStudioCareerReleaseStrategyInputName } from "../../core/studioCareerFlow.js";
import { STUDIO_CAREER_RELEASE_COPY } from "../../core/studioCareerReleaseCopy.js";
import { STUDIO_CAREER_RELEASE_HANDOFF_COPY } from "../../core/studioCareerReleaseHandoffCopy.js";
import type { ReleaseStepChoices, ReleaseStepResult } from "../demo/createReleaseStepRun.js";
import { createReleaseStepResult, getReleaseStepOptions } from "../demo/createReleaseStepRun.js";
import type { DevelopmentStepResult } from "../demo/createDevelopmentStepRun.js";
import type { PostProductionStepResult } from "../demo/createPostProductionStepRun.js";
import type { PreProductionStepResult } from "../demo/createPreProductionStepRun.js";
import type { ProjectRunContext } from "../demo/createProjectRunContext.js";
import type { ShootStepResult } from "../demo/createShootStepRun.js";
import { useFilmWorkLanguage } from "../filmWorkLanguage.js";
import type { ProjectReleaseLabel } from "../types.js";
import { AudienceResultPanel } from "./AudienceResultPanel.js";
import { FilmDecisionReviewPanel } from "./FilmDecisionReviewPanel.js";
import { AwardsResultPanel } from "./AwardsResultPanel.js";
import { FestivalSubmissionPanel } from "./FestivalSubmissionPanel.js";
import { ReleaseOutcomeResultPanel } from "./ReleaseOutcomeResultPanel.js";
import { ReleaseStrategyPanel } from "./ReleaseStrategyPanel.js";
import { RevenueResultPanel } from "./RevenueResultPanel.js";
import { ReviewResultPanel } from "./ReviewResultPanel.js";

interface ReleaseStepPanelProps {
  readonly projectContext: ProjectRunContext;
  readonly projectLabel?: ProjectReleaseLabel;
  readonly developmentResult: DevelopmentStepResult;
  readonly preProductionResult: PreProductionStepResult;
  readonly shootResult: ShootStepResult;
  readonly postProductionResult: PostProductionStepResult;
  readonly choices: ReleaseStepChoices;
  readonly result: ReleaseStepResult | null;
  readonly onChange: (choices: ReleaseStepChoices) => void;
  readonly onRelease: (result: ReleaseStepResult) => void;
  readonly id?: string | undefined;
}

const options = getReleaseStepOptions();

export function ReleaseStepPanel({
  projectContext,
  projectLabel = "first film",
  developmentResult,
  preProductionResult,
  shootResult,
  postProductionResult,
  choices,
  result,
  onChange,
  onRelease,
  id
}: ReleaseStepPanelProps) {
  const [validationMessage, setValidationMessage] = useState("");
  const [language] = useFilmWorkLanguage();
  const copy = STUDIO_CAREER_RELEASE_COPY[language];
  const handoffCopy = STUDIO_CAREER_RELEASE_HANDOFF_COPY[language];
  const selectedStrategy=options.releaseStrategies.find(strategy=>strategy.id===choices.releaseStrategyId);
  const finance=result?.productionFinance??(!result?calculateProductionFinance({startingCash:projectContext.studioState.money,baseBudget:preProductionResult.projectState.budget,shootCost:shootResult.shootEvaluation.totalCostSpent,preparationCost:preProductionResult.budgetPriority?.investmentCost??0,contractPremium:preProductionResult.contractPremium??0,marketingCost:selectedStrategy?createReleasePlan(preProductionResult.projectState,selectedStrategy).marketingBudget:0}):undefined);

  function releaseFilm() {
    const message = validateChoices(choices, copy.panel.validation);
    if (message) {
      setValidationMessage(message);
      return;
    }
    try {
      onRelease(createReleaseStepResult(
        projectContext,
        developmentResult,
        preProductionResult,
        shootResult,
        postProductionResult,
        finance?.fundingGap?{...choices,financingChoice:choices.financingChoice??"bridge"}:choices
      ));
      setValidationMessage("");
    } catch (error) {
      setValidationMessage(error instanceof Error ? error.message : copy.panel.errorFallback);
    }
  }

  function updateChoices(nextChoices: ReleaseStepChoices) {
    setValidationMessage("");
    onChange(nextChoices);
  }

  return (
    <section className="panel release-step-panel" id={id}>
      <div className="release-desk-heading">
        <div><span className="eyebrow">{copy.panel.eyebrow}</span><h2>{copy.panel.heading(projectLabel)}</h2><p>{copy.panel.description}</p></div>
        <div className="release-readiness"><span>{copy.panel.lockedCut}</span><strong>{postProductionResult.postProductionEvaluation.lockedCutQuality}</strong><small>{copy.panel.quality}</small></div>
      </div>

      <section className="release-craft-handoff" aria-label={handoffCopy.heading}>
        <h3>{handoffCopy.heading}</h3>
        <p>{handoffCopy.introduction}</p>
        <div className="release-craft-handoff-metrics">
          <div><span>{handoffCopy.lockedCut}</span><strong>{postProductionResult.postProductionEvaluation.lockedCutQuality}/100</strong></div>
          <div><span>{handoffCopy.trailerStrength}</span><strong>{postProductionResult.postProductionEvaluation.trailerScore}/100</strong></div>
          <div><span>{handoffCopy.audienceInterest}</span><strong>{postProductionResult.trailerCutResult.audienceInterest}/100</strong></div>
        </div>
        {postProductionResult.trailerCutResult.note?.trim() && (
          <div className="release-craft-handoff-promise">
            <strong>{handoffCopy.trailerPromise}</strong>
            <p>{postProductionResult.trailerCutResult.note}</p>
          </div>
        )}
        <p>{handoffCopy.explanation}</p>
        <small>{handoffCopy.disclaimer}</small>
      </section>

      <ReleaseStrategyPanel disabled={Boolean(result)} inputName={getStudioCareerReleaseStrategyInputName(projectContext.filmProjectState.id)} onSelect={(releaseStrategyId) => updateChoices({ ...choices, releaseStrategyId })} selectedId={choices.releaseStrategyId} strategies={options.releaseStrategies} />
      <FestivalSubmissionPanel
        disabled={Boolean(result)}
        festivals={options.festivals}
        inputName={getStudioCareerFestivalInputName(projectContext.filmProjectState.id)}
        onSelect={(festivalId) => updateChoices({ ...choices, festivalId })}
        selectedId={choices.festivalId}
        {...(result ? { result: result.festivalSubmissionResult } : {})}
      />

      {finance&&<ProductionFinancePanel finance={finance} estimate={!result&&!selectedStrategy}/>}
      {finance&&selectedStrategy&&(!result||result.financingSettlement)&&<FilmFinancingPanel finance={finance} choice={choices.financingChoice??"bridge"} onChange={financingChoice=>updateChoices({...choices,financingChoice})} settlement={result?.financingSettlement}/>}
      {!result && (
        <div className="release-actions">
          <div><strong>{copy.panel.ready}</strong><span>{copy.panel.readyHint}</span>{validationMessage && <p role="alert">{validationMessage}</p>}</div>
          <button className="primary-button" onClick={releaseFilm} type="button">{copy.panel.releaseButton(projectLabel)}</button>
        </div>
      )}

      {result && (
        <div className="release-results">
          <div className="film-result-strip">
            <Metric label={copy.panel.metrics.filmQuality} value={result.filmResult.quality} />
            <Metric label={copy.panel.metrics.audienceAppeal} value={result.filmResult.audienceAppeal} />
            <Metric label={copy.panel.metrics.criticalAppeal} value={result.filmResult.criticalAppeal} />
            <Metric label={copy.panel.metrics.strategyScore} value={result.releaseStrategyScore.totalScore} />
          </div>
          <FilmDecisionReviewPanel preProductionResult={preProductionResult} shootResult={shootResult} postProductionResult={postProductionResult} releaseResult={result} />
          <ReviewResultPanel critics={options.criticProfiles} reviews={result.reviewResults} />
          <AudienceResultPanel results={result.audienceResults} segments={options.audienceSegments} />
          <RevenueResultPanel result={result.revenueResult} />
          <AwardsResultPanel awards={options.awards} result={result.awardsOutcome} />
          <ReleaseOutcomeResultPanel evaluation={result.releaseOutcomeEvaluation} projectLabel={projectLabel} strategyScore={result.releaseStrategyScore} />
        </div>
      )}
    </section>
  );
}

function Metric({ label, value }: { readonly label: string; readonly value: number }) {
  return <div><span>{label}</span><strong>{value}</strong><small>/100</small></div>;
}

function validateChoices(
  choices: ReleaseStepChoices,
  validation: { readonly strategyAndFestival: string; readonly strategy: string; readonly festival: string }
): string {
  if (!choices.releaseStrategyId && !choices.festivalId) return validation.strategyAndFestival;
  if (!choices.releaseStrategyId) return validation.strategy;
  if (!choices.festivalId) return validation.festival;
  return "";
}
