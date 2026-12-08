import assert from "node:assert/strict";
import test from "node:test";
import {schoolCourseForWorkshop} from "./filmLearningBridge.js";
import {filmHistoryBookChapters,findFilmHistoryChapterForFilm} from "./filmHistoryBook.js";
test("maps supported craft areas and falls back for unsupported ones",()=>{
 assert.equal(schoolCourseForWorkshop([{area:"camera"}]),"camera");
 assert.equal(schoolCourseForWorkshop([{area:"camera"},{area:"sound"},{area:"editing"}]),"editingSound");
 assert.equal(schoolCourseForWorkshop([{area:"research"},{area:"animation"}]),undefined);
 assert.equal(schoolCourseForWorkshop([]),undefined);
});
test("chapter matches use explicit book references rather than year alone",()=>{
 const ref=filmHistoryBookChapters.flatMap(c=>c.filmReferences).find(r=>r.atlasScenarioId);
 assert.ok(ref?.atlasScenarioId);
 const match=findFilmHistoryChapterForFilm(ref.atlasScenarioId,ref.title,ref.year);
 assert.ok(match?.filmReferences.some(r=>r.atlasScenarioId===ref.atlasScenarioId));
 assert.equal(findFilmHistoryChapterForFilm("unknown-test-id","Unknown test title",ref.year),undefined);
});
