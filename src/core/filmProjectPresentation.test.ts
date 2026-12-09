import assert from "node:assert/strict";
import test from "node:test";
import {parseProjectPresentation,presentationText,PROJECT_CREDITS_LIMIT,PROJECT_PITCH_LIMIT} from "./filmProjectPresentation.js";
import {addFilmProject,updateFilmProject,parseFilmProjects} from "./filmPersonalProjects.js";
test("private presentation is bounded, isolated and preserved on reload",()=>{
 const value=parseProjectPresentation({credits:"a".repeat(5000),pitch:"b".repeat(2000)})!;
 assert.equal(value.credits.length,PROJECT_CREDITS_LIMIT);assert.equal(value.pitch.length,PROJECT_PITCH_LIMIT);
 const old=addFilmProject(addFilmProject([],"a","short"),"b","feature");
 const p=updateFilmProject(old,"b",{presentation:value});
 assert.equal(p[0],old[0]);assert.deepEqual(parseFilmProjects(JSON.stringify(p)),p);assert.deepEqual(parseFilmProjects(JSON.stringify(old)),old);
 assert.equal(presentationText("Film","Short",{pitch:"Story",credits:"Director: A"},{pitch:"Pitch",credits:"Credits"}),"Film\nShort\n\nPitch\nStory\n\nCredits\nDirector: A");
});
