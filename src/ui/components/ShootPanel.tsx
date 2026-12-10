import {calculateProductionFinance} from "../../core/studioCareerProductionFinance";
import {ProductionFinancePanel} from "./ProductionFinancePanel";
import {PersonalStrategyPerspectives} from "./PersonalStrategyPerspectives";
import { useMemo, useState } from "react";
import {assignProductionEvent} from "../../core/studioCareerDynamicEvents";
import {SHOOT_SCENES,SHOOT_SCENE_COPY,nextShootScene,previousShootScene,type ShootScene} from "../../core/studioCareerShootSceneCopy";
import type { ShootStrategyId } from "../../core/applyShootStrategy.js";
import type { ProducerPriorityId } from "../../core/applyProducerPriority.js";
import { PRODUCER_PRIORITY_COPY } from "../../core/studioCareerProducerPriorityCopy.js";
import { STUDIO_CAREER_SCRIPT_NOTE_COPY } from "../../core/studioCareerScriptNoteCopy.js";
import { STUDIO_CAREER_SCRIPT_HANDOFF_COPY } from "../../core/studioCareerScriptHandoffCopy.js";
import { calculateShootBudgetPosition } from "../../core/calculateShootBudgetPosition.js";
import { STUDIO_CAREER_SHOOT_COPY } from "../../core/studioCareerShootCopy";
import type { ProjectShootLabel } from "../types.js";
import type { DevelopmentStepResult } from "../demo/createDevelopmentStepRun.js";
import type { ProjectRunContext } from "../demo/createProjectRunContext.js";
import {
  getNextShootDay,
  getShootPreparation,
  getScriptProducerNoteId,
  resolveNextShootDay,
  type ShootDayStepResult,
  type ShootStepResult
} from "../demo/createShootStepRun.js";
import type { PreProductionStepResult } from "../demo/createPreProductionStepRun.js";
import { useFilmWorkLanguage } from "../filmWorkLanguage";
import { ProductionEventPanel } from "./ProductionEventPanel.js";
import { ProducerPriorityPanel } from "./ProducerPriorityPanel.js";
import { OnSetDialoguePanel } from "./OnSetDialoguePanel.js";
import { SceneDifficultyPanel } from "./SceneDifficultyPanel.js";
import { ShootDayResultPanel } from "./ShootDayResultPanel.js";
import { ShootBudgetMonitor } from "./ShootBudgetMonitor.js";
import { ShootEvaluationPanel } from "./ShootEvaluationPanel.js";
import { ShootSchedulePanel } from "./ShootSchedulePanel.js";
import { ShootStrategyPanel } from "./ShootStrategyPanel.js";
import { ShootDecisionPreview } from "./ShootDecisionPreview.js";

interface ShootPanelProps {
  readonly projectContext: ProjectRunContext;
  readonly projectLabel?: ProjectShootLabel;
  readonly developmentResult: DevelopmentStepResult;
  readonly developmentResults?: readonly DevelopmentStepResult[];
  readonly preProductionResult: PreProductionStepResult;
  readonly selectedProductionEventId: string;
  readonly eventMode?:"manual"|"simulation";
  readonly selectedShootStrategyId?: ShootStrategyId;
  readonly selectedProducerPriorityId?: ProducerPriorityId;
  readonly shootDayResults: readonly ShootDayStepResult[];
  readonly shootResult: ShootStepResult | null;
  readonly onSelectProductionEvent: (eventId: string) => void;
  readonly onSelectShootStrategy: (id: ShootStrategyId) => void;
  readonly onSelectProducerPriority: (id: ProducerPriorityId) => void;
  readonly onResolveShootDay: (result: ShootDayStepResult) => void;
  readonly id?: string | undefined;
}

