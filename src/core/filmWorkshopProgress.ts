export const WORKSHOP_PROGRESS_KEY = "hg_filmwork_workshop_progress_v1";

export type WorkshopAnswers = Readonly<Record<string, string>>;
export type WorkshopProgress = Readonly<Record<string, WorkshopAnswers>>;
export type ProgressQuestion = { readonly id: string; readonly options: readonly { readonly id: string }[] };
export type WorkshopStatus = "new" | "started" | "completed";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function safeKey(key: string) {
  return key !== "__proto__" && key !== "constructor" && key !== "prototype";
}
export function parseWorkshopProgress(raw: string | null): WorkshopProgress {
  try {
    const parsed: unknown = JSON.parse(raw ?? "{}");
    if (!isRecord(parsed)) return {};
    return Object.fromEntries(Object.entries(parsed).filter(([id, answers]) => safeKey(id) && isRecord(answers)).map(([id, answers]) => [
      id, Object.fromEntries(Object.entries(answers as Record<string, unknown>).filter(([q, answer]) => safeKey(q) && typeof answer === "string"))
    ])) as WorkshopProgress;
  } catch { return {}; }
}
export function validWorkshopAnswers(answers: WorkshopAnswers | undefined, questions: readonly ProgressQuestion[]): WorkshopAnswers {
  return Object.fromEntries(questions.flatMap(q => {
    const answer = answers?.[q.id];
    return answer && q.options.some(o => o.id === answer) ? [[q.id, answer]] : [];
  }));
}
export function getWorkshopProgress(answers: WorkshopAnswers | undefined, questions: readonly ProgressQuestion[]) {
  const answered = Object.keys(validWorkshopAnswers(answers, questions)).length;
  const total = questions.length;
  const status: WorkshopStatus = total > 0 && answered === total ? "completed" : answered > 0 ? "started" : "new";
  return { answered, total, status };
}
export function recordWorkshopAnswer(progress: WorkshopProgress, workshopId: string, questions: readonly ProgressQuestion[], questionId: string, optionId: string): WorkshopProgress {
  if (!safeKey(workshopId) || !safeKey(questionId) || !questions.some(q => q.id === questionId && q.options.some(o => o.id === optionId))) return progress;
  return { ...progress, [workshopId]: { ...validWorkshopAnswers(progress[workshopId], questions), [questionId]: optionId } };
}
export function resetWorkshopAnswers(progress: WorkshopProgress, workshopId: string): WorkshopProgress {
  return Object.fromEntries(Object.entries(progress).filter(([id]) => id !== workshopId));
}
