import { useMemo, useState } from "react";
import { getEditorialCoverPreview, type EditorialCoverPreview } from "../../core/editorialCoverPreview";
import repriseCover from "../assets/filmcover/reprise_2006.svg";
import thelmaCover from "../assets/filmcover/thelma_2017.svg";
import innocentsCover from "../assets/filmcover/the_innocents_2021.svg";

const editorialPreviewEnabled = import.meta.env.VITE_FILMCOVER_EDITORIAL_PREVIEW === "1";
const editorialAssets: Record<EditorialCoverPreview["asset"], string> = {
  reprise_2006: repriseCover, thelma_2017: thelmaCover, the_innocents_2021: innocentsCover,
};
const editorialCredit = { nb: "Illustrasjon – ikke originalplakat", en: "Illustration – not an original poster", fr: "Illustration – pas une affiche originale", pt: "Ilustração – não é o cartaz original" } as const;

function EditorialCover({ cover, language }: { cover: EditorialCoverPreview; language: FilmWorkLanguage }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return <span className="film-guide-editorial-cover"><img src={editorialAssets[cover.asset]} alt="" width={683} height={1024} loading="lazy" onError={() => setFailed(true)} /><small>{editorialCredit[language]}</small></span>;
}

import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import type { FilmAffiliateMarket } from "../../core/filmInfoAffiliate";
import { createFilmSlug } from "../../core/filmverketRoutes";
import type { FilmScenarioSeed } from "../data/filmScenarios";
import { getFilmStudyCandidates } from "../data/filmStudyCandidates";
import { getSourceBackedCaseWorkshop } from "../data/scenarioProductionSourceWorkshops";
import { getFilmArchiveEntries, getFreeFilmEntries } from "./FilmArchivePanel";
import { FILM_INFO_MARKETS, getFilmInfoOffers, initialMarket } from "./FilmInfoPanel";
import { hasFilmMedia } from "./FilmMediaPanel";
import "./filmInfoCatalogue.css";

export const FILM_GUIDE_TITLE = { nb: "Filmguide", en: "Film guide", fr: "Guide des films", pt: "Guia de filmes" } as const;
const copy = {
 nb: { intro: "Finn filmer i FilmWork og åpne filmsidene. Visningslenker er registrerte henvisninger, ikke en garanti for dagens tilgjengelighet.", search: "Søk etter tittel, år eller regissør", market: "Marked", all: "Alle filmer", archive: "Filmarkiv", free: "Gratis / biblioteklån", paid: "Direkte kjøp / leie", media: "Offisielt filmmateriale", workshop: "Filmverksted", candidate: "Redaksjonell kandidat", missing: "Søkelenker på filmsiden", more: "Vis flere", noResults: "Ingen treff", count: "filmer vises", heading: "Filtrer" },
 en: { intro: "Find films in FilmWork and open their film pages. Registered viewing links do not guarantee current availability.", search: "Search title, year or director", market: "Market", all: "All films", archive: "Film archive", free: "Free / library loan", paid: "Direct purchase / rental", media: "Official media", workshop: "Film workshop", candidate: "Editorial candidate", missing: "Search links on film page", more: "Show more", noResults: "No results", count: "films shown", heading: "Filter" },
 fr: { intro: "Trouvez les films dans FilmWork et ouvrez leurs fiches. Les liens enregistrés ne garantissent pas la disponibilité actuelle.", search: "Titre, année ou réalisation", market: "Marché", all: "Tous les films", archive: "Archives du film", free: "Gratuit / prêt", paid: "Achat / location directe", media: "Médias officiels", workshop: "Atelier de cinéma", candidate: "Candidat éditorial", missing: "Liens de recherche sur la fiche", more: "Afficher plus", noResults: "Aucun résultat", count: "films affichés", heading: "Filtrer" },
 pt: { intro: "Encontre filmes no FilmWork e abra as respetivas fichas. As ligações registadas não garantem disponibilidade atual.", search: "Título, ano ou realização", market: "Mercado", all: "Todos os filmes", archive: "Arquivo de filmes", free: "Grátis / empréstimo", paid: "Compra / aluguer direto", media: "Conteúdos oficiais", workshop: "Oficina de cinema", candidate: "Candidato editorial", missing: "Ligações de pesquisa na ficha", more: "Mostrar mais", noResults: "Sem resultados", count: "filmes apresentados", heading: "Filtrar" },
} satisfies Record<FilmWorkLanguage, Record<string, string>>;
type Filter = "all" | "free" | "archive" | "paid" | "media" | "workshop";
const filters: readonly Filter[] = ["all","free","archive","paid","media","workshop"];
function normalize(value: string) { return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }

