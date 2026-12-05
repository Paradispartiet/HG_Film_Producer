/** Archive/distributor source links only; no image URL, embedding or rights grant. */
export type FilmCoverArchiveSource = {
  readonly filmId: string;
  readonly provider: string;
  readonly url: string;
  readonly edition: string;
  readonly credit: string;
  readonly rights: "unverified" | "restricted";
  readonly evidence: string;
};
export const filmCoverArchiveSources: readonly FilmCoverArchiveSource[] = [
  {
    "filmId": "scenario_rome_open_city_1945",
    "provider": "People’s Graphic Design Archive",
    "url": "https://peoplesgdarchive.org/item/9640/roma-citta-aperta-posters",
    "edition": "1945 Italian poster designs",
    "credit": "Anselmo Ballester",
    "rights": "unverified",
    "evidence": "Archive identifies 1945 poster designs, 100 × 140 cm, credited to painter Anselmo Ballester. No reuse permission established."
  },
  {
    "filmId": "scenario_brief_encounter_1945",
    "provider": "Wisconsin Center for Film and Theater Research",
    "url": "https://www.wisconsinhistory.org/record/image/W0145XU",
    "edition": "1956 German rerelease, Begegnung",
    "credit": "Kressel",
    "rights": "unverified",
    "evidence": "WCFTR 7.5.0013; archive identifies a 60 × 84 cm poster and labels copyright undetermined."
  },
  {
    "filmId": "scenario_m_1931",
    "provider": "filmportal.de / Deutsches Filminstitut",
    "url": "https://www.filmportal.de/node/20141/material/740346",
    "edition": "German film poster, 1931 film",
    "credit": "DIF",
    "rights": "restricted",
    "evidence": "Archive marks the poster Urheberrechtsschutz (copyright protected). Exact print date and design attribution not established."
  },
  {
    "filmId": "scenario_los_olvidados_1950",
    "provider": "Morelia International Film Festival",
    "url": "https://moreliafilmfest.com/en/luis-bunuel-los-olvidados-posters",
    "edition": "International poster gallery; multiple designs",
    "credit": "Various artists",
    "rights": "unverified",
    "evidence": "Festival documents different national release poster designs. Individual rights and original scan provenance require review."
  },
  {
    "filmId": "scenario_black_girl_1966",
    "provider": "Janus Films",
    "url": "https://prod.janusfilms.com/films/1811",
    "edition": "Distributor poster download; edition not verified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Official distributor provides a poster download alongside press material. No permanent online reuse permission verified; do not assume 1966 first-release artwork."
  },
  {
    "filmId": "scenario_the_firemens_ball_1967",
    "provider": "Národní filmový archiv",
    "url": "https://nfa.cz/en/25846-firemen-s-ball",
    "edition": "Archive poster; edition not verified",
    "credit": "Národní filmový archiv (provider)",
    "rights": "restricted",
    "evidence": "Archive lists one movie poster and explicitly requires permission to use copyrighted visual assets."
  }
];
export function getFilmCoverArchiveSource(filmId: string): FilmCoverArchiveSource | undefined {
  return filmCoverArchiveSources.find(source => source.filmId === filmId);
}
