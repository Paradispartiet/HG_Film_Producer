// RC24.1: source-specific lip rims, traced on the raw UV boundary of the
// two verified CC0 candidate bodies. The welded body is closed: these
// are exterior-to-mouth-interior UV seams, not holes in the mesh.
export const LIP_RIMS=Object.freeze({
 upper:Object.freeze([531,529,4060,533,525,527,543,5822,541,539,556,554,552,7904,7906,7892,7894,12957,7896,7880,7878,7886,11293,7882,7884]),
 lower:Object.freeze([531,4037,535,537,549,547,545,558,7898,7900,7902,7890,7888,11270,7884])
});
const edgeKey=(a,b)=>a<b?a+","+b:b+","+a;
const posKey=p=>p.map(v=>Math.round(v*1e5)).join(",");
const sample=(rim,x)=>{
 if(x<=rim[0].p[0])return {a:rim[0].i,b:rim[0].i,t:0,p:rim[0].p.slice()};
 for(let i=1;i<rim.length;i++){
  const a=rim[i-1],b=rim[i];
  if(x>b.p[0])continue;
  const t=(x-a.p[0])/(b.p[0]-a.p[0]);
  return {a:a.i,b:b.i,t,p:a.p.map((v,k)=>v+(b.p[k]-v)*t)};
 }
 const a=rim.at(-1);return {a:a.i,b:a.i,t:0,p:a.p.slice()};
};
export function lipRimMap({count,position,uv,indices}){
 if(count!==21833||indices.length%3||typeof position!=="function"||typeof uv!=="function")throw Error("Unverified lip rim topology");
 const edges=new Map(),groups=new Map(),points=new Map();
 for(let i=0;i<=14516;i++){
  const p=[0,1,2].map(k=>position(i,k));
  if(!p.every(Number.isFinite))throw Error("Invalid body position");
  const key=posKey(p);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(i);
 }
 for(let j=0;j<indices.length;j+=3){
  const t=[indices[j],indices[j+1],indices[j+2]];
  if(t.some(i=>i<0||i>14516))continue;
  for(let k=0;k<3;k++){const key=edgeKey(t[k],t[(k+1)%3]);edges.set(key,(edges.get(key)||0)+1);}
 }
 const rims={};
 for(const [name,ids] of Object.entries(LIP_RIMS)){
  rims[name]=ids.map((i,j)=>{
   if(j&&edges.get(edgeKey(ids[j-1],i))!==1)throw Error("Lip rim is not the verified raw UV boundary");
   const p=[0,1,2].map(k=>position(i,k)),q=[uv(i,0),uv(i,1)];
   if(!q.every(Number.isFinite)||q[0]<.90||q[0]>.92||q[1]<.49||q[1]>.55)throw Error("Unexpected lip UV");
   if(j&&p[0]<=position(ids[j-1],0))throw Error("Lip rim must be ordered left to right");
   const aliases=groups.get(posKey(p));if(!aliases?.includes(i)||aliases.length<2)throw Error("Missing welded lip counterpart");
   const entry={i,p,uv:q,aliases};points.set(i,entry);return entry;
  });
 }
 const xs=[...new Set([...rims.upper,...rims.lower].map(v=>v.p[0]))].sort((a,b)=>a-b);
 const pairs=xs.map(x=>{
  const upper=sample(rims.upper,x),lower=sample(rims.lower,x);
  return {x,upper,lower,verticalGap:upper.p[1]-lower.p[1],depthGap:upper.p[2]-lower.p[2],distance:Math.hypot(...upper.p.map((v,k)=>v-lower.p[k]))};
 });
 const center=pairs.reduce((a,b)=>Math.abs(a.x)<Math.abs(b.x)?a:b);
 return {method:"verified-source-uv-rims-v1",rims,pairs,center,width:xs.at(-1)-xs[0],uniqueVertices:points.size,
  maxDistance:Math.max(...pairs.map(p=>p.distance)),maxVerticalGap:Math.max(...pairs.map(p=>p.verticalGap)),minVerticalGap:Math.min(...pairs.map(p=>p.verticalGap))};
}
