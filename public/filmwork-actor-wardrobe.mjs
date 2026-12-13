import * as THREE from "three";
import {prepareCandidateTops,prepareCandidateLower} from "./filmwork-actor-garment.mjs";
import {prepareCandidateBeard} from "./filmwork-actor-beard.mjs";
import {prepareCandidateHair} from "./filmwork-actor-hair.mjs";
import {prepareCandidateVisemes} from "./filmwork-actor-viseme.mjs";
import {prepareCandidateExpression} from "./filmwork-actor-expression.mjs";
import {prepareCandidateBlink} from "./filmwork-actor-blink.mjs";
import {eyeGeometry} from "./filmwork-actor-eye-data.mjs";
import {createEyeMaterial} from "./filmwork-actor-eyes.mjs";
import {candidateSurface} from "./filmwork-actor-candidate-layers.mjs";
import {prepareSkinMaterial} from "./filmwork-actor-skin-material.mjs";
import {skinVisibility} from "./filmwork-actor-skin-visibility.mjs";
import {partitionSurface,splitTopUnderlay,fabricFor} from "./filmwork-actor-wardrobe-data.mjs";
function weaveTexture(){const size=32,data=new Uint8Array(size*size*4);for(let y=0;y<size;y++)for(let x=0;x<size;x++){const v=128+((x%4<2)!==(y%4<2)?18:-18)+((x*17+y*29)%7-3),i=(y*size+x)*4;data[i]=data[i+1]=data[i+2]=v;data[i+3]=255;}const texture=new THREE.DataTexture(data,size,size);texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(36,36);texture.magFilter=THREE.LinearFilter;texture.minFilter=THREE.LinearMipmapLinearFilter;texture.generateMipmaps=true;texture.needsUpdate=true;return texture;}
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
 const raw=Array.from(idx.array),layers=candidateSurface({id,vertexCount:p.count,indexCount:idx.count,indexAt:i=>raw[i]});
 const partition=indices=>partitionSurface({vertexCount:p.count,indexCount:indices.length,positionY:i=>p.getY(i),indexAt:i=>indices[i],headWeight:i=>{let n=0;for(let k=0;k<4;k++)if(j.getComponent(i,k)===head)n+=w.getComponent(i,k);return n;}});
 const eye=eyeGeometry(layers.kept,(i,k)=>p.getComponent(i,k)),eyes=createEyeMaterial(id,eye.centers),blink=prepareCandidateBlink(mesh,eye.centers);
 const expression=prepareCandidateExpression(mesh,eye.centers,layers.kept),visemes=prepareCandidateVisemes(mesh,layers.kept),hair=prepareCandidateHair(mesh,layers.kept),beard=prepareCandidateBeard(mesh,layers.kept);
 const clean=partition(eye.body);clean.groups.push(eye.eyes);clean.counts.push(eye.eyes.length/3);
 const underlay=splitTopUnderlay({vertexCount:p.count,position:(i,k)=>p.getComponent(i,k),joint:(i,k)=>j.getComponent(i,k),weight:(i,k)=>w.getComponent(i,k),bones:mesh.skeleton.bones.map(b=>b.name),indices:clean.groups[1]});
 const original=partition(raw),count=clean.counts,tops=prepareCandidateTops(mesh,[...clean.groups[1],...clean.groups[2]]),trousers=prepareCandidateLower(mesh,[...clean.groups[1],...clean.groups[2]],"trousers"),shoes=prepareCandidateLower(mesh,[...clean.groups[2],...clean.groups[3]],"shoes");let mode=null;
 function geometryMode(next="clean"){if(next===mode)return;if(!["clean","source"].includes(next))throw Error("Unknown geometry mode");const r=next==="clean"?clean:original,joined=new idx.array.constructor(r.groups.reduce((n,x)=>n+x.length,0));let offset=0;g.clearGroups();r.groups.forEach((indices,slot)=>{if(next==='clean'&&slot===1){for(const key of ['core','waistband','exposed']){const part=underlay[key];joined.set(part,offset);g.addGroup(offset,part.length,1);g.groups.at(-1).fwTop=key;if(key==='waistband')g.groups.at(-1).fwRecovered=underlay.recovered;if(key==='core')g.groups.at(-1).fwShoulder=underlay.recoveredShoulder;offset+=part.length;}}else{joined.set(indices,offset);g.addGroup(offset,indices.length,slot);offset+=indices.length;}});g.setIndex(new THREE.BufferAttribute(joined,1));mode=next;tops.sync(mode);trousers.sync(mode);shoes.sync(mode);}
 geometryMode();
 const skin=skinVisibility(mesh.material);prepareSkinMaterial(mesh,eye.body);
 
 const weave=weaveTexture();const cloth=[1,2,3].map((slot)=>new THREE.MeshStandardMaterial({roughness:slot===3?.78:.88,metalness:0,side:THREE.DoubleSide,...(slot===3?{}:{bumpMap:weave,bumpScale:.0012})}));
 mesh.material=[mesh.material,...cloth,eyes.material];
 const wardrobe={kind:"surface-prototype",counts:count,skin,eyes,blink,expression,visemes,hair,beard,tops,trousers,shoes,geometryMode,geometryInfo:()=>({...layers.info,mode}),set(id){const c=fabricFor(id);[c.top,c.trousers,c.shoes].forEach((color,i)=>cloth[i].color.setHex(color));}};
 wardrobe.set("charcoal");return wardrobe;
}
