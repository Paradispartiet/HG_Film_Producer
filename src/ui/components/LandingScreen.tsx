import { useEffect, useMemo, useRef, useState } from "react";

import { createFilmSlug, type FilmverketRoute } from "../../core/filmverketRoutes";
import { getClassicFilmScenarios } from "../data/filmScenarios";
import type { CareerRunState } from "../state/careerRunState";
import { useFilmverketHashRoute } from "../routing/useFilmverketHashRoute";
import { DirectorCourseAssignmentBanner } from "./DirectorCourseAssignmentBanner";
import { DirectorKnowledgeDesk } from "./DirectorKnowledgeDesk";
import { DirectorPracticeCoach } from "./DirectorPracticeCoach";
import { FilmAtlasExperience } from "./FilmAtlasExperience";
import { FilmWorkAppNavigation } from "./FilmWorkAppNavigation";
import { FilmCraftLibraryOverlay } from "./FilmCraftLibraryOverlay";
import { FilmDirectorExperience } from "./FilmDirectorExperience";
import { FilmHistoryExperience } from "./FilmHistoryExperience";
import { FilmResearchControlRoom } from "./FilmResearchControlRoom";
import { FilmSchoolCameraCourse } from "./FilmSchoolCameraCourse";
import { FilmSchoolCourseNavigation, type FilmSchoolCourseId } from "./FilmSchoolCourseNavigation";
import { FilmSchoolEditingSoundCourse } from "./FilmSchoolEditingSoundCourse";
import { FilmSchoolLightingDesignCourse } from "./FilmSchoolLightingDesignCourse";
import { FilmSchoolOverview } from "./FilmSchoolOverview";
import { FilmSchoolPerformanceCourse } from "./FilmSchoolPerformanceCourse";
import { FilmSchoolScreenplayCourse } from "./FilmSchoolScreenplayCourse";
import { RoutedFilmverketPlatform } from "./RoutedFilmverketPlatform";
import { FilmStudioHub } from "./FilmStudioHub";
import { useFilmWorkLanguage } from "../filmWorkLanguage";

const SCHOOL_ACTIVE_COURSE_STORAGE_KEY = "hg_film_school_active_course_v1";

interface LandingScreenProps {
  readonly onStart: () => void;
  readonly onContinue: () => void;
  readonly onProductionCases: () => void;
  readonly hasSave: boolean;
  readonly savedCareerState: CareerRunState;
  readonly onRestoreCareer: (state: CareerRunState) => void;
  readonly savedProjectTitle?: string | undefined;
}

