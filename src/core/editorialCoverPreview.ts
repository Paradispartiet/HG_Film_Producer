// Original FilmWork vector illustrations, not original film posters.
// This registry does not authorize use of any third-party poster.
export const editorialCoverPreview = [
  { filmId: "scenario_reprise_2006", year: 2006, asset: "reprise_2006", kind: "editorial-illustration" },
  { filmId: "scenario_thelma_2017", year: 2017, asset: "thelma_2017", kind: "editorial-illustration" },
  { filmId: "scenario_the_innocents_2021", year: 2021, asset: "the_innocents_2021", kind: "editorial-illustration" },
] as const;
export type EditorialCoverPreview = (typeof editorialCoverPreview)[number];
export function getEditorialCoverPreview(filmId: string, year: number, candidate: boolean, enabled = false): EditorialCoverPreview | undefined {
  if (!enabled || candidate) return undefined;
  return editorialCoverPreview.find(cover => cover.filmId === filmId && cover.year === year);
}
