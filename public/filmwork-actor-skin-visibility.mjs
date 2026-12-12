// GLTF source uses BLEND even for the skin. Transparent triangle sorting
// does not establish per-pixel visibility within a single skinned mesh.
// Keep texture alpha cutouts, but allow the depth buffer to resolve surfaces.
export function skinVisibility(material){
 if(!material||!material.map||material.name!=="Human.body")throw Error("Unexpected candidate skin material");
 const original={transparent:material.transparent,depthWrite:material.depthWrite,depthTest:material.depthTest,alphaTest:material.alphaTest};
 let mode=null;
 function set(next="depth"){
  if(!["depth","source"].includes(next))throw Error("Unknown skin visibility mode");
  if(next===mode)return;
  Object.assign(material,next==="source"?original:{transparent:false,depthWrite:true,depthTest:true,alphaTest:.5});
  material.needsUpdate=true;mode=next;
 }
 set();
 return {set,info:()=>({mode,transparent:material.transparent,depthWrite:material.depthWrite,depthTest:material.depthTest,alphaTest:material.alphaTest})};
}
