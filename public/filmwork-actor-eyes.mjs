import * as THREE from "three";
import {EYE_COLORS,eyeColorFor} from "./filmwork-actor-eye-data.mjs";
// Color the existing skinned eyeball surfaces in bind-space. No extra sphere or eye rig.
export function createEyeMaterial(id,centers){
 const center=centers[0].center,origin=new THREE.Vector3(Math.abs(center[0]),center[1],center[2]);
 let palette=eyeColorFor(id);const iris=new THREE.Color(EYE_COLORS[palette]),gaze=new THREE.Vector2();
 const material=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.27,metalness:0,side:THREE.FrontSide});
 material.name="FilmWork.eyes";
 material.onBeforeCompile=shader=>{
  shader.uniforms.fwEyeCenter={value:origin};shader.uniforms.fwIrisColor={value:iris};shader.uniforms.fwGaze={value:gaze};
  shader.vertexShader="varying vec3 fwEyePoint;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nfwEyePoint=position;");
  shader.fragmentShader="varying vec3 fwEyePoint;\nuniform vec3 fwEyeCenter;\nuniform vec3 fwIrisColor;\nuniform vec2 fwGaze;\n"+shader.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 ep=fwEyePoint-vec3(sign(fwEyePoint.x)*fwEyeCenter.x,fwEyeCenter.y,fwEyeCenter.z);
 float cy=cos(fwGaze.x),sy=sin(fwGaze.x),cp=cos(fwGaze.y),sp=sin(fwGaze.y);
 ep=vec3(cy*ep.x-sy*ep.z,ep.y,sy*ep.x+cy*ep.z);
 ep=vec3(ep.x,cp*ep.y-sp*ep.z,sp*ep.y+cp*ep.z);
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
 material.customProgramCacheKey=()=>"filmwork-eye-v2";
 return {material,set(next){if(!Object.hasOwn(EYE_COLORS,next))return;palette=next;iris.setHex(EYE_COLORS[next]);},pose(yaw=0,pitch=0){gaze.set(Math.max(-.35,Math.min(.35,Number.isFinite(yaw)?yaw:0)),Math.max(-.25,Math.min(.25,Number.isFinite(pitch)?pitch:0)));},info:()=>({palette,triangles:280,method:"bind-space-iris",yaw:gaze.x,pitch:gaze.y})};
}
