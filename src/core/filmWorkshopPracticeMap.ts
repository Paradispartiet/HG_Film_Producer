import { WORKSHOP_AREAS, type WorkshopLearningRow } from "./filmWorkshopLearning.js";
import { validWorkshopAnswers, type ProgressQuestion } from "./filmWorkshopProgress.js";

export type PracticeQuestion = ProgressQuestion & { readonly area: string; readonly bestSupportedOptionId: string };
export type WorkshopPracticeRow = Omit<WorkshopLearningRow, "questions"> & { readonly questions: readonly PracticeQuestion[] };

export function buildWorkshopPracticeMap(rows: readonly WorkshopPracticeRow[]) {
  const areas = WORKSHOP_AREAS.map(area => {
    let total = 0, answered = 0, supported = 0;
    const decades = new Set<number>();
    for (const row of rows) {
      const questions = row.questions.filter(q => q.area === area);
      const answers = validWorkshopAnswers(row.answers, questions);
      total += questions.length;
      for (const question of questions) {
        const answer = answers[question.id];
        if (!answer) continue;
        answered++;
        if (answer === question.bestSupportedOptionId) supported++;
        decades.add(Math.floor(row.year / 10) * 10);
      }
    }
    return { area, total, answered, supported, revisit: answered - supported, remaining: total - answered, decades: decades.size };
  });
  const decades = [...new Set(rows.map(row => Math.floor(row.year / 10) * 10))].sort((a,b) => a-b).map(decade => {
    const films = rows.filter(row => Math.floor(row.year / 10) * 10 === decade);
    const explored = films.filter(row => Object.keys(validWorkshopAnswers(row.answers, row.questions)).length > 0).length;
    return { decade, explored, total: films.length };
  });
  return { areas, decades, exploredDecades: decades.filter(d => d.explored > 0).length };
}
