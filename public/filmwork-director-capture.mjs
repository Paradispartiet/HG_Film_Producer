import {compileScene,frameAt,normalizeScene} from "./filmwork-director-timeline.mjs";
export function captureScene(input){
 const scene=normalizeScene(input);
 scene.lines=scene.lines.map(l=>({...l,duration:Math.round(l.duration*2)/2}));
 const compiled=compileScene(scene);
 return {version:1,duration:compiled.duration,scene:compiled.scene};
}
export function directorRecipe(compiled,seconds,{speechState=null,recordedMouth=null,animate=true}={}){
 const f=frameAt(compiled,seconds),s=compiled.scene;
 return {directorProps:s.props,environment:s.environment,direction:s.light,softness:1,fillLight:.55,power:.75,shot:0,duet:true,cast:s.A.cast,partnerCast:s.B.cast,costume:s.A.costume,partnerCostume:s.B.costume,eyeColor:s.A.eyeColor,partnerEyeColor:s.B.eyeColor,topStyle:s.A.topStyle,partnerTopStyle:s.B.topStyle,trouserStyle:s.A.trouserStyle,partnerTrouserStyle:s.B.trouserStyle,shoeStyle:s.A.shoeStyle,partnerShoeStyle:s.B.shoeStyle,topColor:s.A.topColor,partnerTopColor:s.B.topColor,topMaterial:s.A.topMaterial,partnerTopMaterial:s.B.topMaterial,trouserColor:s.A.trouserColor,partnerTrouserColor:s.B.trouserColor,trouserMaterial:s.A.trouserMaterial,partnerTrouserMaterial:s.B.trouserMaterial,shoeColor:s.A.shoeColor,partnerShoeColor:s.B.shoeColor,shoeMaterial:s.A.shoeMaterial,partnerShoeMaterial:s.B.shoeMaterial,hairStyle:s.A.hairStyle,hairColor:s.A.hairColor,partnerHairStyle:s.B.hairStyle,partnerHairColor:s.B.hairColor,beardStyle:s.A.beardStyle,beardColor:s.A.beardColor,partnerBeardStyle:s.B.beardStyle,partnerBeardColor:s.B.beardColor,directionId:f.directionA,partnerDirection:f.directionB,blocking:s.blocking,time:(f.time%6)/6,directorTime:f.time,directorFrame:f,dialogAnimate:animate,liveDialogue:true,speechState,recordedMouth};
}
