import fs from "node:fs";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import {ACTOR_IDS,validateActorManifest,readGlbJson,describeActor,loadActorBytes,applyNativeMouth} from "../public/filmwork-actor-assets.mjs";
const base=new URL("../public/actors/",import.meta.url);
const fetcher=async url=>{const b=fs.readFileSync(url);return {ok:true,json:async()=>JSON.parse(b),arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)};};
for(const id of ACTOR_IDS){
 const {manifest,bytes,capabilities:c}=await loadActorBytes(id,{base,fetcher,subtle:crypto.webcrypto.subtle});
 assert.equal(c.joints[0],53);
 assert.equal(c.skinnedMeshes,id==="actor-01"?3:1);
 assert.equal(c.hasSeparateSuit,id==="actor-01");
 assert.equal(c.nativeMouthMorph,id==="actor-02");
 assert.deepEqual(c.animations,manifest.animations);
 if(id!=="actor-01")assert.equal(crypto.createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex"),manifest.sourceBlob);
 assert.throws(()=>validateActorManifest({...manifest,byteLength:manifest.byteLength+1},id));
 assert.throws(()=>validateActorManifest({...manifest,parts:[{...manifest.parts[0],file:"../invalid.bin"},...manifest.parts.slice(1)]},id));
 assert.throws(()=>readGlbJson(bytes.subarray(0,19)));
 console.log("PASS",id,c);
}
const mesh={morphTargetDictionary:{smile:0,mouthOpen:1},morphTargetInfluences:[.3,0]};
assert.equal(applyNativeMouth(mesh,.7),true);
assert.deepEqual(mesh.morphTargetInfluences,[.3,.7]);
applyNativeMouth(mesh,2);assert.equal(mesh.morphTargetInfluences[1],1);
applyNativeMouth(mesh,NaN);assert.equal(mesh.morphTargetInfluences[1],0);
assert.equal(applyNativeMouth({},.5),false);
await assert.rejects(()=>loadActorBytes("../bad",{base,fetcher}));
const badFetcher=async url=>{const r=await fetcher(url);if(url.pathname.endsWith("part-00.bin")){const b=new Uint8Array(await r.arrayBuffer());b[0]^=1;return {...r,arrayBuffer:async()=>b.buffer};}return r;};
await assert.rejects(()=>loadActorBytes("actor-01",{base,fetcher:badFetcher,subtle:crypto.webcrypto.subtle}),/integrity mismatch/);
console.log("PASS all actor asset loaders and native mouth controls");
