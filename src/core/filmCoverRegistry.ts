// Source-reviewed pilot: Commons documents public-domain status in origin and US.
// This is an editorial assessment for Norway/US, not worldwide legal certification.
// Keep image files on their source host; do not redistribute binaries in this repository.
// Other research candidates remain unpublished until their relevant evidence is reviewed.
export type FilmCover = {
  readonly filmId: string;
  readonly file: string;
  readonly credit: string;
  readonly posterYear: number;
  readonly lastAuthorDeath: number;
  readonly width: number;
  readonly height: number;
  readonly evidence: string;
  readonly reviewedOn: string;
  readonly status: "source-reviewed-public-domain";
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
