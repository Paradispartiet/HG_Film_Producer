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
let academyTextareas = 0;
const academyPrivateFields = {
  "FilmAcademyCapstone.tsx": {
    note: ['maxLength={CAPSTONE_NOTE_LIMIT}', 'value={c.steps[id]?.note??""}', 'updateCapstone(c,id,{note:e.target.value})'],
    title: ['maxLength={CAPSTONE_TITLE_LIMIT}', 'value={c.title??""}', 'onChange({...c,title:e.target.value})'],
  },
  "FilmAcademyJournal.tsx": {
    note: ['maxLength={REFLECTION_LIMIT}', 'value={journal.reflection}', 'onChange({...journal,reflection:e.target.value})'],
  },
  "FilmAcademyHandbook.tsx": {
    note: ['maxLength={HANDBOOK_NOTE_LIMIT}', 'value={entry.note}', 'updateHandbookNote(entries,entry.id,e.target.value)'],
    title: ['maxLength={HANDBOOK_TITLE_LIMIT}', 'value={title}', 'setTitle(e.target.value)'],
  },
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
  } else if (Object.hasOwn(academyPrivateFields, filename)) {
    const fields = academyPrivateFields[filename];
    assert.equal(textareas.length, 1, filename + ": exactly one bounded personal study note control");
    assert.ok(fields.note.every(token => textareas[0][0].includes(token)), filename + ": unexpected personal study note control");
    assert.ok(!/onSelectOption|recordWorkshopAnswer|gameSave|onSubmit/.test(source), filename + ": private study text must not submit gameplay answers");
    academyTextareas += textareas.length;
  } else {
    assert.equal(textareas.length, 0, `${filename}: no typed answers or textareas in the game`);
  }

  const inputs = [...source.matchAll(/<input\b[\s\S]*?\/>/g)];
  for (const [tag] of inputs) {
    totalInputs += 1;
    const match = tag.match(/\btype\s*=\s*["']([^"']+)["']/);
    assert.ok(match, `${filename}: input must have explicit type`);
    // Administrative report controls are not gameplay answers.
    const reportControl = filename === "FilmInfoRevenueRoom.tsx" && ["month", "number"].includes(match[1]);
    // Calendar dates schedule personal activities; they are not typed game answers.
    const calendarControl = filename === "FilmAcademyCalendar.tsx" && match[1] === "date" &&
      tag.includes('min="1900-01-01"') && tag.includes('max="9999-12-31"') &&
      ((tag.includes("value={date}") && tag.includes("selectDate(e.target.value)")) ||
       (tag.includes("value={e.date}") && tag.includes("changeCalendarDate(events,e.id,ev.target.value)")));
    const academyTitle = Object.hasOwn(academyPrivateFields, filename) &&
      match[1] === "text" && academyPrivateFields[filename].title?.every(token => tag.includes(token)) === true;
    assert.ok(allowedInputTypes.has(match[1]) || reportControl || calendarControl || academyTitle, `${filename}: unexpected free-text input: ${match[1]}`);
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
assert.ok(components.length >= 70, "Unexpectedly incomplete component scan");
console.log(`Choice-only audit passed: ${components.length} components, ${totalInputs} permitted radio/checkbox/search controls, ${backupTextareas} backup-only textareas, ${notebookTextareas} Atlas-only note field, ${academyTextareas} bounded Academy personal study note controls`);
