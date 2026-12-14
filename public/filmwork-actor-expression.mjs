import * as THREE from "three";
import {EXPRESSION_NAMES,expressionDeltas,expressionWeights,directedExpression} from "./filmwork-actor-expression-data.mjs";
export function prepareCandidateExpression(mesh,centers,retained){
 const g=mesh.geometry,p=g.getAttribute("position");
 const d=expressionDeltas({count:p.count,position:(i,k)=>p.getComponent(i,k),centers,retained:new Set(retained)});
 const before={...mesh.morphTargetDictionary},weights=mesh.morphTargetInfluences.slice();
 if(!g.morphTargetsRelative||before.mouthOpen===undefined||before.lidClose===undefined||g.morphAttributes.position.length!==g.morphAttributes.normal.length)throw Error("Expected independent mouth and eyelid rigs");
 EXPRESSION_NAMES.forEach((name,i)=>{
  const a=new THREE.BufferAttribute(d.values[i],3),n=new THREE.BufferAttribute(new Float32Array(d.values[i].length),3);
  a.name=n.name=name;g.morphAttributes.position.push(a);g.morphAttributes.normal.push(n);
 });
 mesh.updateMorphTargets();
 for(const [name,i] of Object.entries(before)){if(mesh.morphTargetDictionary[name]!==i)throw Error("Existing morph remapped");mesh.morphTargetInfluences[i]=weights[i];}
 const indices=EXPRESSION_NAMES.map(name=>mesh.morphTargetDictionary[name]);
 let selected="neutral",strength=0,transition=null;
 function write(w){indices.forEach((i,k)=>mesh.morphTargetInfluences[i]=w[k]);}
 function set(id,intensity){selected=id;strength=Number.isFinite(intensity)?Math.max(0,Math.min(1,intensity)):0;transition=null;write(expressionWeights(id,strength));}
 function setBlend(cue){
  const from=directedExpression(cue.from),to=directedExpression(cue.to),w=Math.max(0,Math.min(1,cue.weight));
  if(w===0){set(...from);return;}if(w===1){set(...to);return;}
  selected="transition";strength=from[1]+(to[1]-from[1])*w;transition={...cue};
  const a=expressionWeights(...from),b=expressionWeights(...to);write(a.map((v,i)=>v+(b[i]-v)*w));
 }
 return {set,setBlend,
 info:()=>({id:selected,intensity:strength,...(transition?{transition}:{}),weights:indices.map(i=>mesh.morphTargetInfluences[i]),affected:d.affected,max:d.max,method:"candidate-expression-morph"})};
}
