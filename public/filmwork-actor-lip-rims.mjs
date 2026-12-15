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
export function lipContactGeometry({count,position,retained,map,radius=.006,power=2,smile=0}){
 if(count!==21833||!retained||map?.method!=="verified-source-uv-rims-v1")throw Error("Unverified lip contact input");
 if(!Number.isFinite(radius)||radius<.002||radius>.02||![1,2].includes(power)||!Number.isFinite(smile)||smile<0||smile>1)throw Error("Invalid lip contact profile");
 const values=new Float32Array(count*3),anchors=new Map(),seeds=[];
 for(const rim of Object.values(map.rims))for(const point of rim){
  const x=point.p[0],u=sample(map.rims.upper,x).p,l=sample(map.rims.lower,x).p;
  const t=(x-map.rims.upper[0].p[0])/map.width;
  // Optional shared smile arc: up to 1.5 mm at the commissures, zero at the center.
  const delta=[0,(u[1]+l[1])/2-point.p[1]+.0015*smile*(2*t-1)**2,(u[2]+l[2])/2-point.p[2]];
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
    const r=Math.hypot(...p.map((v,k)=>v-seed.p[k]));if(r>=radius)continue;
    nearest=Math.min(nearest,r);const w=smooth(1-r/radius)/Math.max(power===2?r*r:r,power===2?1e-10:1e-12);
    total+=w;for(let k=1;k<3;k++)d[k]+=seed.delta[k]*w;
   }
   if(!total)continue;
   delta=d.map(v=>v/total*smooth(1-nearest/radius));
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
 const input={count,position,retained,map,indices};return guardContactCandidate(input,lipContactGeometry(input));
}
function guardContactCandidate({count,position,map,indices},candidate,{minCosLimit=.05,minAreaLimit=.10}={}){
 const v=candidate.values;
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
   if(!Number.isFinite(cos)||cos<minCosLimit||ratio<minAreaLimit)rejected++;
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

// RC24.3: verify the actual Float32 displacement fields, including the entire
// sampled transition between two guarded shapes. No continuous collision claim.
export function lipContactTransition({count,position,indices},from,to){
 if(count!==21833||indices.length%3||from.length!==count*3||to.length!==count*3||!from.every(Number.isFinite)||!to.every(Number.isFinite))throw Error("Invalid lip transition fields");
 const cross=(a,b,c)=>{const u=b.map((x,k)=>x-a[k]),v=c.map((x,k)=>x-a[k]);return [u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];};
 const triangles=[];
 for(let j=0;j<indices.length;j+=3){
  const ids=[indices[j],indices[j+1],indices[j+2]];
  if(ids.some(i=>i<0||i>14516)||!ids.some(i=>[0,1,2].some(k=>from[i*3+k]||to[i*3+k])))continue;
  const p=ids.map(i=>[0,1,2].map(k=>position(i,k))),normal=cross(...p),area=Math.hypot(...normal);
  if(area<1e-10)continue;
  triangles.push({p,normal,area,a:ids.map(i=>Array.from(from.subarray(i*3,i*3+3))),b:ids.map(i=>Array.from(to.subarray(i*3,i*3+3)))});
 }
 let rejected=0,minCos=1,minAreaRatio=1;
 for(let j=0;j<=64;j++){
  const t=j/64;
  for(const q of triangles){
   const p=q.p.map((v,i)=>v.map((x,k)=>x+q.a[i][k]*(1-t)+q.b[i][k]*t)),n=cross(...p),a=Math.hypot(...n),ratio=a/q.area;
   const cos=a>1e-15?n.reduce((s,x,k)=>s+x*q.normal[k],0)/(a*q.area):-1;
   minCos=Math.min(minCos,cos);minAreaRatio=Math.min(minAreaRatio,ratio);
   if(!Number.isFinite(cos)||!Number.isFinite(ratio)||cos<.05||ratio<.10)rejected++;
  }
 }
 return {samples:65,checkedTriangles:triangles.length,rejected,minCos,minAreaRatio};
}
function curveLift(map,position,values){
 const at=(s,k)=>position(s.a,k)*(1-s.t)+position(s.b,k)*s.t+values[s.a*3+k]*(1-s.t)+values[s.b*3+k]*s.t;
 const cy=p=>(at(p.upper,1)+at(p.lower,1))/2;
 return (cy(map.pairs[0])+cy(map.pairs.at(-1)))/2-cy(map.center);
}
// Select a local profile on the original model, preserving all mapped UV
// aliases. The neutral and smile fields may only be paired if their actual
// sampled interpolation passes the same orientation/area guard.
export function refinedLipContact(input){
 const {count,position,map}=input,zero=new Float32Array(count*3);
 const baseline=guardedLipContact(input);
 const build=smile=>[.0025,.003,.0035,.004,.005,.006].map(radius=>{
  const profile={radius,power:1,smile},candidate=lipContactGeometry({...input,...profile});
  const guarded=guardContactCandidate(input,candidate,{minCosLimit:.06,minAreaLimit:.105});
  return {...guarded,profile,restPath:lipContactTransition(input,zero,guarded.values)};
 }).filter(g=>g.restPath.checkedTriangles>0&&g.restPath.rejected===0&&g.after.maxDistance<baseline.after.maxDistance&&g.after.meanDistance<baseline.after.meanDistance).sort((a,b)=>a.after.maxDistance-b.after.maxDistance||a.after.meanDistance-b.after.meanDistance);
 const neutralCandidates=build(0),smileCandidates=build(1);
 for(const neutral of neutralCandidates)for(const smile of smileCandidates){
  const smileLift=curveLift(map,position,smile.values)-curveLift(map,position,neutral.values);
  if(smileLift<.0008)continue;
  const transition=lipContactTransition(input,neutral.values,smile.values);
  if(transition.checkedTriangles&&transition.rejected===0)return {method:"local-contact-smile-v1",baseline:baseline.after,neutral,smile,smileLift,transition,profilesTested:12};
 }
 throw Error("No safe local contact/smile pairing");
}

// RC24.4: smoothly gate closure to strong lip press; do not close F/V.
export function lipContactMix({jaw=0,round=0,press=0,smile=0}={}){
 const cap=x=>Math.max(0,Math.min(1,Number.isFinite(x)?x:0));
 return {requested:smooth((cap(press)-.38)/.42)*(1-smooth(cap(jaw)/.25))*(1-smooth(cap(round)/.6)),smile:cap(smile)};
}
// Check additive closure on the already posed local triangle neighborhood.
export function createLipPoseGuard({count,position,indices,map,neutral,smile}){
 if(count!==21833||neutral.length!==count*3||smile.length!==count*3||indices.length%3)throw Error("Invalid contact guard");
 const used=new Set(),raw=[];
 for(let j=0;j<indices.length;j+=3){
  const t=[indices[j],indices[j+1],indices[j+2]];
  if(t.some(i=>i<0||i>14516)||!t.some(i=>[0,1,2].some(k=>neutral[i*3+k]||smile[i*3+k])))continue;
  raw.push(t);t.forEach(i=>used.add(i));
 }
 for(const p of map.pairs)for(const s of [p.upper,p.lower]){used.add(s.a);used.add(s.b);}
 const lookup=new Map([...used].map((v,i)=>[v,i*3])),rest=new Float64Array(used.size*3);
 for(const [i,o] of lookup)for(let k=0;k<3;k++)rest[o+k]=position(i,k);
 const normal=(p,a,b,c)=>{const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2],u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2];return [y*w-z*v,z*u-x*w,x*v-y*u];};
 const tris=raw.map(t=>{const [a,b,c]=t.map(i=>lookup.get(i)),n=normal(rest,a,b,c),area=Math.hypot(...n);return {a,b,c,n,area};}).filter(t=>t.area>=1e-10);
 if(!tris.length)throw Error("Empty contact triangle neighborhood");
 const samples=map.pairs.map(p=>[p.upper,p.lower].map(s=>({a:lookup.get(s.a),b:lookup.get(s.b),t:s.t}))),center=map.pairs.indexOf(map.center);
 const measure=(base,d,w)=>{
  let maxDistance=0,meanDistance=0,centerDistance=0;
  for(let i=0;i<samples.length;i++){
   const [u,l]=samples[i],at=(s,k)=>base[s.a+k]*(1-s.t)+base[s.b+k]*s.t+w*(d[s.a+k]*(1-s.t)+d[s.b+k]*s.t);
   const q=Math.hypot(at(u,0)-at(l,0),at(u,1)-at(l,1),at(u,2)-at(l,2));maxDistance=Math.max(maxDistance,q);meanDistance+=q;if(i===center)centerDistance=q;
  }
  return {maxDistance,meanDistance:meanDistance/samples.length,centerDistance};
 };
 const cos=(a,b,aa,bb)=>(a[0]*b[0]+a[1]*b[1]+a[2]*b[2])/(aa*bb);
 function evaluate({fields=[],weights=[],jaw=0,round=0,press=0,smile:smileWeight=0}={}){
  const mix=lipContactMix({jaw,round,press,smile:smileWeight}),info={method:"pose-guarded-contact-v1",requested:mix.requested,smile:mix.smile,weights:[0,0],checkedTriangles:tris.length,samples:0,limited:false,before:null,after:null,baselineUnsafe:0};
  if(mix.requested<=1e-8)return info;
  if(fields.length!==weights.length||fields.some(v=>v.length!==count*3)||weights.some(v=>!Number.isFinite(v)))throw Error("Invalid active morph fields");
  const base=rest.slice(),d=new Float64Array(rest.length);
  for(const [i,o] of lookup)for(let k=0;k<3;k++){const a=i*3+k;for(let j=0;j<fields.length;j++)if(weights[j])base[o+k]+=fields[j][a]*weights[j];d[o+k]=(neutral[a]*(1-mix.smile)+smile[a]*mix.smile)*mix.requested;}
  info.before=measure(base,d,0);info.after=info.before;
  const ts=[];
  for(const t of tris){
   const n=normal(base,t.a,t.b,t.c),area=Math.hypot(...n);
   if(area<1e-12||!Number.isFinite(area)){info.limited=true;return info;}
   const rc=cos(n,t.n,area,t.area),ra=area/t.area;
   if(rc<.05||ra<.10)info.baselineUnsafe++;
   // Existing unsafe geometry is not certified; do not make it worse.
   ts.push({...t,bn:n,ba:area,rc:Math.min(.05,rc),ra:Math.min(.10,ra)});
  }
  const posed=new Float64Array(base.length);
  const check=w=>{
   info.samples++;for(let i=0;i<base.length;i++)posed[i]=base[i]+w*d[i];
   for(const t of ts){const n=normal(posed,t.a,t.b,t.c),a=Math.hypot(...n);if(!Number.isFinite(a)||a<t.ba*.10||cos(n,t.bn,a,t.ba)<.05||a/t.area<t.ra-1e-8||cos(n,t.n,a,t.area)<t.rc-1e-8)return false;}
   return true;
  };
  let safe=0;
  for(let j=1;j<=16;j++){const w=j/16;if(check(w)){safe=w;continue;}let hi=w;for(let k=0;k<8;k++){const mid=(safe+hi)/2;if(check(mid))safe=mid;else hi=mid;}break;}
  safe=safe<1?safe*.98:safe;if(safe>0&&!check(safe))safe=0;
  const after=measure(base,d,safe);if(after.maxDistance>=info.before.maxDistance-1e-8||after.meanDistance>=info.before.meanDistance-1e-8)safe=0;
  info.weights=[safe*mix.requested*(1-mix.smile),safe*mix.requested*mix.smile];info.limited=safe<.999;info.after=measure(base,d,safe);return info;
 }
 return {evaluate,checkedTriangles:tris.length};
}


