import fs from "node:fs";
import assert from "node:assert/strict";
import {readGlbJson} from "../public/filmwork-actor-assets.mjs";
import {transferredMouth,MOUTH_DELTAS} from "../public/filmwork-actor-mouth-transfer-data.mjs";
function load(id){
 const root=new URL("../public/actors/"+id+"/",import.meta.url),m=JSON.parse(fs.readFileSync(new URL("manifest.json",root))),bytes=Buffer.concat(m.parts.map(p=>fs.readFileSync(new URL(p.file,root)))),j=readGlbJson(bytes),bin=28+bytes.readUInt32LE(12),p=j.meshes[0].primitives[0];
 function get(index){const a=j.accessors[index],v=j.bufferViews[a.bufferView],o=bin+(v.byteOffset||0)+(a.byteOffset||0),n={VEC2:2,VEC3:3,SCALAR:1}[a.type];return {count:a.count,get:(i,k)=>bytes.readFloatLE(o+i*(v.byteStride||n*4)+4*k)};}
 return {p,get};
}
const a=load("actor-02"),b=load("actor-03"),uvA=a.get(a.p.attributes.TEXCOORD_0),uvB=b.get(b.p.attributes.TEXCOORD_0);
assert.equal(uvA.count,21833);assert.equal(uvB.count,21833);for(let i=0;i<uvA.count;i++)for(let k=0;k<2;k++)assert.equal(uvA.get(i,k),uvB.get(i,k));
const morph=transferredMouth(21833),p=a.get(a.p.targets[0].POSITION),n=a.get(a.p.targets[0].NORMAL);let active=0,max=0;
for(let i=0;i<21833;i++){let d=0;for(let k=0;k<3;k++){assert(Math.abs(morph.position[i*3+k]-p.get(i,k))<.000002);assert(Math.abs(morph.normal[i*3+k]-n.get(i,k))<.00002);d+=morph.position[i*3+k]**2;}if(d>1e-12)active++;max=Math.max(max,Math.sqrt(d));}
assert.equal(active,42);assert(max<.006);assert.equal(MOUTH_DELTAS.length,104);assert.throws(()=>transferredMouth(10));
console.log("PASS 21833 exact UV correspondences, transferred mouth position and normal deltas");
