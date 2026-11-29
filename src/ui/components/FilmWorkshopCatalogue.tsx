import { useMemo, useState } from "react";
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

const PAGE_SIZE = 48;
const initialFilters = { query: "", decade: "all", area: "all", director: "all" };

export function FilmWorkshopCatalogue({ scenarios, language, onOpenFilm }: {
  readonly scenarios: readonly FilmScenarioSeed[];
  readonly language: FilmWorkLanguage;
  readonly onOpenFilm: (scenario: FilmScenarioSeed) => void;
}) {
  const ui = copy[language];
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
  const matches = useMemo(() => filterWorkshopCatalogue(rows, filters), [rows, filters]);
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
    <ScenarioProductionSourceWorkshop key={selected.id} scenarioId={selected.id} language={language} />
    <button type="button" className="filmverket-secondary-action" onClick={() => onOpenFilm(selected.scenario)}>{ui.film}</button>
  </section>;

  return <section className="film-info-catalogue film-workshop-catalogue">
    <h2>{WORKSHOP_TITLE[language]}</h2>
    <p>{ui.intro}</p>
    <p className="film-workshop-total"><strong>{rows.length}</strong> {ui.count} · <strong>{rows.reduce((n, row) => n + row.workshop.questions.length, 0)}</strong> {ui.tasks}</p>
    <div className="film-guide-controls">
      <label>{ui.search}<input type="search" value={filters.query} onChange={e => change("query", e.target.value)} /></label>
      <label>{ui.decade}<select value={filters.decade} onChange={e => change("decade", e.target.value)}><option value="all">{ui.all}</option>{decades.map(d => <option key={d} value={d}>{d}–{Number(d)+9}</option>)}</select></label>
      <label>{ui.director}<select value={filters.director} onChange={e => change("director", e.target.value)}><option value="all">{ui.all}</option>{directors.map(d => <option key={d} value={d}>{d}</option>)}</select></label>
      <label>{ui.area}<select value={filters.area} onChange={e => change("area", e.target.value)}><option value="all">{ui.all}</option>{areas.map(a => <option key={a} value={a}>{areaLabel(a)}</option>)}</select></label>
    </div>
    <div className="film-workshop-results"><p role="status">{Math.min(limit, matches.length)} / {matches.length} {ui.count}</p><button type="button" className="filmverket-secondary-action" onClick={() => { setFilters(initialFilters); setLimit(PAGE_SIZE); }}>{ui.reset}</button></div>
    <div className="film-guide-grid">{matches.slice(0, limit).map(row => <button type="button" key={row.id} className="film-guide-card" onClick={() => { setSelectedId(row.id); window.scrollTo({ top: 0, behavior: "auto" }); }}>
      <span className="film-guide-year">{row.year}</span><strong>{row.title}</strong><small>{row.directors.join(", ")}</small>
      <span>{row.introduction}</span><span className="film-guide-labels">{row.areas.map(a => <span key={a}>{areaLabel(a)}</span>)}<span>{row.workshop.questions.length} {ui.tasks}</span></span>
    </button>)}</div>
    {!matches.length && <p>{ui.none}</p>}
    {matches.length > limit && <button type="button" className="filmverket-secondary-action" onClick={() => setLimit(n => n + PAGE_SIZE)}>{ui.more}</button>}
    <p className="film-workshop-notice">{ui.notice}</p>
  </section>;
}
