import assert from "node:assert/strict";
import {compileVisemes,visemeAt} from "../public/filmwork-actor-viseme-data.mjs";
import {saveProfile,loadProfiles,deleteProfile,applyProfile,APPEARANCE_FIELDS,MAX_PROFILES} from "../public/filmwork-actor-profiles.mjs";
import {defaultScene,normalizeScene,compileScene,frameAt,loadScene,saveScene,MAX_LINES} from "../public/filmwork-director-timeline.mjs";
const c=compileScene(defaultScene());assert.equal(c.duration,15);assert.equal(c.slots.length,4);assert.equal(frameAt(c,4.4).movement.B.motion,"walk");assert(frameAt(c,4.4).movement.B.z<-.08);
assert.equal(frameAt(c,0).camera,"wide");assert.equal(frameAt(c,4).speaking,"B");assert.equal(frameAt(c,8).camera,"A");assert.equal(frameAt(c,15).speaking,null);
assert(frameAt(c,4.4).mouthB>0);assert.equal(frameAt(c,4.4).mouthA,0);assert.equal(frameAt(c,-1).time,0);assert.equal(frameAt(c,999).time,15);
const bad=normalizeScene({A:{cast:"bad"},lines:Array.from({length:20},()=>({role:"bad",text:"x".repeat(400),duration:99,camera:"bad"}))});assert.equal(bad.lines.length,MAX_LINES);assert.equal(bad.lines[0].text.length,240);assert.equal(bad.lines[0].duration,10);assert.equal(bad.A.cast,"actor-01");
const x=compileScene({lines:[{role:"A",text:"En",duration:2},{role:"A",text:"To",duration:2,direction:"guarded"}]});assert.equal(frameAt(x,2).slotId,"line-1");assert.equal(frameAt(x,2).directionA,"guarded");
const store=new Map(),storage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};saveScene(storage,c.scene);assert.equal(JSON.stringify(loadScene(storage)),JSON.stringify(c.scene));
const moving=compileScene({lines:[{role:"A",duration:4,motion:"walk",targetX:-1,targetZ:-.8},{role:"B",duration:4,motion:"run",targetX:1,targetZ:.3},{role:"A",duration:3,motion:"wave"}]});
assert.equal(frameAt(moving,0).movement.A.motion,"walk");assert(frameAt(moving,.5).movement.A.z<0);assert.equal(frameAt(moving,4).movement.A.z,-.8);assert.equal(frameAt(moving,4).movement.B.motion,"run");assert.equal(frameAt(moving,8).movement.B.z,.3);assert.equal(frameAt(moving,8).movement.A.motion,"wave");assert.equal(frameAt(moving,11).movement.A.motion,"hold");assert.deepEqual(frameAt(moving,.5),frameAt(moving,.5));
const bounded=compileScene({lines:[{role:"A",motion:"walk",targetX:999,targetZ:999,duration:4}]});assert.equal(frameAt(bounded,4).movement.A.x,-.35);assert.equal(frameAt(bounded,4).movement.A.z,.4);
const g=compileScene({lines:[{role:"A",duration:4,gestureA:"nervous",gestureB:"listen",gestureIntensity:.8},{role:"B",duration:4,gestureA:"bogus",gestureB:"anger",gestureIntensity:99}]});assert.equal(frameAt(g,1).gestures.A.id,"nervous");assert.equal(frameAt(g,1).gestures.B.id,"listen");assert.equal(frameAt(g,4).gestures.A.id,"none");assert.equal(frameAt(g,5).gestures.B.intensity,1);assert.equal(frameAt(g,8).gestures.B.id,"none");
assert.equal(frameAt(c,8).cameraSetup.mode,"push");assert.equal(frameAt(c,9.5).cameraProgress,.5);assert.equal(frameAt(c,15).cameraProgress,1);assert.equal(frameAt(c,4.4).cameraAnchor.B.z,-.08);
const dressed=normalizeScene({props:[{type:"lamp",lit:true,x:.8}],lines:[]});assert.equal(dressed.props.length,1);assert.equal(dressed.props[0].lit,true);saveScene(storage,dressed);assert.deepEqual(loadScene(storage).props,dressed.props);
assert.equal(frameAt(moving,0).movement.A.blend,0);assert(frameAt(moving,.3).movement.A.blend>.9);assert.equal(frameAt(moving,4).movement.A.speed,0);assert.equal(frameAt(moving,11).movement.A.blend,0);
console.log("PASS director timeline, camera cuts, limits, repeat roles and saved scene");

