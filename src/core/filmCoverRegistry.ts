// Source-reviewed pilot: rights status distinguishes ordinary expired term from US-only evidence.
// US-only images are preview candidates pending territorial review before public deployment.
// Origin-only entries with possible US copyright provide a source link, not an embedded image.
// Keep image files on their source host; do not redistribute binaries in this repository.
// Other research candidates remain unpublished until their relevant evidence is reviewed.
export type FilmCover = {
  readonly filmId: string;
  readonly file: string;
  readonly credit: string;
  readonly posterYear: number;
  readonly lastAuthorDeath: number | null;
  readonly width: number;
  readonly height: number;
  readonly evidence: string;
  readonly reviewedOn: string;
  readonly status: "source-reviewed-public-domain" | "public-domain-us" | "public-domain-origin-link-only";
};
export const filmCovers: readonly FilmCover[] = [
  {
    "filmId": "scenario_metropolis_1927",
    "file": "Boris_Bilinski_(1900-1948)_Plakat_für_den_Film_Metropolis_(1).jpg",
    "credit": "Boris Bilinski",
    "posterYear": 1927,
    "lastAuthorDeath": 1948,
    "width": 1008,
    "height": 1328,
    "evidence": "life+70 expired; US publication before 1931",
    "reviewedOn": "2026-12-04",
    "status": "source-reviewed-public-domain"
  },
  {
    "filmId": "scenario_the_last_laugh_1924",
    "file": "Matejko,_Der_letzte_Mann,_1924.jpg",
    "credit": "Theo Matejko",
    "posterYear": 1924,
    "lastAuthorDeath": 1946,
    "width": 472,
    "height": 700,
    "evidence": "life+70 expired; US publication before 1931",
    "reviewedOn": "2026-12-04",
    "status": "source-reviewed-public-domain"
  },
  {
    "filmId": "scenario_the_cabinet_of_dr_caligari_1920",
    "file": "1919_Erich_Ludwig_Stahl_und_Otto_Arpke_Lithographie_Filmplakat_Das_Cabinet_des_Dr._Caligari,_DECLA_Film_Gesellschaft,_Berlin.jpg",
    "credit": "Erich Ludwig Stahl & Otto Arpke",
    "posterYear": 1919,
    "lastAuthorDeath": 1943,
    "width": 2000,
    "height": 1487,
    "evidence": "both artists died 1943; US publication before 1931",
    "reviewedOn": "2026-12-04",
    "status": "source-reviewed-public-domain"
  },
  {
    "filmId": "scenario_frankenstein_1931",
    "file": "Frankenstein_poster_1931.jpg",
    "credit": "Karoly Grosz (attributed)",
    "posterYear": 1931,
    "lastAuthorDeath": 1952,
    "width": 1003,
    "height": 1500,
    "evidence": "life+70 expired on attribution; US publication without copyright notice reported by Commons",
    "reviewedOn": "2026-12-04",
    "status": "source-reviewed-public-domain"
  },
  {
    "filmId": "scenario_dracula_1931",
    "file": "Dracula_(1931_insert_poster).jpg",
    "credit": "Karoly Grosz",
    "posterYear": 1931,
    "lastAuthorDeath": 1952,
    "width": 786,
    "height": 2112,
    "evidence": "US notice absent; artist died 1952",
    "reviewedOn": "2026-12-04",
    "status": "source-reviewed-public-domain"
  },
  {
    "filmId": "scenario_the_general_1926",
    "file": "Buster_Keaton_in_The_General;_poster.jpg",
    "credit": "United Artists / Wisconsin Center for Film and Theater Research",
    "posterYear": 1926,
    "lastAuthorDeath": null,
    "width": 855,
    "height": 1465,
    "evidence": "US publication before 1931",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_the_passion_of_joan_of_arc_1928",
    "file": "The_Passion_of_Joan_of_Arc_(1928)_English_Poster.png",
    "credit": "Eloquent Press / Library of Congress",
    "posterYear": 1929,
    "lastAuthorDeath": null,
    "width": 2392,
    "height": 3737,
    "evidence": "1929 US release poster, Commons PD-US",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_city_lights_1931",
    "file": "City_Lights_(1931_theatrical_poster).jpg",
    "credit": "United Artists / Hap Hadley (attribution)",
    "posterYear": 1931,
    "lastAuthorDeath": 1976,
    "width": 2301,
    "height": 3452,
    "evidence": "Commons documents US nonrenewal",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_modern_times_1936",
    "file": "Modern_Times_poster.jpg",
    "credit": "United Artists; artist unconfirmed",
    "posterYear": 1936,
    "lastAuthorDeath": null,
    "width": 736,
    "height": 1120,
    "evidence": "Commons documents US nonrenewal",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_stagecoach_1939",
    "file": "Stagecoach_(1939_poster).jpg",
    "credit": "United Artists",
    "posterYear": 1939,
    "lastAuthorDeath": null,
    "width": 1970,
    "height": 2937,
    "evidence": "Commons documents US nonrenewal",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_the_maltese_falcon_1941",
    "file": "The_Maltese_Falcon_(1941_film_poster).jpg",
    "credit": "Vitagraph / Warner Bros.",
    "posterYear": 1941,
    "lastAuthorDeath": null,
    "width": 1937,
    "height": 2934,
    "evidence": "Commons documents defective US notice and nonrenewal",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_double_indemnity_1944",
    "file": "Double_Indemnity_(1944_poster).jpg",
    "credit": "Paramount Pictures",
    "posterYear": 1944,
    "lastAuthorDeath": null,
    "width": 1948,
    "height": 2937,
    "evidence": "Commons documents US nonrenewal",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_the_third_man_1949",
    "file": "The_Third_Man_(1949_American_theatrical_poster).jpg",
    "credit": "Selznick Releasing Organization",
    "posterYear": 1949,
    "lastAuthorDeath": null,
    "width": 1936,
    "height": 2938,
    "evidence": "US first-release artwork, Commons documents nonrenewal; not UK design",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_tokyo_story_1953",
    "file": "Tokyo_monogatari_poster.jpg",
    "credit": "Shochiku",
    "posterYear": 1953,
    "lastAuthorDeath": null,
    "width": 1308,
    "height": 1872,
    "evidence": "Commons PD-Japan organization; possible restored US copyright explicitly flagged",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-origin-link-only"
  }
];
export function getFilmCover(filmId: string): FilmCover | undefined {
  return filmCovers.find(cover => cover.filmId === filmId);
}
export function coverSource(cover: FilmCover): string {
  return "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(cover.file);
}
export function coverImage(cover: FilmCover): string {
  return "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(cover.file);
}

export function canEmbedCover(cover: FilmCover): boolean {
  return cover.status !== "public-domain-origin-link-only";
}