// RC25.1: topology-aware local relaxation of the lip surface. Work in
// millimeters, keep x fixed, and move welded UV counterparts together.
// Project signed triangle area towards a positive floor, rather than
// weakening the entire mouth pose because a few triangles compress.
// The small anterior roll is a geometric approximation, not an anatomical
// volume simulation or continuous collision solver.
function surfaceRelax(input,{radius,smile,projection=.16,roll=.3,anchorMobility=.15}){
 const {count,position,retained,map,indices}=input,base=lipContactGeometry({...input,radius,power:1,smile});
 const anchors=new Set(Object.values(map.rims).flat().flatMap(p=>p.aliases)),seeds=Object.values(map.rims).flat().map(p=>p.p);
 const groups=[],ids=new Map(),index=new Int32Array(count).fill(-1);
 for(let i=0;i<=14516;i++){
  if(!retained.has(i))continue;
  const p=[0,1,2].map(k=>position(i,k)),key=posKey(p);
  if(!ids.has(key)){
   ids.set(key,groups.length);
   groups.push({p:p.map(v=>v*1000),members:[],anchor:false,near:Math.min(...seeds.map(s=>Math.hypot(...p.map((v,k)=>v-s[k]))))*1000});
  }
  const j=ids.get(key);groups[j].members.push(i);groups[j].anchor||=anchors.has(i);index[i]=j;
 }
 const size=groups.length,rest=new Float64Array(size*3),target=new Float64Array(size*3),mob=new Float64Array(size);
 for(let i=0;i<size;i++){
  const g=groups[i],a=g.members[0],o=i*3;rest.set(g.p,o);
  if(g.near>radius*1000+.8&&!g.anchor)continue;
  mob[i]=g.anchor?anchorMobility:Math.max(.05,smooth(1-g.near/(radius*1000+.8)));
  for(let k=1;k<3;k++)target[o+k]=base.values[a*3+k]*1000;
  if(!g.anchor&&roll>0){
   const x=g.p[0]/(map.width*500),t=g.near/(radius*1000),front=g.p[2]/1000-map.center.upper.p[2];
   target[o+2]+=roll*Math.sin(Math.PI*Math.min(1,t))*Math.max(0,1-x*x)*smooth((front+.009)/.006);
  }
 }
 const normal=(a,b,c,p)=>{const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2],u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2];return [y*w-z*v,z*u-x*w,x*v-y*u];};
 const tris=[];
 for(let j=0;j<indices.length;j+=3){
  const t=indices.slice(j,j+3).map(v=>index[v]);
  if(t.some(v=>v<0)||new Set(t).size!==3||!t.some(v=>mob[v]))continue;
  const [a,b,c]=t.map(v=>v*3),n=normal(a,b,c,rest),area=Math.hypot(...n);
  if(area<.0001)continue;
  tris.push({a,b,c,n:n.map(v=>v/area),area});
 }
 const reverse=tris.slice().reverse(),p=rest.slice();
 for(let i=0;i<p.length;i++)p[i]+=target[i];
 for(let iter=0;iter<100;iter++){
  // Pull towards the intended surface, then finish with 25 projection-only sweeps.
  if(iter<75)for(let i=0;i<size;i++)if(mob[i])for(let k=1;k<3;k++){
   const o=i*3+k;p[o]+=(rest[o]+target[o]-p[o])*(groups[i].anchor ? .12 : .06);
  }
  for(const t of (iter%2?reverse:tris)){
   const {a,b,c,n,area}=t,nn=normal(a,b,c,p),signed=nn.reduce((s,x,k)=>s+x*n[k],0),err=projection*area-signed;
   if(err<=0)continue;
   // Gradient of the projected signed triangle area in the allowed y/z plane.
   const g=(u,v)=>[(p[u+2]-p[v+2])*n[0]-(p[u]-p[v])*n[2],(p[u]-p[v])*n[1]-(p[u+1]-p[v+1])*n[0]];
   const grad=[g(b,c),g(c,a),g(a,b)],vs=[a,b,c];
   let denom=0;
   for(let k=0;k<3;k++)denom+=mob[vs[k]/3]*(grad[k][0]**2+grad[k][1]**2);
   if(denom<1e-10)continue;
   for(let k=0;k<3;k++){const o=vs[k],w=mob[o/3]*err/denom;for(let j=0;j<2;j++)p[o+j+1]+=w*grad[k][j];}
  }
  for(let i=0;i<size;i++){
   const o=i*3;if(!mob[i])continue;
   const y=p[o+1]-rest[o+1],z=p[o+2]-rest[o+2],m=Math.hypot(y,z);
   if(m>4){p[o+1]=rest[o+1]+4*y/m;p[o+2]=rest[o+2]+4*z/m;}
  }
 }
 const values=new Float32Array(count*3);let affected=0,max=0,surface=0;
 for(let i=0;i<size;i++){
  const o=i*3,dy=(p[o+1]-rest[o+1])/1000,dz=(p[o+2]-rest[o+2])/1000,m=Math.hypot(dy,dz);
  if(m<1e-9)continue;
  for(const a of groups[i].members){values[a*3+1]=dy;values[a*3+2]=dz;affected++;if(!groups[i].anchor)surface++;}
  max=Math.max(max,m);
 }
 // Recheck original ungrouped Float32 geometry, not just projected groups.
 const guarded=guardContactCandidate(input,{values,affected,max,aliases:anchors.size},{minCosLimit:.08,minAreaLimit:.12});
 return {...guarded,surface,profile:{radius,smile,projection,roll,anchorMobility,iterations:100}};
}
export function relaxedLipContact(input){
 const {count,position,map}=input,zero=new Float32Array(count*3),baseline=refinedLipContact(input);
 const neutral=surfaceRelax(input,{radius:.004,smile:0}),smile=surfaceRelax(input,{radius:.008,smile:1});
 const smileLift=curveLift(map,position,smile.values)-curveLift(map,position,neutral.values);
 for(const [shape,old] of [[neutral,baseline.neutral],[smile,baseline.smile]]){
  shape.restPath=lipContactTransition(input,zero,shape.values);
  if(shape.weight!==1||shape.restPath.rejected||!shape.restPath.checkedTriangles||shape.after.maxDistance>=old.after.maxDistance||shape.after.meanDistance>=old.after.meanDistance||shape.after.centerDistance>1e-6)throw Error("Unsafe or ineffective relaxed lip surface");
 }
 const transition=lipContactTransition(input,neutral.values,smile.values);
 if(transition.rejected||!transition.checkedTriangles||smileLift<.0008||smileLift>.0016)throw Error("Unsafe relaxed smile transition");
 return {method:"projected-lip-surface-v1",baseline:{neutral:baseline.neutral.after,smile:baseline.smile.after},neutral,smile,smileLift,transition};
}
