import * as THREE from "three";
import {VISEMES,VISEME_CHANNELS,visemeDeltas} from "./filmwork-actor-viseme-data.mjs";
import {lipRimMap,relaxedLipContact,createLipPoseGuard} from "./filmwork-actor-lip-rims.mjs";
import {expressionNormalDeltas} from "./filmwork-actor-expression-data.mjs";
export function prepareCandidateVisemes(mesh,retained){
 const g=mesh.geometry,p=g.getAttribute("position"),before={...mesh.morphTargetDictionary},weights=mesh.morphTargetInfluences.slice();
 const d=visemeDeltas({count:p.count,position:(i,k)=>p.getComponent(i,k),retained:new Set(retained)});
 if(!g.morphTargetsRelative||before.mouthOpen===undefined||before.lidClose===undefined||g.morphAttributes.position.length!==g.morphAttributes.normal.length)throw Error("Expected independent facial rigs");
 VISEME_CHANNELS.forEach((name,i)=>{const a=new THREE.BufferAttribute(d.values[i],3),n=new THREE.BufferAttribute(new Float32Array(d.values[i].length),3);a.name=n.name=name;g.morphAttributes.position.push(a);g.morphAttributes.normal.push(n);});
 // Preserve all existing channels, then append two independent relative morphs.
 const input={count:p.count,position:(i,k)=>p.getComponent(i,k),indices:retained,retained:new Set(retained)};
 const uv=g.getAttribute("uv");if(!uv)throw Error("Missing contact UV");
 const map=lipRimMap({...input,uv:(i,k)=>uv.getComponent(i,k)}),refined=relaxedLipContact({...input,map});
 const neutral=refined.neutral.values,smile=refined.smile.values,guard=createLipPoseGuard({...input,map,neutral,smile});
 const fields=g.morphAttributes.position.map(a=>a.isInterleavedBufferAttribute?Float32Array.from({length:p.count*3},(_,i)=>a.getComponent(Math.floor(i/3),i%3)):a.array);
 const contactNames=["geometricLipContact","geometricSmileContact"];
 for(const [i,values] of [neutral,smile].entries()){
  const a=new THREE.BufferAttribute(values,3),n=new THREE.BufferAttribute(expressionNormalDeltas({...input,values}).values,3);
  a.name=n.name=contactNames[i];g.morphAttributes.position.push(a);g.morphAttributes.normal.push(n);
 }
 mesh.updateMorphTargets();for(const [name,i] of Object.entries(before)){if(mesh.morphTargetDictionary[name]!==i)throw Error("Viseme remapped "+name);mesh.morphTargetInfluences[i]=weights[i];}
 const indices=VISEME_CHANNELS.map(name=>mesh.morphTargetDictionary[name]);
 const contactIndices=contactNames.map(name=>mesh.morphTargetDictionary[name]);
 if(contactIndices.some((i,k)=>i!==fields.length+k))throw Error("Contact morph remapped");
 let id="rest",source="manual",lastKey=null,contact=guard.evaluate();
 function syncContact(enabled=true){
  // All native jaw, expression, viseme and eyelid weights have been set first.
  const base=mesh.morphTargetInfluences.slice(0,fields.length),read=name=>base[mesh.morphTargetDictionary[name]]??0;
  const key=enabled?base.join(","):"disabled";
  if(key!==lastKey){
   contact=enabled?guard.evaluate({fields,weights:base,jaw:read("mouthOpen"),round:read("lipRound"),press:read("lipPress"),smile:read("cornerLift")}):guard.evaluate();
   lastKey=key;
  }
  contactIndices.forEach((i,k)=>mesh.morphTargetInfluences[i]=contact.weights[k]);
 }
 function set(pose){id=Object.hasOwn(VISEMES,pose?.id)?pose.id:"rest";source=pose?.source||"manual";indices.forEach((i,k)=>{const v=pose?.weights?.[k];mesh.morphTargetInfluences[i]=Number.isFinite(v)?Math.max(0,Math.min(1,v)):0;});}
 return {set,syncContact,preview(next){set({id:next,weights:(VISEMES[next]||VISEMES.rest).slice(1),source:"manual"});},info:()=>({id,source,weights:indices.map(i=>mesh.morphTargetInfluences[i]),affected:d.affected,max:d.max,contact:{...contact,surfaceMethod:refined.method}})};
}
