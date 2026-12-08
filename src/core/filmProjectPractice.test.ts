import assert from "node:assert/strict";
import test from "node:test";
import {projectPracticeRows,parsePracticeCompleted,toggleProjectPractice} from "./filmProjectPractice.js";
import {parseFilmProjects,updateFilmProject,type FilmProject} from "./filmPersonalProjects.js";
import {buildLearningPortfolio,exportLearningPortfolio} from "./filmAcademyPortfolio.js";
const project:FilmProject={id:"p1",format:"documentary",phase:"research",areas:["sound"],references:["canonical"],capstone:{steps:{concept:{done:false,note:"secret"}}}};
const films=[{id:"alias",workshopId:"canonical",title:"Film",year:1980,areas:["camera"]},{id:"other",workshopId:"other",title:"Other",year:1990,areas:["editing"]}];
test("five exercises prioritize explicit focus and attached canonical films",()=>{
 const rows=projectPracticeRows(project,films);
 assert.equal(rows.length,5);
 assert.deepEqual(rows.filter(r=>r.recommended).map(r=>r.area),["camera","sound"]);
 assert.equal(rows.find(r=>r.area==="camera")?.sources[0]?.id,"alias");
 assert.deepEqual(rows.find(r=>r.area==="editing")?.sources,[]);
 assert.ok(rows.every(r=>!r.completed));
});
test("completion is reversible and isolated from other projects and capstone",()=>{
 const second={...project,id:"p2"};
 let next=updateFilmProject([project,second],"p1",{practiceCompleted:toggleProjectPractice(project,"sound",true)});
 assert.equal(next[1],second);
 assert.deepEqual(next[0],{...project,practiceCompleted:["sound"]});
 assert.deepEqual(parseFilmProjects(JSON.stringify(next)),next);
 next=updateFilmProject(next,"p1",{practiceCompleted:toggleProjectPractice(next[0]!,"sound",false)});
 assert.deepEqual(next[0]?.practiceCompleted,[]);
 assert.deepEqual(parseFilmProjects(JSON.stringify(next)),next);
});
test("legacy projects unchanged and invalid identifiers ignored",()=>{
 assert.deepEqual(parseFilmProjects(JSON.stringify([project])),[project]);
 assert.deepEqual(parsePracticeCompleted(["sound","sound","bad",1,"camera"]),["camera","sound"]);
 assert.deepEqual(parsePracticeCompleted({sound:true}),[]);
});
test("portfolio reports practice independently without private capstone notes",()=>{
 const result=buildLearningPortfolio([],{},[{...project,practiceCompleted:["sound"]}],{entries:[],reflection:""});
 assert.deepEqual(result.projects[0]?.practiceCompleted,["sound"]);
 assert.equal(result.completed,0);
 assert.ok(!exportLearningPortfolio(result,"camera",false).includes("secret"));
});
