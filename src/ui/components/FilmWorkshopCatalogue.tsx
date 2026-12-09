import { useMemo, useState } from "react";
import { WORKSHOP_PROGRESS_KEY, parseWorkshopProgress, getWorkshopProgress, validWorkshopAnswers, recordWorkshopAnswer, resetWorkshopAnswers, type WorkshopProgress, type WorkshopStatus } from "../../core/filmWorkshopProgress";
import { WORKSHOP_INTEREST_KEY, WORKSHOP_AREAS, parseWorkshopInterests, buildWorkshopLearningPaths, recommendWorkshops, type WorkshopArea } from "../../core/filmWorkshopLearning";
import { FilmAcademyStudyPlan } from "./FilmAcademyStudyPlan";
import { FilmAcademyJournal } from "./FilmAcademyJournal";
import { FilmAcademyPortfolio } from "./FilmAcademyPortfolio";
import { parseStudyJournal,archiveStudyPlan,type StudyJournal } from "../../core/filmAcademyJournal";
import { STUDY_PLAN_KEY,parseStudyPlan,createStudyPlan,type StudyPlan,type StudyFocus,type StudyTarget } from "../../core/filmAcademyStudyPlan";
import { FilmAcademyCompetence } from "./FilmAcademyCompetence";
import { FilmAcademyReview } from "./FilmAcademyReview";
import { FilmAcademyReport } from "./FilmAcademyReport";
import { buildLearningReport } from "../../core/filmAcademyReport";
import { FilmAcademyTimeline } from "./FilmAcademyTimeline";
import { FilmAcademyGoals } from "./FilmAcademyGoals";
import { GOALS_KEY,parseLearningGoals,type LearningGoals } from "../../core/filmAcademyGoals";
import { FilmAcademySpecialization } from "./FilmAcademySpecialization";
import { buildSpecializations,parseSpecialization,SPECIALIZATION_KEY } from "../../core/filmAcademySpecialization";
import { FilmAcademyJourney } from "./FilmAcademyJourney";
import { buildAcademyJourney, parseJourneyCheckins, JOURNEY_KEY, type JourneyCheckin, type JourneyStepId } from "../../core/filmAcademyJourney";
import { PROJECTS_KEY, parseFilmProjects, type FilmProject } from "../../core/filmPersonalProjects";
import { FilmAcademyDashboard } from "./FilmAcademyDashboard";
import { academyShows, buildAcademySummary, type AcademyView } from "../../core/filmAcademy";
import { FilmPersonalStudio } from "./FilmPersonalStudio";
import { FilmWorkshopProjectBridge } from "./FilmWorkshopProjectBridge";
import { FilmStudyWorkspace } from "./FilmStudyWorkspace";
import { FilmAcademyHandbook } from "./FilmAcademyHandbook";
import { FilmAcademyLibrary } from "./FilmAcademyLibrary";
import { FilmAcademyCalendar } from "./FilmAcademyCalendar";
import { CALENDAR_KEY,parseFilmCalendar,type FilmCalendarEvent } from "../../core/filmAcademyCalendar";
import { FILM_LIBRARY_KEY,parseFilmLibrary,type FilmLibraryEntry } from "../../core/filmAcademyLibrary";
import { HANDBOOK_KEY,parseHandbook,type HandbookEntry } from "../../core/filmAcademyHandbook";
import { FilmNoteEditor } from "./FilmNoteEditor";
import { FILM_NOTES_KEY, parseFilmNotes, updateFilmNote, type FilmNotes } from "../../core/filmWorkshopStudy";
import { FilmWorkshopPortfolio } from "./FilmWorkshopPortfolio";
import { mergeWorkshopPortfolioBackup } from "../../core/filmWorkshopPortfolio";
import { buildWorkshopPracticeMap } from "../../core/filmWorkshopPracticeMap";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import { filterWorkshopCatalogue, workshopDecade } from "../../core/filmWorkshopCatalogue";
import type { FilmScenarioSeed } from "../data/filmScenarios";
import { getSourceBackedCaseWorkshop } from "../data/scenarioProductionSourceWorkshops";
import { ScenarioProductionSourceWorkshop } from "./ScenarioProductionSourceWorkshop";
import "./filmInfoCatalogue.css";
import "./filmWorkshopCatalogue.css";

