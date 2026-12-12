import * as THREE from "three";
import {soleCorrection} from "./filmwork-actor-locomotion-data.mjs";
// Approximate vertical ground contact using actual skinned vertices, not full foot IK.
export function makeGroundProbe(meshes,minY,height){
 const points=[],v=new THREE.Vector3(),band=Math.max(.035,height*.045);
 for(const mesh of meshes){const p=mesh.isSkinnedMesh?mesh.geometry?.getAttribute("position"):null;if(!p)continue;const indices=[],used=mesh.geometry.getIndex();const visible=used?new Set(used.array):null;for(let i=0;i<p.count;i++)if((!visible||visible.has(i))&&p.getY(i)<=minY+band)indices.push(i);const stride=Math.max(1,Math.ceil(indices.length/128));for(let i=0;i<indices.length;i+=stride)points.push([mesh,indices[i]]);}
 return function ground(model,enabled=true){
  if(!enabled||!points.length)return {samples:points.length,correction:0,minimum:null};
  model.updateMatrixWorld(true);let minimum=Infinity;
  for(const [mesh,index] of points){mesh.getVertexPosition(index,v);mesh.localToWorld(v);minimum=Math.min(minimum,v.y);}
  const correction=soleCorrection(minimum);model.position.y+=correction;model.updateMatrixWorld(true);
  return {samples:points.length,correction,minimum:minimum+correction};
 };
}
