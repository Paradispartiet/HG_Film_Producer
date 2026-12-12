import assert from "node:assert/strict";
import {defaultScene,normalizeScene,compileScene,frameAt,loadScene,saveScene,MAX_LINES} from "../public/filmwork-director-timeline.mjs";
const c=compileScene(defaultScene());assert.equal(c.duration,15);assert.equal(c.slots.length,4);
assert.equal(frameAt(c,0).camera,"wide");assert.equal(frameAt(c,4).speaking,"B");assert.equal(frameAt(c,8).camera,"A");assert.equal(frameAt(c,15).speaking,null);
assert(frameAt(c,4.4).mouthB>0);assert.equal(frameAt(c,4.4).mouthA,0);assert.equal(frameAt(c,-1).time,0);assert.equal(frameAt(c,999).time,15);
const bad=normalizeScene({A:{cast:"bad"},lines:Array.from({length:20},()=>({role:"bad",text:"x".repeat(400),duration:99,camera:"bad"}))});assert.equal(bad.lines.length,MAX_LINES);assert.equal(bad.lines[0].text.length,240);assert.equal(bad.lines[0].duration,10);assert.equal(bad.A.cast,"actor-01");
const x=compileScene({lines:[{role:"A",text:"En",duration:2},{role:"A",text:"To",duration:2,direction:"guarded"}]});assert.equal(frameAt(x,2).slotId,"line-1");assert.equal(frameAt(x,2).directionA,"guarded");
const store=new Map(),storage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};saveScene(storage,c.scene);assert.equal(JSON.stringify(loadScene(storage)),JSON.stringify(c.scene));
console.log("PASS director timeline, camera cuts, limits, repeat roles and saved scene");
