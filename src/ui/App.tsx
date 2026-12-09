import {STUDIO_FOCUS_COPY} from "../core/studioCareerFocusCopy";
import { useEffect, useState } from "react";
import "./studioCareerFlow.css";
import type { StrategicGoal } from "../domain/career";
import { isDeveloperToolsEnabled } from "../core/developerToolsAccess";
import { STUDIO_CAREER_APP_SHELL_COPY } from "../core/studioCareerAppShellCopy";
import { FILMWORK_PLATFORM_COPY } from "../core/filmWorkPlatformCopy";
import { STUDIO_CAREER_SUMMARY_COPY } from "../core/studioCareerSummaryCopy";
import { STUDIO_CAREER_WORKSPACE_COPY } from "../core/studioCareerWorkspaceCopy";
import { FilmInfoRevenueRoom } from "./components/FilmInfoRevenueRoom";
import { CareerApplicationPanel } from "./components/CareerApplicationPanel";
import { CareerPanel } from "./components/CareerPanel";
import { CompletedPhaseRow } from "./components/CompletedPhaseRow";
import { DevelopmentPanel } from "./components/DevelopmentPanel";
import { DevelopmentResultPanel } from "./components/DevelopmentResultPanel";
import { FilmResultPanel } from "./components/FilmResultPanel";
import { FilmScenarioLibrary } from "./components/FilmScenarioLibrary";
import { GameNavigation } from "./components/GameNavigation";
import { LandingScreen } from "./components/LandingScreen";
import { NextProjectResultPanel } from "./components/NextProjectResultPanel";
import { NextProjectSetupForm } from "./components/NextProjectSetupForm";
import { PostProductionPanel } from "./components/PostProductionPanel";
import { PreProductionPanel } from "./components/PreProductionPanel";
import { ProductionTeamResultPanel } from "./components/ProductionTeamResultPanel";
import { ProjectPipeline } from "./components/ProjectPipeline";
import { ReleasePanel } from "./components/ReleasePanel";
import { ReleaseStepPanel } from "./components/ReleaseStepPanel";
import { ScenarioAlignmentResultPanel } from "./components/ScenarioAlignmentResultPanel";
import { ScenarioAlignmentScorePanel } from "./components/ScenarioAlignmentScorePanel";
import { ScenarioLearningRecapPanel } from "./components/ScenarioLearningRecapPanel";
import { ScenarioPhaseGuidancePanel } from "./components/ScenarioPhaseGuidancePanel";
import { ScenarioProductionBriefPanel } from "./components/ScenarioProductionBriefPanel";
import { ScenarioTargetChecklistPanel } from "./components/ScenarioTargetChecklistPanel";
import { RunSummaryPanel } from "./components/RunSummaryPanel";
import { SetupPanel } from "./components/SetupPanel";
import { ShootPanel } from "./components/ShootPanel";
import { StudioCarryoverPanel } from "./components/StudioCarryoverPanel";
import { StudioCareerWorkshopPanel } from "./components/StudioCareerWorkshopPanel";
import { StudioCareerProductionDebrief } from "./components/StudioCareerProductionDebrief";
import { StudioHeader } from "./components/StudioHeader";
import { SystemStatusPanel } from "./components/SystemStatusPanel";
import { createDemoStudioRun } from "./demo/createDemoStudioRun";
import { createScenarioProjectRun } from "./demo/createScenarioProjectRun";
import { addDevelopmentPipelineStep, type ProjectSetupRun } from "./demo/createProjectSetupRun";
import { createProjectRunContext } from "./demo/createProjectRunContext";
import { createNextProjectStepResult, getNextProjectOptions, type NextProjectChoices } from "./demo/createNextProjectStepRun";
import { useFilmWorkLanguage } from "./filmWorkLanguage";
import { type AppMode, type NextProjectFormErrors } from "./types";
import { careerRunActions, createCareerProject, type CareerFilmProjectRun, type CareerRunState, useCareerRunState } from "./state/careerRunState";
import { getClassicFilmScenarios, getFilmScenarioById, type FilmScenarioSeed } from "./data/filmScenarios";
import { resolveScenarioProductionBrief } from "./data/scenarioProductionBriefs";
import { createScenarioTargetChecklist, getScenarioTargetCount } from "./data/scenarioTargetChecklist";
import { getNextProductionCaseId } from "../core/productionCaseProgress";
import { getStudioCareerActivePanelId, getStudioCareerActivePhase, getStudioCareerCurrentPhaseIndex, getStudioCareerNextProjectFormId, getStudioCareerSummaryProject, shouldCollapseStudioCareerProject, shouldOfferStudioCareerNextProject } from "../core/studioCareerFlow";

