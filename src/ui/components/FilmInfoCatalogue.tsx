import { useMemo, useState } from "react";
import { editorialCoverArchive } from "../data/editorialCoverArchive";
import { getEditorialCoverPreview, type EditorialCoverPreview } from "../../core/editorialCoverPreview";
import repriseCover from "../assets/filmcover/reprise_2006.svg";
import thelmaCover from "../assets/filmcover/thelma_2017.svg";
import innocentsCover from "../assets/filmcover/the_innocents_2021.svg";

import editorialAsset0 from "../assets/filmcover/no_country_for_old_men_2007.svg";
import editorialAsset1 from "../assets/filmcover/the_lives_of_others_2006.svg";
import editorialAsset2 from "../assets/filmcover/a_separation_2011.svg";
import editorialAsset3 from "../assets/filmcover/atlantics_2019.svg";
import editorialAsset4 from "../assets/filmcover/brokeback_mountain_2005.svg";
import editorialAsset5 from "../assets/filmcover/son_of_saul_2015.svg";
import editorialAsset6 from "../assets/filmcover/the_new_world_2005.svg";
import editorialAsset7 from "../assets/filmcover/the_social_network_2010.svg";
import editorialAsset8 from "../assets/filmcover/there_will_be_blood_2007.svg";
import editorialAsset9 from "../assets/filmcover/the_tree_of_life_2011.svg";
import editorialAsset10 from "../assets/filmcover/a_hero_2021.svg";
import editorialAsset11 from "../assets/filmcover/about_dry_grasses_2023.svg";
import editorialAsset12 from "../assets/filmcover/all_we_imagine_as_light_2024.svg";
import editorialAsset13 from "../assets/filmcover/anatomy_of_a_fall_2023.svg";
import editorialAsset14 from "../assets/filmcover/anora_2024.svg";
import editorialAsset15 from "../assets/filmcover/broker_2022.svg";
import editorialAsset16 from "../assets/filmcover/drive_my_car_2021.svg";
import editorialAsset17 from "../assets/filmcover/emilia_perez_2024.svg";
import editorialAsset18 from "../assets/filmcover/fallen_leaves_2023.svg";
import editorialAsset19 from "../assets/filmcover/flee_2021.svg";
import editorialAsset20 from "../assets/filmcover/memoria_2021.svg";
import editorialAsset21 from "../assets/filmcover/nomadland_2020.svg";
import editorialAsset22 from "../assets/filmcover/oslo_august_31st_2011.svg";
import editorialAsset23 from "../assets/filmcover/insomnia_1997.svg";
import editorialAsset24 from "../assets/filmcover/the_phantom_carriage_1921.svg";
import editorialAsset25 from "../assets/filmcover/peppermint_candy_1999.svg";
import editorialAsset26 from "../assets/filmcover/oasis_2002.svg";
import editorialAsset27 from "../assets/filmcover/the_double_life_of_veronique_1991.svg";
import editorialAsset28 from "../assets/filmcover/winter_sleep_2014.svg";
import editorialAsset29 from "../assets/filmcover/poetry_2010.svg";
import editorialAsset30 from "../assets/filmcover/burning_2018.svg";
import editorialAsset31 from "../assets/filmcover/close_2022.svg";
import editorialAsset32 from "../assets/filmcover/aftersun_2022.svg";
import editorialAsset33 from "../assets/filmcover/the_banshees_of_inisherin_2022.svg";
import editorialAsset34 from "../assets/filmcover/secret_sunshine_2007.svg";
import editorialAsset35 from "../assets/filmcover/the_white_ribbon_2009.svg";
import editorialAsset36 from "../assets/filmcover/the_seed_of_the_sacred_fig_2024.svg";
import editorialAsset37 from "../assets/filmcover/the_zone_of_interest_2023.svg";
import editorialAsset38 from "../assets/filmcover/the_eight_mountains_2022.svg";
import editorialAsset39 from "../assets/filmcover/perfect_days_2023.svg";
import editorialAsset40 from "../assets/filmcover/the_boy_and_the_heron_2023.svg";
import editorialAsset41 from "../assets/filmcover/saint_omer_2022.svg";
import editorialAsset42 from "../assets/filmcover/titane_2021.svg";
import editorialAsset43 from "../assets/filmcover/the_brutalist_2024.svg";
import editorialAsset44 from "../assets/filmcover/the_substance_2024.svg";
import editorialAsset45 from "../assets/filmcover/the_power_of_the_dog_2021.svg";
import editorialAsset46 from "../assets/filmcover/wolfwalkers_2020.svg";
import editorialAsset47 from "../assets/filmcover/the_room_next_door_2024.svg";
import editorialAsset48 from "../assets/filmcover/kagemusha_1980.svg";
import editorialAsset49 from "../assets/filmcover/ordet_1955.svg";
import editorialAsset50 from "../assets/filmcover/pieta_2012.svg";
import editorialAsset51 from "../assets/filmcover/wendy_and_lucy_2008.svg";
import editorialAsset52 from "../assets/filmcover/farewell_my_concubine_1993.svg";
import editorialAsset53 from "../assets/filmcover/happening_2021.svg";
import editorialAsset54 from "../assets/filmcover/tropical_malady_2004.svg";
import editorialAsset55 from "../assets/filmcover/alcarras_2022.svg";
import editorialAsset56 from "../assets/filmcover/woman_at_war_2018.svg";
import editorialAsset57 from "../assets/filmcover/safe_1995.svg";
import editorialAsset58 from "../assets/filmcover/the_piano_1993.svg";
import editorialAsset59 from "../assets/filmcover/secrets_and_lies_1996.svg";
import editorialAsset60 from "../assets/filmcover/the_sons_room_2001.svg";
import editorialAsset61 from "../assets/filmcover/nickel_boys_2024.svg";
import editorialAsset62 from "../assets/filmcover/black_coal_thin_ice_2014.svg";
import editorialAsset63 from "../assets/filmcover/daughters_of_the_dust_1991.svg";
import editorialAsset64 from "../assets/filmcover/all_the_beauty_and_the_bloodshed_2022.svg";
import editorialAsset65 from "../assets/filmcover/the_conformist_1970.svg";
import editorialAsset66 from "../assets/filmcover/robocop_1987.svg";
import editorialAsset67 from "../assets/filmcover/salaam_bombay_1988.svg";
import editorialAsset68 from "../assets/filmcover/from_afar_2015.svg";
import editorialAsset69 from "../assets/filmcover/bad_luck_banging_or_loony_porn_2021.svg";
import editorialAsset70 from "../assets/filmcover/there_is_no_evil_2020.svg";
import editorialAsset71 from "../assets/filmcover/blue_is_the_warmest_colour_2013.svg";
import editorialAsset72 from "../assets/filmcover/dahomey_2024.svg";
import editorialAsset73 from "../assets/filmcover/a_city_of_sadness_1989.svg";
import editorialAsset74 from "../assets/filmcover/songs_from_the_second_floor_2000.svg";
import editorialAsset75 from "../assets/filmcover/synonyms_2019.svg";
import editorialAsset76 from "../assets/filmcover/platform_2000.svg";
import editorialAsset77 from "../assets/filmcover/an_elephant_sitting_still_2018.svg";
import editorialAsset78 from "../assets/filmcover/a_better_tomorrow_1986.svg";
import editorialAsset79 from "../assets/filmcover/taipei_story_1985.svg";
import editorialAsset80 from "../assets/filmcover/a_touch_of_sin_2013.svg";
import editorialAsset81 from "../assets/filmcover/still_walking_2008.svg";
import editorialAsset82 from "../assets/filmcover/the_assassin_2015.svg";
import editorialAsset83 from "../assets/filmcover/the_rider_2017.svg";
import editorialAsset84 from "../assets/filmcover/the_souvenir_2019.svg";
import editorialAsset85 from "../assets/filmcover/never_rarely_sometimes_always_2020.svg";
import editorialAsset86 from "../assets/filmcover/the_wrestler_2008.svg";
import editorialAsset87 from "../assets/filmcover/the_child_2005.svg";
import editorialAsset88 from "../assets/filmcover/sound_of_metal_2019.svg";
import editorialAsset89 from "../assets/filmcover/evil_does_not_exist_2023.svg";

