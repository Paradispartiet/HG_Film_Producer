#!/usr/bin/env node
/** Prevent accidental reintroduction of typed gameplay answers across Filmverket. */
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = "src/ui/components";
const components = readdirSync(root).filter((name) => name.endsWith(".tsx"));
const allowedInputTypes = new Set(["radio", "checkbox", "search", "file"]);
let totalInputs = 0;
let backupTextareas = 0;
let notebookTextareas = 0;
// Explicit personal-study fields, never typed gameplay answers.
const academyFields = {
  "FilmAcademyJournal.tsx": { notes: ["maxLength={REFLECTION_LIMIT}"], inputs: [] },
  "FilmAcademyHandbook.tsx": { notes: ["maxLength={HANDBOOK_NOTE_LIMIT}"], inputs: ["maxLength={HANDBOOK_TITLE_LIMIT}"] },
  "FilmAcademyCapstone.tsx": { notes: ["maxLength={CAPSTONE_NOTE_LIMIT}"], inputs: ["maxLength={CAPSTONE_TITLE_LIMIT}"] },
  "FilmAcademyCalendar.tsx": { notes: [], inputs: [] },
  "FilmProjectIdentity.tsx": { notes: ["maxLength={PROJECT_DESCRIPTION_LIMIT}"], inputs: ["maxLength={PROJECT_TITLE_LIMIT}"] },
  "FilmProjectScreenplay.tsx": { notes: ["maxLength={SCENE_DESCRIPTION_LIMIT}"], inputs: ["maxLength={SCENE_TITLE_LIMIT}"] },
  "FilmProjectStoryboard.tsx": { notes: ["maxLength={SHOT_NOTE_LIMIT}"], inputs: [] },
  "FilmProjectShootingSchedule.tsx": { notes: ["maxLength={SHOOT_CAST_LIMIT}", "maxLength={SHOOT_EQUIPMENT_LIMIT}"], inputs: ["maxLength={SHOOT_LOCATION_LIMIT}"] },
  "FilmProjectBudget.tsx": { notes: [], inputs: ["maxLength={BUDGET_LABEL_LIMIT}"] },
  "FilmProjectEditPlan.tsx": { notes: ["maxLength={EDIT_NOTE_LIMIT}"], inputs: [] },
  "FilmProjectPresentation.tsx": { notes: ["maxLength={PROJECT_CREDITS_LIMIT}", "maxLength={PROJECT_PITCH_LIMIT}"], inputs: [] },
};
for (const filename of components) {
  const source = readFileSync(join(root, filename), "utf8");
  assert.ok(!/contentEditable\s*=\s*\{?true/.test(source), `${filename}: editable content not allowed`);
  const textareas = [...source.matchAll(/<textarea\b[\s\S]*?\/>/g)];
  if (filename === "FilmScenarioLibrary.tsx") {
    assert.equal(textareas.length, 2, "Only the existing optional backup import and readonly export may use textareas");
    assert.ok(textareas.some(([tag]) => tag.includes("importJson")), "Expected optional JSON backup import");
    assert.ok(textareas.some(([tag]) => tag.includes("readOnly")), "Expected readonly backup export");
    backupTextareas += textareas.length;
  } else if (filename === "FilmNoteEditor.tsx") {
    // Only the optional, Atlas-only personal notebook can accept authored notes.
    assert.equal(textareas.length, 1, "Expected exactly one personal note editor");
    assert.ok(textareas[0][0].includes("maxLength={MAX_FILM_NOTE_LENGTH}") && textareas[0][0].includes("value={draft}"), "Expected bounded personal note field");
    assert.ok(!/onSelectOption|recordWorkshopAnswer|gameSave|onSubmit/.test(source), "Personal note editor must not submit gameplay choices");
    notebookTextareas += textareas.length;
  } else if (Object.hasOwn(academyFields, filename)) {
    const fields = academyFields[filename];
    assert.equal(textareas.length, fields.notes.length, filename + ": unexpected personal textareas");
    for (const bound of fields.notes) assert.equal(textareas.filter(([tag]) => tag.includes(bound)).length, 1);
    assert.ok(!/onSelectOption|recordWorkshopAnswer|gameSave|onSubmit/.test(source), filename + ": personal study must not submit gameplay answers");
    notebookTextareas += textareas.length;
  } else {
    assert.equal(textareas.length, 0, `${filename}: no typed answers or textareas in the game`);
  }

  const inputs = [...source.matchAll(/<input\b[\s\S]*?\/>/g)];
  if (Object.hasOwn(academyFields, filename)) {
    for (const bound of academyFields[filename].inputs) {
      assert.equal(inputs.filter(([tag]) => tag.includes('type="text"') && tag.includes(bound)).length, 1);
    }
  }
  if (filename === "FilmAcademyCalendar.tsx") assert.equal(inputs.filter(([tag]) => tag.includes('type="date"')).length, 2);
  for (const [tag] of inputs) {
    totalInputs += 1;
    const match = tag.match(/\btype\s*=\s*["']([^"']+)["']/);
    assert.ok(match, `${filename}: input must have explicit type`);
    // Administrative report controls are not gameplay answers.
    const reportControl = filename === "FilmInfoRevenueRoom.tsx" && ["month", "number"].includes(match[1]);
    const personalTitle = Object.hasOwn(academyFields, filename) && match[1] === "text" && academyFields[filename].inputs.some(bound => tag.includes(bound));
    const calendarDate = ["FilmAcademyCalendar.tsx","FilmProjectShootingSchedule.tsx"].includes(filename) && match[1] === "date" && tag.includes('min="1900-01-01"') && tag.includes('max="9999-12-31"');
    const budgetAmount = filename === "FilmProjectBudget.tsx" && match[1] === "number" && tag.includes('min="0"') && tag.includes("max={MAX_BUDGET_AMOUNT/100}") && tag.includes('step="0.01"');
    const clipLength = filename === "FilmProjectEditPlan.tsx" && match[1] === "number" && tag.includes('min="0"') && tag.includes("max={MAX_CLIP_SECONDS}") && tag.includes('step="1"');
    assert.ok(allowedInputTypes.has(match[1]) || reportControl || personalTitle || calendarDate || budgetAmount || clipLength, `${filename}: unexpected free-text input: ${match[1]}`);
  }
}
const catalogue = readFileSync(join(root, "FilmWorkshopCatalogue.tsx"), "utf8");
assert.ok(catalogue.includes("enableNotebook = false"), "Notebook must default to disabled");
assert.equal([...catalogue.matchAll(/<FilmNoteEditor\b/g)].length, 1);
assert.ok(catalogue.includes("{enableNotebook && <FilmNoteEditor"), "Notebook editor must be gated");
for (const filename of components) {
  const source = readFileSync(join(root, filename), "utf8");
  if (filename !== "FilmAtlasExperience.tsx") {
    assert.ok(!/<FilmWorkshopCatalogue\b[^>]*\benableNotebook\b/.test(source), filename + ": only Atlas may enable notebook");
  }
  if (filename !== "FilmWorkshopCatalogue.tsx") {
    assert.ok(!/<FilmNoteEditor\b/.test(source), filename + ": editor must use guarded catalogue");
  }
}
// Enforce the existing Atlas-only component chain for every personal field.
const personalParents = {
  FilmAcademyJournal: "FilmWorkshopCatalogue.tsx",
  FilmAcademyHandbook: "FilmWorkshopCatalogue.tsx",
  FilmAcademyCalendar: "FilmWorkshopCatalogue.tsx",
  FilmPersonalStudio: "FilmWorkshopCatalogue.tsx",
  FilmAcademyCapstone: "FilmPersonalStudio.tsx",
  FilmProjectPractice: "FilmPersonalStudio.tsx",
  FilmProjectProductionPlan: "FilmPersonalStudio.tsx",
  FilmProjectIdentity: "FilmPersonalStudio.tsx",
  FilmProjectScreenplay: "FilmPersonalStudio.tsx",
  FilmProjectStoryboard: "FilmProjectScreenplay.tsx",
  FilmProjectShootingSchedule: "FilmPersonalStudio.tsx",
  FilmProjectBudget: "FilmPersonalStudio.tsx",
  FilmProjectEditPlan: "FilmPersonalStudio.tsx",
  FilmProjectPoster: "FilmPersonalStudio.tsx",
  FilmProjectLibrary: "FilmPersonalStudio.tsx",
  FilmProjectPresentation: "FilmPersonalStudio.tsx",
  FilmWorkshopProjectBridge: "FilmWorkshopCatalogue.tsx",
};
for (const [name, parent] of Object.entries(personalParents)) {
  for (const filename of components) {
    const source = readFileSync(join(root, filename), "utf8");
    const uses = [...source.matchAll(new RegExp("<" + name + "\\b", "g"))].length;
    assert.equal(uses, filename === parent ? 1 : 0, name + ": unexpected component entry point in " + filename);
  }
  if (parent === "FilmWorkshopCatalogue.tsx") {
    const line = catalogue.split("\n").find(line => line.includes("<" + name + " "));
    assert.ok(line?.includes("{enableNotebook &&"), name + ": missing Atlas notebook gate");
  }
}
assert.ok(components.length >= 70, "Unexpectedly incomplete component scan");
console.log(`Choice-only audit passed: ${components.length} components, ${totalInputs} permitted radio/checkbox/search controls, ${backupTextareas} backup-only textareas, ${notebookTextareas} Atlas-only note field`);