export function FilmInfoCatalogue({ scenarios, language, onOpen }: { readonly scenarios: readonly FilmScenarioSeed[]; readonly language: FilmWorkLanguage; readonly onOpen: (slug: string) => void }) {
 const ui = copy[language];
 const [selectedMarket, setSelectedMarket] = useState<FilmAffiliateMarket | undefined>();
 const market = selectedMarket ?? initialMarket(language);
 const [query, setQuery] = useState("");
 const [filter, setFilter] = useState<Filter>("all");
 const [limit, setLimit] = useState(48);
 const catalogue = useMemo(() => {
   const canonical = scenarios.map(s => ({ id: s.id, title: s.film.title, original: s.film.original_title, year: s.film.year, directors: s.film.directors, slug: createFilmSlug(s.film.title, s.film.year), candidate: false, workshop: Boolean(getSourceBackedCaseWorkshop(s.id)) }));
   const slugs = new Set(canonical.map(s => s.slug));
   const candidates = getFilmStudyCandidates().filter(c => !slugs.has(c.routeSlug)).map(c => ({ id: c.candidateId, title: c.identity.title, original: [c.identity.originalTitle, ...(c.aliases ?? [])].join(" "), year: c.identity.year, directors: c.identity.directors, slug: c.routeSlug, candidate: true, workshop: c.questions.length > 0 }));
   return [...canonical, ...candidates].sort((a,b) => b.year - a.year || a.title.localeCompare(b.title));
 }, [scenarios]);
 const rows = useMemo(() => catalogue.map(film => ({ ...film, free: getFreeFilmEntries(film.id, film.title, film.year, market).length > 0, archive: getFilmArchiveEntries(film.id, film.title, film.year, market).length > 0, paid: getFilmInfoOffers(film.id, market).length > 0, media: hasFilmMedia(film.id) })).sort((a,b) => Number(b.free) - Number(a.free)), [catalogue, market]);
 const matches = rows.filter(row => (!query.trim() || normalize([row.title,row.original,row.year,...row.directors].join(" ")).includes(normalize(query.trim()))) && (filter === "all" || row[filter]));
 return <section className={editorialPreviewEnabled ? "film-info-catalogue film-guide-editorial-preview" : "film-info-catalogue"}>
   <h2>{FILM_GUIDE_TITLE[language]}</h2><p>{ui.intro}</p>
   <div className="film-guide-controls">
    <label>{ui.search}<input type="search" value={query} onChange={e => { setQuery(e.target.value); setLimit(48); }} /></label>
    <label>{ui.market}<select value={market} onChange={e => { const next = FILM_INFO_MARKETS.find(m => m.id === e.target.value); if (next) { setSelectedMarket(next.id); setLimit(48); } }}>{FILM_INFO_MARKETS.map(m => <option key={m.id} value={m.id}>{m.label}</option>)}</select></label>
   </div>
   <div className="film-guide-filters" role="group" aria-label={ui.heading}>{filters.map(f => <button type="button" aria-pressed={filter === f} key={f} onClick={() => { setFilter(f); setLimit(48); }}>{ui[f]} ({f === "all" ? rows.length : rows.filter(row => row[f]).length})</button>)}</div>
   <p role="status">{Math.min(limit,matches.length)} / {matches.length} {ui.count}</p>
   <div className="film-guide-grid">{matches.slice(0,limit).map(film => { const cover = getEditorialCoverPreview(film.id, film.year, film.candidate, editorialPreviewEnabled); return <button type="button" key={film.id} className="film-guide-card" onClick={() => onOpen(film.slug)}>
     {cover && <EditorialCover cover={cover} language={language} />}
     <span className="film-guide-editorial-details"><span className="film-guide-year">{film.year}</span><strong>{film.title}</strong><small>{film.directors.join(", ")}</small>
     <span className="film-guide-labels">{film.free && <span>{ui.free}</span>}{film.archive && <span>{ui.archive}</span>}{film.paid && <span>{ui.paid}</span>}{film.media && <span>{ui.media}</span>}{film.workshop && <span>{ui.workshop}</span>}{film.candidate && <span>{ui.candidate}</span>}{!film.free && !film.archive && !film.paid && <span>{ui.missing}</span>}</span>
     </span>
   </button>; })}</div>
   {!matches.length && <p>{ui.noResults}</p>}
   {matches.length > limit && <button type="button" className="filmverket-secondary-action" onClick={() => setLimit(n => n + 48)}>{ui.more}</button>}
 </section>;
}
