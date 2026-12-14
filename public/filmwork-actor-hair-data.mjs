// Candidate-only procedural hair caps; source meshes, skeletons and animation clips unchanged.
export const HAIR_STYLES=Object.freeze([{id:"none",label:"Uten hår"},{id:"buzz",label:"Kortklipt"},{id:"part",label:"Sideskill"},{id:"swept",label:"Bakovergredd"},{id:"curly",label:"Krøllete"},{id:"nape",label:"Nakkelangt"}].map(Object.freeze));
export const HAIR_COLORS=Object.freeze([{id:"black",label:"Svart",hex:0x282323},{id:"brown",label:"Brunt",hex:0x5b3827},{id:"blond",label:"Blondt",hex:0xb69a61},{id:"red",label:"Rødt",hex:0x8e442e},{id:"grey",label:"Grått",hex:0x94928c}].map(Object.freeze));
export const hairStyle=id=>HAIR_STYLES.find(s=>s.id===id)||HAIR_STYLES[0];
export const hairColor=id=>HAIR_COLORS.find(s=>s.id===id)||HAIR_COLORS[1];
export function scalpFit({count,position}){
 if(count!==21833)throw Error("Unverified hair topology");
 let top=-Infinity;
 for(let i=0;i<=14516;i++)top=Math.max(top,position(i,1));
 let minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity;
 for(let i=0;i<=14516;i++){const y=position(i,1);if(y<top-.105||y>top-.052)continue;const x=position(i,0),z=position(i,2);minX=Math.min(minX,x);maxX=Math.max(maxX,x);minZ=Math.min(minZ,z);maxZ=Math.max(maxZ,z);}
 const result={top,cx:(minX+maxX)/2,cz:(minZ+maxZ)/2,rx:(maxX-minX)/2,rz:(maxZ-minZ)/2};
 if(!Object.values(result).every(Number.isFinite)||result.rx<.06||result.rx>.085||result.rz<.075||result.rz>.115||top<1.5||top>1.8)throw Error("Unexpected candidate scalp dimensions");
 // Sample sixteen angular sectors of the actual scalp. Restrict to the measured
 // upper-head band, so ears and neck do not inflate the contour.
 const bins=Array.from({length:16},()=>[]);
 for(let i=0;i<=14516;i++){
  const y=position(i,1);if(y<top-.105||y>top-.052)continue;
  const x=(position(i,0)-result.cx)/result.rx,z=(position(i,2)-result.cz)/result.rz;
  const a=(Math.atan2(x,z)+2*Math.PI)%(2*Math.PI);
  const expected=Math.sqrt(Math.max(.1,1-((y-(top-.101))/.101)**2));
  const ratio=Math.hypot(x,z)/expected;
  if(Number.isFinite(ratio))bins[Math.floor(a/(2*Math.PI)*16)].push(ratio);
 }
 const measured=bins.map(v=>{v.sort((a,b)=>a-b);return v.length?Math.max(.88,Math.min(1.14,v[Math.floor((v.length-1)*.90)])):1;});
 result.profile=measured.map((v,i)=>(measured[(i+15)%16]+2*v+measured[(i+1)%16])/4);
 return result;
}
export function scalpContour(profile,a){
 if(!Array.isArray(profile)||profile.length!==16||!Number.isFinite(a))return 1;
 const u=((a/(2*Math.PI)*16-.5)%16+16)%16,i=Math.floor(u),t=u-i,e=t*t*(3-2*t);
 return profile[i]*(1-e)+profile[(i+1)%16]*e;
}
// Surface parameterization also drives tapered locks, so highlights follow the hairstyle.
const BULK=Object.freeze({buzz:.0035,part:.0095,swept:.013,curly:.018,nape:.011});
function hairPoint(fit,style,a,u,offset=0){
 const {top,cx,cz,rx,rz}=fit,front=Math.cos(a),side=Math.sin(a),bulk=BULK[style];
 const ry=.101,cy=top-ry;
 const hairline=.025*Math.sin(11*a+.4)+.013*Math.sin(23*a-1.1);
 const temple=.11*Math.pow(Math.max(0,Math.cos(2*(a-.62))),6)*Math.max(0,front);
 const edge=1.58-.43*front+.06*Math.cos(2*a)-temple+hairline+(style==="nape"?.23*Math.max(0,-front):0);
 const theta=edge*u,sin=Math.sin(theta),cos=Math.cos(theta);
 const ridge=style==="part"?Math.pow(Math.max(0,Math.cos(a-.6)),4)*Math.sin(Math.PI*u)*.007:style==="swept"?Math.max(0,front)*Math.sin(Math.PI*u)*.013:0;
 const wave=style==="curly"?.0036*Math.sin(19*a+14*u)*Math.sin(25*a-9*u):style==="buzz"?0:.0012*Math.sin(14*a+5*u+(style==="swept"?2*u:0));
 const texture=wave*Math.sin(Math.PI*u),radial=bulk*(.30+.70*Math.max(0,cos))+texture+offset;
 const contour=1+(scalpContour(fit.profile,a)-1)*Math.sin(Math.PI*u/2);
 const drape=style==="nape"?.035*Math.pow(u,3)*Math.max(0,-front):0;
 return [cx+(rx*contour+radial+.003)*sin*side,cy+(ry+bulk+offset)*cos+ridge+texture-drape,cz+(rz*contour+radial+.003)*sin*front];
}
export function hairMesh(fit,id){
 const style=hairStyle(id).id;if(style==="none")return null;
 const {top,cx,cz}=fit,segments=64,rings=20,positions=[],colors=[],indices=[];
 const vertex=(p,shade)=>{positions.push(...p);colors.push(shade,shade,shade);};
 vertex([cx,top+BULK[style],cz],.95);
 for(let j=1;j<=rings;j++)for(let i=0;i<segments;i++){
  const a=2*Math.PI*i/segments,u=j/rings;
  const part=style==="part"?Math.exp(-((Math.sin(a-.6)/.12)**2))*Math.sin(Math.PI*u)*.11:0;
  vertex(hairPoint(fit,style,a,u),.83+.13*(.5+.5*Math.sin(14*a+5*u))-part);
 }
 for(let i=0;i<segments;i++)indices.push(0,1+i,1+(i+1)%segments);
 for(let j=1;j<rings;j++)for(let i=0;i<segments;i++){const a=1+(j-1)*segments+i,b=1+(j-1)*segments+(i+1)%segments,c=a+segments,d=b+segments;indices.push(a,c,b,b,c,d);}
 const capTriangles=indices.length/3,locks=style==="buzz"?96:128,steps=8;
 // Deterministic narrow raised ribbons rather than simulated individual fibers.
 for(let i=0;i<locks;i++){
  const a0=2*Math.PI*i/locks,start=.09+.17*((i*37)%101)/100,end=.88+.115*((i*23)%97)/96,base=positions.length/3;
  for(let j=0;j<=steps;j++){
   const t=j/steps,u=start+(end-start)*t;
   const flow=style==="part"?.28*Math.sin(a0-.55)*t:style==="swept"?-.18*Math.sin(a0)*t:style==="curly"?.055*Math.sin(t*12+i):style==="nape"?.09*Math.sin(a0)*t:0;
   const variation=((i*47)%103)/102,arch=Math.sin(Math.PI*t);
   const a=a0+flow+.014*Math.sin(i*2.17+t*6)*arch;
   const width=(style==="buzz"?.004:.009)*(.55+.65*variation)*(.16+.84*arch);
   const lift=.00035+(style==="buzz"?.0009:.0022)*(.65+.7*variation)*arch;
   const shade=.78+.14*variation,grain=.035*Math.sin(t*17+i*1.7);
   vertex(hairPoint(fit,style,a-width,u,lift),shade-.12+grain);
   vertex(hairPoint(fit,style,a+width,u,lift),shade+.06+grain);
   if(j>0){const q=base+2*(j-1);indices.push(q,q+2,q+1,q+1,q+2,q+3);}
  }
 }
 return {positions,colors,indices,style,capTriangles,locks,detailTriangles:locks*steps*2};
}

