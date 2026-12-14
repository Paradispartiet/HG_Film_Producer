import * as THREE from "three";
import {TOP_STYLES,topStyle,garmentMesh,TROUSER_STYLES,SHOE_STYLES,trouserStyle,shoeStyle,lowerGarmentMesh} from "./filmwork-actor-garment-data.mjs";
import {garmentAppearance,garmentMaterial,garmentTexture,fabricLightResponse} from "./filmwork-actor-garment-appearance.mjs";
import {detailGarment} from "./filmwork-actor-garment-detail.mjs";
import {independentCollar} from "./filmwork-actor-collar.mjs";
import {fabricFor} from "./filmwork-actor-wardrobe-data.mjs";
function appearanceController(items,kind){
 let currentMaterial="inherit",texture=null;
 function apply(palette,color,material){
  const selected=garmentMaterial(material).id;
  if(selected!==currentMaterial){const d=garmentTexture(selected),previous=texture;texture=null;
   if(d){texture=new THREE.DataTexture(d.data,d.size,d.size);texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(36,36);texture.magFilter=THREE.LinearFilter;texture.minFilter=THREE.LinearMipmapLinearFilter;texture.generateMipmaps=true;texture.needsUpdate=true;}
   currentMaterial=selected;
   for(const item of items.values()){item.material.bumpMap=texture;item.material.needsUpdate=true;}
   previous?.dispose();
  }
  for(const item of items.values()){const m=item.material,a=garmentAppearance(kind,palette,color,selected,m.userData.baseRoughness);m.color.setHex(a.hex);m.roughness=a.roughness;m.bumpScale=a.bump;const light=fabricLightResponse(selected);m.sheen=light.sheen;m.sheenColor.copy(m.color).lerp(new THREE.Color(0xffffff),.28);m.sheenRoughness=light.sheenRoughness;m.specularIntensity=light.specularIntensity;}
 }
 return apply;
}
function copyUV(source,g,vertices){
 const uv=source.getAttribute("uv");if(!uv)throw Error("Missing garment UV");
 const arr=new Float32Array(vertices.length*2);vertices.forEach((v,i)=>{arr[i*2]=uv.getX(v);arr[i*2+1]=uv.getY(v);});g.setAttribute("uv",new THREE.BufferAttribute(arr,2));
}
export function prepareCandidateTops(mesh,indices){
 const source=mesh.geometry,p=source.getAttribute("position"),n=source.getAttribute("normal"),j=source.getAttribute("skinIndex"),w=source.getAttribute("skinWeight");
 const items=new Map(),bones=mesh.skeleton.bones.map(b=>b.name);
 for(const style of TOP_STYLES.slice(1)){
  const d=detailGarment(garmentMesh({count:p.count,position:(i,k)=>p.getComponent(i,k),normal:(i,k)=>n.getComponent(i,k),joint:(i,k)=>j.getComponent(i,k),weight:(i,k)=>w.getComponent(i,k),bones,indices},style.id),"top");
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(d.positions,3));g.setAttribute("normal",new THREE.Float32BufferAttribute(d.normals,3));g.setAttribute("color",new THREE.Float32BufferAttribute(d.colors,3));
  for(const key of ["skinIndex","skinWeight"]){const a=source.getAttribute(key),arr=new a.array.constructor(d.vertices.length*a.itemSize);d.vertices.forEach((v,i)=>{for(let k=0;k<a.itemSize;k++)arr[i*a.itemSize+k]=a.array[v*a.itemSize+k];});g.setAttribute(key,new THREE.BufferAttribute(arr,a.itemSize,a.normalized));}
  const collar=independentCollar(d,{joint:(i,k)=>j.getComponent(i,k),weight:(i,k)=>w.getComponent(i,k)});
  copyUV(source,g,d.vertices);g.setIndex(collar.baseIndices);g.userData.garmentDetail={...d.detail,independentCollar:collar.info};g.computeVertexNormals();const m=new THREE.MeshPhysicalMaterial({roughness:d.roughness,metalness:0,vertexColors:true,side:THREE.DoubleSide});m.userData.baseRoughness=d.roughness;
  const top=new THREE.SkinnedMesh(g,m);top.name="FilmWork.top."+style.id;top.bind(mesh.skeleton,mesh.bindMatrix.clone());top.frustumCulled=false;top.visible=false;top.castShadow=true;top.receiveShadow=true;
  if(collar.indices.length){const cg=new THREE.BufferGeometry();for(const [name,data,size] of [["position",collar.positions,3],["normal",collar.normals,3],["color",collar.colors,3],["skinWeight",collar.skinWeight,4],["uv",collar.uv,2]])cg.setAttribute(name,new THREE.Float32BufferAttribute(data,size));cg.setAttribute("skinIndex",new THREE.Uint16BufferAttribute(collar.skinIndex,4));cg.setIndex(collar.indices);cg.computeVertexNormals();const ring=new THREE.SkinnedMesh(cg,m);ring.name="FilmWork.collar."+style.id;ring.bind(mesh.skeleton,mesh.bindMatrix.clone());ring.frustumCulled=false;ring.castShadow=true;ring.receiveShadow=true;top.add(ring);}
  mesh.add(top);items.set(style.id,top);
 }
 let selected="surface",palette="charcoal",appearance=null;const apply=appearanceController(items,"top");
 function sync(mode="clean"){for(const [id,top] of items)top.visible=mode==="clean"&&id===selected;for(const group of source.groups)if(group.fwTop)group.materialIndex=mode==="clean"&&selected!=="surface"?(group.fwTop==="exposed"?0:group.fwTop==="waistband"?2:1):1;}
 return {set(style,color,mode,override="inherit",material="inherit"){selected=topStyle(style).id;palette=fabricFor(color).id;apply(palette,override,material);appearance=garmentAppearance("top",palette,override,material,items.get(selected)?.material.userData.baseRoughness??.88);if(Array.isArray(mesh.material)&&mesh.material[1]?.color)mesh.material[1].color.setHex(mode==="clean"&&selected!=="surface"?appearance.hex:fabricFor(palette).top);sync(mode);},sync,info:()=>({style:selected,color:palette,appearance,lightResponse:appearance?fabricLightResponse(appearance.material):null,triangles:(items.get(selected)?.geometry.index.count||0)/3,detail:items.get(selected)?.geometry.userData.garmentDetail||null,underlayTriangles:(source.groups.find(g=>g.fwTop==="core")?.count||0)/3,waistbandTriangles:(source.groups.find(g=>g.fwTop==="waistband")?.count||0)/3,recoveredWaistTriangles:source.groups.find(g=>g.fwTop==="waistband")?.fwRecovered||0,recoveredShoulderTriangles:source.groups.find(g=>g.fwTop==="core")?.fwShoulder||0,method:"independent-skinned-upper-shell-v3"})};
}

