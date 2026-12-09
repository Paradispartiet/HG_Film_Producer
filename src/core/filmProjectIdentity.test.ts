import assert from "node:assert/strict";
import test from "node:test";
import {PROJECT_TITLE_LIMIT,PROJECT_DESCRIPTION_LIMIT,parseProjectIdentity,projectDisplayTitle,exportProjectIdentity} from "./filmProjectIdentity.js";
import {addFilmProject,updateFilmProject,parseFilmProjects,attachWorkshopReference} from "./filmPersonalProjects.js";
test("identity validates bounded plain text and supports blank fields",()=>{
 assert.equal(parseProjectIdentity({title:42}),undefined);
 assert.equal(parseProjectIdentity(null),undefined);
 assert.deepEqual(parseProjectIdentity({title:"A\nB",description:7}),{title:"A B",description:""});
 assert.equal(parseProjectIdentity({title:"a".repeat(500),description:"b".repeat(3000)})?.title.length,PROJECT_TITLE_LIMIT);
 assert.equal(parseProjectIdentity({title:"a".repeat(500),description:"b".repeat(3000)})?.description.length,PROJECT_DESCRIPTION_LIMIT);
 assert.equal(projectDisplayTitle({identity:{title:"  ",description:"x"}}),"");
});
test("private identity survives reload and reference transfer without changing other projects",()=>{
 const projects=addFilmProject(addFilmProject([],"a","short"),"b","feature");
 const identity={title:"Min film",description:"Privat idé"};
 const next=updateFilmProject(projects,"b",{identity});
 assert.equal(next[0],projects[0]);
 assert.equal(projectDisplayTitle(next[1]!),"Min film");
 assert.deepEqual(parseFilmProjects(JSON.stringify(next)),next);
 assert.deepEqual(attachWorkshopReference(next,"b","ref")[1]?.identity,identity);
 assert.equal(exportProjectIdentity(next[1]!,false),undefined);
 assert.deepEqual(exportProjectIdentity(next[1]!,true),identity);
 assert.deepEqual(parseFilmProjects(JSON.stringify(projects)),projects);
 assert.deepEqual(updateFilmProject(next,"b",{identity:{title:"",description:""}})[1]?.identity,{title:"",description:""});
});