// RC18: sample the actual retained scalp along rays. Never reuse the hidden helper head shell.
// Ellipsoid coordinates select a direction, not the final surface position.
export function sourceScalp({count,position,indices},fit){
 if(count!==21833||indices.length%3)throw Error("Unverified source scalp");
 const center=[fit.cx,fit.top-.101,fit.cz],triangles=[];
 for(let i=0;i<indices.length;i+=3){
  const ids=indices.slice(i,i+3);
  if(ids.some(v=>v>14516))continue;
  const p=ids.map(v=>[position(v,0)-center[0],position(v,1)-center[1],position(v,2)-center[2]]);
  if(p.some(v=>v[1]<-.065)||p.every(v=>v[1]<-.045))continue;
  const sub=(a,b)=>a.map((v,k)=>v-b[k]),e1=sub(p[1],p[0]),e2=sub(p[2],p[0]);
  triangles.push([p[0],e1,e2]);
 }
 if(triangles.length<100)throw Error("Missing retained scalp surface");
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((n,v,k)=>n+v*b[k],0);
 const cache=new Map();
 function trace(a,theta){
  const key=a.toFixed(5)+":"+theta.toFixed(5);
  if(cache.has(key))return cache.get(key);
  const d=[fit.rx*Math.sin(theta)*Math.sin(a),.101*Math.cos(theta),fit.rz*Math.sin(theta)*Math.cos(a)];
  const unit=d.map(v=>v/Math.hypot(...d));let best=0;
  for(const [p,e1,e2] of triangles){
   const h=cross(unit,e2),det=dot(e1,h);if(Math.abs(det)<1e-10)continue;
   const s=p.map(v=>-v),u=dot(s,h)/det;if(u<0||u>1)continue;
   const q=cross(s,e1),v=dot(unit,q)/det;if(v<0||u+v>1)continue;
   const t=dot(e2,q)/det;if(t>best&&t<.17)best=t;
  }
  const result=best>0?{point:center.map((v,k)=>v+unit[k]*best),direction:unit}:null;
  cache.set(key,result);return result;
 }
 // Interpolate radial distance on a shared angular grid. This also avoids
 // thousands of redundant triangle searches per hairstyle and actor instance.
 const around=64,vertical=48;
 function ray(a,theta){
  const u=((a/(2*Math.PI)*around)%around+around)%around;
  const v=Math.max(0,Math.min(vertical,theta/Math.PI*vertical));
  const i=Math.floor(u),j=Math.min(vertical-1,Math.floor(v)),x=u-i,y=v-j;
  const samples=[[i,j,(1-x)*(1-y)],[(i+1)%around,j,x*(1-y)],[i,j+1,(1-x)*y],[(i+1)%around,j+1,x*y]];
  let total=0,radius=0;
  for(const [k,l,w] of samples){
   if(w<1e-9)continue;
   const hit=trace(k/around*2*Math.PI,l/vertical*Math.PI);
   if(!hit)continue;
   total+=w;radius+=w*Math.hypot(...hit.point.map((p,n)=>p-center[n]));
  }
  if(total<.999)return null;
  const d=[fit.rx*Math.sin(theta)*Math.sin(a),.101*Math.cos(theta),fit.rz*Math.sin(theta)*Math.cos(a)];
  const unit=d.map(v=>v/Math.hypot(...d));
  return {point:center.map((p,k)=>p+unit[k]*radius/total),direction:unit};
 }
 return {ray,triangleCount:triangles.length};
}
// Short hair uses sampled scalp; longer styles retain a shaped envelope over the
// same surface. The old method remains available to compare and diagnose.
export function sourceFittedHair(fit,id,scalp){
 const h=hairMesh(fit,id);if(!h)return null;
 const center=[fit.cx,fit.top-.101,fit.cz];
 let fitted=0,fallback=0;
 const positions=h.positions.slice();
 // Map every generated vertex back toward the true scalp with a bounded shift.
 // Keep the displacement common to the underlying cap and nearby ribbons.
 for(let i=0;i<positions.length;i+=3){
  const d=[(positions[i]-center[0])/fit.rx,(positions[i+1]-center[1])/.101,(positions[i+2]-center[2])/fit.rz],len=Math.hypot(...d);
  if(!Number.isFinite(len)||len<1e-6){fallback++;continue;}
  const a=Math.atan2(d[0],d[2]),theta=Math.acos(Math.max(-1,Math.min(1,d[1]/len)));
  const hit=scalp.ray(a,theta);
  if(!hit){fallback++;continue;}
  const ideal=[center[0]+fit.rx*Math.sin(theta)*Math.sin(a),center[1]+.101*Math.cos(theta),center[2]+fit.rz*Math.sin(theta)*Math.cos(a)];
  const delta=hit.point.map((v,k)=>v-ideal[k]),length=Math.hypot(...delta),scale=length>.018?.018/length:1;
  const mix=id==="buzz"?.85:.72;
  for(let k=0;k<3;k++)positions[i+k]+=delta[k]*scale*mix;
  fitted++;
 }
 return {...h,positions,sourceFit:{fitted,fallback,sourceTriangles:scalp.triangleCount}};
}

