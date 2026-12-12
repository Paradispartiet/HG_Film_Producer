import fs from "node:fs";
// GLB preflight, not a renderer or a full glTF validator.
function inspectActor(bytes,provenance){
 const issues=[],check=(ok,msg)=>{if(!ok)issues.push(msg)};
 if(bytes.length<20)return {ok:false,issues:["Truncated GLB"]};
 const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),n=v.getUint32(12,true);
 check(bytes.length<=8*1024*1024,"Over 8 MiB pilot budget");
 check(v.getUint32(0,true)===0x46546c67&&v.getUint32(4,true)===2&&v.getUint32(8,true)===bytes.length,"Invalid GLB 2 header");
 if(n%4||n>bytes.length-20||v.getUint32(16,true)!==0x4e4f534a)return {ok:false,issues:[...issues,"Invalid JSON chunk"]};
 let g;try{g=JSON.parse(new TextDecoder().decode(bytes.subarray(20,20+n)).trim())}catch{return {ok:false,issues:[...issues,"Invalid JSON"]}}
 if(!g||typeof g!=="object")return {ok:false,issues:["Invalid glTF document"]};
 const arr=k=>Array.isArray(g[k])?g[k]:[],ref=(list,i)=>Number.isInteger(i)&&i>=0&&i<list.length;
 const nodes=arr("nodes"),meshes=arr("meshes"),skins=arr("skins"),accessors=arr("accessors"),views=arr("bufferViews"),materials=arr("materials"),textures=arr("textures"),images=arr("images"),buffers=arr("buffers"),animations=arr("animations");
 const offset=20+n,bin=bytes.length>=offset+8&&v.getUint32(offset+4,true)===0x004e4942?v.getUint32(offset,true):0;
 check(g.asset?.version==="2.0","Require glTF 2");
 check(bin>0&&offset+8+bin===bytes.length&&buffers.length===1&&!buffers[0]?.uri&&buffers[0]?.byteLength<=bin,"Require embedded binary buffer");
 check(views.every(b=>b?.buffer===0&&Number.isInteger(b.byteLength)&&b.byteLength>0&&(b.byteOffset??0)>=0&&(b.byteOffset??0)+b.byteLength<=buffers[0]?.byteLength),"Invalid buffer view");
 check(accessors.every(a=>ref(views,a?.bufferView)&&Number.isInteger(a.count)&&a.count>0),"Invalid accessor");
 check(nodes.some(x=>ref(meshes,x?.mesh)&&ref(skins,x?.skin)),"No skinned mesh");
 check(skins.some(s=>Array.isArray(s?.joints)&&s.joints.length>=15&&s.joints.every(j=>ref(nodes,j))&&new Set(s.joints).size===s.joints.length),"No suitable skeleton");
 check(meshes.some(m=>m?.primitives?.some(p=>["POSITION","NORMAL","TEXCOORD_0","JOINTS_0","WEIGHTS_0"].every(k=>ref(accessors,p?.attributes?.[k]))&&ref(materials,p.material))),"No textured skinned primitive");
 check(images.length>0&&images.every(i=>i&&!i.uri&&ref(views,i.bufferView)&&["image/png","image/jpeg"].includes(i.mimeType)),"Require embedded images");
 check(textures.length>0&&textures.every(t=>ref(images,t?.source))&&materials.some(m=>ref(textures,m?.pbrMetallicRoughness?.baseColorTexture?.index)),"No valid base-color texture");
 for(const name of ["idle","glance","recoil"]){const a=animations.find(a=>a?.name===name);check(a&&Array.isArray(a.channels)&&Array.isArray(a.samplers)&&a.channels.some(c=>ref(nodes,c?.target?.node)&&ref(a.samplers,c?.sampler)&&["rotation","translation","weights"].includes(c.target.path))&&a.samplers.every(s=>ref(accessors,s?.input)&&ref(accessors,s?.output)),"Missing or invalid animation: "+name)}
 check(provenance?.license==="CC0-1.0"&&typeof provenance.source==="string"&&provenance.source.startsWith("https://")&&typeof provenance.origin==="string"&&provenance.origin.trim(),"Missing CC0 provenance");
 return {ok:issues.length===0,issues,bytes:bytes.length,meshes:meshes.length,skins:skins.length,animations:animations.map(a=>a?.name)};
}
function selfTest(){
 function fixture(g){const json=JSON.stringify(g),n=(json.length+3)&~3,b=new Uint8Array(20+n+8+64),v=new DataView(b.buffer);[0x46546c67,2,b.length,n,0x4e4f534a].forEach((x,i)=>v.setUint32(i*4,x,true));b.fill(32,20,20+n);b.set(Array.from(json,c=>c.charCodeAt(0)),20);v.setUint32(20+n,64,true);v.setUint32(24+n,0x004e4942,true);return b;}
 const g={asset:{version:"2.0"},buffers:[{byteLength:64}],bufferViews:[{buffer:0,byteLength:64}],accessors:[{bufferView:0,count:3}],nodes:[{mesh:0,skin:0},...Array.from({length:15},()=>({}))],skins:[{joints:Array.from({length:15},(_,i)=>i+1)}],meshes:[{primitives:[{attributes:{POSITION:0,NORMAL:0,TEXCOORD_0:0,JOINTS_0:0,WEIGHTS_0:0},material:0}]}],images:[{bufferView:0,mimeType:"image/png"}],textures:[{source:0}],materials:[{pbrMetallicRoughness:{baseColorTexture:{index:0}}}],animations:["idle","glance","recoil"].map(name=>({name,samplers:[{input:0,output:0}],channels:[{sampler:0,target:{node:1,path:"rotation"}}]}))};
 const p={license:"CC0-1.0",source:"https://example.invalid/fixture",origin:"Synthetic metadata only"};let checks=0;
 function ck(ok){if(!ok)throw Error("actor preflight regression "+checks);checks++}
 ck(inspectActor(fixture(g),p).ok);
 for(const mutate of [d=>{d.skins=[]},d=>{d.animations.pop()},d=>{d.images[0].uri="remote.png"},d=>{d.nodes[0].skin=99},d=>{d.skins[0].joints[0]=999},d=>{d.textures[0].source=42},d=>{delete d.materials[0].pbrMetallicRoughness.baseColorTexture},d=>{d.accessors[0].bufferView=9},d=>{d.bufferViews[0].byteLength=999},d=>{d.animations[0].channels[0].sampler=99},d=>{d.buffers[0].uri="remote.bin"},d=>{delete d.meshes[0].primitives[0].attributes.WEIGHTS_0}]){const bad=JSON.parse(JSON.stringify(g));mutate(bad);ck(!inspectActor(fixture(bad),p).ok)}
 for(const bad of [null,{}, {...p,license:"unknown"},{...p,source:""},{...p,origin:""}])ck(!inspectActor(fixture(g),bad).ok);
 const bad=fixture(g);bad[0]=0;ck(!inspectActor(bad,p).ok);ck(!inspectActor(new Uint8Array(8),p).ok);return checks;
}

if(process.argv[2]==="--self-test"){console.log("PASS",selfTest(),"actor asset preflight checks");}else if(process.argv.length===4){const result=inspectActor(fs.readFileSync(process.argv[2]),JSON.parse(fs.readFileSync(process.argv[3],"utf8")));console.log(JSON.stringify(result,null,2));if(!result.ok)process.exitCode=1;}else{console.error("Usage: node scripts/verify_film_actor_asset.mjs <actor.glb> <provenance.json> OR --self-test");process.exitCode=1;}
