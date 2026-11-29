import { useMemo, useState } from "react";
import { WORKSHOP_PROGRESS_KEY, parseWorkshopProgress, getWorkshopProgress, validWorkshopAnswers, recordWorkshopAnswer, resetWorkshopAnswers, type WorkshopProgress, type WorkshopStatus } from "../../core/filmWorkshopProgress";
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

const PAGE_SIZE = 48;
const initialFilters = { query: "", decade: "all", area: "all", director: "all" };

export function FilmWorkshopCatalogue({ scenarios, language, onOpenFilm }: {
  readonly scenarios: readonly FilmScenarioSeed[];
  readonly language: FilmWorkLanguage;
  readonly onOpenFilm: (scenario: FilmScenarioSeed) => void;
}) {
  const ui = copy[language];
  const pc = progressCopy[language];
  const [saved, setSaved] = useState(loadProgress);
  const [progressFilter, setProgressFilter] = useState<WorkshopStatus | "all">("all");
  const [filters, setFilters] = useState(initialFilters);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [selectedId, setSelectedId] = useState<string | null>(null);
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
  const selected = rows.find(row => row.id === selectedId);
  function change<K extends keyof typeof initialFilters>(key: K, value: string) {
    setFilters(old => ({ ...old, [key]: value }));
    setLimit(PAGE_SIZE);
  }
  function areaLabel(area: keyof typeof ui) { return ui[area]; }

  if (selected) return <section className="film-info-catalogue film-workshop-catalogue">
    <button type="button" className="filmverket-secondary-action" onClick={() => setSelectedId(null)}>← {ui.back}</button>
    <h2>{selected.title} ({selected.year})</h2>
    <p>{selected.directors.join(", ")}</p>
    <p role="status">{statusById.get(selected.id)?.answered ?? 0} / {selected.workshop.questions.length} {pc.answered}</p>
    <progress value={statusById.get(selected.id)?.answered ?? 0} max={selected.workshop.questions.length} aria-label={pc.heading} />
    <p className="film-workshop-notice">{saved.available ? pc.local : pc.unavailable}</p>
    <ScenarioProductionSourceWorkshop key={selected.id} scenarioId={selected.id} language={language}
      savedSelections={validWorkshopAnswers(saved.data[selected.workshop.scenarioId], selected.workshop.questions)}
      onSelectOption={(questionId, optionId) => save(current => recordWorkshopAnswer(current, selected.workshop.scenarioId, selected.workshop.questions, questionId, optionId))} />
    <button type="button" className="filmverket-secondary-action" onClick={() => save(current => resetWorkshopAnswers(current, selected.workshop.scenarioId))} disabled={!statusById.get(selected.id)?.answered}>{pc.reset}</button>
    <button type="button" className="filmverket-secondary-action" onClick={() => onOpenFilm(selected.scenario)}>{ui.film}</button>
  </section>;

  return <section className="film-info-catalogue film-workshop-catalogue">
    <h2>{WORKSHOP_TITLE[language]}</h2>
    <p>{ui.intro}</p>
    <p className="film-workshop-total"><strong>{rows.length}</strong> {ui.count} · <strong>{rows.reduce((n, row) => n + row.workshop.questions.length, 0)}</strong> {ui.tasks}</p>
    <section className="film-workshop-progress">
      <h3>{pc.heading}</h3><p>{completed} / {rows.length} {pc.completed.toLocaleLowerCase()} · {answered} {pc.answered}</p>
      <progress max={Math.max(rows.length, 1)} value={completed} aria-label={pc.heading} />
      <div className="film-guide-filters" role="group" aria-label={pc.heading}>{(["all", "new", "started", "completed"] as const).map(status => <button type="button" key={status} aria-pressed={status === progressFilter} onClick={() => { setProgressFilter(status); setLimit(PAGE_SIZE); }}>{pc[status]} ({status === "all" ? rows.length : [...statusById.values()].filter(s => s.status === status).length})</button>)}</div>
      <p className="film-workshop-notice">{saved.available ? pc.local : pc.unavailable}</p>
    </section>
    <div className="film-guide-controls">
      <label>{ui.search}<input type="search" value={filters.query} onChange={e => change("query", e.target.value)} /></label>
      <label>{ui.decade}<select value={filters.decade} onChange={e => change("decade", e.target.value)}><option value="all">{ui.all}</option>{decades.map(d => <option key={d} value={d}>{d}–{Number(d)+9}</option>)}</select></label>
      <label>{ui.director}<select value={filters.director} onChange={e => change("director", e.target.value)}><option value="all">{ui.all}</option>{directors.map(d => <option key={d} value={d}>{d}</option>)}</select></label>
      <label>{ui.area}<select value={filters.area} onChange={e => change("area", e.target.value)}><option value="all">{ui.all}</option>{areas.map(a => <option key={a} value={a}>{areaLabel(a)}</option>)}</select></label>
    </div>
    <div className="film-workshop-results"><p role="status">{Math.min(limit, matches.length)} / {matches.length} {ui.count}</p><button type="button" className="filmverket-secondary-action" onClick={() => { setFilters(initialFilters); setProgressFilter("all"); setLimit(PAGE_SIZE); }}>{ui.reset}</button></div>
    <div className="film-guide-grid">{matches.slice(0, limit).map(row => <button type="button" key={row.id} className="film-guide-card" onClick={() => { setSelectedId(row.id); window.scrollTo({ top: 0, behavior: "auto" }); }}>
      <span className="film-guide-year">{row.year}</span><strong>{row.title}</strong><small>{row.directors.join(", ")}</small>
      <span>{row.introduction}</span><span className="film-guide-labels">{row.areas.map(a => <span key={a}>{areaLabel(a)}</span>)}<span>{row.workshop.questions.length} {ui.tasks}</span><span>{pc[statusById.get(row.id)?.status ?? "new"]} · {statusById.get(row.id)?.answered ?? 0}/{row.workshop.questions.length}</span></span>
    </button>)}</div>
    {!matches.length && <p>{ui.none}</p>}
    {matches.length > limit && <button type="button" className="filmverket-secondary-action" onClick={() => setLimit(n => n + PAGE_SIZE)}>{ui.more}</button>}
    <p className="film-workshop-notice">{ui.notice}</p>
  </section>;
}
