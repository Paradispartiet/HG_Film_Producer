import * as THREE from "three";
import {HAIR_STYLES,hairStyle,hairColor,scalpFit,sourceScalp,sculptedHair,HAIR_EDGE} from "./filmwork-actor-hair-data.mjs";
export function prepareCandidateHair(mesh,indices){
 const p=mesh.geometry.getAttribute("position"),fit=scalpFit({count:p.count,position:(i,k)=>p.getComponent(i,k)});
 const scalp=sourceScalp({count:p.count,position:(i,k)=>p.getComponent(i,k),indices},fit);
 const index=mesh.skeleton.bones.findIndex(b=>b.name==="head");
 if(index<0)throw Error("Missing hair attachment bone");
 const head=mesh.skeleton.bones[index],toBone=mesh.skeleton.boneInverses[index].clone().multiply(mesh.bindMatrix);
 const material=new THREE.MeshPhysicalMaterial({roughness:.69,specularIntensity:.48,metalness:0,vertexColors:true,side:THREE.DoubleSide});
 // Stable object-space coverage, without transparent-mesh sorting.
 const applyHairline=shader=>{
  shader.vertexShader="attribute float fwHairCoverage; varying float fwHairOpacity; varying vec3 fwHairPoint;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nfwHairOpacity=fwHairCoverage; fwHairPoint=position;");
  shader.fragmentShader="varying float fwHairOpacity; varying vec3 fwHairPoint;\n"+shader.fragmentShader.replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
   float coverage=smoothstep(${HAIR_EDGE.low.toFixed(2)},${HAIR_EDGE.high.toFixed(2)},fwHairOpacity);
   if(coverage<0.999){
    vec3 cell=floor(fwHairPoint*1800.0);
    float grain=fract(sin(dot(cell,vec3(12.9898,78.233,37.719)))*43758.5453);
    if(coverage<=0.0||grain>coverage)discard;
   }
  `);
 };
 material.onBeforeCompile=shader=>{
  applyHairline(shader);
  shader.vertexShader="attribute float fwHairFinish; varying float fwHairRoughnessDelta;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nfwHairRoughnessDelta=fwHairFinish;");
  shader.fragmentShader="varying float fwHairRoughnessDelta;\n"+shader.fragmentShader.replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+fwHairRoughnessDelta,0.42,0.96);");
 };
 material.customProgramCacheKey=()=>"filmwork-feathered-hairline-finish-v3";
 const depth=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide});depth.onBeforeCompile=applyHairline;depth.customProgramCacheKey=()=>"filmwork-feathered-hairline-depth-v2";
 const distance=new THREE.MeshDistanceMaterial({side:THREE.DoubleSide});distance.onBeforeCompile=applyHairline;distance.customProgramCacheKey=()=>"filmwork-feathered-hairline-distance-v2";
 const items=new Map();
 for(const style of HAIR_STYLES){const data=sculptedHair(fit,style.id,scalp);if(!data)continue;const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(data.positions,3));g.setAttribute("color",new THREE.Float32BufferAttribute(data.colors,3));g.setAttribute("fwHairCoverage",new THREE.BufferAttribute(data.opacity,1));const finish=new Float32Array(data.positions.length/3);for(let i=0;i<finish.length;i++)finish[i]=i<1281?.09:i<data.layer.rootVertices?-.045:i<data.silhouette.rootVertices?-.12:-.065;g.setAttribute("fwHairFinish",new THREE.BufferAttribute(finish,1));g.setIndex(data.indices);g.userData.hairDetail={locks:data.locks,capTriangles:data.capTriangles,detailTriangles:data.detailTriangles,sourceFit:data.sourceFit,layer:data.layer,hairline:data.hairline,silhouette:data.silhouette};g.applyMatrix4(toBone);g.computeVertexNormals();g.computeBoundingSphere();const cap=new THREE.Mesh(g,material);cap.name="FilmWork.hair."+style.id;cap.visible=false;cap.customDepthMaterial=depth;cap.customDistanceMaterial=distance;cap.castShadow=true;cap.receiveShadow=true;head.add(cap);items.set(style.id,cap);}
 let selected="none",palette="brown";
 return {set(style,color){selected=hairStyle(style).id;palette=hairColor(color).id;material.color.setHex(hairColor(palette).hex);material.roughness=selected==='buzz'?.83:selected==='curly'?.76:.69;for(const [id,cap] of items)cap.visible=id===selected;},info:()=>({style:selected,color:palette,triangles:items.get(selected)?.geometry.index.count/3||0,locks:items.get(selected)?.geometry.userData.hairDetail.locks||0,detailTriangles:items.get(selected)?.geometry.userData.hairDetail.detailTriangles||0,sourceFit:items.get(selected)?.geometry.userData.hairDetail.sourceFit||null,layer:items.get(selected)?.geometry.userData.hairDetail.layer||null,hairline:items.get(selected)?.geometry.userData.hairDetail.hairline||null,silhouette:items.get(selected)?.geometry.userData.hairDetail.silhouette||null,edgeResponse:HAIR_EDGE,lightResponse:{specularIntensity:material.specularIntensity,capRoughnessDelta:.09,strandRoughnessDelta:-.12},attachment:"head",method:"source-fitted-sculpted-crown-v6"})};
}
