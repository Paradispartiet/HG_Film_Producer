import assert from "node:assert/strict";
import test from "node:test";
import { parseFilmNotes, updateFilmNote, MAX_FILM_NOTE_LENGTH, compareFilmCrafts, searchStudyFilms } from "./filmWorkshopStudy.js";

test("notes parse safely and retain text formatting", () => {
  assert.deepEqual(parseFilmNotes('{"film":"Line 1\\nLine 2","empty":" ","bad":5,"__proto__":"bad"}'), {film:"Line 1\nLine 2"});
  assert.deepEqual(parseFilmNotes("[]"), {});
  assert.deepEqual(parseFilmNotes("{"), {});
});
test("notes update one canonical id, reject oversized notes and allow deletion", () => {
  const initial = { first: "Keep" };
  const updated = updateFilmNote(initial,"second","New");
  assert.deepEqual(updated,{first:"Keep",second:"New"});
  assert.deepEqual(updateFilmNote(updated,"second"," "),initial);
  assert.equal(updateFilmNote(updated,"second","x".repeat(MAX_FILM_NOTE_LENGTH+1)),updated);
  assert.equal(updateFilmNote(updated,"__proto__","bad"),updated);
});
test("comparison distinguishes shared and film-specific documented craft areas", () => {
  const a = {id:"a",questions:[{area:"camera",id:"1"},{area:"sound",id:"2"}]};
  const b = {id:"b",questions:[{area:"camera",id:"3"},{area:"editing",id:"4"}]};
  const result = compareFilmCrafts(a,b);
  assert.deepEqual(result.map(x=>[x.area,x.left.length,x.right.length,x.shared]),[["camera",1,1,true],["editing",0,1,false],["sound",1,0,false]]);
  assert.deepEqual(compareFilmCrafts(a,a),[]);
});
test("film search matches accents, directors and years across words", () => {
  const rows = [{title:"Amélie",year:2001,directors:["Jean-Pierre Jeunet"]},{title:"Other",year:2001,directors:["Other"]}];
  assert.deepEqual(searchStudyFilms(rows,"amelie 2001"),rows.slice(0,1));
  assert.deepEqual(searchStudyFilms(rows,"jeunet"),rows.slice(0,1));
  assert.deepEqual(searchStudyFilms(rows,"none"),[]);
});
