import assert from "node:assert/strict";
import {SAMPLE_TITLE,sampleScene,sampleManifest} from "../public/filmwork-director-sample.mjs";
import {captureScene,directorRecipe} from "../public/filmwork-director-capture.mjs";
import {compileScene} from "../public/filmwork-director-timeline.mjs";
import "../public/filmwork-takes.js";
import "../public/filmwork-editing.js";
import "../public/filmwork-sound.js";
import "../public/filmwork-portfolio.js";
const T=globalThis.FilmWorkTakes,E=globalThis.FilmWorkEditing,P=globalThis.FilmWorkPortfolio,S=globalThis.FilmWorkSound;
const db={data:new Map(),getItem(k){return this.data.get(k)??null},setItem(k,v){this.data.set(k,v)}};
assert.equal(sampleScene(0),null);assert.equal(sampleScene(3),null);assert.equal(sampleManifest().scenes.length,2);
let list=[],clips=[];
for(const id of [1,2]){
 const scene=sampleScene(id),snap=captureScene(scene);assert.equal(snap.duration,7);assert.equal(snap.scene.lines.length,3);assert.equal(snap.scene.props.length,2);
 const take=T.saveDirector(db,"take-sample-"+id,snap);list.push(take);E.setTakes(list);clips=E.add(clips,take.id,"clip-"+id);
 for(const t of [.2,3,6.8]){const recipe=directorRecipe(compileScene(scene),t);assert(recipe.directorFrame.text);assert(recipe.directorFrame.cameraSetup.look!=="original");}
}
assert.equal(E.duration(clips),14);assert.equal(E.locate(clips,7).clip.source,"take-sample-2");
const mix=S.defaults(),args={id:"film-sample",title:SAMPLE_TITLE,briefId:"free-film",clips,takes:list,mix,screened:true};
assert.throws(()=>P.snapshot({...args,screened:false}));assert.throws(()=>P.snapshot({...args,mix:null}));assert.throws(()=>P.snapshot({...args,briefId:"suspense"}));
const film=P.snapshot(args);P.deliver(db,film);assert.deepEqual(P.read(db)[0],film);assert.deepEqual(P.progress([film]),{completed:[],total:3,films:1});
assert.equal(P.briefs.length,3);assert.equal(P.allBriefs.length,4);
console.log("PASS two sample scenes, six camera cuts, three actors, 14s edit and independent free-film archive");

const a=sampleScene(1,"continuous"),b=sampleScene(2,"continuous");
const keys=["cast","costume","eyeColor","hairStyle","hairColor","beardStyle","beardColor","topStyle","topColor","topMaterial","trouserStyle","trouserColor","trouserMaterial","shoeStyle","shoeColor","shoeMaterial"];
for(const r of ["A","B"])for(const k of keys)assert.equal(a[r][k],b[r][k],r+" "+k);
assert.equal(a.A.cast,"actor-03");assert.equal(a.B.cast,"actor-02");assert.equal(a.A.topStyle,"jacket");assert.equal(b.B.topStyle,"sweater");
for(const id of [1,2]){const original=sampleScene(id),continuous=sampleScene(id,"continuous");assert.deepEqual(original.lines,continuous.lines);assert.deepEqual(original.props,continuous.props);assert.equal(compileScene(continuous).duration,7);}
assert.equal(sampleScene(1).A.cast,"actor-01");console.log("PASS continuous cast, 32 appearance fields and original sample preservation");