const demo = createDemoStudioRun();
const nextProjectOptions = getNextProjectOptions();
const initialNextProjectChoices: NextProjectChoices = { projectTitle: "", genreId: "", scale: "indie", scriptTemplateId: "" };
const developerToolsEnabled = typeof window !== "undefined" && isDeveloperToolsEnabled(window.location.search);

export function App() {
  const [language] = useFilmWorkLanguage();
  const copy = STUDIO_CAREER_APP_SHELL_COPY[language];
  const replacementCopy = FILMWORK_PLATFORM_COPY[language].producer.studioCareer;
  const [view, setView] = useState<"landing" | "game" | "dev" | "scenarios">(developerToolsEnabled ? "dev" : "landing");
  const [mode, setMode] = useState<AppMode>("demo");
  const [pendingScenario, setPendingScenario] = useState<FilmScenarioSeed | null>(null);
  const [resumeRequested, setResumeRequested] = useState(false);
  const { state: careerRun, setState: setCareerRun, hasSave } = useCareerRunState();
  const activeProject = careerRun.projects.at(-1);

  // Continue should reveal the saved active phase, without changing game state.
  useEffect(() => {
    if (!resumeRequested || view !== "game") return;
    if (activeProject) {
      const targetId = activeProject.careerApplicationResult
        ? getStudioCareerNextProjectFormId(activeProject.id)
        : getStudioCareerActivePanelId(activeProject.id);
      document.getElementById(targetId)?.scrollIntoView({ behavior: "auto", block: "start" });
    }
    setResumeRequested(false);
  }, [activeProject, resumeRequested, view]);

  function startStudio(run: ProjectSetupRun) { setCareerRun(careerRunActions.startStudio(run)); }
  function launchClassicScenario(scenario: FilmScenarioSeed) {
    const run = createScenarioProjectRun(scenario);
    setCareerRun(careerRunActions.startStudio(run));
    setMode("setup");
    setView("game");
  }
  function startClassicScenario(scenario: FilmScenarioSeed) {
    // A Production Case also replaces the Studio Career save; do not overwrite it silently.
    if (careerRun.projects.length > 0) { setPendingScenario(scenario); return; }
    launchClassicScenario(scenario);
  }
  function resetCareer() { setCareerRun(careerRunActions.resetCareer()); setMode("setup"); setView("game"); }

  if (view === "landing") {
    return <LandingScreen hasSave={hasSave} savedCareerState={careerRun} onRestoreCareer={(state: CareerRunState) => { setCareerRun(state); setMode("setup"); setView("game"); }} savedProjectTitle={activeProject?.run.project.title} onContinue={() => { setResumeRequested(true); setMode("setup"); setView("game"); }} onProductionCases={() => setView("scenarios")} onStart={() => { resetCareer(); }} />;
  }

  return (
    <div className="app-shell">
      {view === "game" ? (
        <GameNavigation context={activeProject?.run.project.title ?? copy.newStudioFallback} onHome={() => setView("landing")} />
      ) : <nav className="mode-switch" aria-label={copy.navigation.ariaLabel}><div><span className="eyebrow">{copy.productName}</span><strong>{copy.navigation.workspace}</strong></div><div className="mode-switch-buttons">{developerToolsEnabled && <button className={mode === "demo" && view === "dev" ? "mode-button mode-button--active" : "mode-button"} onClick={() => { setMode("demo"); setView("dev"); }} type="button">{copy.navigation.demoInspection}</button>}<button className={view === "scenarios" ? "mode-button mode-button--active" : "mode-button"} onClick={() => setView("scenarios")} type="button">{copy.navigation.productionCases}</button><button className="mode-button" onClick={() => { setMode("setup"); setView("game"); }} type="button">{copy.navigation.experimentalCareer}</button><button className="mode-button" onClick={() => setView("landing")} type="button">{copy.navigation.titleScreen}</button></div></nav>}
      {view === "scenarios" ? <FilmScenarioLibrary onStartScenario={startClassicScenario} /> : mode === "demo" ? <DemoDashboard /> : (careerRun.projects.length > 0 ? <CareerDashboard careerRun={careerRun.projects} onOpenProductionCases={() => setView("scenarios")} onResetCareer={resetCareer} onStartScenario={startClassicScenario} setCareerRun={setCareerRun} /> : <main className="setup-workspace"><SetupPanel onCreate={startStudio} /></main>)}
      {pendingScenario && (
        <div className="filmwork-scenario-reset-backdrop">
          <section aria-label={replacementCopy.replaceHeading} aria-modal="true" className="filmwork-scenario-reset-dialog" role="alertdialog">
            <h2>{replacementCopy.replaceHeading}</h2>
            <p>{replacementCopy.caseReplaceWarning}</p>
            <strong>{pendingScenario.film.title}</strong>
            <div className="filmwork-scenario-reset-actions">
              <button autoFocus className="secondary-button" onClick={() => setPendingScenario(null)} type="button">{replacementCopy.replaceCancel}</button>
              <button className="primary-button" onClick={() => { const scenario = pendingScenario; setPendingScenario(null); launchClassicScenario(scenario); }} type="button">{replacementCopy.caseReplaceConfirm}</button>
            </div>
          </section>
        </div>
      )}
      <footer><span>{copy.productName}</span><span>{view === "dev" ? copy.footer.demoInspection : view === "scenarios" || (activeProject && "classicScenarioId" in activeProject.run && activeProject.run.classicScenarioId) ? copy.footer.productionCases : copy.footer.experimentalCareer}</span></footer>
    </div>
  );
}

