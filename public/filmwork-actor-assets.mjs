// Shared asset validation for the playable actor and the two review candidates.
export const ACTOR_IDS=Object.freeze(["actor-01","actor-02","actor-03"]);
const MAX_BYTES=8*1024*1024;
export function validateActorManifest(m,id){
 if(!ACTOR_IDS.includes(id)||!m||m.id!==id||m.version!==1||!Number.isSafeInteger(m.byteLength)||m.byteLength<20||m.byteLength>MAX_BYTES||!Array.isArray(m.parts)||m.parts.length<1||m.parts.length>32)throw Error("Invalid actor manifest");
 let total=0;
 for(const [i,p] of m.parts.entries()){
  if(!p||p.file!=="part-"+String(i).padStart(2,"0")+".bin"||!Number.isSafeInteger(p.bytes)||p.bytes<1||p.bytes>MAX_BYTES||!/^[a-f0-9]{40}$/.test(p.gitBlob))throw Error("Invalid actor asset part");
  total+=p.bytes;
 }
 if(total!==m.byteLength)throw Error("Actor manifest length mismatch");
 if(!Array.isArray(m.animations)||!m.animations.includes("idle"))throw Error("Missing idle animation");
 return m;
}
export function readGlbJson(bytes){
 if(!(bytes instanceof Uint8Array)||bytes.length<20)throw Error("Invalid GLB length");
 const h=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
 if(h.getUint32(0,true)!==0x46546c67||h.getUint32(4,true)!==2||h.getUint32(8,true)!==bytes.length)throw Error("Invalid GLB");
 const size=h.getUint32(12,true);
 if(!size||size%4||20+size>bytes.length||h.getUint32(16,true)!==0x4e4f534a)throw Error("Invalid GLB JSON chunk");
 return JSON.parse(new TextDecoder().decode(bytes.subarray(20,20+size)));
}
export function describeActor(g){
 const meshNodes=(g.nodes||[]).filter(n=>n.mesh!==undefined&&n.skin!==undefined);
 const joints=(g.skins||[]).map(s=>s.joints.length);
 const materials=(g.materials||[]).map(m=>m.name||"");
 const morphs=(g.meshes||[]).flatMap(m=>m.extras?.targetNames||[]);
 return {skinnedMeshes:meshNodes.length,joints,materials,morphs,animations:(g.animations||[]).map(a=>a.name),hasSeparateSuit:materials.includes("Human.male_casualsuit01"),nativeMouthMorph:morphs.includes("mouthOpen")};
}
export async function loadActorBytes(id,{base=new URL("./actors/",import.meta.url),fetcher=globalThis.fetch,subtle=globalThis.crypto?.subtle}={}){
 if(!ACTOR_IDS.includes(id))throw Error("Unknown actor");
 const root=new URL(id+"/",base);
 async function checked(url){const r=await fetcher(url,{credentials:"same-origin"});if(!r.ok)throw Error("Actor asset HTTP "+r.status);return r;}
 const manifest=validateActorManifest(await (await checked(new URL("manifest.json",root))).json(),id);
 const bytes=new Uint8Array(manifest.byteLength);
 // Bound concurrent downloads, retaining manifest order.
 for(let start=0,offset=0;start<manifest.parts.length;start+=4){
  const pieces=await Promise.all(manifest.parts.slice(start,start+4).map(async p=>{
   const b=new Uint8Array(await (await checked(new URL(p.file,root))).arrayBuffer());
   if(b.length!==p.bytes)throw Error("Actor asset part length mismatch");
   if(subtle){
    const head=new TextEncoder().encode("blob "+b.length+"\0"),data=new Uint8Array(head.length+b.length);
    data.set(head);data.set(b,head.length);
    const hash=Array.from(new Uint8Array(await subtle.digest("SHA-1",data)),n=>n.toString(16).padStart(2,"0")).join("");
    if(hash!==p.gitBlob)throw Error("Actor asset integrity mismatch");
   }
   return b;
  }));
  for(const p of pieces){bytes.set(p,offset);offset+=p.length;}
 }
 const capabilities=describeActor(readGlbJson(bytes));
 if(capabilities.skinnedMeshes!==manifest.meshes||capabilities.joints.length!==1||capabilities.joints[0]!==manifest.joints||manifest.animations.some(n=>!capabilities.animations.includes(n)))throw Error("Actor capabilities do not match manifest");
 return {manifest,bytes,root,capabilities};
}
// Native mouth morphs are driven by name, never by assumed target index.
export function applyNativeMouth(mesh,amount){
 const i=mesh?.morphTargetDictionary?.mouthOpen,weights=mesh?.morphTargetInfluences;
 if(!Number.isInteger(i)||i<0||!weights||i>=weights.length)return false;
 weights[i]=Number.isFinite(amount)?Math.max(0,Math.min(1,amount)):0;
 return true;
}