const editorialPreviewEnabled = import.meta.env.VITE_FILMCOVER_EDITORIAL_PREVIEW === "1";
const editorialAssets: Record<EditorialCoverPreview["asset"], string> = {
  reprise_2006: repriseCover, thelma_2017: thelmaCover, the_innocents_2021: innocentsCover,
  no_country_for_old_men_2007: editorialAsset0,
  the_lives_of_others_2006: editorialAsset1,
  a_separation_2011: editorialAsset2,
  atlantics_2019: editorialAsset3,
  brokeback_mountain_2005: editorialAsset4,
  son_of_saul_2015: editorialAsset5,
  the_new_world_2005: editorialAsset6,
  the_social_network_2010: editorialAsset7,
  there_will_be_blood_2007: editorialAsset8,
  the_tree_of_life_2011: editorialAsset9,
  a_hero_2021: editorialAsset10,
  about_dry_grasses_2023: editorialAsset11,
  all_we_imagine_as_light_2024: editorialAsset12,
  anatomy_of_a_fall_2023: editorialAsset13,
  anora_2024: editorialAsset14,
  broker_2022: editorialAsset15,
  drive_my_car_2021: editorialAsset16,
  emilia_perez_2024: editorialAsset17,
  fallen_leaves_2023: editorialAsset18,
  flee_2021: editorialAsset19,
  memoria_2021: editorialAsset20,
  nomadland_2020: editorialAsset21,
  oslo_august_31st_2011: editorialAsset22,
  insomnia_1997: editorialAsset23,
  the_phantom_carriage_1921: editorialAsset24,
  peppermint_candy_1999: editorialAsset25,
  oasis_2002: editorialAsset26,
  the_double_life_of_veronique_1991: editorialAsset27,
  winter_sleep_2014: editorialAsset28,
  poetry_2010: editorialAsset29,
  burning_2018: editorialAsset30,
  close_2022: editorialAsset31,
  aftersun_2022: editorialAsset32,
  the_banshees_of_inisherin_2022: editorialAsset33,
  secret_sunshine_2007: editorialAsset34,
  the_white_ribbon_2009: editorialAsset35,
  the_seed_of_the_sacred_fig_2024: editorialAsset36,
  the_zone_of_interest_2023: editorialAsset37,
  the_eight_mountains_2022: editorialAsset38,
  perfect_days_2023: editorialAsset39,
  the_boy_and_the_heron_2023: editorialAsset40,
  saint_omer_2022: editorialAsset41,
  titane_2021: editorialAsset42,
  the_brutalist_2024: editorialAsset43,
  the_substance_2024: editorialAsset44,
  the_power_of_the_dog_2021: editorialAsset45,
  wolfwalkers_2020: editorialAsset46,
  the_room_next_door_2024: editorialAsset47,
  kagemusha_1980: editorialAsset48,
  ordet_1955: editorialAsset49,
  pieta_2012: editorialAsset50,
  wendy_and_lucy_2008: editorialAsset51,
  farewell_my_concubine_1993: editorialAsset52,
  happening_2021: editorialAsset53,
  tropical_malady_2004: editorialAsset54,
  alcarras_2022: editorialAsset55,
  woman_at_war_2018: editorialAsset56,
  safe_1995: editorialAsset57,
  the_piano_1993: editorialAsset58,
  secrets_and_lies_1996: editorialAsset59,
  the_sons_room_2001: editorialAsset60,
  nickel_boys_2024: editorialAsset61,
  black_coal_thin_ice_2014: editorialAsset62,
  daughters_of_the_dust_1991: editorialAsset63,
  all_the_beauty_and_the_bloodshed_2022: editorialAsset64,
  the_conformist_1970: editorialAsset65,
  robocop_1987: editorialAsset66,
  salaam_bombay_1988: editorialAsset67,
  from_afar_2015: editorialAsset68,
  bad_luck_banging_or_loony_porn_2021: editorialAsset69,
  there_is_no_evil_2020: editorialAsset70,
  blue_is_the_warmest_colour_2013: editorialAsset71,
  dahomey_2024: editorialAsset72,
  a_city_of_sadness_1989: editorialAsset73,
  songs_from_the_second_floor_2000: editorialAsset74,
  synonyms_2019: editorialAsset75,
  platform_2000: editorialAsset76,
  an_elephant_sitting_still_2018: editorialAsset77,
  a_better_tomorrow_1986: editorialAsset78,
  taipei_story_1985: editorialAsset79,
  a_touch_of_sin_2013: editorialAsset80,
  still_walking_2008: editorialAsset81,
  the_assassin_2015: editorialAsset82,
  the_rider_2017: editorialAsset83,
  the_souvenir_2019: editorialAsset84,
  never_rarely_sometimes_always_2020: editorialAsset85,
  the_wrestler_2008: editorialAsset86,
  the_child_2005: editorialAsset87,
  sound_of_metal_2019: editorialAsset88,
  evil_does_not_exist_2023: editorialAsset89,
};
const editorialCredit = { nb: "Illustrasjon – ikke originalplakat", en: "Illustration – not an original poster", fr: "Illustration – pas une affiche originale", pt: "Ilustração – não é o cartaz original" } as const;

const archiveHeading = {
  nb: "Coverarkiv · filmer uten ordinær katalogoppføring",
  en: "Cover archive · films without a standard catalogue entry",
  fr: "Archives des illustrations · films sans fiche au catalogue",
  pt: "Arquivo de ilustrações · filmes sem ficha no catálogo",
} satisfies Record<FilmWorkLanguage, string>;

function EditorialCoverArchive({ language }: { language: FilmWorkLanguage }) {
  return <details>
    <summary>{archiveHeading[language]} ({editorialCoverArchive.length})</summary>
    <div className="film-guide-grid">
      {editorialCoverArchive.map(({ title, year, src }) => (
        <figure key={src} className="film-guide-card">
          <span className="film-guide-editorial-cover">
            <img src={src} alt="" width={683} height={1024} loading="lazy" />
            <small>{editorialCredit[language]}</small>
          </span>
          <figcaption>{title} ({year})</figcaption>
        </figure>
      ))}
    </div>
  </details>;
}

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
   {editorialPreviewEnabled && <EditorialCoverArchive language={language} />}
 </section>;
}