function DemoDashboard() {
  const [language] = useFilmWorkLanguage();
  const copy = STUDIO_CAREER_APP_SHELL_COPY[language].demo;
  return <><StudioHeader studio={demo.studio} /><main><div className="dashboard-intro"><div><span className="eyebrow">{copy.kicker}</span><h2>{copy.heading}</h2></div><p>{copy.intro}</p></div><div className="dashboard-grid"><div className="dashboard-main"><ProjectPipeline project={demo.filmProject} steps={demo.pipelineSteps} /><ReleasePanel release={demo.releaseOutcome} /></div><aside className="dashboard-side"><CareerPanel career={demo.careerState} /><FilmResultPanel result={demo.filmResult} /><SystemStatusPanel engines={demo.representedEngines} /></aside></div><FilmInfoRevenueRoom /></main></>;
}

function getRunContext(run: ProjectSetupRun | import("./demo/createNextProjectStepRun").NextProjectStepResult) { return createProjectRunContext(run as ProjectSetupRun & import("./demo/createNextProjectStepRun").NextProjectStepResult); }
function getRunStudio(run: ProjectSetupRun | import("./demo/createNextProjectStepRun").NextProjectStepResult) { return "studio" in run ? run.studio : { name: run.carriedStudio.name, money: run.carriedStudio.money, reputation: run.carriedStudio.reputation, prestige: run.carriedStudio.prestige, currentYear: run.carriedCareerState.currentYear, currentQuarter: run.carriedCareerState.currentQuarter.toUpperCase() }; }
function getStrategicGoal(run: ProjectSetupRun | import("./demo/createNextProjectStepRun").NextProjectStepResult, fallback?: CareerFilmProjectRun): StrategicGoal {
  if ("strategicGoal" in run) return run.strategicGoal;
  if (run.selectedStrategicGoal) return run.selectedStrategicGoal;
  if (fallback) return getStrategicGoal(fallback.run);
  throw new Error("A strategic goal is required for career application.");
}

