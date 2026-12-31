import { useEffect, useMemo, useState, type ChangeEvent } from "react";

import { FILM_SCHOOL_COURSE_CHROME } from "../../core/filmSchoolCourseChrome";
import { isSelectedFilmSchoolOption } from "../../core/filmProducerChoiceOnlyCopy.js";
import { FilmSchoolPracticeOptions } from "./FilmSchoolPracticeOptions.js";
import { FILM_SCHOOL_COURSE_SURFACE_COPY } from "../../core/filmSchoolCourseSurfaceCopy";
import { getDirectorTermDisplay } from "../../core/directorDisplay";
import { getLightingDesignLessonCopy } from "../../core/filmSchoolLightingDesignLessonCopy";
import {
  LIGHTING_DESIGN_COURSE_LESSONS,
  LIGHTING_DESIGN_COURSE_PROGRESS_STORAGE_KEY,
  LIGHTING_DESIGN_DIRECTOR_ASSIGNMENT_STORAGE_KEY,
  coerceLightingDesignCourseProgress,
  createBlankLightingDesignCourseProgress,
  createLightingDesignDirectorAssignment,
  getLightingDesignCourseCompletionPercent,
  getLightingDesignCourseLessonTerms,
  getLightingDesignLessonMasteryStage,
  isLightingDesignCourseMastered,
  isLightingDesignCourseQuizAnswerCorrect,
  type LightingDesignCourseLesson,
  type LightingDesignCourseProgress,
} from "../../core/filmSchoolLightingDesignCourse";
import { createFilmSlug, type FilmverketRoute, type FilmverketSection } from "../../core/filmverketRoutes";
import type { FilmScenarioSeed } from "../data/filmScenarios";
import { resolveScenarioProductionBrief } from "../data/scenarioProductionBriefs";
import { useFilmWorkLanguage } from "../filmWorkLanguage";
import { FilmSchoolCourseNavigation, type FilmSchoolCourseId } from "./FilmSchoolCourseNavigation";

const navItems: readonly { readonly id: FilmverketSection; readonly label: string }[] = [
  { id: "home", label: "Front page" },
  { id: "producer", label: "Film Producer" },
  { id: "atlas", label: "Film Atlas" },
  { id: "director", label: "Film Director" },
  { id: "school", label: "Film School" },
  { id: "history", label: "Film History" },
  { id: "research", label: "Research" },
];

type FilmSchoolLightingDesignCourseProps = {
  readonly navigate: (route: FilmverketRoute) => void;
  readonly onOpenAtlas: (scenario: FilmScenarioSeed) => void;
  readonly onOpenDirector: (scenario: FilmScenarioSeed) => void;
  readonly onSelectCourse: (courseId: FilmSchoolCourseId) => void;
  readonly scenarios: readonly FilmScenarioSeed[];
};

