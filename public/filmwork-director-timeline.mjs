// Pure, deterministic director scene model. Each line is one editable shot.
import {MOTIONS,targetFor,compileMovement,movementAt} from "./filmwork-director-movement.mjs";
import {normalizeProps} from "./filmwork-director-scenery.mjs";
import {normalizeCamera} from "./filmwork-director-camera.mjs";
import {GESTURES} from "./filmwork-actor-gesture.mjs";
import {garmentColor,garmentMaterial} from "./filmwork-actor-garment-appearance.mjs";
import {topStyle,trouserStyle,shoeStyle} from "./filmwork-actor-garment-data.mjs";
import {beardStyle} from "./filmwork-actor-beard-data.mjs";
import {hairStyle,hairColor} from "./filmwork-actor-hair-data.mjs";
import {normalizeProsody,speechWindow} from "./filmwork-dialogue-prosody.mjs";
import {normalizeVoice} from "./filmwork-voice-profiles.mjs";
import {compileVisemes,visemeAt} from "./filmwork-actor-viseme-data.mjs";
import {conversationExpression} from "./filmwork-actor-conversation.mjs";
import {blockingFor} from "./filmwork-actor-direction.mjs";
export const STORAGE_KEY="filmwork-director-v1";
export const MAX_LINES=8;
export const CAMERAS=Object.freeze(["wide","A","B"]);
const choices=(v,a,f)=>a.includes(v)?v:f;
const num=(v,lo,hi,f)=>Number.isFinite(Number(v))?Math.min(hi,Math.max(lo,Number(v))):f;
const str=(v,n)=>typeof v==="string"?v.slice(0,n):"";
export function normalizeScene(input={}){
 const src=input&&typeof input==="object"?input:{};
 const role=(r,f)=>({cast:choices(r?.cast,["actor-01","actor-01-b","actor-01-c","actor-02","actor-03"],f),costume:choices(r?.costume,["default","charcoal","navy","olive","warm","cream"],"default"),eyeColor:choices(r?.eyeColor,["default","brown","hazel","blue","grey"],"default"),topStyle:topStyle(r?.topStyle).id,trouserStyle:trouserStyle(r?.trouserStyle).id,shoeStyle:shoeStyle(r?.shoeStyle).id,topColor:garmentColor(r?.topColor).id,topMaterial:garmentMaterial(r?.topMaterial).id,trouserColor:garmentColor(r?.trouserColor).id,trouserMaterial:garmentMaterial(r?.trouserMaterial).id,shoeColor:garmentColor(r?.shoeColor).id,shoeMaterial:garmentMaterial(r?.shoeMaterial).id,hairStyle:hairStyle(r?.hairStyle).id,hairColor:hairColor(r?.hairColor).id,beardStyle:beardStyle(r?.beardStyle).id,beardColor:hairColor(r?.beardColor).id,direction:choices(r?.direction,["neutral","guarded","curious","uneasy","resolved"],"neutral"),...normalizeVoice(r)});
 const lines=(Array.isArray(src.lines)?src.lines:[]).slice(0,MAX_LINES).map(l=>({role:choices(l?.role,["A","B"],"A"),text:str(l?.text,240),spokenText:str(l?.spokenText,240),duration:num(l?.duration,2,10,4),...normalizeProsody(l,num(l?.duration,2,10,4)),camera:choices(l?.camera,CAMERAS,"wide"),cameraSetup:normalizeCamera(l?.cameraSetup,choices(l?.camera,CAMERAS,"wide")),direction:choices(l?.direction,["inherit","neutral","guarded","curious","uneasy","resolved"],"inherit"),gestureA:choices(l?.gestureA,GESTURES.map(g=>g.id),"none"),gestureB:choices(l?.gestureB,GESTURES.map(g=>g.id),"none"),gestureIntensity:num(l?.gestureIntensity,0,1,.7),motion:choices(l?.motion,MOTIONS.map(m=>m.id),"hold"),targetX:targetFor(l?.role==="B"?"B":"A",l?.targetX,l?.targetZ).x,targetZ:targetFor(l?.role==="B"?"B":"A",l?.targetX,l?.targetZ).z}));
 if(!lines.length)lines.push({role:"A",text:"",spokenText:"",duration:4,...normalizeProsody({},4),camera:"wide",cameraSetup:normalizeCamera({},"wide"),direction:"inherit",gestureA:"none",gestureB:"none",gestureIntensity:.7,motion:"hold",targetX:-.65,targetZ:0});
 return {version:1,title:str(src.title,100)||"Min scene",A:role(src.A,"actor-01"),B:role(src.B,"actor-02"),environment:Math.round(num(src.environment,0,2,0)),blocking:choices(src.blocking,["dialogue","confrontation","distance"],"dialogue"),light:Math.round(num(src.light,0,2,0)),props:normalizeProps(src.props),lines};
}
export function defaultScene(){return normalizeScene({title:"Møtet",A:{cast:"actor-01",costume:"navy"},B:{cast:"actor-02",costume:"olive",direction:"curious"},lines:[{role:"A",text:"Jeg trodde ikke du kom.",duration:4,camera:"wide",gestureA:"guarded",gestureB:"listen"},{role:"B",text:"Jeg måtte snakke med deg.",duration:4,camera:"B",cameraSetup:{mode:"follow",lens:50,distance:1.4},motion:"walk",targetX:.65,targetZ:-.65},{role:"A",text:"Hva har skjedd?",duration:3,camera:"A",cameraSetup:{mode:"push",lens:50,distance:1.6,amount:.6},motion:"wave"},{role:"B",text:"Vi har ikke mye tid.",duration:4,camera:"B",gestureA:"listen",gestureB:"emphasis"}]});}
export function compileScene(input){
 const scene=normalizeScene(input);let t=0;
 const slots=scene.lines.map((l,i)=>{const start=t;t+=l.duration;return {...l,id:"line-"+i,start,end:t,...{...normalizeVoice(scene[l.role])}};});
 return {scene,slots:compileMovement(slots,blockingFor(scene.blocking)).map(s=>{const w=speechWindow(s);return {...s,...w,speechText:s.text.trim()?(s.spokenText.trim()||s.text):"",visemeTrack:compileVisemes(s.text.trim()?(s.spokenText.trim()||s.text):"",w.speechEnd-w.speechStart)};}),duration:t};
}
export function frameAt(compiled,seconds){
 const t=num(seconds,0,compiled.duration,0),slot=compiled.slots.find(s=>t>=s.start&&t<s.end),last=compiled.slots.at(-1),camera=(slot||last).camera;
 const speaking=slot?.text.trim()&&t>=slot.speechStart&&t<slot.speechEnd?slot.role:null;
 const local=slot?t-slot.start:0;
 const speechLocal=speaking?t-slot.speechStart:0;
 const mouth=speaking?Math.min(1,speechLocal*6,(slot.speechEnd-t)*6)*(.22+.34*Math.abs(Math.sin(speechLocal*13))):0;
 const cue=r=>({id:slot?.["gesture"+r]||"none",local,duration:slot?.duration||0,intensity:slot?.gestureIntensity||0});
 const cameraSlot=slot||last;
 const rest=visemeAt([],0),pose=speaking?visemeAt(slot.visemeTrack,speechLocal):rest;
 return {visemes:{A:speaking==="A"?pose:rest,B:speaking==="B"?pose:rest},expressions:{A:conversationExpression(compiled,t,"A"),B:conversationExpression(compiled,t,"B")},cameraSetup:cameraSlot.cameraSetup,cameraProgress:slot?local/slot.duration:1,cameraAnchor:movementAt(compiled.slots,cameraSlot.start),gestures:{A:cue("A"),B:cue("B")},movement:movementAt(compiled.slots,t),time:t,slotId:slot?.id||null,camera,speaking,text:speaking?slot.text:"",directionA:slot?.role==="A"&&slot.direction!=="inherit"?slot.direction:compiled.scene.A.direction,directionB:slot?.role==="B"&&slot.direction!=="inherit"?slot.direction:compiled.scene.B.direction,mouthA:speaking==="A"?mouth:0,mouthB:speaking==="B"?mouth:0};
}
export function loadScene(storage){try{const raw=storage.getItem(STORAGE_KEY);return raw?normalizeScene(JSON.parse(raw)):defaultScene();}catch{return defaultScene();}}
export function saveScene(storage,scene){storage.setItem(STORAGE_KEY,JSON.stringify(normalizeScene(scene)));}
