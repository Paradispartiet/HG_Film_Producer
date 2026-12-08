import assert from "node:assert/strict";
import test from "node:test";
import {DEFAULT_POSTER,MAX_POSTER_DATA_LENGTH,parseProjectPoster,validPosterImage} from "./filmProjectPoster.js";
import {addFilmProject,updateFilmProject,parseFilmProjects} from "./filmPersonalProjects.js";
test("poster accepts only bounded JPEG data strings and whitelisted settings",()=>{
 assert.equal(parseProjectPoster(null),undefined);
 assert.deepEqual(parseProjectPoster({palette:"invalid",typography:"bad",layout:"bad",motif:"bad",image:"https://example.org/p.jpg"}),DEFAULT_POSTER);
 assert.equal(validPosterImage("data:image/svg+xml;base64,AAAA"),false);
 assert.equal(validPosterImage("data:image/jpeg;base64,/9j/"+"A".repeat(MAX_POSTER_DATA_LENGTH)),false);
 assert.equal(validPosterImage("data:image/jpeg;base64,/9j/AA=="),true);
});
test("poster changes remain isolated and backwards compatible",()=>{
 const old=addFilmProject(addFilmProject([],"a","short"),"b","feature");
 const poster={...DEFAULT_POSTER,palette:"paper" as const,typography:"serif" as const,layout:"center" as const};
 const p=updateFilmProject(old,"b",{poster});
 assert.equal(p[0],old[0]);assert.deepEqual(parseFilmProjects(JSON.stringify(p)),p);
 assert.deepEqual(parseFilmProjects(JSON.stringify(old)),old);
 assert.deepEqual(updateFilmProject(p,"b",{poster:DEFAULT_POSTER})[1]?.poster,DEFAULT_POSTER);
});