const acting=compileScene({A:{cast:"actor-02",direction:"neutral"},B:{cast:"actor-03",direction:"curious"},lines:[{role:"A",text:"Hei",duration:3,direction:"guarded",gestureA:"anger",gestureB:"listen",gestureIntensity:.8},{role:"B",text:"Svar",duration:3,direction:"uneasy",gestureA:"listen",gestureB:"nervous",gestureIntensity:.7},{role:"A",text:"",duration:2}]});
assert.equal(frameAt(acting,1).expressions.A.activity,"speaking");
assert.equal(frameAt(acting,1).expressions.B.activity,"listening");
assert.equal(frameAt(acting,4).expressions.B.activity,"speaking");
assert.equal(frameAt(acting,7).expressions.A.activity,"rest");
assert.notDeepEqual(frameAt(acting,1).expressions.A.weights,frameAt(acting,1).expressions.B.weights);
for(let i=0;i<=960;i++){const t=i/120,f=frameAt(acting,t);assert.deepEqual(f,frameAt(acting,t));for(const role of ["A","B"])assert(f.expressions[role].weights.every(w=>Number.isFinite(w)&&w>=0&&w<=1));}
for(const t of [3,6,8])for(const role of ["A","B"]){const a=frameAt(acting,t-1e-6).expressions[role].weights,b=frameAt(acting,t+1e-6).expressions[role].weights;assert(a.every((v,i)=>Math.abs(v-b[i])<1e-4));}
console.log("PASS continuous and independently seekable facial expression tracks");

const hairScene=compileScene({A:{cast:"actor-02",hairStyle:"part",hairColor:"grey"},B:{cast:"actor-03",hairStyle:"swept",hairColor:"blond"}});assert.equal(hairScene.scene.A.hairStyle,"part");assert.equal(hairScene.scene.B.hairColor,"blond");saveScene(storage,hairScene.scene);assert.deepEqual(loadScene(storage),hairScene.scene);assert.equal(normalizeScene({A:{hairStyle:"bad",hairColor:"bad"}}).A.hairStyle,"none");console.log("PASS saved independent hair choices");

const beardScene=compileScene({A:{cast:"actor-02",beardStyle:"full",beardColor:"grey"},B:{cast:"actor-03",beardStyle:"mustache",beardColor:"red"}});assert.equal(beardScene.scene.A.beardStyle,"full");assert.equal(beardScene.scene.B.beardColor,"red");saveScene(storage,beardScene.scene);assert.deepEqual(loadScene(storage),beardScene.scene);assert.equal(normalizeScene({A:{beardStyle:"bad",beardColor:"bad"}}).A.beardStyle,"none");console.log("PASS independent facial hair choices");

for(const style of ["curly","nape"]){const scene=compileScene({A:{cast:"actor-02",hairStyle:style},B:{cast:"actor-03",hairStyle:style}});saveScene(storage,scene.scene);assert.equal(loadScene(storage).A.hairStyle,style);assert.equal(loadScene(storage).B.hairStyle,style);}console.log("PASS additional hairstyle persistence");

for(const style of ["surface","shirt","sweater","jacket"]){const scene=compileScene({A:{cast:"actor-02",topStyle:style},B:{cast:"actor-03",topStyle:style}});saveScene(storage,scene.scene);assert.equal(loadScene(storage).A.topStyle,style);assert.equal(loadScene(storage).B.topStyle,style);}console.log("PASS separate upper garment persistence");

for(const trousers of ["surface","straight","denim","wide"])for(const shoes of ["surface","trainer","formal","boot"]){const scene=compileScene({A:{cast:"actor-02",trouserStyle:trousers,shoeStyle:shoes},B:{cast:"actor-03",trouserStyle:trousers,shoeStyle:shoes}});saveScene(storage,scene.scene);assert.equal(loadScene(storage).A.trouserStyle,trousers);assert.equal(loadScene(storage).B.shoeStyle,shoes);}console.log("PASS independent lower garment persistence");