function CareerDashboard({ careerRun, setCareerRun, onOpenProductionCases, onResetCareer, onStartScenario }: { readonly careerRun: readonly CareerFilmProjectRun[]; readonly setCareerRun: React.Dispatch<React.SetStateAction<{ version: 1; projects: readonly CareerFilmProjectRun[] }>>; readonly onOpenProductionCases: () => void; readonly onResetCareer: () => void; readonly onStartScenario: (scenario: FilmScenarioSeed) => void; }) {
  const [language] = useFilmWorkLanguage();
  const copy = STUDIO_CAREER_APP_SHELL_COPY[language].career;
  const resetCopy = FILMWORK_PLATFORM_COPY[language].producer.studioCareer;
  const [confirmReset, setConfirmReset] = useState(false);
  const [careerView,setCareerView]=useState<"play"|"summary">("play");
  const focusCopy=STUDIO_FOCUS_COPY[language];
  const firstProject = careerRun[0];
  if (!firstProject) return null;
  const latestCareerResult = [...careerRun].reverse().find((project) => project.careerApplicationResult)?.careerApplicationResult;
  const latestProject = getStudioCareerSummaryProject(careerRun);
  const summaryProject = latestProject ?? firstProject;
  const latestGoalProject = [...careerRun].reverse().find(({ run }) => ("strategicGoal" in run && Boolean(run.strategicGoal)) || ("selectedStrategicGoal" in run && Boolean(run.selectedStrategicGoal))) ?? firstProject;
  const summaryStrategicGoal = getStrategicGoal(latestGoalProject.run);
  const isProductionCaseRun = Boolean(latestProject && "classicScenarioId" in latestProject.run && latestProject.run.classicScenarioId);
  const displayedStudio = latestCareerResult ? { name: latestCareerResult.updatedStudio.name, money: latestCareerResult.updatedStudio.money, reputation: latestCareerResult.updatedStudio.reputation, prestige: latestCareerResult.updatedStudio.prestige, currentYear: latestCareerResult.updatedCareerState.currentYear, currentQuarter: latestCareerResult.updatedCareerState.currentQuarter.toUpperCase() } : getRunStudio(firstProject.run);
  function update(action: Parameters<typeof setCareerRun>[0]) { setCareerRun(action); }

  return <><StudioHeader studio={displayedStudio} /><main><div className="game-section-heading"><div><span className="eyebrow">{isProductionCaseRun ? copy.productionCasesKicker : copy.experimentalKicker}</span><h2>{isProductionCaseRun ? copy.productionCasesHeading : copy.experimentalHeading}</h2></div><p>{isProductionCaseRun ? copy.productionCasesIntro : copy.experimentalIntro}</p><button className="secondary-button" onClick={() => setConfirmReset(true)} type="button">{copy.reset}</button></div>
    {confirmReset && (
      <div className="filmwork-career-reset-confirmation" role="group" aria-label={resetCopy.replaceHeading}>
        <strong>{resetCopy.replaceHeading}</strong>
        <p>{resetCopy.replaceWarning}</p>
        <div>
          <button className="secondary-button" onClick={() => setConfirmReset(false)} type="button">{resetCopy.replaceCancel}</button>
          <button className="primary-button" onClick={onResetCareer} type="button">{resetCopy.replaceConfirm}</button>
        </div>
      </div>
    )}
    <nav className="studio-focus-nav" aria-label={focusCopy.summary}><button type="button" data-career-view="play" aria-pressed={careerView==="play"} onClick={()=>setCareerView("play")}>{focusCopy.play}</button><button type="button" data-career-view="summary" aria-pressed={careerView==="summary"} onClick={()=>setCareerView("summary")}>{focusCopy.summary}</button></nav><div className="custom-dashboard-grid studio-focus-grid"><div className="dashboard-main active-workspace" data-career-screen="play" hidden={careerView!=="play"}>{careerRun.map((project, index) => <FilmProjectWorkspace isLatest={index === careerRun.length - 1} key={project.id} onOpenProductionCases={onOpenProductionCases} onStartScenario={onStartScenario} previousProject={index > 0 ? careerRun[index - 1] : undefined} project={project} setCareerRun={update} />)}</div><div className="studio-focus-summary" data-career-screen="summary" hidden={careerView!=="summary"}><RunSummaryPanel careerApplicationResult={summaryProject.careerApplicationResult} developmentResult={summaryProject.developmentResult} postProductionResult={summaryProject.postProductionResult} preProductionResult={summaryProject.preProductionResult} releaseResult={summaryProject.releaseResult} run={summaryProject.run} strategicGoal={summaryStrategicGoal} shootResult={summaryProject.shootResult} onEdit={() => setConfirmReset(true)} /></div></div></main></>;
}

