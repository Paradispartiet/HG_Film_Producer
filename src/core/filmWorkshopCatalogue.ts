export type WorkshopCatalogueRow = {
  readonly id: string;
  readonly title: string;
  readonly original: string;
  readonly year: number;
  readonly directors: readonly string[];
  readonly areas: readonly string[];
  readonly introduction: string;
};

export type WorkshopFilters = {
  readonly query: string;
  readonly decade: string;
  readonly area: string;
  readonly director: string;
};

export function normalizeWorkshopSearch(value: string) {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

export function workshopDecade(year: number) {
  return String(Math.floor(year / 10) * 10);
}

export function filterWorkshopCatalogue<T extends WorkshopCatalogueRow>(rows: readonly T[], filters: WorkshopFilters): T[] {
  const tokens = normalizeWorkshopSearch(filters.query).split(/\s+/).filter(Boolean);
  return rows.filter(row => {
    const haystack = normalizeWorkshopSearch([row.title, row.original, row.year, ...row.directors, row.introduction].join(" "));
    return tokens.every(token => haystack.includes(token))
      && (filters.decade === "all" || workshopDecade(row.year) === filters.decade)
      && (filters.area === "all" || row.areas.includes(filters.area))
      && (filters.director === "all" || row.directors.includes(filters.director));
  }).sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));
}