export const WORKSHOP_TITLE = { nb: "Verksteder", en: "Workshops", fr: "Ateliers", pt: "Oficinas" } as const;
const copy = {
  nb: { intro: "Utforsk filmspesifikke produksjonsvalg. Velg en film og arbeid direkte med øvelsene.", search: "Søk etter film, regissør, år eller tema", decade: "Tiår", director: "Regissør", area: "Fagområde", all: "Alle", more: "Vis flere", none: "Ingen treff", reset: "Nullstill filtre", back: "Tilbake til verkstedene", film: "Åpne filmsiden", count: "verksteder", tasks: "oppgaver", notice: "Kildebaserte øvelser under redaksjonell gjennomgang. De endrer ikke lagret spillfremdrift.", camera: "Foto", sound: "Lyd", editing: "Klipping", animation: "Animasjon", research: "Research og produksjon" },
  en: { intro: "Explore film-specific production choices. Select a film to work directly with the exercises.", search: "Search film, director, year or topic", decade: "Decade", director: "Director", area: "Craft", all: "All", more: "Show more", none: "No results", reset: "Reset filters", back: "Back to workshops", film: "Open film page", count: "workshops", tasks: "exercises", notice: "Source-backed exercises under editorial review. They do not change saved game progress.", camera: "Cinematography", sound: "Sound", editing: "Editing", animation: "Animation", research: "Research and production" },
  fr: { intro: "Explorez les choix de production propres à chaque film. Sélectionnez un film pour travailler sur les exercices.", search: "Film, réalisation, année ou thème", decade: "Décennie", director: "Réalisation", area: "Domaine", all: "Tous", more: "Afficher plus", none: "Aucun résultat", reset: "Réinitialiser les filtres", back: "Retour aux ateliers", film: "Ouvrir la fiche du film", count: "ateliers", tasks: "exercices", notice: "Exercices documentés en révision éditoriale, sans modification de la progression sauvegardée.", camera: "Image", sound: "Son", editing: "Montage", animation: "Animation", research: "Recherche et production" },
  pt: { intro: "Explore escolhas de produção específicas de cada filme. Selecione um filme para trabalhar nos exercícios.", search: "Filme, realização, ano ou tema", decade: "Década", director: "Realização", area: "Área", all: "Todos", more: "Mostrar mais", none: "Sem resultados", reset: "Repor filtros", back: "Voltar às oficinas", film: "Abrir ficha do filme", count: "oficinas", tasks: "exercícios", notice: "Exercícios fundamentados em fontes, em revisão editorial, sem alterar o progresso guardado.", camera: "Fotografia", sound: "Som", editing: "Montagem", animation: "Animação", research: "Investigação e produção" },
} satisfies Record<FilmWorkLanguage, Record<string, string>>;

const progressCopy = {
  nb: { heading: "Min verkstedfremdrift", new: "Ikke startet", started: "Påbegynt", completed: "Gjennomført", all: "Alle", answered: "besvart", reset: "Start verkstedet på nytt", local: "Lagres på denne enheten, ikke i spillkontoen. Gjennomført betyr at alle oppgaver er besvart.", unavailable: "Lokal lagring er utilgjengelig. Svarene beholdes bare mens oversikten er åpen." },
  en: { heading: "My workshop progress", new: "Not started", started: "In progress", completed: "Completed", all: "All", answered: "answered", reset: "Restart workshop", local: "Saved on this device, not in your game account. Completed means all exercises have been answered.", unavailable: "Local storage is unavailable. Answers are retained only while this catalogue is open." },
  fr: { heading: "Ma progression", new: "Non commencé", started: "En cours", completed: "Terminé", all: "Tous", answered: "réponses", reset: "Recommencer l'atelier", local: "Enregistré sur cet appareil, pas dans le compte de jeu. Terminé signifie que toutes les questions ont une réponse.", unavailable: "Stockage local indisponible. Les réponses sont conservées uniquement tant que le catalogue reste ouvert." },
  pt: { heading: "O meu progresso", new: "Por iniciar", started: "Em curso", completed: "Concluído", all: "Todos", answered: "respondidas", reset: "Reiniciar oficina", local: "Guardado neste dispositivo, não na conta do jogo. Concluído significa que todos os exercícios foram respondidos.", unavailable: "Armazenamento local indisponível. As respostas são mantidas apenas enquanto o catálogo estiver aberto." },
} satisfies Record<FilmWorkLanguage, Record<string, string>>;
function loadProgress() {
  try { return { data: parseWorkshopProgress(window.localStorage.getItem(WORKSHOP_PROGRESS_KEY)), available: true }; }
  catch { return { data: {} as WorkshopProgress, available: false }; }
}

const learningCopy = {
  nb: { interests: "Mine faginteresser", recommended: "Anbefalt for deg", resume: "Fortsett", discover: "Utforsk", paths: "Faglige læringsstier", pathIntro: "Utforsk verksteder i hvert fag. Fremdriften viser besvarte oppgaver, ikke en vurdering av kompetanse.", recommendationIntro: "Påbegynte verksteder først, deretter ubesvarte oppgaver innen valgte fag. Uten fagvalg vises et utvalg fra ulike tiår.", empty: "Ingen flere uferdige verksteder i dette utvalget.", browse: "Vis verksteder", storage: "Fagvalgene lagres på denne enheten." },
  en: { interests: "My craft interests", recommended: "Recommended for you", resume: "Continue", discover: "Explore", paths: "Craft learning paths", pathIntro: "Explore workshops in each craft. Progress measures answered exercises, not assessed competence.", recommendationIntro: "Unfinished workshops first, then unanswered exercises in your chosen crafts. With no selection, explore different decades.", empty: "No further unfinished workshops in this selection.", browse: "Browse workshops", storage: "Craft preferences are saved on this device." },
  fr: { interests: "Mes centres d’intérêt", recommended: "Recommandé pour vous", resume: "Continuer", discover: "Explorer", paths: "Parcours par domaine", pathIntro: "Explorez les ateliers par domaine. La progression mesure les réponses, pas les compétences évaluées.", recommendationIntro: "Ateliers commencés d’abord, puis exercices sans réponse dans les domaines choisis. Sans choix, découvrez différentes décennies.", empty: "Aucun autre atelier inachevé dans cette sélection.", browse: "Voir les ateliers", storage: "Les préférences sont enregistrées sur cet appareil." },
  pt: { interests: "Os meus interesses", recommended: "Recomendado para si", resume: "Continuar", discover: "Explorar", paths: "Percursos por área", pathIntro: "Explore oficinas por área. O progresso mede respostas, não competências avaliadas.", recommendationIntro: "Primeiro as oficinas iniciadas, depois exercícios por responder nas áreas escolhidas. Sem seleção, explore diferentes décadas.", empty: "Não há mais oficinas por concluir nesta seleção.", browse: "Ver oficinas", storage: "As preferências são guardadas neste dispositivo." },
} satisfies Record<FilmWorkLanguage, Record<string, string>>;