// RC19: fine tapered ribbons following the direction of each fitted lock.
// These are individual stylized strand strips, not simulated cylindrical fibers.
export function layeredHair(fit,id,scalp){
 const base=sourceFittedHair(fit,id,scalp);if(!base)return null;
 const positions=base.positions.slice(),colors=base.colors.slice(),indices=base.indices.slice();
 const rootVertices=positions.length/3,rootTriangles=indices.length/3,steps=8;
 const strandsPerLock=id==="buzz"?4:6,center=[fit.cx,fit.top-.101,fit.cz],strands=[];
 const point=i=>base.positions.slice(i*3,i*3+3);
 const mix=(a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t);
 const unit=v=>{const d=Math.hypot(...v);if(d<1e-10)throw Error("Collapsed hair direction");return v.map(x=>x/d);};
 for(let lock=0;lock<base.locks;lock++){
  const start=1281+lock*18;
  for(let s=0;s<strandsPerLock;s++){
   const seed=((lock*53+s*29)%127)/126,offset=(s+.5)/strandsPerLock;
   const begin=.02+.10*seed,end=.88+.12*((lock*17+s*47)%101)/100;
   const width=(id==="buzz"?.000095:.000145)*(.75+.5*seed);
   const lift=(id==="buzz"?.00028:.00055)*(.8+.7*seed);
   const shade=.78+.19*seed,startIndex=positions.length/3;
   for(let j=0;j<=steps;j++){
    const t=j/steps,u=(begin+(end-begin)*t)*8,k=Math.min(7,Math.floor(u)),q=u-k;
    const left=mix(point(start+2*k),point(start+2*k+2),q),right=mix(point(start+2*k+1),point(start+2*k+3),q);
    const side=unit(right.map((v,i)=>v-left[i]));
    const middle=mix(left,right,offset+.045*Math.sin(t*5+seed*6));
    const radial=unit(middle.map((v,i)=>v-center[i]));
    const arch=Math.sin(Math.PI*t),taper=.12+.88*Math.sin(Math.PI*(.14+.86*t));
    const p=middle.map((v,i)=>v+radial[i]*lift*(.45+.55*arch));
    for(const sign of [-1,1]){
     positions.push(...p.map((v,i)=>v+side[i]*width*taper*sign));
     const c=shade*(sign<0?.87:1.04);colors.push(c,c,c);
    }
    if(j){const v=startIndex+2*(j-1);indices.push(v,v+2,v+1,v+1,v+2,v+3);}
   }
   strands.push({start:startIndex,width,tipWidth:width*.12});
  }
 }
 return {...base,positions,colors,indices,layer:{rootVertices,rootTriangles,strands:strands.length,strandTriangles:strands.length*16,strandsPerLock},strands};
}

