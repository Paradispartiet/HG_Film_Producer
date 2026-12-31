import fs from "node:fs";
import crypto from "node:crypto";
import {spawnSync} from "node:child_process";
import os from "node:os";
import path from "node:path";
const base=new URL("../public/actors/actor-01/",import.meta.url),manifest=JSON.parse(fs.readFileSync(new URL("manifest.json",base),"utf8"));
let checks=0;function ck(ok,label){if(!ok)throw Error(label);checks++}
const pieces=manifest.parts.map((p,i)=>{ck(p.file==="part-"+String(i).padStart(2,"0")+".bin","part order");const b=fs.readFileSync(new URL(p.file,base));ck(b.length===p.bytes,"part length");ck(crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex")===p.gitBlob,"Git blob integrity");return b;});
const bytes=Buffer.concat(pieces);ck(bytes.length===manifest.byteLength,"complete asset");ck(bytes.readUInt32LE(0)===0x46546c67&&bytes.readUInt32LE(4)===2&&bytes.readUInt32LE(8)===bytes.length,"GLB header");
const len=bytes.readUInt32LE(12),g=JSON.parse(bytes.subarray(20,20+len).toString("utf8")),bin=28+len;
ck(g.skins.length===1&&g.skins[0].joints.length===53,"53-joint skeleton");
ck(g.meshes.length===3&&g.nodes.filter(n=>n.skin===0).length===3,"three skinned meshes");
ck(g.images.length===5&&g.images.every(i=>i.bufferView!==undefined&&!i.uri),"five embedded textures");
ck(g.buffers.length===1&&!g.buffers[0].uri&&g.buffers[0].byteLength===bytes.length-bin,"embedded buffer");
ck(g.animations.map(a=>a.name).join(",")==="idle,glance,recoil","only authored animations");
const head=g.nodes.findIndex(n=>n.name==="head");
function accessor(i){const a=g.accessors[i],v=g.bufferViews[a.bufferView],offset=bin+(v.byteOffset||0)+(a.byteOffset||0),n=a.count*(a.type==="VEC4"?4:1);return Array.from({length:n},(_,j)=>bytes.readFloatLE(offset+4*j));}
for(const a of g.animations){ck(a.channels.length===8,"eight bone channels "+a.name);ck(a.channels.some(c=>c.target.node===head),"head channel "+a.name);
 for(const c of a.channels){const s=a.samplers[c.sampler],times=accessor(s.input),v=accessor(s.output);ck(times[0]===0&&times.at(-1)===6&&times.every((x,i)=>i===0||x>times[i-1]),"six-second ordered times");
  ck(v.length===times.length*4,"quaternion count");
  for(let i=0;i<v.length;i+=4)ck(Math.abs(Math.hypot(...v.slice(i,i+4))-1)<.00001,"unit quaternion");}}
const poses=g.animations.map(a=>{const c=a.channels.find(c=>c.target.node===head);return JSON.stringify(accessor(a.samplers[c.sampler].output));});
ck(new Set(poses).size===3,"distinct head animation tracks");
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"filmwork-actor-"));
try{const glb=path.join(tmp,"actor.glb");fs.writeFileSync(glb,bytes);const run=spawnSync(process.execPath,[new URL("./verify_film_actor_asset.mjs",import.meta.url).pathname,glb,new URL("manifest.json",base).pathname],{encoding:"utf8"});console.log(run.stdout);ck(run.status===0,"actor preflight");}finally{fs.rmSync(tmp,{recursive:true,force:true});}
console.log("PASS",checks,"actual actor binary and skeletal animation assertions");
