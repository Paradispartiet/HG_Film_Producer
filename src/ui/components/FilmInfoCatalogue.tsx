import { useMemo, useState } from "react";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import type { FilmAffiliateMarket } from "../../core/filmInfoAffiliate";
import { createFilmSlug } from "../../core/filmverketRoutes";
import { getFilmGuideSubtitleFlags, getFilmGuideLanguageFlags } from "../../core/filmGuideSubtitles";
import { getFilmViewingCoverage } from "../../core/filmViewingCoverage";
import type { FilmScenarioSeed } from "../data/filmScenarios";
import { getFilmStudyCandidates } from "../data/filmStudyCandidates";
import { getSourceBackedCaseWorkshop } from "../data/scenarioProductionSourceWorkshops";
import { getFilmArchiveEntries } from "./FilmArchivePanel";
import { getViewingEntries } from "../../core/filmViewingSources";
import { FILM_INFO_MARKETS, getFilmInfoOffers, initialMarket } from "./FilmInfoPanel";
import { hasFilmMedia } from "./FilmMediaPanel";
import "./filmInfoCatalogue.css";

export const FILM_GUIDE_TITLE = { nb: "Filmguide", en: "Film guide", fr: "Guide des films", pt: "Guia de filmes" } as const;
const copy = {
 nb: { dialogueFree: "Uten talt dialog", freeDialogueFree: "Gratis uten talt dialog", intertitles: "Mellomtekster dokumentert", norwegianIntertitles: "Norske mellomtekster (kilde)", freeNorwegianIntertitles: "Gratis med norske mellomtekster", languageNote: "Fravær av talt dialog betyr ikke at filmen er uten skriftlig tekst. Mellomtekster gjelder dokumenterte utgaver, også historiske kinovisninger, og innebærer ikke nettvisning.", intro: "Finn filmer i FilmWork og åpne filmsidene. Visningslenker er registrerte henvisninger, ikke en garanti for dagens tilgjengelighet.", search: "Søk etter tittel, år eller regissør", market: "Marked", all: "Alle filmer", archive: "Filmarkiv", free: "Gratis / biblioteklån", paid: "Direkte kjøp / leie", subscription: "Strømmeabonnement", other: "Andre kilder (ikke bekreftet nettvisning)", withoutViewing: "Mangler visningsalternativ", media: "Offisielt filmmateriale", workshop: "Filmverksted", candidate: "Redaksjonell kandidat", missing: "Søkelenker på filmsiden", more: "Vis flere", noResults: "Ingen treff", count: "filmer vises", heading: "Filtrer", subtitles: "Norsk tekst oppgitt", freeSubtitles: "Gratis med norsk tekst oppgitt", subtitleNote: "Tekstfiltrene bygger på registrerte kilder, også tidligere kataloger og Filmotekets generelle undertekstopplysninger (ikke kontrollert per film). Gratis med norsk tekst krever at samme gratisalternativ har norsk tekst oppgitt. Avspilling er ikke bekreftet." },
 en: { dialogueFree: "No spoken dialogue", freeDialogueFree: "Free without spoken dialogue", intertitles: "Intertitles documented", norwegianIntertitles: "Norwegian intertitles (source)", freeNorwegianIntertitles: "Free with Norwegian intertitles", languageNote: "No spoken dialogue does not mean no written text. Intertitle evidence applies to specific editions, including historical screenings, and does not imply online access.", intro: "Find films in FilmWork and open their film pages. Registered viewing links do not guarantee current availability.", search: "Search title, year or director", market: "Market", all: "All films", archive: "Film archive", free: "Free / library loan", paid: "Direct purchase / rental", subscription: "Streaming subscription", other: "Other sources (online viewing unconfirmed)", withoutViewing: "No registered viewing option", media: "Official media", workshop: "Film workshop", candidate: "Editorial candidate", missing: "Search links on film page", more: "Show more", noResults: "No results", count: "films shown", heading: "Filter", subtitles: "Norwegian subtitles listed", freeSubtitles: "Free with Norwegian subtitles listed", subtitleNote: "Subtitle filters use registered sources, including earlier catalogues and Filmoteket's provider-wide subtitle policy (not checked per title). Free with subtitles requires Norwegian subtitles on the same free source. Playback is not confirmed." },
 fr: { dialogueFree: "Sans dialogue parlé", freeDialogueFree: "Gratuit sans dialogue parlé", intertitles: "Intertitres documentés", norwegianIntertitles: "Intertitres norvégiens (source)", freeNorwegianIntertitles: "Gratuit avec intertitres norvégiens", languageNote: "L’absence de dialogue parlé n’exclut pas le texte écrit. Les intertitres concernent des éditions précises, y compris des projections passées, sans garantir un accès en ligne.", intro: "Trouvez les films dans FilmWork et ouvrez leurs fiches. Les liens enregistrés ne garantissent pas la disponibilité actuelle.", search: "Titre, année ou réalisation", market: "Marché", all: "Tous les films", archive: "Archives du film", free: "Gratuit / prêt", paid: "Achat / location directe", subscription: "Abonnement streaming", other: "Autres sources (visionnage en ligne non confirmé)", withoutViewing: "Sans option de visionnage recensée", media: "Médias officiels", workshop: "Atelier de cinéma", candidate: "Candidat éditorial", missing: "Liens de recherche sur la fiche", more: "Afficher plus", noResults: "Aucun résultat", count: "films affichés", heading: "Filtrer", subtitles: "Sous-titres norvégiens indiqués", freeSubtitles: "Gratuit avec sous-titres norvégiens indiqués", subtitleNote: "Les filtres utilisent les sources recensées, y compris les anciens catalogues et la politique générale de sous-titrage de Filmoteket (non vérifiée titre par titre). Le même lien gratuit doit indiquer les sous-titres norvégiens. La lecture n’est pas confirmée." },
 pt: { dialogueFree: "Sem diálogo falado", freeDialogueFree: "Grátis sem diálogo falado", intertitles: "Intertítulos documentados", norwegianIntertitles: "Intertítulos noruegueses (fonte)", freeNorwegianIntertitles: "Grátis com intertítulos noruegueses", languageNote: "A ausência de diálogo falado não exclui texto escrito. Os intertítulos referem-se a edições específicas, incluindo sessões passadas, sem garantir acesso online.", intro: "Encontre filmes no FilmWork e abra as respetivas fichas. As ligações registadas não garantem disponibilidade atual.", search: "Título, ano ou realização", market: "Mercado", all: "Todos os filmes", archive: "Arquivo de filmes", free: "Grátis / empréstimo", paid: "Compra / aluguer direto", subscription: "Subscrição de streaming", other: "Outras fontes (visualização online não confirmada)", withoutViewing: "Sem opção de visualização registada", media: "Conteúdos oficiais", workshop: "Oficina de cinema", candidate: "Candidato editorial", missing: "Ligações de pesquisa na ficha", more: "Mostrar mais", noResults: "Sem resultados", count: "filmes apresentados", heading: "Filtrar", subtitles: "Legendas em norueguês indicadas", freeSubtitles: "Grátis com legendas em norueguês indicadas", subtitleNote: "Os filtros usam fontes registadas, incluindo catálogos anteriores e a política geral de legendas do Filmoteket (não verificada por filme). A mesma fonte gratuita tem de indicar legendas em norueguês. A reprodução não está confirmada." },
} satisfies Record<FilmWorkLanguage, Record<string, string>>;
type Filter = "all" | "free" | "freeSubtitles" | "subtitles" | "dialogueFree" | "freeDialogueFree" | "intertitles" | "norwegianIntertitles" | "freeNorwegianIntertitles" | "archive" | "paid" | "subscription" | "withoutViewing" | "media" | "workshop";
const filters: readonly Filter[] = ["all","free","freeSubtitles","subtitles","dialogueFree","freeDialogueFree","intertitles","norwegianIntertitles","freeNorwegianIntertitles","archive","paid","subscription","withoutViewing","media","workshop"];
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
 const rows = useMemo(() => catalogue.map(film => {
   const offers = getFilmInfoOffers(film.id, market);
   const sources = getViewingEntries(film.id, film.title, film.year, market);
   const coverage = getFilmViewingCoverage(sources, offers.length);
   return { ...film, ...coverage, ...getFilmGuideSubtitleFlags(sources, offers), ...getFilmGuideLanguageFlags(sources), archive: getFilmArchiveEntries(film.id, film.title, film.year, market).length > 0, media: hasFilmMedia(film.id) };
 }).sort((a,b) => Number(b.free) - Number(a.free)), [catalogue, market]);
 const matches = rows.filter(row => (!query.trim() || normalize([row.title,row.original,row.year,...row.directors].join(" ")).includes(normalize(query.trim()))) && (filter === "all" || row[filter]));
 return <section className="film-info-catalogue">
   <h2>{FILM_GUIDE_TITLE[language]}</h2><p>{ui.intro}</p>
   <div className="film-guide-controls">
    <label>{ui.search}<input type="search" value={query} onChange={e => { setQuery(e.target.value); setLimit(48); }} /></label>
    <label>{ui.market}<select value={market} onChange={e => { const next = FILM_INFO_MARKETS.find(m => m.id === e.target.value); if (next) { setSelectedMarket(next.id); setLimit(48); } }}>{FILM_INFO_MARKETS.map(m => <option key={m.id} value={m.id}>{m.label}</option>)}</select></label>
   </div>
   <div className="film-guide-filters" role="group" aria-label={ui.heading}>{filters.map(f => <button type="button" aria-pressed={filter === f} key={f} onClick={() => { setFilter(f); setLimit(48); }}>{ui[f]} ({f === "all" ? rows.length : rows.filter(row => row[f]).length})</button>)}</div>
   <p className="film-guide-subtitle-note">{ui.subtitleNote} {ui.languageNote}</p>
   <p role="status">{Math.min(limit,matches.length)} / {matches.length} {ui.count}</p>
   <div className="film-guide-grid">{matches.slice(0,limit).map(film => <button type="button" key={film.id} className="film-guide-card" onClick={() => onOpen(film.slug)}>
     <span className="film-guide-year">{film.year}</span><strong>{film.title}</strong><small>{film.directors.join(", ")}</small>
     <span className="film-guide-labels">{film.freeSubtitles ? <span>{ui.freeSubtitles}</span> : <>{film.free && <span>{ui.free}</span>}{film.subtitles && <span>{ui.subtitles}</span>}</>}{film.freeDialogueFree ? <span>{ui.freeDialogueFree}</span> : film.dialogueFree && <span>{ui.dialogueFree}</span>}{film.freeNorwegianIntertitles ? <span>{ui.freeNorwegianIntertitles}</span> : film.norwegianIntertitles ? <span>{ui.norwegianIntertitles}</span> : film.intertitles && <span>{ui.intertitles}</span>}{film.archive && <span>{ui.archive}</span>}{film.paid && <span>{ui.paid}</span>}{film.subscription && <span>{ui.subscription}</span>}{film.media && <span>{ui.media}</span>}{film.workshop && <span>{ui.workshop}</span>}{film.candidate && <span>{ui.candidate}</span>}{film.withoutViewing && <span>{film.referenceOnly ? ui.other : ui.missing}</span>}</span>
   </button>)}</div>
   {!matches.length && <p>{ui.noResults}</p>}
   {matches.length > limit && <button type="button" className="filmverket-secondary-action" onClick={() => setLimit(n => n + 48)}>{ui.more}</button>}
 </section>;
}
