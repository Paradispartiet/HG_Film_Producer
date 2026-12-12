// Stage movement uses conservative separate lanes until collision/foot IK is available.
export const MOTIONS=Object.freeze([{id:"hold",label:"Stå stille"},{id:"walk",label:"Gå til markering"},{id:"run",label:"Løp til markering"},{id:"wave",label:"Vink"}]);
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const finite=(n,f)=>Number.isFinite(Number(n))?Number(n):f;
export function targetFor(role,x,z){return {x:clamp(finite(x,role==="A"?-.65:.65),role==="A"?-1.1:.35,role==="A"?-.35:1.1),z:clamp(finite(z,0),-.9,.4)};}
export function compileMovement(slots,blocking){
 let positions={A:{x:blocking.ax,z:blocking.az,yaw:blocking.ay},B:{x:blocking.bx,z:blocking.bz,yaw:blocking.by}};
 return slots.map(slot=>{
  const before={A:{...positions.A},B:{...positions.B}},r=slot.role,from=before[r],moving=slot.motion==="walk"||slot.motion==="run",to=moving?targetFor(r,slot.targetX,slot.targetZ):{x:from.x,z:from.z};
  const distance=Math.hypot(to.x-from.x,to.z-from.z),travel=moving&&distance>.025,heading=travel?Math.atan2(to.x-from.x,to.z-from.z):from.yaw;
  const duration=travel?Math.min(slot.duration,Math.max(.3,distance/(slot.motion==="run"?1.8:.65))):0;
  positions={...positions,[r]:{...to,yaw:travel?heading:from.yaw}};
  return {...slot,movement:{before,after:{A:{...positions.A},B:{...positions.B}},travel,heading,duration,distance}};
 });
}
export function movementAt(slots,t){
 const slot=slots.find(s=>t>=s.start&&t<s.end)||slots.at(-1),m=slot.movement;
 const local=clamp(t-slot.start,0,slot.duration),p=m.travel?clamp(local/m.duration,0,1):0;
 const result={};
 for(const r of ["A","B"]){
  const from=m.before[r],to=m.after[r],active=r===slot.role,travel=active&&m.travel&&local<m.duration;
  result[r]={x:active&&m.travel?from.x+(to.x-from.x)*p:from.x,z:active&&m.travel?from.z+(to.z-from.z)*p:from.z,yaw:active&&m.travel?m.heading:from.yaw,motion:travel?slot.motion:active&&slot.motion==="wave"&&local<slot.duration?"wave":"hold",phase:travel?local:active&&slot.motion==="wave"?local:0};
 }
 return result;
}
