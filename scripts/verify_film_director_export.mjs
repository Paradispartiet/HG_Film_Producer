import assert from "node:assert/strict";
import {editedDialogue,dialogueAfter} from "../public/filmwork-director-edit-dialogue.mjs";
import {selectExportType,extensionFor,exportAvailable} from "../public/filmwork-director-export.mjs";
const source={id:"take-a",director:{scene:{A:{rate:.9,pitch:1,voiceURI:"a"},B:{rate:1.1,voiceURI:"b"},lines:[{role:"A",text:"en to tre fire",duration:4},{role:"B",text:"fem seks",duration:2}]}}};
const clips=[{id:"stock",source:"wide",start:0,end:3},{id:"a",source:"take-a",start:1,end:5},{id:"b",source:"take-a",start:0,end:4}];
const s=editedDialogue(clips,[source]);assert.equal(s.length,3);assert.equal(s[0].text,"to tre fire");assert.equal(s[0].start,3);assert.equal(s[0].end,6);assert.equal(s[1].start,6);assert.equal(s[1].end,7);assert.equal(s[1].voiceURI,"b");assert.equal(s[2].start,7);assert.equal(new Set(s.map(v=>v.id)).size,3);
assert.equal(dialogueAfter(s,4)[0].start,4);assert.equal(dialogueAfter(s,4)[0].text,"tre fire");assert.equal(dialogueAfter(s,11).length,0);
assert.equal(selectExportType(t=>t==="video/webm"),"video/webm");assert.equal(selectExportType(()=>false),"");assert.equal(extensionFor("video/mp4"),"mp4");assert.equal(extensionFor("video/webm;codecs=vp8"),"webm");assert.equal(exportAvailable({captureStream(){}},{isTypeSupported:()=>true}),true);assert.equal(exportAvailable({},null),false);
console.log("PASS trimmed dialogue scheduling and export format capability checks");
