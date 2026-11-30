import { validWorkshopAnswers, type ProgressQuestion, type WorkshopProgress } from "./filmWorkshopProgress.js";

export const PORTFOLIO_SCHEMA = "filmwork-workshop-portfolio-v1";
export const MAX_PORTFOLIO_BYTES = 1_000_000;
export type PortfolioRow = {
  readonly id: string;
  readonly workshopId: string;
  readonly title: string;
  readonly year: number;
  readonly questions: readonly (ProgressQuestion & { readonly bestSupportedOptionId: string })[];
};

export function buildWorkshopPortfolio<T extends PortfolioRow>(rows: readonly T[], progress: WorkshopProgress) {
  return rows.flatMap(row => {
    const answers = validWorkshopAnswers(progress[row.workshopId], row.questions);
    const answered = Object.keys(answers).length;
    if (!answered) return [];
    const revisit = row.questions.filter(q => answers[q.id] && answers[q.id] !== q.bestSupportedOptionId).length;
    return [{ row, answered, total: row.questions.length, revisit, completed: answered === row.questions.length }];
  }).sort((a,b) => b.revisit - a.revisit || a.row.year - b.row.year || a.row.title.localeCompare(b.row.title));
}

export function createWorkshopPortfolioBackup(rows: readonly PortfolioRow[], progress: WorkshopProgress): string {
  const answers = Object.fromEntries(rows.flatMap(row => {
    const valid = validWorkshopAnswers(progress[row.workshopId], row.questions);
    return Object.keys(valid).length ? [[row.workshopId, valid]] : [];
  }));
  return JSON.stringify({ schema: PORTFOLIO_SCHEMA, answers }, null, 2);
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
export type PortfolioImport = { readonly ok: true; readonly progress: WorkshopProgress; readonly count: number; readonly skipped: number } | { readonly ok: false };
export function previewWorkshopPortfolioBackup(raw: string, rows: readonly PortfolioRow[]): PortfolioImport {
  if (raw.length > MAX_PORTFOLIO_BYTES) return { ok: false };
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!record(parsed) || parsed.schema !== PORTFOLIO_SCHEMA || !record(parsed.answers)) return { ok: false };
    const catalogue = new Map(rows.map(row => [row.workshopId, row.questions]));
    const valid: [string, Readonly<Record<string, string>>][] = [];
    let count = 0, skipped = 0;
    for (const [id, value] of Object.entries(parsed.answers)) {
      if (!record(value)) return { ok: false };
      const questions = catalogue.get(id);
      const entries = Object.entries(value);
      if (entries.some(([, answer]) => typeof answer !== "string")) return { ok: false };
      if (!questions) { skipped += entries.length; continue; }
      const answers = validWorkshopAnswers(value as Record<string, string>, questions);
      const n = Object.keys(answers).length;
      count += n; skipped += entries.length - n;
      if (n) valid.push([id, answers]);
    }
    return { ok: true, progress: Object.fromEntries(valid), count, skipped };
  } catch { return { ok: false }; }
}

/** Import only missing valid answers. Existing choices are never overwritten. */
export function mergeWorkshopPortfolioBackup(current: WorkshopProgress, incoming: WorkshopProgress, rows: readonly PortfolioRow[]) {
  const merged: Record<string, Readonly<Record<string, string>>> = { ...current };
  let added = 0, preserved = 0;
  for (const row of rows) {
    const next = validWorkshopAnswers(incoming[row.workshopId], row.questions);
    if (!Object.keys(next).length) continue;
    const existing = validWorkshopAnswers(current[row.workshopId], row.questions);
    for (const key of Object.keys(next)) {
      if (existing[key]) preserved++;
      else added++;
    }
    merged[row.workshopId] = { ...next, ...existing };
  }
  return { progress: merged, added, preserved };
}
