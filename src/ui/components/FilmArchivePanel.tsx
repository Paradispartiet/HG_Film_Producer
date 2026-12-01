import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import type { FilmAffiliateMarket } from "../../core/filmInfoAffiliate";

type ArchiveFilm = { readonly id?: string; readonly title: string; readonly year: number; readonly provider: string; readonly url: string; readonly market?: FilmAffiliateMarket; readonly edition?: string; readonly kind?: "archive" | "library" | "excerpt"; readonly reviewedOn?: string };
const films: readonly ArchiveFilm[] = [
  { id: "scenario_blacksmith_scene_1893", title: "Blacksmith Scene", year: 1893, provider: "National Film Preservation Foundation", url: "https://www.m.filmpreservation.org/dvds-and-books/clips/blacksmithing-scene-1893", edition: "MoMA print · music by Martin Marks" },
  { id: "scenario_workers_leaving_lumiere_factory_1895", title: "Workers Leaving the Lumière Factory", year: 1895, provider: "Yanco / Film Fest Gent", url: "https://yanco.be/en/index/workers-leaving-lumiere-factory" },
  { title: "The Kiss", year: 1896, provider: "Library of Congress", url: "https://www.loc.gov/item/00694131/", edition: "May Irwin kiss" },
  { id: "scenario_the_great_train_robbery_1903", title: "The Great Train Robbery", year: 1903, provider: "Library of Congress", url: "https://www.loc.gov/item/00694220" },
  { title: "A Corner in Wheat", year: 1909, provider: "Library of Congress", url: "https://www.loc.gov/item/2012600307/" },
  {"id":"scenario_the_lonely_villa_1909","title":"The Lonely Villa","year":1909,"provider":"Library of Congress","url":"https://www.loc.gov/item/2015600152/","kind":"archive","reviewedOn":"2026-12-01"},
  {"id":"scenario_the_corbett_fitzsimmons_fight_1897","title":"The Corbett-Fitzsimmons Fight","year":1897,"provider":"Library of Congress","url":"https://www.loc.gov/item/2023602024/","kind":"excerpt","reviewedOn":"2026-12-01"},
  {"id":"scenario_close_2022","title":"Close","year":2022,"provider":"Filmoteket","url":"https://filmoteket.no/film/195291","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_the_worst_person_in_the_world_2021","title":"The Worst Person in the World","year":2021,"provider":"Filmoteket","url":"https://filmoteket.no/film/194471","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_perfect_days_2023","title":"Perfect Days","year":2023,"provider":"Filmoteket","url":"https://filmoteket.no/film/195642","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_drive_my_car_2021","title":"Drive My Car","year":2021,"provider":"Filmoteket","url":"https://filmoteket.no/film/194981","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_ali_fear_eats_the_soul_1974","title":"Ali: Fear Eats the Soul","year":1974,"provider":"Filmoteket","url":"https://filmoteket.no/film/195099","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_there_is_no_evil_2020","title":"There Is No Evil","year":2020,"provider":"Filmoteket","url":"https://filmoteket.no/film/193479","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_the_eight_mountains_2022","title":"The Eight Mountains","year":2022,"provider":"Filmoteket","url":"https://filmoteket.no/film/196026","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_infernal_affairs_2002","title":"Infernal Affairs","year":2002,"provider":"Filmoteket","url":"https://filmoteket.no/film/195294","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_the_seventh_seal_1957","title":"The Seventh Seal","year":1957,"provider":"Filmoteket","url":"https://filmoteket.no/film/55538","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_pans_labyrinth_2006","title":"Pan's Labyrinth","year":2006,"provider":"Filmoteket","url":"https://filmoteket.no/film/181378","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_beasts_of_the_southern_wild_2012","title":"Beasts of the Southern Wild","year":2012,"provider":"Filmoteket","url":"https://filmoteket.no/film/168262","market":"no","kind":"library","reviewedOn":"2026-12-01"}
];
const copy = {
  "nb": {
    "heading": "Se gratis eller lån filmen",
    "note": "Registrerte visningssider, ikke bekreftet avspilling. Biblioteklån krever lånekort hos et deltakende bibliotek og ledig lånekvote. Arkivets vilkår og geografiske begrensninger gjelder.",
    "library": "Gratis med lånekort",
    "archive": "Gratis arkivvisning",
    "excerpt": "Arkivutdrag (ikke hele filmen)"
  },
  "en": {
    "heading": "Watch free or borrow the film",
    "note": "Registered viewing pages, not confirmed playback. Library loans require a participating library card and remaining loan allowance. Archive terms and regional restrictions apply.",
    "library": "Free with library card",
    "archive": "Free archive viewing",
    "excerpt": "Archive excerpt (not the full film)"
  },
  "fr": {
    "heading": "Voir gratuitement ou emprunter le film",
    "note": "Pages de visionnage recensées, lecture non confirmée. Le prêt nécessite une carte de bibliothèque participante et un quota disponible. Conditions et restrictions géographiques des archives applicables.",
    "library": "Gratuit avec carte de bibliothèque",
    "archive": "Visionnage gratuit aux archives",
    "excerpt": "Extrait d’archive (pas le film entier)"
  },
  "pt": {
    "heading": "Ver gratuitamente ou requisitar o filme",
    "note": "Páginas de visualização registadas, reprodução não confirmada. O empréstimo exige um cartão de biblioteca participante e quota disponível. Aplicam-se as condições e restrições geográficas do arquivo.",
    "library": "Grátis com cartão de biblioteca",
    "archive": "Visualização gratuita no arquivo",
    "excerpt": "Excerto de arquivo (não é o filme completo)"
  }
} satisfies Record<FilmWorkLanguage, Record<string, string>>;

function normalize(title: string) {
  return title.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function getViewingEntries(filmId: string, title: string, year: number, market: FilmAffiliateMarket) {
  return films.filter(film => film.year === year && (film.id ? film.id === filmId : normalize(film.title) === normalize(title)) && (!film.market || film.market === market));
}

export function getFilmArchiveEntries(filmId: string, title: string, year: number, market: FilmAffiliateMarket) {
  return getViewingEntries(filmId, title, year, market).filter(film => film.kind !== "library");
}

export function getFreeFilmEntries(filmId: string, title: string, year: number, market: FilmAffiliateMarket) {
  return getViewingEntries(filmId, title, year, market).filter(film => film.kind !== "excerpt");
}

export function FilmArchivePanel({ filmId, title, year, language, market }: {
  readonly filmId: string; readonly title: string; readonly year: number; readonly language: FilmWorkLanguage; readonly market: FilmAffiliateMarket;
}) {
  const entries = getViewingEntries(filmId, title, year, market).sort((a, b) => Number(a.kind === "excerpt") - Number(b.kind === "excerpt"));
  if (!entries.length) return null;
  const ui = copy[language];
  return <div className="film-info-archive">
    <h4>{entries.some(film => film.kind !== "excerpt") ? ui.heading : ui.excerpt}</h4>
    <div className="film-info-links">{entries.map(film => <a key={film.url} href={film.url} target="_blank" rel="noopener noreferrer">{ui[film.kind ?? "archive"]} · {film.provider}{film.edition ? " · " + film.edition : ""} ↗</a>)}</div>
    <p className="film-info-note">{ui.note}</p>
  </div>;
}
