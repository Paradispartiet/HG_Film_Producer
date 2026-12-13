import * as THREE from "three";
import {HAIR_STYLES,hairStyle,hairColor,scalpFit,sourceScalp,layeredHair} from "./filmwork-actor-hair-data.mjs";
export function prepareCandidateHair(mesh,indices){
 const p=mesh.geometry.getAttribute("position"),fit=scalpFit({count:p.count,position:(i,k)=>p.getComponent(i,k)});
 const scalp=sourceScalp({count:p.count,position:(i,k)=>p.getComponent(i,k),indices},fit);
 const index=mesh.skeleton.bones.findIndex(b=>b.name==="head");
 if(index<0)throw Error("Missing hair attachment bone");
 const head=mesh.skeleton.bones[index],toBone=mesh.skeleton.boneInverses[index].clone().multiply(mesh.bindMatrix);
 const material=new THREE.MeshStandardMaterial({roughness:.69,metalness:0,vertexColors:true,side:THREE.DoubleSide});
 const items=new Map();
 for(const style of HAIR_STYLES){const data=layeredHair(fit,style.id,scalp);if(!data)continue;const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(data.positions,3));g.setAttribute("color",new THREE.Float32BufferAttribute(data.colors,3));g.setIndex(data.indices);g.userData.hairDetail={locks:data.locks,capTriangles:data.capTriangles,detailTriangles:data.detailTriangles,sourceFit:data.sourceFit,layer:data.layer};g.applyMatrix4(toBone);g.computeVertexNormals();g.computeBoundingSphere();const cap=new THREE.Mesh(g,material);cap.name="FilmWork.hair."+style.id;cap.visible=false;cap.castShadow=true;cap.receiveShadow=true;head.add(cap);items.set(style.id,cap);}
 let selected="none",palette="brown";
 return {set(style,color){selected=hairStyle(style).id;palette=hairColor(color).id;material.color.setHex(hairColor(palette).hex);material.roughness=selected==='buzz'?.83:selected==='curly'?.76:.69;for(const [id,cap] of items)cap.visible=id===selected;},info:()=>({style:selected,color:palette,triangles:items.get(selected)?.geometry.index.count/3||0,locks:items.get(selected)?.geometry.userData.hairDetail.locks||0,detailTriangles:items.get(selected)?.geometry.userData.hairDetail.detailTriangles||0,sourceFit:items.get(selected)?.geometry.userData.hairDetail.sourceFit||null,layer:items.get(selected)?.geometry.userData.hairDetail.layer||null,attachment:"head",method:"source-fitted-strand-layers-v4"})};
}