export function FilmSchoolLightingDesignCourse({
  navigate,
  onOpenAtlas,
  onOpenDirector,
  onSelectCourse,
  scenarios,
}: FilmSchoolLightingDesignCourseProps) {
  const [language] = useFilmWorkLanguage();
  const pilotCopy = {
    nb: { play: "Spill lysoppdraget", note: "Spillbar pilot · norsk · endrer ikke kursprogresjonen" },
    en: { play: "Play the lighting mission", note: "Playable pilot · Norwegian · does not change course progress" },
    fr: { play: "Jouer la mission lumière", note: "Prototype jouable · norvégien · sans effet sur la progression" },
    pt: { play: "Jogar a missão de iluminação", note: "Protótipo jogável · norueguês · não altera o progresso do curso" },
  }[language];
  const chrome = FILM_SCHOOL_COURSE_CHROME[language];
  const surface = FILM_SCHOOL_COURSE_SURFACE_COPY[language].lightingDesign;
  const stageLabels = chrome.stage;
  const [progress, setProgress] = useState<LightingDesignCourseProgress>(() => loadProgress());
  const [quizAnswers, setQuizAnswers] = useState<Readonly<Record<string, number>>>({});
  const lessonExamples = useMemo(
    () => LIGHTING_DESIGN_COURSE_LESSONS.map((lesson, index) => resolveLessonScenario(scenarios, lesson, index)).filter((scenario): scenario is FilmScenarioSeed => Boolean(scenario)),
    [scenarios],
  );
  const [assignmentFilmId, setAssignmentFilmId] = useState(() => lessonExamples[0]?.id ?? scenarios[0]?.id ?? "");
  const activeLesson = LIGHTING_DESIGN_COURSE_LESSONS.find((lesson) => lesson.id === progress.activeLessonId) ?? LIGHTING_DESIGN_COURSE_LESSONS[0];
  const activeIndex = activeLesson ? LIGHTING_DESIGN_COURSE_LESSONS.findIndex((lesson) => lesson.id === activeLesson.id) : 0;
  const activeScenario = activeLesson ? resolveLessonScenario(scenarios, activeLesson, Math.max(0, activeIndex)) : undefined;
  const activeBrief = activeScenario ? resolveScenarioProductionBrief(activeScenario) : undefined;
  const completionPercent = getLightingDesignCourseCompletionPercent(progress);
  const mastered = isLightingDesignCourseMastered(progress);
  const masteredCount = LIGHTING_DESIGN_COURSE_LESSONS.filter((lesson) => getLightingDesignLessonMasteryStage(progress, lesson.id) === "mastered").length;
  const exampleInsights = activeBrief
    ? [...activeBrief.toneTargets.slice(0, 2), ...activeBrief.cinematographyTargets.slice(0, 2)]
    : [];

  useEffect(() => {
    document.title = `Film School · ${chrome.productBrand}`;
  }, [chrome.productBrand]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LIGHTING_DESIGN_COURSE_PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Course remains usable without local storage.
    }
  }, [progress]);

  useEffect(() => {
    if (!activeLesson) return;
    setProgress((current) => current.seenLessonIds.includes(activeLesson.id) ? current : {
      ...current,
      seenLessonIds: [...current.seenLessonIds, activeLesson.id],
      updatedAt: new Date().toISOString(),
    });
  }, [activeLesson]);

  if (!activeLesson) return null;
  const activeCopy = getLightingDesignLessonCopy(language, activeLesson);

  function navigateSection(section: FilmverketSection) {
    navigate(routeForSection(section));
  }

  function selectLesson(lessonId: string) {
    setProgress((current) => ({ ...current, activeLessonId: lessonId, updatedAt: new Date().toISOString() }));
    window.setTimeout(() => document.getElementById("school-active-lighting-design-lesson")?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
  }

  function answerQuiz(lesson: LightingDesignCourseLesson, answerIndex: number) {
    setQuizAnswers((current) => ({ ...current, [lesson.id]: answerIndex }));
    if (!isLightingDesignCourseQuizAnswerCorrect(lesson, answerIndex)) return;
    setProgress((current) => current.understoodLessonIds.includes(lesson.id) ? current : {
      ...current,
      understoodLessonIds: [...current.understoodLessonIds, lesson.id],
      updatedAt: new Date().toISOString(),
    });
  }

  function updatePracticeNote(lessonId: string, note: string) {
    setProgress((current) => ({
      ...current,
      notesByLessonId: { ...current.notesByLessonId, [lessonId]: note },
      updatedAt: new Date().toISOString(),
    }));
  }

  function markPracticeUsed(lessonId: string) {
    const note = progress.notesByLessonId[lessonId]?.trim() ?? "";
    if (!isSelectedFilmSchoolOption(activeCopy.checklist, note)) return;
    setProgress((current) => current.usedLessonIds.includes(lessonId) ? current : {
      ...current,
      usedLessonIds: [...current.usedLessonIds, lessonId],
      updatedAt: new Date().toISOString(),
    });
  }

  function resetCourse() {
    if (!window.confirm(chrome.resetConfirm)) return;
    setProgress(createBlankLightingDesignCourseProgress());
    setQuizAnswers({});
  }

  function startDirectorAssignment() {
    const scenario = lessonExamples.find((candidate) => candidate.id === assignmentFilmId) ?? scenarios.find((candidate) => candidate.id === assignmentFilmId);
    if (!scenario || !mastered) return;
    const filmSlug = createFilmSlug(scenario.film.title, scenario.film.year);
    const assignment = createLightingDesignDirectorAssignment({
      id: scenario.id,
      title: scenario.film.title,
      year: scenario.film.year,
      slug: filmSlug,
    });
    try {
      window.localStorage.setItem(LIGHTING_DESIGN_DIRECTOR_ASSIGNMENT_STORAGE_KEY, JSON.stringify(assignment));
    } catch {
      // Navigation still works if storage is unavailable.
    }
    onOpenDirector(scenario);
  }

  const selectedAnswer = quizAnswers[activeLesson.id];
  const quizCorrect = selectedAnswer !== undefined && isLightingDesignCourseQuizAnswerCorrect(activeLesson, selectedAnswer);
  const practiceNote = progress.notesByLessonId[activeLesson.id] ?? "";
  const stage = getLightingDesignLessonMasteryStage(progress, activeLesson.id);
  const terms = getLightingDesignCourseLessonTerms(activeLesson);
  const remainingModules = LIGHTING_DESIGN_COURSE_LESSONS.length - masteredCount;

  return (
    <div className="filmverket-shell school-course-shell school-lighting-design-course-shell">
      <header className="filmverket-header">
        <button className="filmverket-brand" onClick={() => navigate({ section: "home" })} type="button"><span>{chrome.productMonogram}</span><strong>{chrome.productBrand}</strong></button>
        <nav aria-label={chrome.navAria}>{navItems.map((item) => <button className={item.id === "school" ? "filmverket-nav-button filmverket-nav-button--active" : "filmverket-nav-button"} key={item.id} onClick={() => navigateSection(item.id)} type="button">{item.label}</button>)}</nav>
      </header>

      <main className="film-school-course-page">
        <FilmSchoolCourseNavigation activeCourseId="lightingDesign" language={language} onSelectCourse={onSelectCourse} />

        <section className="school-course-hero school-course-hero--lighting-design">
          <div>
            <span className="filmverket-kicker">Film School · {chrome.foundation} · 4/5</span>
            <h1>{surface.titleLead} <em>{surface.titleEmphasis}</em></h1>
            <a className="school-lighting-pilot-launch" href={`${import.meta.env.BASE_URL}lighting-game.html`}>{pilotCopy.play} <span aria-hidden="true">›</span></a>
            <p className="school-lighting-pilot-note">{pilotCopy.note}</p>
            <p>{surface.heroIntro}</p>
          </div>
          <aside>
            <span>{chrome.courseProgress}</span>
            <strong>{completionPercent}<small>%</small></strong>
            <div className="school-course-progress" aria-label={`${completionPercent}% complete`}><span style={{ width: `${completionPercent}%` }} /></div>
            <p>{masteredCount} / {LIGHTING_DESIGN_COURSE_LESSONS.length} {chrome.modules}</p>
          </aside>
        </section>

        <section className="school-course-summary">
          <div><strong>{LIGHTING_DESIGN_COURSE_LESSONS.length}</strong><span>{chrome.modules}</span></div>
          <div><strong>{new Set(LIGHTING_DESIGN_COURSE_LESSONS.flatMap((lesson) => lesson.termIds)).size}</strong><span>{chrome.terms}</span></div>
          <div><strong>{LIGHTING_DESIGN_COURSE_LESSONS.length}</strong><span>{chrome.filmExamples}</span></div>
          <div><strong>1</strong><span>{chrome.finalAssignment}</span></div>
          <button onClick={resetCourse} type="button">{chrome.resetCourse}</button>
        </section>

        <section className="school-course-workspace">
          <aside className="school-lesson-rail">
            <header><span>{chrome.coursePath}</span><strong>{stageLabels.seen} → {stageLabels.understood} → {stageLabels.used} → {stageLabels.mastered}</strong></header>
            <div>{LIGHTING_DESIGN_COURSE_LESSONS.map((lesson) => { const lessonStage = getLightingDesignLessonMasteryStage(progress, lesson.id); const lessonCopy = getLightingDesignLessonCopy(language, lesson); return <button className={lesson.id === activeLesson.id ? "school-lesson-button is-active" : "school-lesson-button"} key={lesson.id} onClick={() => selectLesson(lesson.id)} type="button"><span>{lesson.number}</span><div><strong>{lessonCopy.title}</strong><small className={`stage-${lessonStage}`}>{stageLabels[lessonStage]}</small></div></button>; })}</div>
          </aside>

          <article className="school-active-lesson" id="school-active-lighting-design-lesson">
            <header className="school-lesson-heading">
              <div><span>{chrome.module} {activeLesson.number} · {stageLabels[stage]}</span><h2>{activeCopy.title}</h2><p>{activeCopy.summary}</p></div>
              <strong>{stage === "mastered" ? `✓ ${stageLabels.mastered}` : stageLabels[stage]}</strong>
            </header>

            <section className="school-principle-card"><span className="filmverket-card-kicker">{chrome.corePrinciple}</span><p>{activeCopy.principle}</p></section>

            <section className="school-term-section">
              <header><span className="filmverket-card-kicker">{chrome.terminology}</span><h3>{chrome.termsYouNeed}</h3></header>
              <div className="school-term-grid">{terms.map((term) => {
                const display = getDirectorTermDisplay(language, term);
                return <article key={term.id}><header><div><strong>{display.primaryTerm}</strong><span>{display.localizedTerm}</span></div><small>{term.level === "foundation" ? chrome.foundationLevel : term.level === "intermediate" ? chrome.intermediateLevel : chrome.advancedLevel}</small></header><p>{display.definition}</p><details><summary>{chrome.directorUse}</summary><p>{display.directorUse}</p><em>{display.example}</em></details></article>;
              })}</div>
            </section>

            <section className="school-film-example">
              <header><div><span className="filmverket-card-kicker">{chrome.seeInFilm}</span><h3>{activeScenario ? `${activeScenario.film.year} · ${activeScenario.film.title}` : `${activeLesson.film.year} · ${activeLesson.film.title}`}</h3></div>{activeScenario ? <button onClick={() => onOpenAtlas(activeScenario)} type="button">{chrome.openInAtlas}</button> : null}</header>
              <p className="school-film-question">{activeCopy.filmAnalysisQuestion}</p>
              {exampleInsights.length > 0 ? <ul>{exampleInsights.map((target) => <li key={target}>{target}</li>)}</ul> : <p>{chrome.missingFilmExample}</p>}
            </section>

            <section className="school-quiz-card">
              <header><span className="filmverket-card-kicker">{chrome.quiz}</span><h3>{activeCopy.quiz.question}</h3></header>
              <div>{activeCopy.quiz.options.map((option, optionIndex) => { const selected = selectedAnswer === optionIndex; const correct = selected && isLightingDesignCourseQuizAnswerCorrect(activeLesson, optionIndex); return <button className={selected ? correct ? "is-selected is-correct" : "is-selected is-wrong" : ""} key={`${optionIndex}:${option}`} onClick={() => answerQuiz(activeLesson, optionIndex)} type="button"><span>{String.fromCharCode(65 + optionIndex)}</span>{option}</button>; })}</div>
              {selectedAnswer !== undefined ? <p className={quizCorrect ? "school-quiz-feedback is-correct" : "school-quiz-feedback is-wrong"}>{quizCorrect ? chrome.correct : chrome.notQuite}{activeCopy.quiz.explanation}</p> : null}
            </section>

            <section className="school-practice-card">
              <header><div><span className="filmverket-card-kicker">{chrome.useItYourself}</span><h3>{chrome.miniExercise}</h3></div><span>{progress.usedLessonIds.includes(activeLesson.id) ? `✓ ${stageLabels.used}` : chrome.notCompleted}</span></header>
              <FilmSchoolPracticeOptions
                lessonId={activeLesson.id}
                options={activeCopy.checklist}
                value={practiceNote}
                completed={progress.usedLessonIds.includes(activeLesson.id)}
                onChange={(choice) => updatePracticeNote(activeLesson.id, choice)}
              />
              <button className="filmverket-primary-action" disabled={!isSelectedFilmSchoolOption(activeCopy.checklist, practiceNote) || progress.usedLessonIds.includes(activeLesson.id)} onClick={() => markPracticeUsed(activeLesson.id)} type="button">{progress.usedLessonIds.includes(activeLesson.id) ? chrome.exerciseUsed : chrome.markExerciseUsed}</button>
            </section>

            <nav className="school-lesson-navigation" aria-label={chrome.courseModuleNavAria}>
              <button disabled={activeIndex <= 0} onClick={() => { const previous = LIGHTING_DESIGN_COURSE_LESSONS[activeIndex - 1]; if (previous) selectLesson(previous.id); }} type="button">{chrome.previousModule}</button>
              <button disabled={activeIndex >= LIGHTING_DESIGN_COURSE_LESSONS.length - 1} onClick={() => { const next = LIGHTING_DESIGN_COURSE_LESSONS[activeIndex + 1]; if (next) selectLesson(next.id); }} type="button">{chrome.nextModule}</button>
            </nav>
          </article>
        </section>

        <section className={mastered ? "school-final-assignment is-unlocked" : "school-final-assignment"}>
          <div><span className="filmverket-kicker">{chrome.finalAssignment}</span><h2>{surface.finalTitle}</h2><p>{surface.finalDescription}</p></div>
          <aside>
            <label><span>{chrome.selectReferenceFilm}</span><select disabled={!mastered} onChange={(event: ChangeEvent<HTMLSelectElement>) => setAssignmentFilmId(event.target.value)} value={assignmentFilmId}>{lessonExamples.map((scenario) => <option key={scenario.id} value={scenario.id}>{scenario.film.year} · {scenario.film.title}</option>)}</select></label>
            <button className="filmverket-primary-action" disabled={!mastered || !assignmentFilmId} onClick={startDirectorAssignment} type="button">{mastered ? chrome.startFinalAssignment : chrome.masterFirst(remainingModules)}</button>
          </aside>
        </section>

        <section className="school-course-roadmap">
          <header><span className="filmverket-kicker">{chrome.foundation}</span><h2>{surface.roadmapTitle}</h2></header>
          <div>{surface.roadmapEntries.map((entry) => <article key={entry.number}><span>{entry.number}</span><div><strong>{entry.title}</strong><p>{entry.description}</p></div><small>{surface.roadmapStatus}</small></article>)}</div>
        </section>
      </main>

      <footer className="filmverket-footer"><span>{chrome.productBrand} · Film School</span><span>{surface.footerFlow}</span></footer>
    </div>
  );
}