const wardrobeScene=compileScene({A:{topStyle:"shirt",topColor:"white",topMaterial:"cotton",trouserColor:"blue",trouserMaterial:"denim",shoeColor:"black",shoeMaterial:"leather"},B:{topStyle:"jacket",topColor:"red",topMaterial:"wool",trouserColor:"sand",shoeColor:"brown"}});saveScene(storage,wardrobeScene.scene);assert.deepEqual(loadScene(storage),wardrobeScene.scene);assert.equal(loadScene(storage).A.trouserMaterial,"denim");assert.equal(loadScene(storage).B.topColor,"red");assert.equal(normalizeScene({A:{topColor:"bad",shoeMaterial:"bad"}}).A.topColor,"inherit");console.log("PASS independent garment appearances");

const profile=saveProfile(storage,"Testrolle",{cast:"actor-03",eyeColor:"blue",costume:"cream",hairStyle:"curly",topStyle:"jacket",shoeMaterial:"leather"});
assert.equal(loadProfiles(storage).length,1);assert.throws(()=>saveProfile(storage,"Testrolle",{}));
const role=applyProfile({direction:"guarded",voiceURI:"test",pitch:1.1},profile);
assert.equal(role.eyeColor,"blue");assert.equal(role.costume,"cream");assert.equal(role.direction,"guarded");assert.equal(role.voiceURI,"test");assert.equal(role.pitch,1.1);
assert.equal(APPEARANCE_FIELDS.length,16);deleteProfile(storage,profile.name);assert.equal(loadProfiles(storage).length,0);console.log("PASS named local actor profiles");

const speech=compileScene({lines:[{role:"A",text:"Mamma, vi må gå.",duration:3},{role:"B",text:"Fy, så fint!",duration:3}]});for(let i=0;i<=720;i++){const f=frameAt(speech,i/120);assert.deepEqual(f,frameAt(speech,i/120));for(const role of ["A","B"]){const v=f.visemes[role];assert([v.jaw,...v.weights].every(x=>Number.isFinite(x)&&x>=0&&x<=1));if(f.speaking!==role)assert.equal(v.jaw,0);}}assert.equal(compileVisemes("   ",3).length,0);assert.equal(visemeAt([],0).jaw,0);console.log("PASS Norwegian text-based viseme track and silent partner");

const voices=compileScene({A:{voiceLanguage:"nn-NO",voiceVolume:.45,rate:1.2,voiceURI:"custom"},B:{voiceVolume:0},lines:[{role:"A",text:"Hei",duration:3},{role:"B",text:"Hallo",duration:3}]});assert.equal(voices.slots[0].voiceLanguage,"nn-NO");assert.equal(voices.slots[0].voiceVolume,.45);assert.equal(voices.slots[1].voiceVolume,0);saveScene(storage,voices.scene);assert.deepEqual(loadScene(storage),voices.scene);

const deliveryScene=compileScene({lines:[{role:"A",text:"Vent litt.",duration:4,pauseBefore:.5,pauseAfter:1,delivery:"thoughtful"},{role:"B",text:"Nå!",duration:2,pauseBefore:.3,pauseAfter:.2,delivery:"urgent"}]});
assert.equal(deliveryScene.duration,6);assert.equal(frameAt(deliveryScene,.25).speaking,null);assert.equal(frameAt(deliveryScene,1).speaking,"A");assert.equal(frameAt(deliveryScene,3.5).mouthA,0);assert.equal(frameAt(deliveryScene,4.1).expressions.B.activity,"rest");assert.equal(frameAt(deliveryScene,4.6).speaking,"B");saveScene(storage,deliveryScene.scene);assert.deepEqual(loadScene(storage),deliveryScene.scene);
for(let i=0;i<=720;i++){const f=frameAt(deliveryScene,i/120);if(!f.speaking){assert.equal(f.visemes.A.jaw,0);assert.equal(f.visemes.B.jaw,0);}}
console.log("PASS explicit dialogue pauses preserve shot duration and independent lips");

const pronunciationScene=compileScene({lines:[{role:"A",text:"Lukt",spokenText:"lokt",duration:3}]});assert.equal(pronunciationScene.slots[0].speechText,"lokt");assert.equal(frameAt(pronunciationScene,1).text,"Lukt");saveScene(storage,pronunciationScene.scene);assert.equal(loadScene(storage).lines[0].spokenText,"lokt");assert.equal(compileScene({lines:[{role:"A",text:"",spokenText:"hidden"}]}).slots[0].speechText,"");console.log("PASS pronunciation override, caption preservation and persistence");
