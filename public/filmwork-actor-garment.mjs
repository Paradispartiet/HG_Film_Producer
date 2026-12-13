import * as THREE from "three";
import {TOP_STYLES,topStyle,garmentMesh,TROUSER_STYLES,SHOE_STYLES,trouserStyle,shoeStyle,lowerGarmentMesh} from "./filmwork-actor-garment-data.mjs";
import {fabricFor} from "./filmwork-actor-wardrobe-data.mjs";
export function prepareCandidateTops(mesh,indices){
 const source=mesh.geometry,p=source.getAttribute("position"),n=source.getAttribute("normal"),j=source.getAttribute("skinIndex"),w=source.getAttribute("skinWeight");
 const items=new Map(),bones=mesh.skeleton.bones.map(b=>b.name);
 for(const style of TOP_STYLES.slice(1)){
  const d=garmentMesh({count:p.count,position:(i,k)=>p.getComponent(i,k),normal:(i,k)=>n.getComponent(i,k),joint:(i,k)=>j.getComponent(i,k),weight:(i,k)=>w.getComponent(i,k),bones,indices},style.id);
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(d.positions,3));g.setAttribute("normal",new THREE.Float32BufferAttribute(d.normals,3));g.setAttribute("color",new THREE.Float32BufferAttribute(d.colors,3));
  for(const key of ["skinIndex","skinWeight"]){const a=source.getAttribute(key),arr=new a.array.constructor(d.vertices.length*a.itemSize);d.vertices.forEach((v,i)=>{for(let k=0;k<a.itemSize;k++)arr[i*a.itemSize+k]=a.array[v*a.itemSize+k];});g.setAttribute(key,new THREE.BufferAttribute(arr,a.itemSize,a.normalized));}
  g.setIndex(d.indices);const m=new THREE.MeshStandardMaterial({roughness:d.roughness,metalness:0,vertexColors:true,side:THREE.DoubleSide});
  const top=new THREE.SkinnedMesh(g,m);top.name="FilmWork.top."+style.id;top.bind(mesh.skeleton,mesh.bindMatrix.clone());top.frustumCulled=false;top.visible=false;top.castShadow=true;top.receiveShadow=true;mesh.add(top);items.set(style.id,top);
 }
 let selected="surface",palette="charcoal";
 function sync(mode="clean"){for(const [id,top] of items)top.visible=mode==="clean"&&id===selected;if(source.groups[1])source.groups[1].materialIndex=mode==="clean"&&selected!=="surface"?0:1;}
 return {set(style,color,mode){selected=topStyle(style).id;palette=fabricFor(color).id;for(const top of items.values())top.material.color.setHex(fabricFor(palette).top);sync(mode);},sync,info:()=>({style:selected,color:palette,triangles:(items.get(selected)?.geometry.index.count||0)/3,method:"independent-skinned-upper-shell-v1"})};
}

export function prepareCandidateLower(mesh,indices,kind){
 const source=mesh.geometry,p=source.getAttribute("position"),n=source.getAttribute("normal"),j=source.getAttribute("skinIndex"),w=source.getAttribute("skinWeight"),bones=mesh.skeleton.bones.map(b=>b.name),items=new Map();
 const choices=kind==="trousers"?TROUSER_STYLES:SHOE_STYLES,normalize=kind==="trousers"?trouserStyle:shoeStyle;
 for(const style of choices.slice(1)){
  const d=lowerGarmentMesh({count:p.count,position:(i,k)=>p.getComponent(i,k),normal:(i,k)=>n.getComponent(i,k),joint:(i,k)=>j.getComponent(i,k),weight:(i,k)=>w.getComponent(i,k),bones,indices},kind,style.id);
  const g=new THREE.BufferGeometry();for(const [name,data] of [["position",d.positions],["normal",d.normals],["color",d.colors]])g.setAttribute(name,new THREE.Float32BufferAttribute(data,3));
  for(const key of ["skinIndex","skinWeight"]){const a=source.getAttribute(key),arr=new a.array.constructor(d.vertices.length*a.itemSize);d.vertices.forEach((v,i)=>{for(let k=0;k<a.itemSize;k++)arr[i*a.itemSize+k]=a.array[v*a.itemSize+k];});g.setAttribute(key,new THREE.BufferAttribute(arr,a.itemSize,a.normalized));}
  g.setIndex(d.indices);const m=new THREE.MeshStandardMaterial({roughness:d.roughness,metalness:0,vertexColors:true,side:THREE.DoubleSide});
  const item=new THREE.SkinnedMesh(g,m);item.name="FilmWork."+kind+"."+style.id;item.bind(mesh.skeleton,mesh.bindMatrix.clone());item.frustumCulled=false;item.visible=false;item.castShadow=true;item.receiveShadow=true;mesh.add(item);items.set(style.id,item);
 }
 let selected="surface",palette="charcoal";
 function sync(mode="clean"){for(const [id,item] of items)item.visible=mode==="clean"&&id===selected;}
 return {set(style,color,mode){selected=normalize(style).id;palette=fabricFor(color).id;for(const item of items.values())item.material.color.setHex(fabricFor(palette)[kind]);sync(mode);},sync,info:()=>({style:selected,color:palette,triangles:(items.get(selected)?.geometry.index.count||0)/3,method:"independent-skinned-lower-shell-v1"})};
}
