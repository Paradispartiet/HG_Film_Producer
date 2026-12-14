import * as THREE from "three";
import {skinMaterialField} from "./filmwork-actor-skin-material-data.mjs";
import {MOUTH_DELTAS} from "./filmwork-actor-mouth-transfer-data.mjs";
export function prepareSkinMaterial(mesh,indices){
 const g=mesh.geometry,p=g.getAttribute("position"),m=mesh.material;
 const field=skinMaterialField({count:p.count,position:(i,k)=>p.getComponent(i,k),indices,mouthAnchors:MOUTH_DELTAS});
 g.setAttribute("fwSkinResponse",new THREE.BufferAttribute(field.values,2));
 const oldCompile=m.onBeforeCompile,oldKey=m.customProgramCacheKey();
 m.onBeforeCompile=function(shader,renderer){
  oldCompile.call(this,shader,renderer);
  shader.vertexShader="attribute vec2 fwSkinResponse; varying vec2 fwSkinField; varying vec3 fwSkinPoint;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nfwSkinField=fwSkinResponse; fwSkinPoint=position;");
  shader.fragmentShader="varying vec2 fwSkinField; varying vec3 fwSkinPoint;\n"+shader.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec3 fwPoreCell=fwSkinPoint*1250.0;
   float fwPoreHash=fract(sin(dot(floor(fwPoreCell),vec3(13.19,57.51,91.33)))*43758.5453);
   vec3 fwPoreFoot=fwidth(fwPoreCell);
   float fwPoreFade=1.0-smoothstep(0.35,1.5,max(fwPoreFoot.x,max(fwPoreFoot.y,fwPoreFoot.z)));
   float fwPore=(fwPoreHash-0.5)*fwPoreFade*0.035;
   diffuseColor.rgb*=vec3(1.0+fwSkinField.x,1.0-fwSkinField.x*0.25,1.0-fwSkinField.x*0.45)*(1.0+fwPore);
  `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
   // Screen-filtered micro-roughness, not added surface geometry.
   float fwSkinMicro=(fwPoreHash-0.5)*fwPoreFade*0.09;
   roughnessFactor=clamp(mix(roughnessFactor,fwSkinField.y,0.85)+fwSkinMicro,0.58,0.92);
  `);
 };
 m.customProgramCacheKey=()=>oldKey+"|filmwork-skin-response-v2";
 m.needsUpdate=true;
 return {affected:field.affected,method:"skin-response-v2"};
}