export function ShootPanel({
  projectContext,
  projectLabel = "first film",
  developmentResult,
  developmentResults = [],
  preProductionResult,
  selectedProductionEventId,
  eventMode="manual",
  selectedShootStrategyId = "steady",
  selectedProducerPriorityId = "crew_coordination",
  shootDayResults,
  shootResult,
  onSelectProductionEvent,
  onSelectShootStrategy,
  onSelectProducerPriority,
  onResolveShootDay,
  id
}: ShootPanelProps) {
  const [language] = useFilmWorkLanguage();
  const copy = STUDIO_CAREER_SHOOT_COPY[language];
  const producerCopy = PRODUCER_PRIORITY_COPY[language];
  const scriptCopy = STUDIO_CAREER_SCRIPT_NOTE_COPY[language];
  const handoffCopy = STUDIO_CAREER_SCRIPT_HANDOFF_COPY[language];
  const noteId = getScriptProducerNoteId(developmentResults);
  const preparation = useMemo(
    () => getShootPreparation(projectContext, developmentResult, preProductionResult, noteId),
    [projectContext, developmentResult, preProductionResult, noteId]
  );
  const numberedProject = projectLabel !== "first film";
  const totalDays = preparation.productionSchedule.shootDays.length;
  const currentDay = getNextShootDay(preparation, shootDayResults);
  const latestDay = shootDayResults.at(-1);
  const sceneCopy=SHOOT_SCENE_COPY[language];
  const [screen,setScreen]=useState<{day:number;scene:ShootScene|"result"}>({day:shootDayResults.length,scene:"event"});
  const scene=screen.day===shootDayResults.length?screen.scene:"result";
  const actualBudget=calculateShootBudgetPosition(preparation.productionSchedule,shootDayResults.map(day=>day.shootDayResult));
  const assigned=currentDay&&eventMode==="simulation"?assignProductionEvent(preparation.availableProductionEvents.map(option=>option.event),{projectId:preparation.projectState.id,dayId:currentDay.id,risk:actualBudget.actual.risk,previousEventId:latestDay?.selectedEventId,previousSupport:latestDay?.producerPrioritySummary}):undefined;
  // Preserve an already selected, valid legacy event; otherwise use the assigned daily event.
  const savedEvent=preparation.availableProductionEvents.find(option=>option.event.id===selectedProductionEventId)?.event;
  const effectiveEventId=savedEvent?.id??assigned?.id??"";
  const activeScene=scene==="result"&&latestDay?"result":scene==="result"?"event":!effectiveEventId?"event":scene;
  function goScene(next:ShootScene|"result"){setScreen({day:shootDayResults.length,scene:next});}

  const earlierDays = shootDayResults.slice(0, -1);
  // Preview uses the very same deterministic resolver as the confirmation action.
  // It does not change save state or book any costs before the player confirms.
  const previewResolution = currentDay && effectiveEventId
    ? resolveNextShootDay(preparation, shootDayResults, { selectedProductionEventId:effectiveEventId, selectedShootStrategyId, selectedProducerPriorityId })
    : undefined;
  const previewDay = previewResolution?.shootDayResult;
  const budgetPosition = calculateShootBudgetPosition(
    preparation.productionSchedule,
    shootDayResults.map((day) => day.shootDayResult),
    previewDay
  );

  function resolveDay() {
    if (!effectiveEventId) return;
    onResolveShootDay(resolveNextShootDay(preparation, shootDayResults, { selectedProductionEventId:effectiveEventId, selectedShootStrategyId, selectedProducerPriorityId }));
  }

  return (
    <section className={numberedProject ? "panel shoot-panel shoot-panel--later-project" : "panel shoot-panel"} id={id}>
      <div className="shoot-panel-heading">
        <div>
          <span className="eyebrow">{copy.panel.eyebrow(projectLabel)}</span>
          <h2>{copy.panel.heading(projectLabel)}</h2>
        </div>
        <p>{copy.panel.intro(projectLabel)}</p>
      </div>
      {preparation.scriptRevision && (
        <details className="shoot-scene-background"><summary>{sceneCopy.context}</summary><section className="shoot-desk-section script-to-shoot-handoff" role="status">
          <div className="shoot-section-heading">
            <div>
              <span className="eyebrow">{handoffCopy.heading}</span>
              <h3>{scriptCopy.options[preparation.scriptRevision.noteId].title}</h3>
            </div>
            <p>{handoffCopy.intro}</p>
          </div>
          <p>{scriptCopy.options[preparation.scriptRevision.noteId].tradeoff}</p>
          <strong>{handoffCopy.pressure(preparation.scriptRevision.baselineScenePressure, preparation.scriptRevision.revisedScenePressure)}</strong>
          <p>{handoffCopy.consequence}</p>
        </section></details>
      )}
      {currentDay && (
        <div className="shoot-day-context-strip" aria-label={copy.schedule.eyebrow}>
          <strong>{copy.schedule.dayOf(currentDay.dayNumber, totalDays)}</strong>
          <span>{copy.schedule.plannedScenes}: {currentDay.sceneIds.length}</span>
          <span>{copy.schedule.location}: {preparation.locationName}</span>
        </div>
      )}
      <details className="shoot-context-details">
        <summary>{copy.schedule.heading(projectLabel)} · {copy.difficulty.heading}</summary>
        <ShootSchedulePanel currentDay={currentDay} preparation={preparation} projectLabel={projectLabel} resolvedDays={shootDayResults} />
        <SceneDifficultyPanel projectLabel={projectLabel} summaries={preparation.sceneDifficultySummaries} />
      </details>
      {currentDay && (
        <div className="shoot-scene-workspace" data-shoot-scene={activeScene}>
          <nav className="shoot-scene-track" aria-label={sceneCopy.nav}>{SHOOT_SCENES.map((step,index)=><span key={step} aria-current={activeScene===step?"step":undefined} data-scene-status={activeScene===step?"active":activeScene==="result"||SHOOT_SCENES.indexOf(activeScene)>index?"complete":"pending"}>{index+1}. {sceneCopy[step]}</span>)}</nav>
          <div data-shoot-scene-panel="event" hidden={activeScene!=="event"}><h3 className="shoot-scene-title">{eventMode==="simulation"?sceneCopy.assigned:sceneCopy.situation}</h3>
          <ProductionEventPanel
            inputName={`${projectContext.filmProjectState.id}-production-event`}
            onSelect={onSelectProductionEvent}
            options={eventMode==="simulation"?preparation.availableProductionEvents.filter(option=>option.event.id===effectiveEventId):preparation.availableProductionEvents}
            assigned={eventMode==="simulation"}
            projectLabel={projectLabel}
            selectedProductionEventId={effectiveEventId}
          />
          </div><div data-shoot-scene-panel="team" hidden={activeScene!=="team"}><h3 className="shoot-scene-title">{sceneCopy.teamIntro}</h3>
          {previewResolution?.producerPrioritySummary && (
            <OnSetDialoguePanel
              phase="briefing"
              person={previewResolution.personalSpeaker}
              practicalActionVersion={2}
              eventId={effectiveEventId}
              priority={selectedProducerPriorityId}
              summary={previewResolution.producerPrioritySummary}
              continuity={previewResolution.teamContinuity}
            />
          )}
          <ProducerPriorityPanel eventId={effectiveEventId} inputName={`${projectContext.filmProjectState.id}-producer-priority`} onSelect={onSelectProducerPriority} selectedId={selectedProducerPriorityId} />
          {previewResolution?.producerPrioritySummary && (
            <OnSetDialoguePanel
              phase="response"
              person={previewResolution.personalSpeaker}
              practicalActionVersion={2}
              eventId={effectiveEventId}
              priority={selectedProducerPriorityId}
              summary={previewResolution.producerPrioritySummary}
              continuity={previewResolution.teamContinuity}
            />
          )}
          </div><div data-shoot-scene-panel="strategy" hidden={activeScene!=="strategy"}><h3 className="shoot-scene-title">{sceneCopy.strategyIntro}</h3>
          <ShootStrategyPanel budgetRisk={budgetPosition.projected?.risk ?? budgetPosition.actual.risk} onSelect={onSelectShootStrategy} plannedCost={currentDay.plannedCost} selectedId={selectedShootStrategyId} />
          <PersonalStrategyPerspectives perspectives={previewResolution?.personalPerspectives}/>
          </div><div data-shoot-scene-panel="review" hidden={activeScene!=="review"}><h3 className="shoot-scene-title">{sceneCopy.reviewIntro}</h3>
          {previewResolution && <ShootDecisionPreview result={previewResolution} />}
          <div className="shoot-actions">
            <div>
              <span className="inline-message" role="status">
                {effectiveEventId ? copy.panel.eventSelected : copy.panel.selectEvent}
              </span>
              <small>{copy.panel.dayProgress(currentDay.dayNumber, totalDays, projectLabel)}</small>
            </div>
            <button className="primary-button" disabled={!effectiveEventId} onClick={resolveDay} type="button">{copy.panel.resolveDay(currentDay.dayNumber)}</button>
          </div></div>
          {activeScene!=="result"&&<div className="shoot-scene-controls">{activeScene!=="event"&&<button type="button" className="secondary-button" data-shoot-scene-back="true" onClick={()=>goScene(previousShootScene(activeScene))}>{sceneCopy.back}</button>}{activeScene!=="review"&&<button type="button" className="primary-button" data-shoot-scene-next="true" disabled={!effectiveEventId} onClick={()=>goScene(nextShootScene(activeScene,Boolean(effectiveEventId)))}>{sceneCopy.next}</button>}</div>}
        </div>
      )}
      {latestDay && <div data-shoot-scene-panel="result" hidden={Boolean(currentDay)&&activeScene!=="result"}><h3 className="shoot-scene-title">{sceneCopy.result}</h3><p>{sceneCopy.resultIntro}</p>
        <ShootDayResultPanel dayNumber={shootDayResults.length} key={latestDay.updatedShootDay.id} preparation={preparation} projectLabel={projectLabel} result={latestDay} />
        {currentDay&&<button type="button" className="primary-button" data-shoot-next-day="true" onClick={()=>goScene("event")}>{sceneCopy.nextDay}</button>}
      </div>}
      <details className="shoot-budget-details">
        <summary>{producerCopy.budgetSummary}</summary>
        <ShootBudgetMonitor position={budgetPosition} />
        <ProductionFinancePanel estimate finance={calculateProductionFinance({startingCash:projectContext.studioState.money,baseBudget:preparation.projectState.budget,shootCost:(budgetPosition.projected??budgetPosition.actual).spent+(budgetPosition.projected??budgetPosition.actual).unfilmedPlannedCost,preparationCost:preProductionResult.budgetPriority?.investmentCost??0,contractPremium:preProductionResult.contractPremium??0})}/>
      </details>
      {earlierDays.length > 0 && (
        <details className="shoot-prior-days">
          <summary>{copy.dayResult.priorDays(earlierDays.length)}</summary>
          {earlierDays.map((dayResult, index) => (
            <ShootDayResultPanel dayNumber={index + 1} key={dayResult.updatedShootDay.id} preparation={preparation} projectLabel={projectLabel} result={dayResult} />
          ))}
        </details>
      )}
      {shootResult && <ShootEvaluationPanel projectLabel={projectLabel} result={shootResult} />}
    </section>
  );
}
