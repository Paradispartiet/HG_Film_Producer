import fs from "node:fs";
import crypto from "node:crypto";
function buildActor(u){
 const v=new DataView(u.buffer,u.byteOffset,u.byteLength),n=v.getUint32(12,true);if(v.getUint32(0,true)!==0x46546c67||v.getUint32(4,true)!==2||v.getUint32(8,true)!==u.length)throw Error("Invalid source GLB");
 const g=JSON.parse(Array.from(u.subarray(20,20+n),x=>String.fromCharCode(x)).join("").trim());
 const keepA=Math.max(...g.meshes.flatMap(m=>m.primitives.flatMap(p=>[p.indices,...Object.values(p.attributes)])),...g.skins.map(s=>s.inverseBindMatrices))+1;
 const keepV=Math.max(...g.accessors.slice(0,keepA).map(a=>a.bufferView),...g.images.map(i=>i.bufferView))+1;
 g.accessors=g.accessors.slice(0,keepA);g.bufferViews=g.bufferViews.slice(0,keepV);g.animations=[];
 const end=Math.ceil(Math.max(...g.bufferViews.map(v=>(v.byteOffset||0)+v.byteLength))/4)*4;const data=u.subarray(28+n,28+n+end);
 const Q=[0,0,0,1],mul=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]],inv=q=>[-q[0],-q[1],-q[2],q[3]],unit=v=>{const d=Math.hypot(...v);return v.map(x=>x/d)},rot=(q,p)=>mul(mul(q,[...p,0]),inv(q)).slice(0,3),axis=(a,r)=>[...a.map(x=>x*Math.sin(r/2)),Math.cos(r/2)],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),align=(a,b)=>unit([...cross(a,b),1+dot(a,b)]);
 const parent=new Map();g.nodes.forEach((o,i)=>(o.children||[]).forEach(j=>parent.set(j,i)));const world=i=>i===undefined?Q:mul(world(parent.get(i)),g.nodes[i].rotation||Q);
 const named=Object.fromEntries(g.nodes.map((o,i)=>[o.name,i]));
 const armPose={};for(const side of ["l","r"]){const i=named["upperarm_"+side],q=world(i),d=rot(q,[0,1,0]),target=unit([Math.sign(d[0])*.13,-1,.07]);armPose[i]=align(d,target);}
 let offset=end;const parts=[data];function floats(values,type,min,max){const b=new Uint8Array(values.length*4),d=new DataView(b.buffer);values.forEach((x,i)=>d.setFloat32(i*4,x,true));let bv=g.bufferViews.length;g.bufferViews.push({buffer:0,byteOffset:offset,byteLength:b.length});parts.push(b);offset+=b.length;const ac={bufferView:bv,componentType:5126,count:values.length/(type==="VEC4"?4:1),type};if(min)ac.min=min;if(max)ac.max=max;g.accessors.push(ac);return g.accessors.length-1;}
 const times=[0,.6,1.2,1.8,2.4,3,4,5,6],ti=floats(times,"SCALAR",[0],[6]);
 const tracks=["upperarm_l","upperarm_r","lowerarm_l","lowerarm_r","spine_02","spine_03","neck_01","head"];
 function motion(name,t,bone){const phase=t/6,breath=.012*Math.sin(phase*4*Math.PI),glance=name==="glance"?Math.sin(Math.PI*Math.min(1,Math.max(0,(t-.6)/4.8)))**2:0,recoil=name==="recoil"?Math.exp(-Math.pow((t-2.1)/.63,2)):0;
 if(bone==="head")return mul(axis([0,1,0],.44*glance),axis([1,0,0],-.11*recoil));
 if(bone==="neck_01")return mul(axis([0,1,0],.14*glance),axis([1,0,0],-.06*recoil));
 if(bone==="spine_03"||bone==="spine_02")return axis([1,0,0],breath-.04*recoil);
 if(bone.startsWith("upperarm"))return mul(axis([0,0,1],(bone.endsWith("_l")?1:-1)*.035*recoil),armPose[named[bone]]);
 return axis([1,0,0],.035*recoil);}
 let checks=0;for(const name of ["idle","glance","recoil"]){const anim={name,samplers:[],channels:[]};for(const bone of tracks){const i=named[bone],pw=world(parent.get(i)),base=g.nodes[i].rotation||Q;const values=times.flatMap(t=>unit(mul(mul(mul(inv(pw),motion(name,t,bone)),pw),base)));for(let j=0;j<values.length;j+=4){if(Math.abs(Math.hypot(...values.slice(j,j+4))-1)>1e-6)throw Error("Non-unit quaternion");checks++;}const output=floats(values,"VEC4");anim.channels.push({sampler:anim.samplers.length,target:{node:i,path:"rotation"}});anim.samplers.push({input:ti,output,interpolation:"LINEAR"});}g.animations.push(anim);}
 g.buffers[0].byteLength=offset;g.asset.extras={...(g.asset.extras||{}),filmwork:"MakeHuman suited model; original motion removed; FilmWork authored skeletal clips",sourceBlob:"8782a4830087ac213f9222e0230208485f6949aa",license:"CC0-1.0"};
 const json=JSON.stringify(g),js=Uint8Array.from(json,c=>{if(c.charCodeAt(0)>127)throw Error("Non ASCII metadata");return c.charCodeAt(0)}),jl=(js.length+3)&~3;const output=new Uint8Array(28+jl+offset),dv=new DataView(output.buffer);[0x46546c67,2,output.length,jl,0x4e4f534a].forEach((x,i)=>dv.setUint32(i*4,x,true));output.fill(32,20,20+jl);output.set(js,20);dv.setUint32(20+jl,offset,true);dv.setUint32(24+jl,0x004e4942,true);let pos=28+jl;for(const p of parts){output.set(p,pos);pos+=p.length;}if(pos!==output.length||output.length>8*1024*1024)throw Error("Invalid output size");
 return {output,checks,vertices:g.meshes.reduce((s,m)=>s+g.accessors[m.primitives[0].attributes.POSITION].count,0),triangles:g.meshes.reduce((s,m)=>s+g.accessors[m.primitives[0].indices].count/3,0),joints:g.skins[0].joints.length,meshes:g.meshes.length,images:g.images.length};
}
const [input,output]=process.argv.slice(2);if(!input||!output)throw Error("Usage: node scripts/build_film_actor.mjs source.glb actor.glb");const bytes=fs.readFileSync(input);const blob=crypto.createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");if(blob!=="8782a4830087ac213f9222e0230208485f6949aa")throw Error("Unexpected upstream blob");const result=buildActor(bytes);fs.writeFileSync(output,result.output);console.log(JSON.stringify({bytes:result.output.length,checks:result.checks,joints:result.joints,triangles:result.triangles}));