function resolveLessonScenario(scenarios: readonly FilmScenarioSeed[], lesson: LightingDesignCourseLesson, fallbackIndex: number): FilmScenarioSeed | undefined {
  const normalizedTitle = normalizeTitle(lesson.film.title);
  return scenarios.find((scenario) => scenario.film.year === lesson.film.year && [scenario.film.title, scenario.film.original_title].map(normalizeTitle).includes(normalizedTitle))
    ?? scenarios[fallbackIndex % Math.max(1, scenarios.length)];
}

function normalizeTitle(value: string): string {
  return value.toLocaleLowerCase("en").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

function loadProgress(): LightingDesignCourseProgress {
  try {
    return coerceLightingDesignCourseProgress(JSON.parse(window.localStorage.getItem(LIGHTING_DESIGN_COURSE_PROGRESS_STORAGE_KEY) ?? "null") as unknown);
  } catch {
    return createBlankLightingDesignCourseProgress();
  }
}

function routeForSection(section: FilmverketSection): FilmverketRoute {
  switch (section) {
    case "home": return { section: "home" };
    case "producer": return { section: "producer" };
    case "atlas": return { section: "atlas" };
    case "director": return { section: "director" };
    case "school": return { section: "school" };
    case "history": return { section: "history" };
    case "research": return { section: "research" };
  }
}
