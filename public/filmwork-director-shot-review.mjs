import {compileScene,frameAt} from "./filmwork-director-timeline.mjs";
import {cameraPlan} from "./filmwork-director-camera.mjs";
// Geometry-based creative warning only; not face detection or image analysis.
function reviewShotFacing(scene,compileScene,frameAt,cameraPlan){
 const compiled=compileScene(scene),findings=[];
 for(const [index,slot] of compiled.slots.entries()){
  if(slot.camera!==slot.role||!slot.text.trim())continue;
  const observations=[.1,.25,.5,.75,.9].map(fraction=>{
   const time=slot.start+slot.duration*fraction,frame=frameAt(compiled,time),actor=frame.movement[slot.role],camera=cameraPlan(frame);
   const dx=camera.position[0]-actor.x,dz=camera.position[2]-actor.z,dist=Math.hypot(dx,dz);
   if(dist<1e-6)return {time,angle:null};
   const cosine=Math.max(-1,Math.min(1,(Math.sin(actor.yaw)*dx+Math.cos(actor.yaw)*dz)/dist));
   return {time:+time.toFixed(3),angle:Math.round(Math.acos(cosine)*180/Math.PI)};
  });
  const rear=observations.filter(o=>o.angle!==null&&o.angle>=105);
  if(rear.length>=3)findings.push({area:"camera",code:"rear-speaking-closeup",kind:"creative",message:"Klipp "+(index+1)+": Nærbildet av rolle "+slot.role+" er beregnet bakfra i "+rear.length+" av fem prøvepunkter.",question:"Er bakhodebildet tilsiktet? Kontroller kameravinkel og gangretning. Prøv Vending etter handling → Vend mot scenefronten i Manus-panelet. Hvis nærbildet fremdeles er bakfra, vurder totalbilde for handlingen.",evidence:{index,role:slot.role,samples:observations,rearSamples:rear.length,thresholdDegrees:105}});
 }
 return findings;
}
export function reviewDirectorShotFacing(scene){return reviewShotFacing(scene,compileScene,frameAt,cameraPlan);}
