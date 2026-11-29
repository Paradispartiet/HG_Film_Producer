import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";

type MediaLink = { readonly kind: "trailer" | "officialPage" | "clip"; readonly publisher: string; readonly url: string; readonly edition?: string };
type Poster = { readonly src: string; readonly credit: string; readonly rightsUrl: string };
type FilmMedia = { readonly links: readonly MediaLink[]; readonly poster?: Poster };

// A poster may only be added with documented permission for commercial display.
// Do not use studio poster URLs as hotlinked assets by default.
const media: Readonly<Record<string, FilmMedia>> = {
  "scenario_back_to_the_future_1985": { links: [
    { kind: "trailer", publisher: "Universal Pictures", url: "https://www.youtube.com/watch?v=ez6WQ7IX72U", edition: "40th anniversary (2025)" },
    { kind: "officialPage", publisher: "Universal Pictures", url: "https://www.universalpicturesathome.com/movies/back-to-the-future" },
  ] },
  "scenario_blade_runner_1982": { links: [
    { kind: "trailer", publisher: "Warner Bros. Entertainment", url: "https://www.youtube.com/watch?v=iYhJ7Mf2Oxs", edition: "30th anniversary / Final Cut (2012)" },
  ] },
  "scenario_pulp_fiction_1994": { links: [
    { kind: "officialPage", publisher: "Miramax", url: "https://www.miramax.com/movie/pulp-fiction/" },
  ] },
  "scenario_titanic_1997": { links: [
    { kind: "trailer", publisher: "20th Century Studios", url: "https://www.youtube.com/watch?v=I7c1etV7D7g", edition: "25th anniversary (2023)" },
    { kind: "officialPage", publisher: "Paramount", url: "https://www.paramount.com/movies/titanic" },
  ] },
  "scenario_the_matrix_1999": { links: [
    { kind: "clip", publisher: "Warner Bros. Entertainment", url: "https://www.youtube.com/watch?v=ky7ksownEEE", edition: "25th anniversary (2024)" },
  ] },
};

const labels = {
  en: { heading: "Trailers and official media", trailer: "Official trailer", officialPage: "Official film page", clip: "Official film clip", rights: "Image rights", poster: "Film poster" },
  nb: { heading: "Trailere og offisielt filmmateriale", trailer: "Offisiell trailer", officialPage: "Offisiell filmside", clip: "Offisielt filmklipp", rights: "Bilderettigheter", poster: "Filmplakat" },
  fr: { heading: "Bandes-annonces et médias officiels", trailer: "Bande-annonce officielle", officialPage: "Page officielle du film", clip: "Extrait officiel", rights: "Droits de l’image", poster: "Affiche du film" },
  pt: { heading: "Trailers e conteúdos oficiais", trailer: "Trailer oficial", officialPage: "Página oficial do filme", clip: "Excerto oficial", rights: "Direitos da imagem", poster: "Cartaz do filme" },
} satisfies Record<FilmWorkLanguage, Record<string, string>>;

export function hasFilmMedia(filmId: string): boolean {
  return Boolean(media[filmId]?.links.length || media[filmId]?.poster);
}

export function FilmMediaPanel({ filmId, title, language }: {
  readonly filmId: string;
  readonly title: string;
  readonly language: FilmWorkLanguage;
}) {
  const entry = media[filmId];
  if (!entry) return null;
  const ui = labels[language];
  return (
    <div className="film-info-media">
      <h4>{ui.heading}</h4>
      {entry.poster && <figure>
        <img src={entry.poster.src} alt={ui.poster + ": " + title} loading="lazy" width={200} height={300} />
        <figcaption>{entry.poster.credit} · <a href={entry.poster.rightsUrl} target="_blank" rel="noopener noreferrer">{ui.rights}</a></figcaption>
      </figure>}
      <div className="film-info-links">
        {entry.links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
          {ui[link.kind]} · {link.publisher}{link.edition ? " · " + link.edition : ""} ↗
        </a>)}
      </div>
    </div>
  );
}
