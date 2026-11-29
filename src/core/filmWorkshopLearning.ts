import type { ProgressQuestion, WorkshopAnswers } from "./filmWorkshopProgress.js";
import { validWorkshopAnswers } from "./filmWorkshopProgress.js";

export const WORKSHOP_INTEREST_KEY = "hg_filmwork_workshop_interests_v1";
export const WORKSHOP_AREAS = ["camera", "editing", "sound", "animation", "research"] as const;
export type WorkshopArea = (typeof WORKSHOP_AREAS)[number];
export type WorkshopLearningRow = {
  readonly id: string;
  readonly title: string;
  readonly year: number;
  readonly questions: readonly (ProgressQuestion & { readonly area: string })[];
  readonly answers?: WorkshopAnswers | undefined;
};
export function parseWorkshopInterests(raw: string | null): WorkshopArea[] {
  try {
    const values: unknown = JSON.parse(raw ?? "[]");
    return Array.isArray(values) ? WORKSHOP_AREAS.filter(area => values.includes(area)) : [];
  } catch { return []; }
}

export function buildWorkshopLearningPaths<T extends WorkshopLearningRow>(rows: readonly T[]) {
  return WORKSHOP_AREAS.map(area => {
    let answered = 0, total = 0, completed = 0;
    const films = rows.filter(row => row.questions.some(q => q.area === area));
    for (const row of films) {
      const questions = row.questions.filter(q => q.area === area);
      const count = Object.keys(validWorkshopAnswers(row.answers, questions)).length;
      answered += count; total += questions.length;
      if (count === questions.length) completed++;
    }
    return { area, answered, total, completed, films: films.length };
  });
}

export function recommendWorkshops<T extends WorkshopLearningRow>(rows: readonly T[], interests: readonly WorkshopArea[], limit = 6) {
  const candidates = rows.flatMap(row => {
    const answers = validWorkshopAnswers(row.answers, row.questions);
    const remaining = row.questions.filter(q => !answers[q.id]);
    if (!remaining.length) return [];
    const matching = remaining.filter(q => interests.some(area => area === q.area));
    if (interests.length && !matching.length && !Object.keys(answers).length) return [];
    return [{ row, started: Object.keys(answers).length > 0, matching: matching.length, remaining: remaining.length }];
  }).sort((a,b) => Number(b.started) - Number(a.started) || b.matching - a.matching || a.remaining - b.remaining || a.row.year - b.row.year || a.row.title.localeCompare(b.row.title) || a.row.id.localeCompare(b.row.id));
  const selected: typeof candidates = [];
  const decades = new Set<number>();
  const max = Math.max(0, Math.floor(limit));
  // Resume unfinished work first, then alternate eras before filling remaining slots.
  for (const item of candidates.filter(item => item.started)) {
    if (selected.length >= max) break;
    selected.push(item); decades.add(Math.floor(item.row.year / 10));
  }
  for (const item of candidates.filter(item => !item.started)) {
    if (selected.length >= max) break;
    const decade = Math.floor(item.row.year / 10);
    if (!decades.has(decade)) { selected.push(item); decades.add(decade); }
  }
  for (const item of candidates) {
    if (selected.length >= max) break;
    if (!selected.includes(item)) selected.push(item);
  }
  return selected;
}
