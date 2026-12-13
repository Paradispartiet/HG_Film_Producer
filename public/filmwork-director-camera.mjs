// Deterministic camera blocking on a 36 mm horizontal virtual film gate.
// Cinematic look settings are normalized per shot.
import {normalizeLook} from "./filmwork-director-look.mjs";
export const CAMERA_MODES=Object.freeze([
 {id:"follow",label:"Følg motivet"},{id:"locked",label:"Låst stativ"},{id:"pan",label:"Panorering"},{id:"push",label:"Kjør inn"},{id:"pull",label:"Kjør ut"},{id:"truck",label:"Sidekjøring"},{id:"arc",label:"Buekjøring"},{id:"manual",label:"Manuell plassering"}
].map(Object.freeze));
export const LENSES=Object.freeze([24,28,35,50,70,85]);
const limit=(v,lo,hi,f)=>v===undefined||v===null||v===""||!Number.isFinite(Number(v))?f:Math.max(lo,Math.min(hi,Number(v)));
const mix=(a,b,t)=>a+(b-a)*t;
export function normalizeCamera(raw={},shot="wide"){
 const r=raw&&typeof raw==="object"?raw:{},wide=shot==="wide";
 return {...normalizeLook(r),mode:CAMERA_MODES.some(m=>m.id===r.mode)?r.mode:"follow",lens:LENSES.includes(Number(r.lens))?Number(r.lens):wide?28:50,angle:limit(r.angle,-35,35,0),height:limit(r.height,-.35,.65,0),distance:limit(r.distance,.8,5.5,wide?3.9:1.4),amount:limit(r.amount,0,1,.6),x:limit(r.x,-1.35,1.35,0),y:limit(r.y,.65,2.65,1.5),z:limit(r.z,.65,5.5,3)};
}
export function cameraFov(lens,aspect=16/9){return 2*Math.atan(36/(2*aspect*lens))*180/Math.PI;}
export function cameraPlan(frame,heights={A:1.8,B:1.8},aspect=16/9){
 const shot=frame.camera||"wide",c=normalizeCamera(frame.cameraSetup,shot),wide=shot==="wide",anchor=frame.cameraAnchor||frame.movement,current=frame.movement||anchor;
 const safeHeight=r=>limit(heights[r],1.2,2.5,1.8);
 const aim=positions=>wide?[(positions.A.x+positions.B.x)/2,Math.max(safeHeight("A"),safeHeight("B"))*.66,(positions.A.z+positions.B.z)/2]:[positions[shot].x,safeHeight(shot)*.91,positions[shot].z];
 const a=aim(anchor),b=aim(current),t=limit(frame.cameraProgress,0,1,0),e=t*t*t*(t*(t*6-15)+10);
 const offset=(target,distance,angle,side=0)=>{const rad=angle*Math.PI/180;return [target[0]+Math.sin(rad)*distance+side,target[1]+c.height,target[2]+Math.cos(rad)*distance];};
 let target=b,position;
 switch(c.mode){
 case "locked":target=a;position=offset(a,c.distance,c.angle);break;
 case "pan":position=offset(a,c.distance,c.angle);target=[mix(a[0],b[0],e),mix(a[1],b[1],e),mix(a[2],b[2],e)];break;
 case "push":position=offset(b,c.distance*(1-.35*c.amount*e),c.angle);break;
 case "pull":position=offset(b,c.distance*(1-.35*c.amount*(1-e)),c.angle);break;
 case "truck":position=offset(b,c.distance,c.angle,(e-.5)*c.amount*1.5);break;
 case "arc":position=offset(b,c.distance,c.angle+(e-.5)*c.amount*35);break;
 case "manual":position=[c.x,c.y,c.z];break;
 default:position=offset(b,c.distance,c.angle);
 }
 // Keep camera within narrowest existing set corridor, and in front of actors.
 position=[limit(position[0],-1.35,1.35,0),limit(position[1],.65,2.65,1.5),limit(position[2],target[2]+.45,5.5,3)];
 return {mode:c.mode,lens:c.lens,fov:cameraFov(c.lens,aspect),position,target,progress:t};
}
