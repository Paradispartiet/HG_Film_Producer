import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import type { FilmAffiliateMarket } from "../../core/filmInfoAffiliate";

type ArchiveFilm = { readonly id?: string; readonly title: string; readonly year: number; readonly provider: string; readonly url: string; readonly market?: FilmAffiliateMarket; readonly edition?: string };
const films: readonly ArchiveFilm[] = [
  { id: "scenario_blacksmith_scene_1893", title: "Blacksmith Scene", year: 1893, provider: "National Film Preservation Foundation", url: "https://www.m.filmpreservation.org/dvds-and-books/clips/blacksmithing-scene-1893", edition: "MoMA print · music by Martin Marks" },
  { id: "scenario_workers_leaving_lumiere_factory_1895", title: "Workers Leaving the Lumière Factory", year: 1895, provider: "Yanco / Film Fest Gent", url: "https://yanco.be/en/index/workers-leaving-lumiere-factory" },
  { title: "The Kiss", year: 1896, provider: "Library of Congress", url: "https://www.loc.gov/item/00694131/", edition: "May Irwin kiss" },
  { id: "scenario_the_great_train_robbery_1903", title: "The Great Train Robbery", year: 1903, provider: "Library of Congress", url: "https://www.loc.gov/item/00694220" },
  { title: "A Corner in Wheat", year: 1909, provider: "Library of Congress", url: "https://www.loc.gov/item/2012600307/" },
];
const copy = {
  nb: { heading: "Se filmen i filmarkivet", note: "Åpne arkivets egen visningsside. Tilgang kan variere etter land; arkivets vilkår gjelder." },
  en: { heading: "Watch at the film archive", note: "Open the archive's own viewing page. Regional access may vary; the archive's terms apply." },
  fr: { heading: "Voir le film aux archives", note: "Ouvrez la page de visionnage des archives. L’accès peut varier selon le pays ; les conditions des archives s’appliquent." },
  pt: { heading: "Ver o filme no arquivo", note: "Abra a página de visualização do arquivo. O acesso pode variar por país; aplicam-se os termos do arquivo." },
} satisfies Record<FilmWorkLanguage, { heading: string; note: string }>;

function normalize(title: string) {
  return title.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function getFilmArchiveEntries(filmId: string, title: string, year: number, market: FilmAffiliateMarket) {
  return films.filter(film => film.year === year && (film.id === filmId || normalize(film.title) === normalize(title)) && (!film.market || film.market === market));
}

export function FilmArchivePanel({ filmId, title, year, language, market }: {
  readonly filmId: string; readonly title: string; readonly year: number; readonly language: FilmWorkLanguage; readonly market: FilmAffiliateMarket;
}) {
  const entries = getFilmArchiveEntries(filmId, title, year, market);
  if (!entries.length) return null;
  const ui = copy[language];
  return <div className="film-info-archive">
    <h4>{ui.heading}</h4>
    <div className="film-info-links">{entries.map(film => <a key={film.url} href={film.url} target="_blank" rel="noopener noreferrer">{film.provider}{film.edition ? " · " + film.edition : ""} ↗</a>)}</div>
    <p className="film-info-note">{ui.note}</p>
  </div>;
}