// RC20: taper the opaque cap into the scalp and use an object-space
// stochastic edge mask. Existing directional strands remain intact.
export function featheredHair(fit,id,scalp){
 const base=layeredHair(fit,id,scalp);if(!base)return null;
 const positions=base.positions.slice(),opacity=new Float32Array(positions.length/3).fill(1);
 const center=[fit.cx,fit.top-.101,fit.cz],segments=64,rings=20;
 const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
 let moved=0,masked=0,fallback=0,feathered=0;
 for(let j=17;j<=rings;j++)for(let i=0;i<segments;i++){
  const v=1+(j-1)*segments+i,a=2*Math.PI*i/segments;
  const edge=smooth((j-16)/4);
  // A low-frequency variation avoids a perfectly straight fringe.
  const variation=.12*Math.sin(7*a+.8)+.08*Math.sin(13*a-1);
  // Keep the four-ring geometric taper but narrow the stochastic coverage band.
  const coverageEdge=smooth((j-18)/2);
  opacity[v]=Math.max(.12,Math.min(1,1-coverageEdge*(.82+variation*.5)));
  if(opacity[v]<.999)feathered++;
  masked++;
  const p=positions.slice(v*3,v*3+3);
  const d=[(p[0]-center[0])/fit.rx,(p[1]-center[1])/.101,(p[2]-center[2])/fit.rz];
  const len=Math.hypot(...d),theta=Math.acos(Math.max(-1,Math.min(1,d[1]/len)));
  const hit=scalp.ray(Math.atan2(d[0],d[2]),theta);
  if(!hit){fallback++;continue;}
  const target=hit.point.map((x,k)=>x+hit.direction[k]*.0012);
  const delta=target.map((x,k)=>x-p[k]),distance=Math.hypot(...delta);
  const gain=edge*.84*Math.min(1,.012/Math.max(distance,1e-9));
  for(let k=0;k<3;k++)positions[v*3+k]+=delta[k]*gain;
  moved++;
 }
 return {...base,positions,opacity,hairline:{masked,moved,fallback,outerRings:4,feathered,coverageRings:2,method:"scalp-taper-dither-v2"}};
}
