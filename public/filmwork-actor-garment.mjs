import * as THREE from "three";
import {TOP_STYLES,topStyle,garmentMesh} from "./filmwork-actor-garment-data.mjs";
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