const mapCopy = {
  nb: { heading: "Mitt fagkart", intro: "Se hvilke fag og filmhistoriske perioder du har utforsket. Kartet viser siste valgte svar, ikke en kompetansetest.", supported: "Kildestøttet valg", revisit: "Til fordypning", remaining: "Ubesvart", eras: "Utforskede tiår", explored: "filmer utforsket", review: "Se fagområdet" },
  en: { heading: "My craft map", intro: "See which crafts and film history periods you have explored. This map reflects your latest choices, not a competence assessment.", supported: "Source-supported choice", revisit: "For further study", remaining: "Unanswered", eras: "Decades explored", explored: "films explored", review: "Explore craft" },
  fr: { heading: "Ma carte des domaines", intro: "Découvrez les domaines et périodes explorés. La carte reflète vos derniers choix, sans évaluer vos compétences.", supported: "Choix étayé", revisit: "À approfondir", remaining: "Sans réponse", eras: "Décennies explorées", explored: "films explorés", review: "Explorer le domaine" },
  pt: { heading: "O meu mapa de áreas", intro: "Veja as áreas e épocas exploradas. O mapa reflete as últimas escolhas, não uma avaliação de competências.", supported: "Escolha fundamentada", revisit: "A aprofundar", remaining: "Por responder", eras: "Décadas exploradas", explored: "filmes explorados", review: "Explorar área" },
} satisfies Record<FilmWorkLanguage, Record<string, string>>;

function loadInterests(): WorkshopArea[] {
  try { return parseWorkshopInterests(window.localStorage.getItem(WORKSHOP_INTEREST_KEY)); }
  catch { return []; }
}
const PAGE_SIZE = 48;
const initialFilters = { query: "", decade: "all", area: "all", director: "all" };

