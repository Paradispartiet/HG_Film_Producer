import * as THREE from "three";
import {lidDeltas} from "./filmwork-actor-eye-performance.mjs";
export function prepareCandidateBlink(mesh,centers){
 const g=mesh.geometry,p=g.getAttribute("position"),d=lidDeltas({count:p.count,position:(i,k)=>p.getComponent(i,k),centers});
 if(!g.morphTargetsRelative||!g.morphAttributes.position?.length||!g.morphAttributes.normal?.length||g.morphAttributes.position.length!==g.morphAttributes.normal.length)throw Error("Expected existing relative mouth morph");
 const oldCount=g.morphAttributes.position.length,a=new THREE.BufferAttribute(d.position,3),n=new THREE.BufferAttribute(new Float32Array(d.position.length),3);a.name=n.name="lidClose";
 g.morphAttributes.position.push(a);g.morphAttributes.normal.push(n);mesh.updateMorphTargets();
 if(mesh.morphTargetDictionary.lidClose!==oldCount||mesh.morphTargetDictionary.mouthOpen===undefined)throw Error("Blink and mouth rig mismatch");
 return {set(v){mesh.morphTargetInfluences[oldCount]=Math.max(0,Math.min(1,Number.isFinite(v)?v:0));},info:()=>({affected:d.affected,upper:d.upper,lower:d.lower,lash:d.lash,max:d.max,weight:mesh.morphTargetInfluences[oldCount],method:"candidate-lid-morph"})};
}