export function prepareCandidateLower(mesh,indices,kind){
 const source=mesh.geometry,p=source.getAttribute("position"),n=source.getAttribute("normal"),j=source.getAttribute("skinIndex"),w=source.getAttribute("skinWeight"),bones=mesh.skeleton.bones.map(b=>b.name),items=new Map();
 const choices=kind==="trousers"?TROUSER_STYLES:SHOE_STYLES,normalize=kind==="trousers"?trouserStyle:shoeStyle;
 for(const style of choices.slice(1)){
  const d=detailGarment(lowerGarmentMesh({count:p.count,position:(i,k)=>p.getComponent(i,k),normal:(i,k)=>n.getComponent(i,k),joint:(i,k)=>j.getComponent(i,k),weight:(i,k)=>w.getComponent(i,k),bones,indices},kind,style.id),kind);
  const g=new THREE.BufferGeometry();for(const [name,data] of [["position",d.positions],["normal",d.normals],["color",d.colors]])g.setAttribute(name,new THREE.Float32BufferAttribute(data,3));
  for(const key of ["skinIndex","skinWeight"]){const a=source.getAttribute(key),arr=new a.array.constructor(d.vertices.length*a.itemSize);d.vertices.forEach((v,i)=>{for(let k=0;k<a.itemSize;k++)arr[i*a.itemSize+k]=a.array[v*a.itemSize+k];});g.setAttribute(key,new THREE.BufferAttribute(arr,a.itemSize,a.normalized));}
  copyUV(source,g,d.vertices);g.setIndex(d.indices);g.userData.garmentDetail=d.detail;g.computeVertexNormals();const m=new THREE.MeshPhysicalMaterial({roughness:d.roughness,metalness:0,vertexColors:true,side:THREE.DoubleSide});m.userData.baseRoughness=d.roughness;
  const item=new THREE.SkinnedMesh(g,m);item.name="FilmWork."+kind+"."+style.id;item.bind(mesh.skeleton,mesh.bindMatrix.clone());item.frustumCulled=false;item.visible=false;item.castShadow=true;item.receiveShadow=true;mesh.add(item);items.set(style.id,item);
 }
 let selected="surface",palette="charcoal",appearance=null;const apply=appearanceController(items,kind);
 function sync(mode="clean"){for(const [id,item] of items)item.visible=mode==="clean"&&id===selected;}
 return {set(style,color,mode,override="inherit",material="inherit"){selected=normalize(style).id;palette=fabricFor(color).id;apply(palette,override,material);appearance=garmentAppearance(kind,palette,override,material,items.get(selected)?.material.userData.baseRoughness??.88);if(kind==="trousers"&&Array.isArray(mesh.material)&&mesh.material[2]?.color)mesh.material[2].color.setHex(mode==="clean"&&selected!=="surface"?appearance.hex:fabricFor(palette).trousers);sync(mode);},sync,info:()=>({style:selected,color:palette,appearance,lightResponse:appearance?fabricLightResponse(appearance.material):null,triangles:(items.get(selected)?.geometry.index.count||0)/3,detail:items.get(selected)?.geometry.userData.garmentDetail||null,method:"independent-skinned-lower-shell-v1"})};
}
