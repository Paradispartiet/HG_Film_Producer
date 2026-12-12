import fs from "node:fs";
import assert from "node:assert/strict";
import {partitionSurface,FABRICS,fabricFor} from "../public/filmwork-actor-wardrobe-data.mjs";
import {readGlbJson} from "../public/filmwork-actor-assets.mjs";
assert.equal(FABRICS.length,5);assert.equal(fabricFor("invalid").id,"charcoal");
for(const id of ["actor-02","actor-03"]){
 const root=new URL("../public/actors/"+id+"/",import.meta.url),m=JSON.parse(fs.readFileSync(new URL("manifest.json",root)));
 const bytes=Buffer.concat(m.parts.map(p=>fs.readFileSync(new URL(p.file,root)))),g=readGlbJson(bytes),bin=28+bytes.readUInt32LE(12);
 const p=g.meshes[0].primitives[0],head=g.skins[0].joints.findIndex(i=>g.nodes[i].name==="head");
 function accessor(i){const a=g.accessors[i],v=g.bufferViews[a.bufferView],o=bin+(v.byteOffset||0)+(a.byteOffset||0),n={SCALAR:1,VEC3:3,VEC4:4}[a.type],size={5121:1,5123:2,5126:4}[a.componentType];return {count:a.count,get:(i,k=0)=>{const at=o+i*(v.byteStride||n*size)+k*size;return a.componentType===5121?bytes.readUInt8(at):a.componentType===5123?bytes.readUInt16LE(at):bytes.readFloatLE(at);}};}
 const pos=accessor(p.attributes.POSITION),j=accessor(p.attributes.JOINTS_0),w=accessor(p.attributes.WEIGHTS_0),idx=accessor(p.indices);
 const result=partitionSurface({vertexCount:pos.count,indexCount:idx.count,positionY:i=>pos.get(i,1),indexAt:i=>idx.get(i),headWeight:i=>{let n=0;for(let k=0;k<4;k++)if(j.get(i,k)===head)n+=w.get(i,k);return n;}});
 assert.equal(result.counts.reduce((a,b)=>a+b),m.triangles);
 const before=[],after=[];for(let i=0;i<idx.count;i+=3)before.push([idx.get(i),idx.get(i+1),idx.get(i+2)].join(","));
 for(const group of result.groups)for(let i=0;i<group.length;i+=3)after.push(group.slice(i,i+3).join(","));
 assert.deepEqual(after.sort(),before.sort());assert(result.counts[0]<m.triangles*.5);
 console.log("PASS",id,"skin/top/trousers/shoes",result.counts);
}
