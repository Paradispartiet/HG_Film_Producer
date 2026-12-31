import * as THREE from "three";
// Depth-aware bounded blur; not a physical lens simulation.
export function createCinematicPass(renderer){
 const target=new THREE.WebGLRenderTarget(1,1,{type:renderer.extensions.has("EXT_color_buffer_float")?THREE.HalfFloatType:THREE.UnsignedByteType,depthBuffer:true,stencilBuffer:false});
 target.depthTexture=new THREE.DepthTexture(1,1,THREE.UnsignedIntType);
 const material=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:true,uniforms:{
  image:{value:target.texture},depthMap:{value:target.depthTexture},size:{value:new THREE.Vector2(1,1)},nearPlane:{value:.035},farPlane:{value:30},focus:{value:2},aperture:{value:0},grade:{value:new THREE.Vector3(1,1,1)},contrast:{value:1},saturation:{value:1}},
 vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}`,
 fragmentShader:`uniform sampler2D image,depthMap;
 uniform vec2 size;uniform float nearPlane,farPlane,focus,aperture,contrast,saturation;uniform vec3 grade;
 varying vec2 vUv;
 float depthAt(vec2 p){float z=texture2D(depthMap,p).r;return nearPlane*farPlane/(farPlane-z*(farPlane-nearPlane));}
 void main(){
 vec3 c=texture2D(image,vUv).rgb;float weight=1.0;
 if(aperture>.001){float d=depthAt(vUv);float blur=min(1.0,abs(d-focus)/max(d,.12)*1.8)*aperture*size.x*.012;
 for(int i=0;i<12;i++){float a=float(i)*2.399963;float r=sqrt((float(i)+.5)/12.0);
 vec2 uv=clamp(vUv+vec2(cos(a),sin(a))*r*blur/size,vec2(0.0),vec2(1.0));
 float sd=depthAt(uv);float w=1.0-smoothstep(.04,.35,abs(sd-d)/max(d,.12));c+=texture2D(image,uv).rgb*w;weight+=w;}}
 c=c/weight*grade;float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,saturation);vec3 linear=max(vec3(0.0),(c-vec3(.18))*contrast+vec3(.18));
 // Preserve the shadow toe; avoid crushing a dark set to black.
 c=mix(c*min(1.0,contrast),linear,smoothstep(vec3(0.0),vec3(.18),c));
 gl_FragColor=vec4(c,1.0);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
 const scene=new THREE.Scene(),camera=new THREE.Camera(),mesh=new THREE.Mesh(new THREE.PlaneGeometry(2,2),material);mesh.frustumCulled=false;scene.add(mesh);
 function draw(world,view,w,h,p){
  if(target.width!==w||target.height!==h)target.setSize(w,h);
  const u=material.uniforms;u.size.value.set(w,h);u.nearPlane.value=view.near;u.farPlane.value=view.far;u.focus.value=p.focus;u.aperture.value=p.aperture;u.grade.value.set(...p.rgb);u.contrast.value=p.contrast;u.saturation.value=p.saturation;
  renderer.setRenderTarget(target);try{renderer.render(world,view);}finally{renderer.setRenderTarget(null);}renderer.render(scene,camera);
 }
 return {draw,dispose(){target.dispose();mesh.geometry.dispose();material.dispose();}};
}