export function LandingScreen(props: LandingScreenProps) {
  const { navigate, route } = useFilmverketHashRoute();
  const [language] = useFilmWorkLanguage();
  const [studioMode, setStudioMode] = useState(() => new URLSearchParams(window.location.search).get("studio") === "1");
  const scenarios = useMemo(() => getClassicFilmScenarios(), []);
  const previousNonResearchRoute = useRef<FilmverketRoute>({ section: "home" });
  const [schoolCourseId, setSchoolCourseId] = useState<FilmSchoolCourseId>(() => loadSchoolCourseId());
  const directorRoute = route.section === "director" ? route : undefined;

  useEffect(() => {
    if (route.section !== "research") previousNonResearchRoute.current = route;
  }, [route]);

  function openScenario(scenarioId: string, destination: "atlas" | "director") {
    const scenario = scenarios.find((candidate) => candidate.id === scenarioId);
    if (!scenario) return;
    const filmSlug = createFilmSlug(scenario.film.title, scenario.film.year);
    navigate(destination === "atlas" ? { section: "atlas", filmSlug } : { section: "director", filmSlug });
  }

  function selectSchoolCourse(courseId: FilmSchoolCourseId) {
    setSchoolCourseId(courseId);
    try {
      window.localStorage.setItem(SCHOOL_ACTIVE_COURSE_STORAGE_KEY, courseId);
    } catch {
      // Course switching still works for the current session.
    }
  }

  function renderFilmSchool() {
    const sharedProps = {
      navigate,
      onOpenAtlas: (scenario: ReturnType<typeof getClassicFilmScenarios>[number]) => openScenario(scenario.id, "atlas"),
      onOpenDirector: (scenario: ReturnType<typeof getClassicFilmScenarios>[number]) => openScenario(scenario.id, "director"),
      scenarios,
    };
    if (schoolCourseId === "overview") {
      return (
        <FilmSchoolOverview
          navigate={navigate}
          onOpenDirector={sharedProps.onOpenDirector}
          onSelectCourse={selectSchoolCourse}
          scenarios={scenarios}
        />
      );
    }
    if (schoolCourseId === "performance") {
      return <FilmSchoolPerformanceCourse {...sharedProps} onSelectCourse={selectSchoolCourse} />;
    }
    if (schoolCourseId === "camera") {
      return <FilmSchoolCameraCourse {...sharedProps} onSelectCourse={selectSchoolCourse} />;
    }
    if (schoolCourseId === "lightingDesign") {
      return <FilmSchoolLightingDesignCourse {...sharedProps} onSelectCourse={selectSchoolCourse} />;
    }
    if (schoolCourseId === "editingSound") {
      return <FilmSchoolEditingSoundCourse {...sharedProps} onSelectCourse={selectSchoolCourse} />;
    }
    return (
      <>
        <FilmSchoolCourseNavigation activeCourseId="screenplay" onSelectCourse={selectSchoolCourse} />
        <FilmSchoolScreenplayCourse {...sharedProps} />
      </>
    );
  }

  if (studioMode && route.section === "home") return <FilmStudioHub navigate={navigate} hasSave={props.hasSave} savedProjectTitle={props.savedProjectTitle} onContinue={props.onContinue} onClassic={() => {setStudioMode(false); const url = new URL(window.location.href); url.searchParams.delete("studio"); window.history.replaceState(null, "", url);}} />;

  return (
    <>
      <div className="filmwork-app-shell">
        <FilmWorkAppNavigation navigate={navigate} route={route} />
        <div className="filmwork-app-content">
        {route.section === "home" && <button type="button" className="studio-hub-launch" onClick={() => {setStudioMode(true); const url = new URL(window.location.href); url.searchParams.set("studio", "1"); window.history.replaceState(null, "", url);}}>{({nb:"Åpne det nye Filmstudioet",en:"Open the new film studio",fr:"Ouvrir le nouveau studio",pt:"Abrir o novo estúdio"})[language]}</button>}
      {directorRoute ? (
        <FilmDirectorExperience navigate={navigate} route={directorRoute} />
      ) : route.section === "school" ? (
        renderFilmSchool()
      ) : route.section === "atlas" ? (
        <FilmAtlasExperience navigate={navigate} onProductionCases={props.onProductionCases} route={route} />
      ) : route.section === "history" ? (
        <FilmHistoryExperience navigate={navigate} />
      ) : (
        <RoutedFilmverketPlatform {...props} navigate={navigate} route={route} />
      )}
        </div>
      </div>
      <DirectorCourseAssignmentBanner filmSlug={directorRoute?.filmSlug} visible={route.section === "director"} />
      <DirectorPracticeCoach visible={route.section === "director"} />
      <DirectorKnowledgeDesk visible={route.section === "director"} />
      <FilmCraftLibraryOverlay />
      <FilmResearchControlRoom
        onClose={() => navigate(previousNonResearchRoute.current)}
        onOpen={() => navigate({ section: "research" })}
        onOpenAtlas={(scenarioId) => openScenario(scenarioId, "atlas")}
        onOpenDirector={(scenarioId) => openScenario(scenarioId, "director")}
        open={route.section === "research"}
      />
    </>
  );
}

function loadSchoolCourseId(): FilmSchoolCourseId {
  try {
    const stored = window.localStorage.getItem(SCHOOL_ACTIVE_COURSE_STORAGE_KEY);
    if (stored === "overview" || stored === "screenplay" || stored === "performance" || stored === "camera" || stored === "lightingDesign" || stored === "editingSound") return stored;
    return "overview";
  } catch {
    return "overview";
  }
}
