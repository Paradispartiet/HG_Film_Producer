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

// RC24.2: move both mapped rims toward their shared midpoint curve.
// Preserve x ordering, weld aliases and a bounded surrounding falloff.
// This is bind-space contact geometry, not a collision solver.
const smooth=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);};
export function lipContactGeometry({count,position,retained,map}){
 if(count!==21833||!retained||map?.method!=="verified-source-uv-rims-v1")throw Error("Unverified lip contact input");
 const values=new Float32Array(count*3),anchors=new Map(),seeds=[];
 for(const rim of Object.values(map.rims))for(const point of rim){
  const x=point.p[0],u=sample(map.rims.upper,x).p,l=sample(map.rims.lower,x).p;
  const delta=[0,(u[1]+l[1])/2-point.p[1],(u[2]+l[2])/2-point.p[2]];
  if(Math.hypot(...delta)>.005)throw Error("Unexpected lip contact displacement");
  if(!anchors.has(point.i))seeds.push({p:point.p,delta});
  for(const i of point.aliases){
   if(!retained.has(i))throw Error("Missing retained lip alias");
   const old=anchors.get(i);
   if(old&&Math.hypot(...old.map((v,k)=>v-delta[k]))>1e-7)throw Error("Conflicting lip alias");
   anchors.set(i,delta);
  }
 }
 let affected=0,max=0;
 for(let i=0;i<=14516;i++){
  if(!retained.has(i))continue;
  let delta=anchors.get(i);
  if(!delta){
   const p=[0,1,2].map(k=>position(i,k));
   if(Math.abs(p[0])>map.width/2+.008||Math.abs(p[1]-map.center.upper.p[1])>.02||Math.abs(p[2]-map.center.upper.p[2])>.035)continue;
   const d=[0,0,0];let total=0,nearest=Infinity;
   for(const seed of seeds){
    const r=Math.hypot(...p.map((v,k)=>v-seed.p[k]));if(r>=.006)continue;
    nearest=Math.min(nearest,r);const w=smooth(1-r/.006)/Math.max(r*r,1e-10);
    total+=w;for(let k=1;k<3;k++)d[k]+=seed.delta[k]*w;
   }
   if(!total)continue;
   delta=d.map(v=>v/total*smooth(1-nearest/.006));
  }
  const n=Math.hypot(...delta);if(n<1e-9)continue;
  values.set(delta,i*3);affected++;max=Math.max(max,n);
 }
 return {method:"mapped-midpoint-contact-v1",values,affected,max,aliases:anchors.size};
}
export function measureLipContact(map,position,values,weight=1){
 if(!Number.isFinite(weight)||weight<0||weight>1)throw Error("Invalid contact weight");
 const posed=(s,k)=>position(s.a,k)*(1-s.t)+position(s.b,k)*s.t+
  weight*(values[s.a*3+k]*(1-s.t)+values[s.b*3+k]*s.t);
 const distances=map.pairs.map(p=>Math.hypot(...[0,1,2].map(k=>posed(p.upper,k)-posed(p.lower,k))));
 return {samples:distances.length,maxDistance:Math.max(...distances),meanDistance:distances.reduce((a,b)=>a+b,0)/distances.length,centerDistance:distances[map.pairs.indexOf(map.center)]};
}

// Reject near-degenerate or inverted affected triangles. Sample the entire
// path from rest to the candidate (not just the final state).
export function guardedLipContact({count,position,retained,map,indices}){
 const candidate=lipContactGeometry({count,position,retained,map}),v=candidate.values;
 const cross=(a,b,c)=>{const u=b.map((x,k)=>x-a[k]),w=c.map((x,k)=>x-a[k]);return [u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];};
 const triangles=[];
 for(let j=0;j<indices.length;j+=3){
  const ids=[indices[j],indices[j+1],indices[j+2]];
  if(ids.some(i=>i<0||i>14516)||!ids.some(i=>v[i*3]||v[i*3+1]||v[i*3+2]))continue;
  const p=ids.map(i=>[0,1,2].map(k=>position(i,k))),d=ids.map(i=>Array.from(v.subarray(i*3,i*3+3)));
  const normal=cross(...p),area=Math.hypot(...normal);if(area<1e-10)continue;
  triangles.push({p,d,normal,area});
 }
 if(!triangles.length)throw Error("Missing contact triangle neighborhood");
 const check=weight=>{
  let rejected=0,minCos=1,minAreaRatio=1;
  for(const t of triangles){
   const q=t.p.map((p,i)=>p.map((x,k)=>x+t.d[i][k]*weight)),n=cross(...q),a=Math.hypot(...n),ratio=a/t.area;
   const cos=a>1e-15?n.reduce((s,x,k)=>s+x*t.normal[k],0)/(a*t.area):-1;
   minCos=Math.min(minCos,cos);minAreaRatio=Math.min(minAreaRatio,ratio);
   if(!Number.isFinite(cos)||cos<.05||ratio<.10)rejected++;
  }
  return {rejected,minCos,minAreaRatio};
 };
 const unguarded=check(1);
 let weight=1,previous=0;
 for(let j=1;j<=64;j++){
  const at=j/64;if(!check(at).rejected){previous=at;continue;}
  let lo=previous,hi=at;for(let k=0;k<14;k++){const mid=(lo+hi)/2;if(check(mid).rejected)hi=mid;else lo=mid;}
  weight=lo;break;
 }
 const values=Float32Array.from(v,x=>x*weight);
 return {method:"orientation-guarded-contact-v1",values,weight,affected:candidate.affected,max:candidate.max*weight,aliases:candidate.aliases,
  checkedTriangles:triangles.length,unguarded,guarded:check(weight),before:measureLipContact(map,position,v,0),candidate:measureLipContact(map,position,v,1),after:measureLipContact(map,position,values,1)};
}