function FilmProjectWorkspace({ project, isLatest, onOpenProductionCases, onStartScenario, previousProject, setCareerRun }: { readonly project: CareerFilmProjectRun; readonly isLatest: boolean; readonly onOpenProductionCases: () => void; readonly onStartScenario: (scenario: FilmScenarioSeed) => void; readonly previousProject: CareerFilmProjectRun | undefined; readonly setCareerRun: React.Dispatch<React.SetStateAction<{ version: 1; projects: readonly CareerFilmProjectRun[] }>>; }) {
  const [language] = useFilmWorkLanguage();
  const workspaceCopy = STUDIO_CAREER_WORKSPACE_COPY[language];
  const [manualExpand, setManualExpand] = useState<boolean | null>(null);
  const [expandedPhaseIds, setExpandedPhaseIds] = useState<readonly number[]>([]);
  const phaseExpanded = (phase: number) => expandedPhaseIds.includes(phase);
  const togglePhase = (phase: number) => setExpandedPhaseIds((current) => current.includes(phase) ? current.filter((candidate) => candidate !== phase) : [...current, phase]);
  const collapsed = shouldCollapseStudioCareerProject({ isLatest, careerApplicationResult: project.careerApplicationResult, manualExpand });
  const pastSummary = project.careerApplicationResult?.pipelineStep;
  const context = getRunContext(project.run);
  const pipeline = project.careerApplicationResult ? [...projectPipeline(project), project.careerApplicationResult.pipelineStep] : projectPipeline(project);
  const currentPhase = getStudioCareerCurrentPhaseIndex(project);
  const actionPanelId = getStudioCareerActivePanelId(project.id);
  const activePanelTarget = getStudioCareerActivePhase(project);
  function scrollToActivePanel() { const targetId = project.careerApplicationResult ? getStudioCareerNextProjectFormId(project.id) : actionPanelId; document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" }); }
  const label = workspaceCopy.workspace.projectLabel(project.projectNumber);
  const lowerLabel = (project.projectNumber === 1 ? "first film" : `film ${project.projectNumber}`) as import("./types").ProjectShootLabel;
  const strategicGoal = getStrategicGoal(project.run, previousProject);
  const classicScenario = "classicScenarioId" in project.run && project.run.classicScenarioId ? getFilmScenarioById(project.run.classicScenarioId) : undefined;
  const classicScenarioBrief = classicScenario ? resolveScenarioProductionBrief(classicScenario) : undefined;
  const classicScenarioTargetCount = classicScenarioBrief ? getScenarioTargetCount(createScenarioTargetChecklist(classicScenarioBrief)) : 0;
  const nextClassicScenario = classicScenario ? getNextClassicScenario(classicScenario.id) : undefined;

  return <section className={collapsed ? "panel next-project-panel next-project-panel--collapsed" : "panel next-project-panel"}>{!isLatest && pastSummary && <div className="past-project-summary"><div><span className="eyebrow">{workspaceCopy.workspace.completeSummary(project.projectNumber)}</span><h3>{project.run.project.title}</h3><p>{pastSummary.detail}</p></div><div className="past-project-summary-actions"><strong>{pastSummary.score}</strong><button className="secondary-button" onClick={() => setManualExpand((current) => current === null ? true : !current)} type="button">{collapsed ? workspaceCopy.completed.showDetails : workspaceCopy.completed.hideDetails}</button></div></div>}{!collapsed && <><ProjectPipeline currentPhase={currentPhase} isCareerComplete={Boolean(project.careerApplicationResult)} isPastProject={!isLatest} isProductionCase={Boolean(classicScenario)} nextProjectNumber={isLatest ? project.projectNumber + 1 : undefined} onNextAction={isLatest ? scrollToActivePanel : undefined} project={project.run.project} steps={pipeline} />{isLatest && !classicScenario && <details className="studio-focus-support" key={activePanelTarget}><summary>{STUDIO_FOCUS_COPY[language].support} <small>{STUDIO_FOCUS_COPY[language].optional}</small></summary><StudioCareerWorkshopPanel phase={activePanelTarget} language={language} /></details>}{classicScenario && <ScenarioProductionBriefPanel onBackToProductionCases={onOpenProductionCases} onStartNextScenario={nextClassicScenario ? () => onStartScenario(nextClassicScenario) : undefined} scenario={classicScenario} />}{classicScenarioBrief && <><ScenarioTargetChecklistPanel brief={classicScenarioBrief} selectedTargetIds={project.selectedScenarioTargetIds ?? []} onChangeSelectedTargetIds={(targetIds) => setCareerRun((state) => careerRunActions.changeScenarioTargetSelections(state, project.id, targetIds))} /><ScenarioAlignmentScorePanel selectedTargetIds={project.selectedScenarioTargetIds ?? []} totalTargets={classicScenarioTargetCount} /><ScenarioPhaseGuidancePanel brief={classicScenarioBrief} currentPhase={currentPhase} /></>}{previousProject?.careerApplicationResult && <div className="next-project-carryover-grid"><StudioCarryoverPanel careerState={previousProject.careerApplicationResult.updatedCareerState} sourceFilmLabel={`film ${previousProject.projectNumber}`} /><StudioCareerProductionDebrief project={previousProject} handoff /></div>}{project.projectNumber > 1 && <NextProjectResultPanel careerApplicationResult={project.careerApplicationResult} developmentResult={project.developmentResult} postProductionResult={project.postProductionResult} preProductionResult={project.preProductionResult} releaseResult={project.releaseResult} result={project.run as never} shootResult={project.shootResult} projectNumber={project.projectNumber} />}{project.developmentResult ? <><CompletedPhaseRow expanded={phaseExpanded(0)} onToggle={() => togglePhase(0)} phaseLabel={workspaceCopy.phases.development.label} step={project.developmentResult.pipelineStep} />{phaseExpanded(0) && <DevelopmentResultPanel projectLabel={label} results={project.developmentResults} />}{project.preProductionResult ? <><CompletedPhaseRow expanded={phaseExpanded(1)} onToggle={() => togglePhase(1)} phaseLabel={workspaceCopy.phases.preProduction.label} step={project.preProductionResult.pipelineStep} />{phaseExpanded(1) && <ProductionTeamResultPanel compact={project.projectNumber === 1} projectLabel={label} result={project.preProductionResult} />}{project.shootResult ? <><CompletedPhaseRow expanded={phaseExpanded(2)} onToggle={() => togglePhase(2)} phaseLabel={workspaceCopy.phases.shoot.label} step={project.shootResult.pipelineStep} />{phaseExpanded(2) && <ShootPanel eventMode={classicScenario?"manual":"simulation"} developmentResult={project.developmentResult} developmentResults={project.developmentResults} id={activePanelTarget === "shoot" ? actionPanelId : undefined} onResolveShootDay={(result) => setCareerRun((state) => careerRunActions.resolveShootDay(state, project.id, result))} onSelectProductionEvent={(eventId) => setCareerRun((state) => careerRunActions.selectProductionEvent(state, project.id, eventId))} onSelectShootStrategy={(strategyId) => setCareerRun((state) => careerRunActions.selectShootStrategy(state, project.id, strategyId))} onSelectProducerPriority={(priorityId) => setCareerRun((state) => careerRunActions.selectProducerPriority(state, project.id, priorityId))} preProductionResult={project.preProductionResult} projectContext={context} projectLabel={lowerLabel} selectedProductionEventId={project.selectedProductionEventId} selectedShootStrategyId={project.selectedShootStrategyId ?? "steady"} selectedProducerPriorityId={project.selectedProducerPriorityId ?? "crew_coordination"} shootDayResults={project.shootDayResults} shootResult={project.shootResult} />}{project.postProductionResult ? <><CompletedPhaseRow expanded={phaseExpanded(3)} onToggle={() => togglePhase(3)} phaseLabel={workspaceCopy.phases.postProduction.label} step={project.postProductionResult.pipelineStep} />{phaseExpanded(3) && <PostProductionPanel developmentResults={project.developmentResults} choices={project.postProductionChoices} id={activePanelTarget === "post-production" ? actionPanelId : undefined} onChange={(choices) => setCareerRun((state) => careerRunActions.changePostProductionChoices(state, project.id, choices))} onLock={(result) => setCareerRun((state) => careerRunActions.lockPostProduction(state, project.id, result))} preProductionResult={project.preProductionResult} projectContext={context} projectLabel={lowerLabel} result={project.postProductionResult} shootResult={project.shootResult} />}{project.releaseResult ? <>{classicScenario && classicScenarioBrief && <><ScenarioAlignmentResultPanel selectedTargetIds={project.selectedScenarioTargetIds ?? []} totalTargets={classicScenarioTargetCount} /><ScenarioLearningRecapPanel brief={classicScenarioBrief} scenarioTitle={classicScenario.film.title} selectedTargetIds={project.selectedScenarioTargetIds ?? []} /></>}<CompletedPhaseRow expanded={phaseExpanded(4)} onToggle={() => togglePhase(4)} phaseLabel={workspaceCopy.phases.release.label} step={project.releaseResult.pipelineStep} />{phaseExpanded(4) && <ReleaseStepPanel choices={project.releaseChoices} developmentResult={project.developmentResult} id={activePanelTarget === "release" ? actionPanelId : undefined} onChange={(choices) => setCareerRun((state) => careerRunActions.changeReleaseChoices(state, project.id, choices))} onRelease={(result) => setCareerRun((state) => careerRunActions.releaseFilm(state, project.id, result))} postProductionResult={project.postProductionResult} preProductionResult={project.preProductionResult} projectContext={context} projectLabel={lowerLabel} result={project.releaseResult} shootResult={project.shootResult} />}{!classicScenario && <StudioCareerProductionDebrief project={project} />}{project.careerApplicationResult ? <><CompletedPhaseRow expanded={phaseExpanded(5)} onToggle={() => togglePhase(5)} phaseLabel={workspaceCopy.phases.careerReview.label} step={project.careerApplicationResult.pipelineStep} />{phaseExpanded(5) && <CareerApplicationPanel id={activePanelTarget === "career-application" ? actionPanelId : undefined} onApply={() => setCareerRun((state) => careerRunActions.applyCareerResult(state, project.id))} projectContext={context} projectLabel={lowerLabel} releaseResult={project.releaseResult} result={project.careerApplicationResult} strategicGoal={strategicGoal} />}</> : <CareerApplicationPanel id={activePanelTarget === "career-application" ? actionPanelId : undefined} onApply={() => setCareerRun((state) => careerRunActions.applyCareerResult(state, project.id))} projectContext={context} projectLabel={lowerLabel} releaseResult={project.releaseResult} result={project.careerApplicationResult} strategicGoal={strategicGoal} />}</> : <ReleaseStepPanel choices={project.releaseChoices} developmentResult={project.developmentResult} id={activePanelTarget === "release" ? actionPanelId : undefined} onChange={(choices) => setCareerRun((state) => careerRunActions.changeReleaseChoices(state, project.id, choices))} onRelease={(result) => setCareerRun((state) => careerRunActions.releaseFilm(state, project.id, result))} postProductionResult={project.postProductionResult} preProductionResult={project.preProductionResult} projectContext={context} projectLabel={lowerLabel} result={project.releaseResult} shootResult={project.shootResult} />}</> : <PostProductionPanel developmentResults={project.developmentResults} choices={project.postProductionChoices} id={activePanelTarget === "post-production" ? actionPanelId : undefined} onChange={(choices) => setCareerRun((state) => careerRunActions.changePostProductionChoices(state, project.id, choices))} onLock={(result) => setCareerRun((state) => careerRunActions.lockPostProduction(state, project.id, result))} preProductionResult={project.preProductionResult} projectContext={context} projectLabel={lowerLabel} result={project.postProductionResult} shootResult={project.shootResult} />}</> : <ShootPanel eventMode={classicScenario?"manual":"simulation"} developmentResult={project.developmentResult} developmentResults={project.developmentResults} id={activePanelTarget === "shoot" ? actionPanelId : undefined} onResolveShootDay={(result) => setCareerRun((state) => careerRunActions.resolveShootDay(state, project.id, result))} onSelectProductionEvent={(eventId) => setCareerRun((state) => careerRunActions.selectProductionEvent(state, project.id, eventId))} onSelectShootStrategy={(strategyId) => setCareerRun((state) => careerRunActions.selectShootStrategy(state, project.id, strategyId))} onSelectProducerPriority={(priorityId) => setCareerRun((state) => careerRunActions.selectProducerPriority(state, project.id, priorityId))} preProductionResult={project.preProductionResult} projectContext={context} projectLabel={lowerLabel} selectedProductionEventId={project.selectedProductionEventId} selectedShootStrategyId={project.selectedShootStrategyId ?? "steady"} selectedProducerPriorityId={project.selectedProducerPriorityId ?? "crew_coordination"} shootDayResults={project.shootDayResults} shootResult={project.shootResult} />}</> : <PreProductionPanel contractOffers={project.preProductionSelections.contractOffers??{}} onChangeContracts={(contractOffers)=>setCareerRun(state=>careerRunActions.changePreProductionSelections(state,project.id,{...project.preProductionSelections,contractOffers}))} developmentResult={project.developmentResult} id={activePanelTarget === "pre-production" ? actionPanelId : undefined} onLock={(result) => setCareerRun((state) => careerRunActions.lockPreProduction(state, project.id, result))} onSelectActors={(selectedActorIds) => setCareerRun((state) => careerRunActions.changePreProductionSelections(state, project.id, { ...project.preProductionSelections, selectedActorIds }))} onSelectCrew={(selectedCrewIds) => setCareerRun((state) => careerRunActions.changePreProductionSelections(state, project.id, { ...project.preProductionSelections, selectedCrewIds }))} onSelectLocation={(selectedLocationId) => setCareerRun((state) => careerRunActions.changePreProductionSelections(state, project.id, { ...project.preProductionSelections, selectedLocationId }))} projectContext={context} projectLabel={lowerLabel} selectedActorIds={project.preProductionSelections.selectedActorIds} selectedCrewIds={project.preProductionSelections.selectedCrewIds} selectedLocationId={project.preProductionSelections.selectedLocationId} selectedBudgetPriorityId={project.preProductionSelections.budgetPriorityId ?? "reserve"} onSelectBudgetPriority={(budgetPriorityId) => setCareerRun((state) => careerRunActions.changePreProductionSelections(state, project.id, { ...project.preProductionSelections, budgetPriorityId }))} />}</> : <DevelopmentPanel completedResults={project.developmentResults} id={activePanelTarget === "development" ? actionPanelId : undefined} onApplyAction={(result) => setCareerRun((state) => careerRunActions.applyDevelopmentAction(state, project.id, result))} onFinishDevelopment={() => setCareerRun((state) => careerRunActions.finishDevelopment(state, project.id))} onSelectPath={(path) => setCareerRun((state) => careerRunActions.selectDevelopmentPath(state, project.id, path))} projectContext={context} projectLabel={label} selectedPath={project.selectedDevelopmentPath} />}{shouldOfferStudioCareerNextProject({ isLatest, careerApplicationResult: project.careerApplicationResult }) && <NextProjectCreator previousProject={project} setCareerRun={setCareerRun} />}</>}</section>;
}

function getNextClassicScenario(scenarioId: string) {
  const scenarios = getClassicFilmScenarios();
  const nextScenarioId = getNextProductionCaseId(scenarios.map((scenario) => scenario.id), scenarioId);
  return nextScenarioId && nextScenarioId !== scenarioId ? getFilmScenarioById(nextScenarioId) : undefined;
}

function projectPipeline(project: CareerFilmProjectRun) {
  const developmentPipeline = project.developmentResult ? addDevelopmentPipelineStep(project.run as ProjectSetupRun, project.developmentResult.pipelineStep) : project.run.pipelineSteps;
  const preProductionPipeline = project.preProductionResult ? [...developmentPipeline, project.preProductionResult.pipelineStep] : developmentPipeline;
  const shootPipeline = project.shootResult ? [...preProductionPipeline, project.shootResult.pipelineStep] : preProductionPipeline;
  const postProductionPipeline = project.postProductionResult ? [...shootPipeline, project.postProductionResult.pipelineStep] : shootPipeline;
  return project.releaseResult ? [...postProductionPipeline, project.releaseResult.pipelineStep] : postProductionPipeline;
}

function NextProjectCreator({ previousProject, setCareerRun }: { readonly previousProject: CareerFilmProjectRun; readonly setCareerRun: React.Dispatch<React.SetStateAction<{ version: 1; projects: readonly CareerFilmProjectRun[] }>>; }) {
  const [language] = useFilmWorkLanguage();
  const copy = STUDIO_CAREER_SUMMARY_COPY[language].nextProject;
  const [choices, setChoices] = useState<NextProjectChoices>(initialNextProjectChoices);
  const [errors, setErrors] = useState<NextProjectFormErrors>({});
  if (!previousProject.careerApplicationResult) return null;
  function createProject() {
    const nextErrors = { ...(!choices.projectTitle.trim() ? { projectTitle: copy.validation.projectTitle } : {}), ...(!choices.genreId ? { genreId: copy.validation.genre } : {}), ...(!choices.scriptTemplateId ? { scriptTemplateId: copy.validation.scriptTemplate } : {}) };
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !previousProject.careerApplicationResult) return;
    const run = createNextProjectStepResult(getRunContext(previousProject.run), previousProject.careerApplicationResult, choices);
    const nextPanelId = getStudioCareerActivePanelId(createCareerProject(run, previousProject.projectNumber + 1).id);
    setCareerRun((state) => careerRunActions.startNextProject(state, run));
    setChoices(initialNextProjectChoices);
    window.setTimeout(() => document.getElementById(nextPanelId)?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
  }
  return <section className="next-project-setup-section" id={getStudioCareerNextProjectFormId(previousProject.id)}><div className="next-project-intro"><div><span className="eyebrow">{copy.creator.completeKicker(previousProject.projectNumber)}</span><h2>{copy.creator.setupHeading(previousProject.projectNumber + 1)}</h2></div><p>{copy.creator.intro}</p></div><NextProjectSetupForm activeStrategicGoalIds={previousProject.careerApplicationResult.updatedCareerState.activeStrategicGoalIds} choices={choices} errors={errors} onChange={(nextChoices) => { setChoices(nextChoices); setErrors({}); }} onSubmit={createProject} options={nextProjectOptions} previousFilmLabel={`Film ${previousProject.projectNumber}`} projectNumber={previousProject.projectNumber + 1} /></section>;
}
