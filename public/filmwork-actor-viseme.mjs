import * as THREE from "three";
import {VISEMES,VISEME_CHANNELS,visemeDeltas} from "./filmwork-actor-viseme-data.mjs";
export function prepareCandidateVisemes(mesh,retained){
 const g=mesh.geometry,p=g.getAttribute("position"),before={...mesh.morphTargetDictionary},weights=mesh.morphTargetInfluences.slice();
 const d=visemeDeltas({count:p.count,position:(i,k)=>p.getComponent(i,k),retained:new Set(retained)});
 if(!g.morphTargetsRelative||before.mouthOpen===undefined||before.lidClose===undefined||g.morphAttributes.position.length!==g.morphAttributes.normal.length)throw Error("Expected independent facial rigs");
 VISEME_CHANNELS.forEach((name,i)=>{const a=new THREE.BufferAttribute(d.values[i],3),n=new THREE.BufferAttribute(new Float32Array(d.values[i].length),3);a.name=n.name=name;g.morphAttributes.position.push(a);g.morphAttributes.normal.push(n);});
 mesh.updateMorphTargets();for(const [name,i] of Object.entries(before)){if(mesh.morphTargetDictionary[name]!==i)throw Error("Viseme remapped "+name);mesh.morphTargetInfluences[i]=weights[i];}
 const indices=VISEME_CHANNELS.map(name=>mesh.morphTargetDictionary[name]);
 let id="rest",source="manual";
 function set(pose){id=Object.hasOwn(VISEMES,pose?.id)?pose.id:"rest";source=pose?.source||"manual";indices.forEach((i,k)=>{const v=pose?.weights?.[k];mesh.morphTargetInfluences[i]=Number.isFinite(v)?Math.max(0,Math.min(1,v)):0;});}
 return {set,preview(next){set({id:next,weights:(VISEMES[next]||VISEMES.rest).slice(1),source:"manual"});},info:()=>({id,source,weights:indices.map(i=>mesh.morphTargetInfluences[i]),affected:d.affected,max:d.max})};
}
