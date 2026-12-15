import * as THREE from "three";
import {BEARD_STYLES,beardStyle,beardRegions,beardMesh,beardDetail,stubbleMask,STUBBLE_LOOK} from "./filmwork-actor-beard-data.mjs";
import {hairColor} from "./filmwork-actor-hair-data.mjs";
export function prepareCandidateBeard(mesh,indices){
 const source=mesh.geometry,p=source.getAttribute("position"),n=source.getAttribute("normal");
 const regions=beardRegions({count:p.count,position:(i,k)=>p.getComponent(i,k),normal:(i,k)=>n.getComponent(i,k),indices});
 const density=stubbleMask({count:p.count,position:(i,k)=>p.getComponent(i,k),normal:(i,k)=>n.getComponent(i,k),indices});
 source.setAttribute("fwStubbleDensity",new THREE.BufferAttribute(density.values,1));
 const skin=mesh.material,enabled={value:0},tint={value:new THREE.Color(hairColor("brown").hex)};
 const originalCompile=skin.onBeforeCompile,originalKey=skin.customProgramCacheKey();
 const pLook=STUBBLE_LOOK;const gl=n=>Number(n).toFixed(6);
 skin.onBeforeCompile=function(shader,renderer){
  originalCompile.call(this,shader,renderer);
  shader.uniforms.fwStubbleEnabled=enabled;
  shader.uniforms.fwStubbleTint=tint;
  shader.vertexShader="attribute float fwStubbleDensity; varying float fwBeardDensity; varying vec3 fwBeardPoint;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nfwBeardDensity=fwStubbleDensity; fwBeardPoint=position;");
  shader.fragmentShader="uniform float fwStubbleEnabled; uniform vec3 fwStubbleTint; varying float fwBeardDensity; varying vec3 fwBeardPoint;\n"+shader.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec3 fwCell=fwBeardPoint*${gl(pLook.frequency)};
   float fwGrain=fract(sin(dot(floor(fwCell),vec3(12.9898,78.233,37.719)))*43758.5453);
   vec3 fwWidth=fwidth(fwCell);
   float fwFade=smoothstep(${gl(pLook.fadeStart)},${gl(pLook.fadeEnd)},max(fwWidth.x,max(fwWidth.y,fwWidth.z)));
   vec3 fwClusterPoint=fwBeardPoint*${gl(pLook.clusterFrequency)};
   vec3 fwCWidth=fwidth(fwClusterPoint);
   float fwClusterFade=smoothstep(0.35,1.5,max(fwCWidth.x,max(fwCWidth.y,fwCWidth.z)));
   float fwCluster=fract(sin(dot(floor(fwClusterPoint),vec3(41.27,23.73,17.19)))*43758.5453);
   float fwFine=mix(smoothstep(0.38,0.78,fwGrain),${gl(pLook.average)},fwFade);
   float fwCoarse=mix(smoothstep(0.38,0.78,fwCluster),${gl(pLook.average)},fwClusterFade);
   float fwFleck=mix(fwFine,fwCoarse,${gl(pLook.clusterWeight)});
   float fwCoverage=fwStubbleEnabled*clamp(fwBeardDensity,0.0,1.0)*(${gl(pLook.base)}+${gl(pLook.grain)}*fwFleck);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*${gl(1-pLook.pigment)}+fwStubbleTint*${gl(pLook.pigment)},fwCoverage);
  `);
 };
 skin.customProgramCacheKey=()=>originalKey+"|filmwork-stubble-surface-v3";
 skin.needsUpdate=true;
 const material=new THREE.MeshStandardMaterial({roughness:.84,metalness:0,vertexColors:true,side:THREE.DoubleSide});
 const items=new Map(),names=Object.keys(mesh.morphTargetDictionary);
 for(const option of BEARD_STYLES){
  if(option.id==="stubble")continue;
  const d=beardMesh(regions,option.id);if(!d)continue;
  const detail=beardDetail(d);
  const g=new THREE.BufferGeometry();
  for(const key of ["position","normal","skinIndex","skinWeight"]){
   const a=source.getAttribute(key),arr=new a.array.constructor(d.vertices.length*a.itemSize);
   d.vertices.forEach((v,i)=>{for(let k=0;k<a.itemSize;k++)arr[i*a.itemSize+k]=a.array[v*a.itemSize+k];});
   if(key==="position")d.vertices.forEach((v,i)=>{const scale=detail.lengths[i];for(let k=0;k<3;k++)arr[i*3+k]+=n.getComponent(v,k)*scale;});
   g.setAttribute(key,new THREE.BufferAttribute(arr,a.itemSize,a.normalized));
  }
  const colors=[];for(const c of detail.shades)colors.push(c,c,c);
  g.setAttribute("color",new THREE.Float32BufferAttribute(colors,3));g.setIndex(d.indices);g.userData.featheredVertices=detail.boundary;
  g.morphTargetsRelative=source.morphTargetsRelative;
  for(const key of ["position","normal"])g.morphAttributes[key]=source.morphAttributes[key].map(a=>{const arr=new Float32Array(d.vertices.length*3);d.vertices.forEach((v,i)=>{for(let k=0;k<3;k++)arr[i*3+k]=a.getComponent(v,k);});const out=new THREE.BufferAttribute(arr,3);out.name=a.name;return out;});
  const beard=new THREE.SkinnedMesh(g,material);beard.name="FilmWork.beard."+option.id;beard.bind(mesh.skeleton,mesh.bindMatrix.clone());beard.frustumCulled=false;beard.visible=false;beard.castShadow=false;beard.receiveShadow=true;
  if(names.some(name=>beard.morphTargetDictionary[name]===undefined))throw Error("Beard morph mapping mismatch");
  mesh.add(beard);items.set(option.id,beard);
 }
 let selected="none",palette="brown";
 function sync(){const beard=items.get(selected);if(!beard)return;for(const name of names)beard.morphTargetInfluences[beard.morphTargetDictionary[name]]=mesh.morphTargetInfluences[mesh.morphTargetDictionary[name]];}
 return {set(style,color){selected=beardStyle(style).id;palette=hairColor(color).id;material.color.setHex(hairColor(palette).hex);tint.value.setHex(hairColor(palette).hex);enabled.value=selected==="stubble"?1:0;for(const [id,beard] of items)beard.visible=id===selected;sync();},sync,info:()=>({style:selected,color:palette,triangles:(items.get(selected)?.geometry.index.count||0)/3,morphChannels:names.length,morphNames:names.slice(),contactWeights:items.has(selected)?["geometricLipContact","geometricSmileContact"].map(name=>{const b=items.get(selected),i=b.morphTargetDictionary[name];return Number.isInteger(i)?b.morphTargetInfluences[i]:null;}):null,featheredVertices:items.get(selected)?.geometry.userData.featheredVertices||0,surfaceVertices:selected==="stubble"?density.affected:0,method:selected==="stubble"?"skin-attached-stubble-v3":"skinned-facial-hair-v1"})};
}
