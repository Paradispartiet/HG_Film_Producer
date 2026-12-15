import {normalizeCamera} from "./filmwork-director-camera.mjs";
// All viewport edits are bounded and commit only on release.
export const TOOLS=Object.freeze([{id:"view",label:"Se"},{id:"camera",label:"Kamera"},{id:"move",label:"Gangmål"},{id:"prop",label:"Rekvisitt"}].map(Object.freeze));
export function viewportPoint(rect,x,y){if(!rect||rect.width<=0||rect.height<=0||!Number.isFinite(x)||!Number.isFinite(y))return null;const u=(x-rect.left)/rect.width,v=(y-rect.top)/rect.height;return u<0||u>1||v<0||v>1?null:{u,v};}
export function cameraDrag(initial,shot,dx,dy){const c=normalizeCamera(initial,shot);if(!Number.isFinite(dx)||!Number.isFinite(dy)||Math.hypot(dx,dy)<.005)return c;
 if(c.mode==="manual")return normalizeCamera({...c,x:c.x+dx*2.7,z:c.z+dy*4},shot);
 return normalizeCamera({...c,angle:c.angle+dx*90,distance:c.distance+dy*4},shot);
}
export function lineIndex(slots,time){if(!slots?.length)return -1;const i=slots.findIndex(s=>time>=s.start&&time<s.end);return i<0?slots.length-1:i;}
