import * as THREE from "three";
import {partitionSurface,fabricFor} from "./filmwork-actor-wardrobe-data.mjs";
export function prepareWardrobe(model,id){
 if(id==="actor-01"){
  const suits=[];model.traverse(o=>{if(o.isMesh)for(const m of Array.isArray(o.material)?o.material:[o.material])if(m?.name==="Human.male_casualsuit01"&&m.color)suits.push({m,original:m.color.clone()});});
  if(!suits.length)throw Error("Original costume missing");
  return {kind:"original-suit",counts:null,set(palette){for(const {m,original} of suits){m.color.copy(original);if(palette!=="original")m.color.multiply(new THREE.Color(fabricFor(palette).top));}}};
 }
 const meshes=[];model.traverse(o=>{if(o.isSkinnedMesh)meshes.push(o);});
 if(meshes.length!==1||Array.isArray(meshes[0].material))throw Error("Unsupported wardrobe mesh");
 const mesh=meshes[0],g=mesh.geometry,p=g.getAttribute("position"),j=g.getAttribute("skinIndex"),w=g.getAttribute("skinWeight"),idx=g.getIndex(),head=mesh.skeleton.bones.findIndex(b=>b.name==="head");
 if(!p||!j||!w||!idx||head<0)throw Error("Missing wardrobe skin data");
 const {groups,counts}=partitionSurface({vertexCount:p.count,indexCount:idx.count,positionY:i=>p.getY(i),indexAt:i=>idx.getX(i),headWeight:i=>{let n=0;for(let k=0;k<4;k++)if(j.getComponent(i,k)===head)n+=w.getComponent(i,k);return n;}});
 const joined=new idx.array.constructor(idx.count);let offset=0;g.clearGroups();
 groups.forEach((indices,slot)=>{joined.set(indices,offset);g.addGroup(offset,indices.length,slot);offset+=indices.length;});
 g.setIndex(new THREE.BufferAttribute(joined,1));
 const cloth=[1,2,3].map(()=>new THREE.MeshStandardMaterial({roughness:.92,metalness:0,side:THREE.DoubleSide}));
 mesh.material=[mesh.material,...cloth];
 const wardrobe={kind:"surface-prototype",counts,set(id){const c=fabricFor(id);[c.top,c.trousers,c.shoes].forEach((color,i)=>cloth[i].color.setHex(color));}};
 wardrobe.set("charcoal");return wardrobe;
}
