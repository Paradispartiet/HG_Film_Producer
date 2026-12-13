import fs from "node:fs";
import assert from "node:assert/strict";
import {readGlbJson} from "../public/filmwork-actor-assets.mjs";
import {auditActorGeometry} from "../public/filmwork-actor-geometry-audit.mjs";
for(const id of ["actor-02","actor-03"]){
 const root=new URL("../public/actors/"+id+"/",import.meta.url),m=JSON.parse(fs.readFileSync(new URL("manifest.json",root)));
 const bytes=Buffer.concat(m.parts.map(p=>fs.readFileSync(new URL(p.file,root)))),g=readGlbJson(bytes),bin=28+bytes.readUInt32LE(12),p=g.meshes[0].primitives[0];
 function read(i){const a=g.accessors[i],v=g.bufferViews[a.bufferView],off=bin+(v.byteOffset||0)+(a.byteOffset||0),dim={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[a.type],size={5121:1,5123:2,5125:4,5126:4}[a.componentType],method={5121:"readUInt8",5123:"readUInt16LE",5125:"readUInt32LE",5126:"readFloatLE"}[a.componentType];return (i,k=0)=>bytes[method](off+i*(v.byteStride||dim*size)+k*size);}
 const a=p.attributes,report=auditActorGeometry({vertices:m.vertices,indices:g.accessors[p.indices].count,jointCount:m.joints,headJoint:g.skins[0].joints.findIndex(i=>g.nodes[i].name==="head"),position:read(a.POSITION),normal:read(a.NORMAL),weight:read(a.WEIGHTS_0),joint:read(a.JOINTS_0),index:read(p.indices)});
 assert.equal(report.triangles,m.triangles);
 for(const key of ["invalidNormals","invalidWeights","invalidJoints","degenerate","duplicate","flippedHeadTriangles","longHeadTriangles"])assert.equal(report[key],0,id+" "+key);
 assert.equal(report.headTriangles,id==="actor-02"?9063:9075);
 console.log("PASS geometry audit",id,JSON.stringify(report));
}
