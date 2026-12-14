import * as THREE from "three";
import {lidDeltas,emotionLidMix} from "./filmwork-actor-eye-performance.mjs";
export function prepareCandidateBlink(mesh,centers){
 const g=mesh.geometry,p=g.getAttribute("position"),d=lidDeltas({count:p.count,position:(i,k)=>p.getComponent(i,k),centers});
 if(!g.morphTargetsRelative||!g.morphAttributes.position?.length||!g.morphAttributes.normal?.length||g.morphAttributes.position.length!==g.morphAttributes.normal.length)throw Error("Expected existing relative mouth morph");
 const oldCount=g.morphAttributes.position.length,oldNames={...mesh.morphTargetDictionary},oldWeights=mesh.morphTargetInfluences.slice();
 // GLTFLoader sets extras.targetNames on the dictionary, not the buffer attributes.
 // Three's updateMorphTargets rebuilds names from the first morph attribute array.
 if(!Number.isInteger(oldNames.mouthOpen)||oldNames.mouthOpen<0||oldNames.mouthOpen>=oldCount||Object.keys(oldNames).length!==oldCount||Object.hasOwn(oldNames,"lidClose"))throw Error("Invalid source mouth mapping");
 const used=new Set();
 for(const [name,i] of Object.entries(oldNames)){
  if(!Number.isInteger(i)||i<0||i>=oldCount||used.has(i))throw Error("Invalid original morph index");
  used.add(i);for(const targets of Object.values(g.morphAttributes)){if(targets.length!==oldCount)throw Error("Inconsistent source morph count");targets[i].name=name;}
 }
 const a=new THREE.BufferAttribute(d.position,3),n=new THREE.BufferAttribute(new Float32Array(d.position.length),3);a.name=n.name="lidClose";
 g.morphAttributes.position.push(a);g.morphAttributes.normal.push(n);
 // Use the existing eyelid region including its lashes; reverse a bounded
 // fraction of the closure field for widened eyes, not a new eye topology.
 const names=["emotionLidNarrow","emotionLidWide"];
 for(const [i,name] of names.entries()){
  const p=new THREE.BufferAttribute(Float32Array.from(d.position,v=>v*(i===0?1:-.55)),3),n=new THREE.BufferAttribute(new Float32Array(d.position.length),3);p.name=n.name=name;g.morphAttributes.position.push(p);g.morphAttributes.normal.push(n);
 }
 mesh.updateMorphTargets();
 if(mesh.morphTargetDictionary.lidClose!==oldCount)throw Error("Blink mapping mismatch");
 for(const [name,i] of Object.entries(oldNames)){if(mesh.morphTargetDictionary[name]!==i)throw Error("Original morph mapping lost: "+name);mesh.morphTargetInfluences[i]=oldWeights[i];}
 const indices=names.map(name=>mesh.morphTargetDictionary[name]);
 if(indices.some((v,i)=>v!==oldCount+1+i))throw Error("Emotional lid mapping mismatch");
 let emotion=[0,0,0,0];
 const sync=()=>{const values=emotionLidMix(emotion,mesh.morphTargetInfluences[oldCount]);indices.forEach((i,k)=>mesh.morphTargetInfluences[i]=values[k]);};
 return {set(v){mesh.morphTargetInfluences[oldCount]=Math.max(0,Math.min(1,Number.isFinite(v)?v:0));sync();},syncEmotion(weights){emotion=Array.from({length:4},(_,i)=>weights?.[i]??0);sync();},info:()=>({affected:d.affected,upper:d.upper,lower:d.lower,lash:d.lash,max:d.max,weight:mesh.morphTargetInfluences[oldCount],emotion:{method:"expression-aperture-v1",narrow:mesh.morphTargetInfluences[indices[0]],wide:mesh.morphTargetInfluences[indices[1]]},method:"candidate-lid-morph"})};
}