export function FilmWorkshopCatalogue({ scenarios, language, onOpenFilm, initialArea, initialWorkshopId, initialAcademyView = "overview", enableNotebook = false, onOpenHistory, onOpenSchool }: {
  readonly scenarios: readonly FilmScenarioSeed[];
  readonly language: FilmWorkLanguage;
  readonly onOpenFilm?: (scenario: FilmScenarioSeed) => void;
  readonly initialArea?: WorkshopArea;
  readonly initialWorkshopId?: string;
  readonly initialAcademyView?: AcademyView;
  readonly enableNotebook?: boolean;
  readonly onOpenHistory?: () => void;
  readonly onOpenSchool?: () => void;
}) {
  const ui = copy[language];
  const pc = progressCopy[language];
  const lc = learningCopy[language];
  const mc = mapCopy[language];
  const [interests, setInterests] = useState(loadInterests);
  const [saved, setSaved] = useState(loadProgress);
  const [notes, setNotes] = useState<FilmNotes>(() => { try { return parseFilmNotes(window.localStorage.getItem(FILM_NOTES_KEY)); } catch { return {}; } });
  function saveNote(id: string, text: string) {
    let current = notes;
    try { current = { ...parseFilmNotes(window.localStorage.getItem(FILM_NOTES_KEY)), ...notes }; } catch { /* retain session notes */ }
    const next = updateFilmNote(current, id, text);
    setNotes(next);
    try { window.localStorage.setItem(FILM_NOTES_KEY, JSON.stringify(next)); return true; } catch { return false; }
  }
  const [handbook,setHandbook]=useState<readonly HandbookEntry[]>(()=>{try{return enableNotebook?parseHandbook(window.localStorage.getItem(HANDBOOK_KEY)):[];}catch{return [];}});
  const [handbookFailed,setHandbookFailed]=useState(false);
  const [filmLibrary,setFilmLibrary]=useState<readonly FilmLibraryEntry[]>(()=>{try{return enableNotebook?parseFilmLibrary(window.localStorage.getItem(FILM_LIBRARY_KEY)):[];}catch{return [];}});
  const [filmLibraryFailed,setFilmLibraryFailed]=useState(false);
  const [goals,setGoals]=useState<LearningGoals>(()=>{try{return enableNotebook?parseLearningGoals(window.localStorage.getItem(GOALS_KEY)):{};}catch{return {};}});
  const [goalsFailed,setGoalsFailed]=useState(false);
  function changeGoals(next:LearningGoals){setGoals(next);try{window.localStorage.setItem(GOALS_KEY,JSON.stringify(next));setGoalsFailed(false);}catch{setGoalsFailed(true);}}
  const [filmCalendar,setFilmCalendar]=useState<readonly FilmCalendarEvent[]>(()=>{try{return enableNotebook?parseFilmCalendar(window.localStorage.getItem(CALENDAR_KEY)):[];}catch{return [];}});
  const [filmCalendarFailed,setFilmCalendarFailed]=useState(false);
  function changeFilmCalendar(next:readonly FilmCalendarEvent[]){setFilmCalendar(next);try{window.localStorage.setItem(CALENDAR_KEY,JSON.stringify(next));setFilmCalendarFailed(false);}catch{setFilmCalendarFailed(true);}}
  function changeFilmLibrary(next:readonly FilmLibraryEntry[]){setFilmLibrary(next);try{window.localStorage.setItem(FILM_LIBRARY_KEY,JSON.stringify(next));setFilmLibraryFailed(false);}catch{setFilmLibraryFailed(true);}}
  function changeHandbook(next:readonly HandbookEntry[]){setHandbook(next);try{window.localStorage.setItem(HANDBOOK_KEY,JSON.stringify(next));setHandbookFailed(false);}catch{setHandbookFailed(true);}}
  const [progressFilter, setProgressFilter] = useState<WorkshopStatus | "all">("all");
  const [filters, setFilters] = useState(() => ({ ...initialFilters, area: initialArea ?? "all" }));
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [selectedId, setSelectedId] = useState<string | null>(initialWorkshopId ?? null);
  const [academyView, setAcademyView] = useState<AcademyView>(initialAcademyView);
  const [studyPlan,setStudyPlan] = useState<StudyPlan|null>(()=>{try{return enableNotebook?parseStudyPlan(window.localStorage.getItem(STUDY_PLAN_KEY)):null;}catch{return null;}});
  const [studyPlanFailed,setStudyPlanFailed] = useState(false);
  const [studyJournal,setStudyJournal] = useState<StudyJournal>(()=>{try{return parseStudyJournal(enableNotebook?window.localStorage.getItem(STUDY_PLAN_KEY):null);}catch{return parseStudyJournal(null);}});
  const [specialization,setSpecialization] = useState<WorkshopArea>(()=>{try{return enableNotebook?parseSpecialization(window.localStorage.getItem(SPECIALIZATION_KEY)):"camera";}catch{return "camera";}});
  const [specializationFailed,setSpecializationFailed] = useState(false);
  function chooseSpecialization(area:WorkshopArea){setSpecialization(area);try{window.localStorage.setItem(SPECIALIZATION_KEY,area);setSpecializationFailed(false);}catch{setSpecializationFailed(true);}}
  const [checkins,setCheckins] = useState<JourneyCheckin[]>(()=>{try{return enableNotebook?parseJourneyCheckins(window.localStorage.getItem(JOURNEY_KEY)):[];}catch{return [];}});
  const [journeyFailed,setJourneyFailed] = useState(false);
  const [studioProjectId,setStudioProjectId] = useState("");
  const [projectTransferFailed,setProjectTransferFailed] = useState(false);
  const [projects,setProjects] = useState<readonly FilmProject[]>(()=>{try{return enableNotebook?parseFilmProjects(window.localStorage.getItem(PROJECTS_KEY)):[];}catch{return [];}});
  function toggleCheckin(id:JourneyCheckin){const next=checkins.includes(id)?checkins.filter(x=>x!==id):[...checkins,id];setCheckins(next);try{window.localStorage.setItem(JOURNEY_KEY,JSON.stringify(next));setJourneyFailed(false);}catch{setJourneyFailed(true);}}
  const show = (section: Exclude<AcademyView,"overview">) => !enableNotebook || academyShows(academyView, section);
  function revealCatalogue() {
    if (enableNotebook && !academyShows(academyView,"workshops")) setAcademyView("workshops");
    window.requestAnimationFrame(() => document.getElementById("film-workshop-filters")?.scrollIntoView({ block: "start" }));
  }
  const rows = useMemo(() => {
    const seen = new Set<string>();
    return scenarios.flatMap(scenario => {
      const workshop = getSourceBackedCaseWorkshop(scenario.id);
      if (!workshop || seen.has(workshop.scenarioId)) return [];
      seen.add(workshop.scenarioId);
      return [{ id: scenario.id, scenario, title: scenario.film.title, original: scenario.film.original_title,
        year: scenario.film.year, directors: scenario.film.directors, introduction: workshop.introduction[language],
        areas: [...new Set(workshop.questions.map(q => q.area))], workshop }];
    });
  }, [scenarios, language]);
  const decades = useMemo(() => [...new Set(rows.map(row => workshopDecade(row.year)))].sort((a,b) => Number(a)-Number(b)), [rows]);
  const directors = useMemo(() => [...new Set(rows.flatMap(row => row.directors))].sort((a,b) => a.localeCompare(b, language)), [rows, language]);
  const areas = useMemo(() => [...new Set(rows.flatMap(row => row.areas))], [rows]);
  const statusById = useMemo(() => new Map(rows.map(row => [row.id, getWorkshopProgress(saved.data[row.workshop.scenarioId], row.workshop.questions)])), [rows, saved.data]);
  const completed = [...statusById.values()].filter(s => s.status === "completed").length;
  const answered = [...statusById.values()].reduce((n, s) => n + s.answered, 0);
  const matches = useMemo(() => filterWorkshopCatalogue(rows, filters).filter(row => progressFilter === "all" || statusById.get(row.id)?.status === progressFilter), [rows, filters, progressFilter, statusById]);
  function save(update: (current: WorkshopProgress) => WorkshopProgress) {
    let current = saved.data;
    try { if (saved.available) current = parseWorkshopProgress(window.localStorage.getItem(WORKSHOP_PROGRESS_KEY)); } catch { /* retain in-memory answers */ }
    const data = update(current);
    try { window.localStorage.setItem(WORKSHOP_PROGRESS_KEY, JSON.stringify(data)); setSaved({ data, available: true }); }
    catch { setSaved({ data, available: false }); }
  }
  const learningRows = useMemo(() => rows.map(row => ({ ...row, questions: row.workshop.questions, answers: saved.data[row.workshop.scenarioId] })), [rows, saved.data]);
  const studyPlanRows = useMemo(()=>learningRows.map(row=>({...row,workshopId:row.workshop.scenarioId})),[learningRows]);
  // Both the report and goal cards must use the same aggregate; skip it in game/workshop mode.
  const learningReport = useMemo(()=>enableNotebook && selectedId===null ? buildLearningReport(studyPlanRows,notes,studyJournal,projects) : null,[enableNotebook,selectedId,studyPlanRows,notes,studyJournal,projects]);
  function persistStudy(plan:StudyPlan,journal:StudyJournal){
    setStudyPlan(plan);setStudyJournal(journal);
    try{window.localStorage.setItem(STUDY_PLAN_KEY,JSON.stringify({...plan,journal}));setStudyPlanFailed(false);}catch{setStudyPlanFailed(true);}
  }
  function makeStudyPlan(focus:StudyFocus,target:StudyTarget){
    const now=new Date();
    const journal=studyPlan?archiveStudyPlan(studyJournal,studyPlan,studyPlanRows,now):studyJournal;
    persistStudy(createStudyPlan(studyPlanRows,focus,target,now),journal);
  }
  function changeJournal(journal:StudyJournal){if(studyPlan)persistStudy(studyPlan,journal);}
  const recommendations = useMemo(() => recommendWorkshops(initialArea ? learningRows.filter(row => row.areas.includes(initialArea)) : learningRows, initialArea ? [initialArea] : interests), [learningRows, interests, initialArea]);
  const paths = useMemo(() => buildWorkshopLearningPaths(learningRows), [learningRows]);
  const specializations = useMemo(()=>enableNotebook?buildSpecializations(learningRows):[],[learningRows,enableNotebook]);
  const practiceMap = useMemo(() => buildWorkshopPracticeMap(learningRows), [learningRows]);
  const studyRows = useMemo(() => rows.map(row => ({ ...row, workshopId: row.workshop.scenarioId })), [rows]);
  const portfolioRows = useMemo(() => rows.map(row => ({ id: row.id, workshopId: row.workshop.scenarioId, title: row.title, year: row.year, questions: row.workshop.questions })), [rows]);
  const academySummary = useMemo(() => buildAcademySummary(portfolioRows, saved.data, notes), [portfolioRows, saved.data, notes]);
  const nextRecommendation = recommendations[0];
  const journey = useMemo(()=>buildAcademyJourney(portfolioRows,saved.data,notes,projects,checkins),[portfolioRows,saved.data,notes,projects,checkins]);
  function openJourneyStep(id:JourneyStepId){
    if(id==="foundation"){onOpenSchool?.();return;}
    if(id==="history"){onOpenHistory?.();return;}
    if(id==="project"){setAcademyView("studio");return;}
    if(id==="reflection"){const target=rows.find(row=>Boolean(statusById.get(row.id)?.answered)&&!notes[row.workshop.scenarioId]?.trim())??rows.find(row=>!notes[row.workshop.scenarioId]?.trim())??rows[0];if(target){openWorkshop(target.id);return;}setAcademyView("study");return;}
    if(nextRecommendation){openWorkshop(nextRecommendation.row.id);return;}
    const target=rows.find(row=>statusById.get(row.id)?.status!=="completed");if(target){openWorkshop(target.id);return;}setAcademyView("workshops");
  }
  function toggleInterest(area: WorkshopArea) {
    const next = interests.includes(area) ? interests.filter(value => value !== area) : [...interests, area];
    setInterests(next);
    try { window.localStorage.setItem(WORKSHOP_INTEREST_KEY, JSON.stringify(next)); } catch { /* session-only preference */ }
  }
  function openWorkshop(id: string) {
    setSelectedId(id);
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  const selected = rows.find(row => row.id === selectedId || row.workshop.scenarioId === selectedId);
  function change<K extends keyof typeof initialFilters>(key: K, value: string) {
    setFilters(old => ({ ...old, [key]: value }));
    setLimit(PAGE_SIZE);
  }
  function areaLabel(area: keyof typeof ui) { return ui[area]; }

  if (selected) return <section key={"workshop:"+selected.workshop.scenarioId} className="film-info-catalogue film-workshop-catalogue" data-active-academy-workshop={selected.workshop.scenarioId}>
    <button type="button" className="filmverket-secondary-action" onClick={() => setSelectedId(null)}>← {ui.back}</button>
    <h2>{selected.title} ({selected.year})</h2>
    <p>{selected.directors.join(", ")}</p>
    <p role="status">{statusById.get(selected.id)?.answered ?? 0} / {selected.workshop.questions.length} {pc.answered}</p>
    <progress value={statusById.get(selected.id)?.answered ?? 0} max={selected.workshop.questions.length} aria-label={pc.heading} />
    <p className="film-workshop-notice">{saved.available ? pc.local : pc.unavailable}</p>
    {enableNotebook && <FilmNoteEditor key={"note:"+selected.workshop.scenarioId} id={selected.workshop.scenarioId} notes={notes} language={language} onSave={saveNote} />}
    <ScenarioProductionSourceWorkshop key={"questions:"+selected.workshop.scenarioId} scenarioId={selected.id} language={language}
      savedSelections={validWorkshopAnswers(saved.data[selected.workshop.scenarioId], selected.workshop.questions)}
      onSelectOption={(questionId, optionId) => save(current => recordWorkshopAnswer(current, selected.workshop.scenarioId, selected.workshop.questions, questionId, optionId))} />
    {enableNotebook && <FilmWorkshopProjectBridge key={"project:"+selected.workshop.scenarioId} language={language} projects={projects} workshopId={selected.workshop.scenarioId}
      onTransfer={(next,projectId)=>{
        setProjects(next);
        try{window.localStorage.setItem(PROJECTS_KEY,JSON.stringify(next));setProjectTransferFailed(false);}catch{setProjectTransferFailed(true);}
        setStudioProjectId(projectId);setSelectedId(null);setAcademyView("studio");window.scrollTo({top:0,behavior:"auto"});
      }} onStudio={()=>{setSelectedId(null);setAcademyView("studio");window.scrollTo({top:0,behavior:"auto"});}}/>}
    <button type="button" className="filmverket-secondary-action" onClick={() => save(current => resetWorkshopAnswers(current, selected.workshop.scenarioId))} disabled={!statusById.get(selected.id)?.answered}>{pc.reset}</button>
    {onOpenFilm && <button type="button" className="filmverket-secondary-action" data-learning-film="true" onClick={() => onOpenFilm(selected.scenario)}>{ui.film}</button>}
  </section>;

  return <section key="catalogue" className="film-info-catalogue film-workshop-catalogue">
    {enableNotebook && <FilmAcademyDashboard language={language} view={academyView} onView={setAcademyView} summary={academySummary} next={nextRecommendation ? {id:nextRecommendation.row.id,title:nextRecommendation.row.title,started:nextRecommendation.started} : undefined} onOpen={openWorkshop} {...(onOpenHistory ? {history:onOpenHistory} : {})} {...(onOpenSchool ? {school:onOpenSchool} : {})} />}
    {enableNotebook && academyView==="overview" && <FilmAcademyStudyPlan language={language} rows={studyPlanRows} plan={studyPlan} defaultArea={specialization} onCreate={makeStudyPlan} onOpen={openWorkshop} areaLabel={areaLabel} failed={studyPlanFailed}/>}
    {enableNotebook && academyView==="overview" && <FilmAcademyJournal language={language} journal={studyJournal} plan={studyPlan} onChange={changeJournal} areaLabel={areaLabel} failed={studyPlanFailed}/>}

    {enableNotebook && academyView==="overview" && <FilmAcademyJourney language={language} steps={journey} onOpen={openJourneyStep} onCheckin={toggleCheckin} failed={journeyFailed}/>}
    <div className="film-academy-module" data-academy-section="workshops" hidden={!show("workshops")}>
    <h2>{WORKSHOP_TITLE[language]}</h2>
    <p>{ui.intro}</p>
    <p className="film-workshop-total"><strong>{rows.length}</strong> {ui.count} · <strong>{rows.reduce((n, row) => n + row.workshop.questions.length, 0)}</strong> {ui.tasks}</p>
    <section className="film-workshop-progress">
      <h3>{pc.heading}</h3><p>{completed} / {rows.length} {pc.completed.toLocaleLowerCase()} · {answered} {pc.answered}</p>
      <progress max={Math.max(rows.length, 1)} value={completed} aria-label={pc.heading} />
      <div className="film-guide-filters" role="group" aria-label={pc.heading}>{(["all", "new", "started", "completed"] as const).map(status => <button type="button" key={status} aria-pressed={status === progressFilter} onClick={() => { setProgressFilter(status); setLimit(PAGE_SIZE); }}>{pc[status]} ({status === "all" ? rows.length : [...statusById.values()].filter(s => s.status === status).length})</button>)}</div>
      <p className="film-workshop-notice">{saved.available ? pc.local : pc.unavailable}</p>
    </section>
    </div>
    <div className="film-academy-module" data-academy-section="portfolio" hidden={!show("portfolio")}>
    {enableNotebook && <FilmAcademyPortfolio language={language} rows={studyPlanRows} notes={notes} projects={projects} journal={studyJournal} focus={specialization} areaLabel={areaLabel} onOpen={openWorkshop} onStudio={()=>setAcademyView("studio")}/>}

    <FilmWorkshopPortfolio rows={portfolioRows} progress={saved.data} language={language} onOpen={openWorkshop} onMerge={incoming => save(current => mergeWorkshopPortfolioBackup(current, incoming, portfolioRows).progress)} />
    </div>
    {enableNotebook && <div className="film-academy-module" data-academy-section="studio" hidden={!show("studio")}><FilmPersonalStudio rows={studyRows} language={language} onOpen={openWorkshop} projects={projects} onProjectsChange={next=>{setProjects(next);setProjectTransferFailed(false);}} initialProjectId={studioProjectId} onActiveProjectChange={setStudioProjectId} transferFailed={projectTransferFailed} /></div>}
    {enableNotebook && <div className="film-academy-module" data-academy-section="library" hidden={!show("library")}><FilmAcademyLibrary language={language} scenarios={scenarios} workshopRows={studyPlanRows} entries={filmLibrary} projects={projects} onChange={changeFilmLibrary} onOpenWorkshop={openWorkshop} {...(onOpenFilm?{onOpenFilm}:{})} failed={filmLibraryFailed}/></div>}
    {enableNotebook && <div className="film-academy-module" data-academy-section="calendar" hidden={!show("calendar")}><FilmAcademyCalendar language={language} scenarios={scenarios} rows={studyPlanRows} library={filmLibrary} plan={studyPlan} projects={projects} events={filmCalendar} onChange={changeFilmCalendar} onOpenWorkshop={openWorkshop} {...(onOpenFilm?{onOpenFilm}:{})} onStudio={()=>setAcademyView("studio")} failed={filmCalendarFailed}/></div>}
    <div className="film-academy-module" data-academy-section="study" hidden={!show("study")}>
    {enableNotebook && <FilmAcademyHandbook rows={studyRows} language={language} entries={handbook} onChange={changeHandbook} onOpen={openWorkshop} areaLabel={areaLabel} failed={handbookFailed}/>}
    <FilmStudyWorkspace rows={studyRows} notes={notes} language={language} onOpen={openWorkshop} enableNotebook={enableNotebook} />
    </div>
    {learningReport && <div className="film-academy-module" data-academy-section="goals" hidden={!show("goals")}><FilmAcademyGoals language={language} report={learningReport} goals={goals} onChange={changeGoals} failed={goalsFailed}/></div>}
    {enableNotebook && <div className="film-academy-module" data-academy-section="timeline" hidden={!show("timeline")}><FilmAcademyTimeline language={language} rows={studyPlanRows} notes={notes} journal={studyJournal} projects={projects} onOpen={openWorkshop}/></div>}
    {learningReport && <div className="film-academy-module" data-academy-section="report" hidden={!show("report")}><FilmAcademyReport language={language} report={learningReport} areaLabel={areaLabel}/></div>}
    {enableNotebook && <div className="film-academy-module" data-academy-section="review" hidden={!show("review")}><FilmAcademyReview language={language} rows={studyPlanRows} areaLabel={areaLabel} onOpen={openWorkshop}/></div>}
    <div className="film-academy-module" data-academy-section="learning" hidden={!show("learning")}>
    {enableNotebook && <FilmAcademyCompetence language={language} rows={studyPlanRows} journal={studyJournal} areaLabel={areaLabel} onOpen={openWorkshop} onBrowse={area=>{setFilters({...initialFilters,area});setProgressFilter("all");setLimit(PAGE_SIZE);revealCatalogue();}}/>}
    {enableNotebook && <FilmAcademySpecialization language={language} tracks={specializations} area={specialization} onArea={chooseSpecialization} onOpen={openWorkshop} onBrowse={area=>{setFilters({...initialFilters,area});setProgressFilter("all");setLimit(PAGE_SIZE);revealCatalogue();}} areaLabel={areaLabel} failed={specializationFailed}/>}
    <section className="film-workshop-progress film-workshop-learning">
      <h3>{lc.interests}</h3>
      <div className="film-guide-filters" role="group" aria-label={lc.interests}>{WORKSHOP_AREAS.map(area => <button type="button" key={area} aria-pressed={interests.includes(area)} onClick={() => toggleInterest(area)}>{areaLabel(area)}</button>)}</div>
      <h3>{lc.recommended}</h3><p>{lc.recommendationIntro}</p>
      <div className="film-guide-grid">{recommendations.map(({ row, started, remaining }) => <button className="film-guide-card" type="button" key={row.id} onClick={() => openWorkshop(row.id)}>
        <span className="film-guide-year">{row.year} · {started ? lc.resume : lc.discover}</span><strong>{row.title}</strong><small>{row.directors.join(", ")}</small>
        <span>{row.introduction}</span><span className="film-guide-labels"><span>{row.questions.length - remaining}/{row.questions.length} {pc.answered}</span>{row.areas.map(a => <span key={a}>{areaLabel(a)}</span>)}</span>
      </button>)}</div>
      {!recommendations.length && <p role="status">{lc.empty}</p>}
      <h3>{mc.heading}</h3><p>{mc.intro}</p>
      <div className="film-workshop-map-legend"><span><i className="map-supported" />{mc.supported}</span><span><i className="map-revisit" />{mc.revisit}</span><span><i className="map-remaining" />{mc.remaining}</span></div>
      <div className="film-workshop-map">{practiceMap.areas.filter(area => area.total > 0).map(area => <div className="film-workshop-map-row" key={area.area}>
        <strong>{areaLabel(area.area)}</strong><span>{area.answered}/{area.total} {pc.answered}</span>
        <div className="film-workshop-map-bar" aria-hidden="true"><i className="map-supported" style={{ flexGrow: area.supported }} /><i className="map-revisit" style={{ flexGrow: area.revisit }} /><i className="map-remaining" style={{ flexGrow: area.remaining }} /></div>
        <small>{area.supported} {mc.supported.toLocaleLowerCase()} · {area.revisit} {mc.revisit.toLocaleLowerCase()} · {area.remaining} {mc.remaining.toLocaleLowerCase()}</small>
        <button type="button" className="filmverket-secondary-action" onClick={() => { setFilters({ ...initialFilters, area: area.area }); setProgressFilter("all"); setLimit(PAGE_SIZE); revealCatalogue(); }}>{mc.review}</button>
      </div>)}</div>
      <details className="film-workshop-eras"><summary>{mc.eras}: {practiceMap.exploredDecades}/{practiceMap.decades.length}</summary><div className="film-workshop-eras-grid">{practiceMap.decades.map(era => <button key={era.decade} type="button" className="film-guide-card" onClick={() => { setFilters({ ...initialFilters, decade: String(era.decade) }); setProgressFilter("all"); setLimit(PAGE_SIZE); revealCatalogue(); }}>
        <strong>{era.decade}–{era.decade + 9}</strong><small>{era.explored}/{era.total} {mc.explored}</small><progress max={era.total} value={era.explored} aria-label={mc.explored} />
      </button>)}</div></details>
      <h3>{lc.paths}</h3><p>{lc.pathIntro}</p>
      <div className="film-workshop-paths">{paths.filter(path => path.total > 0).map(path => <div className="film-workshop-path" key={path.area}>
        <strong>{areaLabel(path.area)}</strong><span>{path.answered}/{path.total} {pc.answered} · {path.films} {ui.count}</span>
        <progress max={path.total} value={path.answered} aria-label={areaLabel(path.area)} />
        <button type="button" className="filmverket-secondary-action" onClick={() => { setFilters({ ...initialFilters, area: path.area }); setProgressFilter("all"); setLimit(PAGE_SIZE); revealCatalogue(); }}>{lc.browse}</button>
      </div>)}</div>
    </section>
    </div>
    <div className="film-academy-module" data-academy-section="workshops" hidden={!show("workshops")}>
    <div className="film-guide-controls" id="film-workshop-filters">
      <label>{ui.search}<input type="search" value={filters.query} onChange={e => change("query", e.target.value)} /></label>
      <label>{ui.decade}<select value={filters.decade} onChange={e => change("decade", e.target.value)}><option value="all">{ui.all}</option>{decades.map(d => <option key={d} value={d}>{d}–{Number(d)+9}</option>)}</select></label>
      <label>{ui.director}<select value={filters.director} onChange={e => change("director", e.target.value)}><option value="all">{ui.all}</option>{directors.map(d => <option key={d} value={d}>{d}</option>)}</select></label>
      <label>{ui.area}<select value={filters.area} onChange={e => change("area", e.target.value)}><option value="all">{ui.all}</option>{areas.map(a => <option key={a} value={a}>{areaLabel(a)}</option>)}</select></label>
    </div>
    <div className="film-workshop-results"><p role="status">{Math.min(limit, matches.length)} / {matches.length} {ui.count}</p><button type="button" className="filmverket-secondary-action" onClick={() => { setFilters(initialFilters); setProgressFilter("all"); setLimit(PAGE_SIZE); }}>{ui.reset}</button></div>
    <div className="film-guide-grid">{matches.slice(0, limit).map(row => <button type="button" key={row.id} className="film-guide-card" onClick={() => openWorkshop(row.id)}>
      <span className="film-guide-year">{row.year}</span><strong>{row.title}</strong><small>{row.directors.join(", ")}</small>
      <span>{row.introduction}</span><span className="film-guide-labels">{row.areas.map(a => <span key={a}>{areaLabel(a)}</span>)}<span>{row.workshop.questions.length} {ui.tasks}</span><span>{pc[statusById.get(row.id)?.status ?? "new"]} · {statusById.get(row.id)?.answered ?? 0}/{row.workshop.questions.length}</span></span>
    </button>)}</div>
    {!matches.length && <p>{ui.none}</p>}
    {matches.length > limit && <button type="button" className="filmverket-secondary-action" onClick={() => setLimit(n => n + PAGE_SIZE)}>{ui.more}</button>}
    <p className="film-workshop-notice">{ui.notice}</p>
    </div>
  </section>;
}
