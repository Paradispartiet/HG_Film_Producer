import {normalizeScene,compileScene} from "./filmwork-director-timeline.mjs";
// An original fictional microfilm. Opening a sample only changes the in-memory scene.
export const SAMPLE_TITLE="Den siste nøkkelen";
const scenes=[
 {title:"Den siste nøkkelen · 1",environment:1,light:0,A:{cast:"actor-01",costume:"navy",direction:"guarded"},B:{cast:"actor-02",costume:"olive",direction:"curious"},props:[{id:"prop-table",type:"table",x:.55,z:-2.4},{id:"prop-lamp",type:"lamp",x:-1,z:-2.3,lit:true}],lines:[
  {role:"A",text:"Fant du nøkkelen?",duration:2.5,camera:"wide",cameraSetup:{lens:28,look:"warm",bounce:.35},gestureA:"guarded"},
  {role:"B",text:"Den lå i skuffen.",duration:2.5,camera:"B",cameraSetup:{lens:50,look:"warm",aperture:.45},gestureB:"emphasis"},
  {role:"A",text:"Da går vi.",duration:2,camera:"A",cameraSetup:{lens:50,mode:"push",look:"warm",amount:.35},motion:"walk",targetX:-.8,targetZ:-.45}
 ]},
 {title:"Den siste nøkkelen · 2",environment:2,light:2,A:{cast:"actor-03",costume:"charcoal",direction:"uneasy"},B:{cast:"actor-02",costume:"olive",direction:"resolved"},props:[{id:"prop-door",type:"door",x:0,z:-2.75},{id:"prop-crate",type:"crate",x:-1.05,z:-2.25}],lines:[
  {role:"B",text:"Er det her?",duration:2,camera:"wide",cameraSetup:{lens:28,look:"cool",fillPower:.8,bounce:.25,exposure:.3},motion:"walk",targetX:.7,targetZ:-.5},
  {role:"A",text:"Ja. Jeg har ventet.",duration:2.5,camera:"A",cameraSetup:{lens:70,look:"cool",aperture:.45,focusOffset:.05,fillPower:.8,bounce:.25,exposure:.3},gestureA:"uncertain"},
  {role:"B",text:"Da åpner vi.",duration:2.5,camera:"B",cameraSetup:{lens:50,look:"cool",mode:"push",amount:.5,fillPower:.8,bounce:.25,exposure:.3},gestureB:"calm"}
 ]}
];
const continuousCast={A:{cast:"actor-03",costume:"charcoal",eyeColor:"grey",hairStyle:"swept",hairColor:"brown",beardStyle:"stubble",beardColor:"brown",topStyle:"jacket",topColor:"grey",topMaterial:"wool",trouserStyle:"straight",trouserColor:"black",shoeStyle:"formal"},B:{cast:"actor-02",costume:"olive",eyeColor:"brown",hairStyle:"part",hairColor:"black",topStyle:"sweater",topColor:"green",topMaterial:"wool",trouserStyle:"denim",trouserMaterial:"denim",shoeStyle:"trainer"}};
export function sampleScene(id,variant="original"){const i=Number(id)-1;if(!Number.isInteger(i)||i<0||i>=scenes.length)return null;const s=scenes[i];return normalizeScene(variant==="continuous"?{...s,A:{...s.A,...continuousCast.A},B:{...s.B,...continuousCast.B}}:s);}
export function sampleManifest(){return {title:SAMPLE_TITLE,scenes:[1,2].map(id=>{const s=compileScene(sampleScene(id));return {id,title:s.scene.title,duration:s.duration,shots:s.slots.length,roles:[s.scene.A.cast,s.scene.B.cast],props:s.scene.props.length};})};}
