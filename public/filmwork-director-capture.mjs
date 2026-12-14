import {compileScene,frameAt,normalizeScene} from "./filmwork-director-timeline.mjs";
import {emotionAt} from "./filmwork-actor-emotion-continuity.mjs";
export function captureScene(input){
 const scene=normalizeScene(input);
 scene.lines=scene.lines.map(l=>({...l,duration:Math.round(l.duration*2)/2}));
 const compiled=compileScene(scene);
 return {version:1,duration:compiled.duration,scene:compiled.scene};
}
export function directorRecipe(compiled,seconds,{speechState=null,recordedMouth=null,animate=true}={}){
 const f=frameAt(compiled,seconds),s=compiled.scene;
 return {directorProps:s.props,environment:s.environment,direction:s.light,softness:1,fillLight:.55,power:.75,shot:0,duet:true,cast:s.A.cast,partnerCast:s.B.cast,costume:s.A.costume,partnerCostume:s.B.costume,directionId:f.directionA,partnerDirection:f.directionB,blocking:s.blocking,time:(f.time%6)/6,directorTime:f.time,directorFrame:f,naturalBody:s.bodyPerformance==="natural",emotionA:animate?emotionAt(s,compiled.slots,f.time,"A"):null,emotionB:animate?emotionAt(s,compiled.slots,f.time,"B"):null,dialogAnimate:animate,liveDialogue:true,speechState,recordedMouth};
}
