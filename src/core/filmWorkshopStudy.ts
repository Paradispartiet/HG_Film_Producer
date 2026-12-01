import { WORKSHOP_AREAS } from "./filmWorkshopLearning.js";

export const FILM_NOTES_KEY = "hg_filmwork_film_notes_v1";
export const MAX_FILM_NOTE_LENGTH = 4000;
export type FilmNotes = Readonly<Record<string,string>>;
const safeId = (id: string) => Boolean(id) && !["__proto__", "constructor", "prototype"].includes(id);
export function parseFilmNotes(raw: string | null): FilmNotes {
  try {
    const value: unknown = JSON.parse(raw ?? "{}");
    if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
    return Object.fromEntries(Object.entries(value).filter(([id,text]) => safeId(id) && typeof text === "string" && text.trim().length > 0 && text.length <= MAX_FILM_NOTE_LENGTH));
  } catch { return {}; }
}
export function updateFilmNote(notes: FilmNotes, id: string, text: string): FilmNotes {
  if (!safeId(id) || text.length > MAX_FILM_NOTE_LENGTH) return notes;
  if (!text.trim()) return Object.fromEntries(Object.entries(notes).filter(([key]) => key !== id));
  return { ...notes, [id]: text };
}
export type ComparisonQuestion = { readonly area: string };
export type ComparisonFilm<Q extends ComparisonQuestion = ComparisonQuestion> = {
  readonly id: string;
  readonly questions: readonly Q[];
};
export function compareFilmCrafts<Q extends ComparisonQuestion>(left: ComparisonFilm<Q>, right: ComparisonFilm<Q>) {
  if (left.id === right.id) return [];
  return WORKSHOP_AREAS.flatMap(area => {
    const a = left.questions.filter(q => q.area === area);
    const b = right.questions.filter(q => q.area === area);
    return a.length || b.length ? [{ area, left: a, right: b, shared: a.length > 0 && b.length > 0 }] : [];
  });
}
export function searchStudyFilms<T extends {readonly title:string;readonly year:number;readonly directors:readonly string[]}>(rows: readonly T[], query: string): T[] {
  const normalize = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const words = normalize(query.trim()).split(/\s+/).filter(Boolean);
  return rows.filter(row => {
    const haystack = normalize([row.title,row.year,...row.directors].join(" "));
    return words.every(word => haystack.includes(word));
  });
}
