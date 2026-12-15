import fs from "node:fs";
import crypto from "node:crypto";
import assert from "node:assert/strict";
const root=new URL("../public/actors/",import.meta.url);
const catalog=JSON.parse(fs.readFileSync(new URL("catalog.json",root)));
const gitHash=b=>crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");
const expected={"actor-02":"82e9537f21c163b85ee52db69e4813e8badc8775","actor-03":"76fb3eb2b23de748368b5fecc0862e06a0321e2c"};
for(const id of Object.keys(expected)){
 const entry=catalog.actors.find(a=>a.id===id);assert(entry&&!entry.playable);
 const dir=new URL(id+"/",root),m=JSON.parse(fs.readFileSync(new URL("manifest.json",dir)));
 assert.equal(m.id,id);assert.equal(m.sourceBlob,expected[id]);assert.equal(m.playable,false);
 const bytes=Buffer.concat(m.parts.map((p,i)=>{assert.equal(p.file,"part-"+String(i).padStart(2,"0")+".bin");const b=fs.readFileSync(new URL(p.file,dir));assert.equal(b.length,p.bytes);assert.equal(gitHash(b),p.gitBlob);return b;}));
 assert.equal(bytes.length,m.byteLength);assert.equal(gitHash(bytes),expected[id]);
 assert.equal(bytes.readUInt32LE(0),0x46546c67);assert.equal(bytes.readUInt32LE(4),2);assert.equal(bytes.readUInt32LE(8),bytes.length);
 const g=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)).toString("utf8").trim());
 assert.equal(g.skins[0].joints.length,53);assert.equal(g.accessors[g.meshes[0].primitives[0].attributes.POSITION].count,21833);
 assert.equal(g.accessors[g.meshes[0].primitives[0].indices].count/3,36972);
 assert.deepEqual(g.meshes[0].extras?.targetNames||[],m.morphTargets);
 assert.deepEqual(g.animations.map(a=>a.name),m.animations);
 console.log("PASS",id,bytes.length,"bytes",m.morphTargets.join(","));
}
