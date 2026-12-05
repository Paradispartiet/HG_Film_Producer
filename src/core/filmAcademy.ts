import { getWorkshopProgress, validWorkshopAnswers, type WorkshopProgress } from "./filmWorkshopProgress.js";
import type { PortfolioRow } from "./filmWorkshopPortfolio.js";
import type { FilmNotes } from "./filmWorkshopStudy.js";

export const ACADEMY_VIEWS = ["overview","workshops","portfolio","learning","study","studio","library","calendar","review","report","timeline","goals"] as const;
export type AcademyView = typeof ACADEMY_VIEWS[number];
export function academyShows(view: AcademyView, section: Exclude<AcademyView,"overview">): boolean {
  return view === "overview" || view === section;
}
export function buildAcademySummary(rows: readonly PortfolioRow[], progress: WorkshopProgress, notes: FilmNotes) {
  const unique = [...new Map(rows.map(row => [row.workshopId,row])).values()];
  let total=0, answered=0, completed=0, started=0, review=0, noted=0;
  for (const row of unique) {
    const saved = validWorkshopAnswers(progress[row.workshopId],row.questions);
    const status = getWorkshopProgress(saved,row.questions);
    total += status.total; answered += status.answered;
    if (status.status === "completed") completed++;
    if (status.status === "started") started++;
    review += row.questions.filter(q => saved[q.id] && saved[q.id] !== q.bestSupportedOptionId).length;
    if (notes[row.workshopId]?.trim()) noted++;
  }
  return {workshops:unique.length,total,answered,completed,started,review,noted};
}
