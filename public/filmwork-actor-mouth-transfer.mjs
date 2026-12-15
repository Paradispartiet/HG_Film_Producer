import * as THREE from "three";
import {transferredMouth} from "./filmwork-actor-mouth-transfer-data.mjs";
export function prepareTransferredMouth(mesh,id){
 if(id!=="actor-03")return false;
 const g=mesh.geometry,p=g.getAttribute("position"),n=g.getAttribute("normal");
 if(!p||!n||p.count!==n.count||g.morphAttributes.position?.length)throw Error("Unexpected actor-03 mouth geometry");
 const d=transferredMouth(p.count);g.morphTargetsRelative=true;
 for(const [key,array] of Object.entries(d)){const a=new THREE.BufferAttribute(array,3);a.name="mouthOpen";g.morphAttributes[key]=[a];}
 mesh.updateMorphTargets();return true;
}
