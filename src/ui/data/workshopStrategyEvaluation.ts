import type { SourceBackedCaseWorkshop, WorkshopQuestion, WorkshopOption } from "./scenarioProductionSourceWorkshops.js";

// A comparison with the stated exercise goals, not a judgment of artistic quality.
export function evaluateWorkshopStrategy(workshop: SourceBackedCaseWorkshop, selections: Readonly<Record<string, string>>) {
  if (workshop.questions.length !== 3 || new Set(workshop.questions.map(q => q.id)).size !== 3) return null;
  const decisions: { question: WorkshopQuestion; selected: WorkshopOption; recommended: WorkshopOption }[] = [];
  for (const question of workshop.questions) {
    const selected = question.options.find(option => option.id === selections[question.id]);
    const recommended = question.options.find(option => option.id === question.bestSupportedOptionId);
    if (!selected || !recommended) return null;
    decisions.push({ question, selected, recommended });
  }
  const aligned = decisions.filter(d => d.selected.id === d.recommended.id);
  const revisions = decisions.filter(d => d.selected.id !== d.recommended.id);
  const alignment = revisions.length === 0 ? "aligned" : aligned.length === 0 ? "alternative" : "mixed";
  return { decisions, alignment, aligned, revisions } as const;
}
