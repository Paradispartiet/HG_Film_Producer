import * as THREE from "three";
import {EYE_COLORS,eyeColorFor} from "./filmwork-actor-eye-data.mjs";
// Color the existing skinned eyeball surfaces in bind-space. No extra sphere or eye rig.
export function createEyeMaterial(id,centers){
 const center=centers[0].center,origin=new THREE.Vector3(Math.abs(center[0]),center[1],center[2]);
 let palette=eyeColorFor(id);const iris=new THREE.Color(EYE_COLORS[palette]);
 const material=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.27,metalness:0,side:THREE.FrontSide});
 material.name="FilmWork.eyes";
 material.onBeforeCompile=shader=>{
  shader.uniforms.fwEyeCenter={value:origin};shader.uniforms.fwIrisColor={value:iris};
  shader.vertexShader="varying vec3 fwEyePoint;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nfwEyePoint=position;");
  shader.fragmentShader="varying vec3 fwEyePoint;\nuniform vec3 fwEyeCenter;\nuniform vec3 fwIrisColor;\n"+shader.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 ep=vec3(abs(fwEyePoint.x),fwEyePoint.y,fwEyePoint.z)-fwEyeCenter;
 float r=length(ep.xy);
 vec3 sclera=mix(vec3(.86,.83,.76),vec3(.64,.45,.40),smoothstep(.010,.015,r)*.32);
 float theta=atan(ep.y,ep.x);
 float fibers=.82+.16*sin(theta*29.0+r*1900.0)+.08*sin(theta*47.0-r*2400.0);
 vec3 colored=fwIrisColor*fibers;
 colored=mix(colored,vec3(.024,.022,.019),smoothstep(.0049,.0060,r)*.85);
 colored=mix(vec3(.006,.005,.004),colored,smoothstep(.0021,.00265,r));
 float irisMask=(1.0-smoothstep(.0057,.0063,r))*smoothstep(.005,.010,ep.z);
 diffuseColor.rgb=mix(sclera,colored,irisMask);
 `);
 };
 material.customProgramCacheKey=()=>"filmwork-eye-v1";
 return {material,set(next){if(!Object.hasOwn(EYE_COLORS,next))return;palette=next;iris.setHex(EYE_COLORS[next]);},info:()=>({palette,triangles:280,method:"bind-space-iris"})};
}
