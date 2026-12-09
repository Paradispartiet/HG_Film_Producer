export type FilmverketSection = "home" | "producer" | "atlas" | "director" | "school" | "history" | "research";

export const FILM_SCHOOL_COURSE_IDS = ["overview", "screenplay", "performance", "camera", "lightingDesign", "editingSound"] as const;
export type FilmSchoolRouteCourse = typeof FILM_SCHOOL_COURSE_IDS[number];

export type FilmverketRoute =
  | { readonly section: "home" }
  | { readonly section: "producer" }
  | { readonly section: "atlas"; readonly filmSlug?: string; readonly academyView?: "overview" | "studio" }
  | { readonly section: "director"; readonly filmSlug?: string }
  | { readonly section: "school"; readonly courseId?: FilmSchoolRouteCourse }
  | { readonly section: "history"; readonly chapterId?: string }
  | { readonly section: "research" };

const SIMPLE_SECTIONS = new Set<FilmverketSection>(["home", "producer", "school", "history", "research"]);

export function createFilmSlug(title: string, year: number): string {
  const transliterated = title
    .toLocaleLowerCase("en")
    .replaceAll("æ", "ae")
    .replaceAll("ø", "o")
    .replaceAll("å", "a")
    .replaceAll("œ", "oe")
    .replaceAll("ß", "ss")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "");
  const titleSlug = transliterated
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
  return `${titleSlug || "film"}-${year}`;
}

export function parseFilmverketHash(hash: string): FilmverketRoute {
  const withoutHash = hash.trim().replace(/^#/, "");
  const path = withoutHash.split("?", 1)[0] ?? "";
  const segments = path
    .split("/")
    .map((segment) => decodeSegment(segment))
    .filter((segment) => segment.length > 0);

  const section = segments[0]?.toLocaleLowerCase("en");
  if (!section) return { section: "home" };

  if (section === "atlas") {
    if (segments[1] === "academy") return {section:"atlas",academyView:"overview"};
    if (segments[1] === "studio") return {section:"atlas",academyView:"studio"};
    const filmSlug = segments[1] === "film" ? segments[2] : segments[1];
    return filmSlug ? { section: "atlas", filmSlug } : { section: "atlas" };
  }

  if (section === "director") {
    const filmSlug = segments[1];
    return filmSlug ? { section: "director", filmSlug } : { section: "director" };
  }

  if (section === "history" && segments[1] === "chapter" && segments[2]) return {section, chapterId: segments[2]};
  if (section === "school" && segments[1] === "course") {
    const courseId = FILM_SCHOOL_COURSE_IDS.find(id => id === segments[2]);
    return courseId ? {section, courseId} : {section};
  }
  if (SIMPLE_SECTIONS.has(section as FilmverketSection)) {
    return { section } as FilmverketRoute;
  }

  return { section: "home" };
}

export function formatFilmverketHash(route: FilmverketRoute): string {
  if (route.section === "home") return "#/";
  if (route.section === "atlas" && route.academyView) return route.academyView==="studio"?"#/atlas/studio":"#/atlas/academy";
  if (route.section === "atlas" && route.filmSlug) return `#/atlas/film/${encodeURIComponent(route.filmSlug)}`;
  if (route.section === "director" && route.filmSlug) return `#/director/${encodeURIComponent(route.filmSlug)}`;
  if (route.section === "history" && route.chapterId) return `#/history/chapter/${encodeURIComponent(route.chapterId)}`;
  if (route.section === "school" && route.courseId) return `#/school/course/${route.courseId}`;
  return `#/${route.section}`;
}

export function filmverketRoutesEqual(left: FilmverketRoute, right: FilmverketRoute): boolean {
  if (left.section !== right.section) return false;
  if (left.section === "atlas" && right.section === "atlas") return left.filmSlug === right.filmSlug && left.academyView===right.academyView;
  if (left.section === "director" && right.section === "director") return left.filmSlug === right.filmSlug;
  if (left.section === "history" && right.section === "history") return left.chapterId === right.chapterId;
  if (left.section === "school" && right.section === "school") return left.courseId === right.courseId;
  return true;
}

function decodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}
