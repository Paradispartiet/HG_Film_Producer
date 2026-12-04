import assert from "node:assert/strict";
import test from "node:test";
import {FILM_LIBRARY_LIMIT,parseFilmLibrary,toggleFilmLibraryTag,buildFilmLibrary,filterFilmLibrary,exportFilmLibrary,type FilmLibraryRow,type FilmLibraryEntry} from "./filmAcademyLibrary.js";
const rows:FilmLibraryRow[]=[{id:"one",title:"Amélie",original:"Le Fabuleux Destin",year:2001,directors:["Jean-Pierre Jeunet"],workshopId:"work1",workshopStatus:"completed"},{id:"two",title:"Film Two",original:"Film Two",year:1970,directors:["Director"],workshopId:"work2"},{id:"three",title:"Film Three",original:"",year:1980,directors:[]}];
test("validates and merges duplicate film IDs without accepting invalid tags",()=>{
 const raw=JSON.stringify([{filmId:"one",tags:["seen","bad"]},{filmId:"one",tags:["want","seen"]},{filmId:"__proto__",tags:["seen"]},{filmId:"two",tags:[]}]);
 assert.deepEqual(parseFilmLibrary(raw),[{filmId:"one",tags:["want","seen"]}]);assert.deepEqual(parseFilmLibrary("{"),[]);
});
test("manual viewing and study tags are independent and reversible",()=>{
 let e=toggleFilmLibraryTag([],"one","want");e=toggleFilmLibraryTag(e,"one","seen");assert.deepEqual(e,[{filmId:"one",tags:["want","seen"]}]);
 e=toggleFilmLibraryTag(e,"one","want");assert.deepEqual(e,[{filmId:"one",tags:["seen"]}]);assert.deepEqual(toggleFilmLibraryTag(e,"one","seen"),[]);
});
test("completed workshop does not imply watched; project references derive inspiration",()=>{
 const lib=buildFilmLibrary([...rows,rows[0]!],[],["work2","work2","missing"]);
 assert.equal(lib.counts.seen,0);assert.equal(lib.counts.collection,1);assert.equal(lib.counts.inspiration,1);assert.equal(lib.films.length,3);
 assert.deepEqual(filterFilmLibrary(lib,"inspiration","").map(r=>r.id),["two"]);assert.deepEqual(lib.unavailableProjectReferences,["missing"]);
});
test("search combines accents, original titles, directors and list filters",()=>{
 const lib=buildFilmLibrary(rows,[{filmId:"one",tags:["study"]},{filmId:"missing",tags:["seen"]}],[]);
 assert.equal(filterFilmLibrary(lib,"study","amelie jeunet").length,1);assert.equal(filterFilmLibrary(lib,"catalogue","fabuleux 2001").length,1);assert.equal(filterFilmLibrary(lib,"seen","").length,0);assert.equal(lib.unavailable[0]?.filmId,"missing");
});
test("bounded list still permits edits to existing records and export excludes derived state",()=>{
 const full:FilmLibraryEntry[]=Array.from({length:FILM_LIBRARY_LIMIT},(_,i)=>({filmId:"f"+i,tags:["seen"]}));
 assert.equal(toggleFilmLibraryTag(full,"new","want"),full);
 const changed=toggleFilmLibraryTag(full,"f0","study");assert.deepEqual(changed[0]?.tags,["seen","study"]);
 assert.deepEqual(JSON.parse(exportFilmLibrary(changed)).entries,changed);
});
