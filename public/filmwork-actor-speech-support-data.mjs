// RC25.2: local, rim-protected skin support for the existing jaw and vowel rig.
// These are geometric approximations, not a biomechanical muscle simulation.
export const SPEECH_SUPPORT_CHANNELS=Object.freeze(["jawSkinFollow","cheekRoundFollow","cheekSpreadFollow"]);
const cap=x=>Math.max(0,Math.min(1,Number.isFinite(x)?x:0));
const smooth=x=>{x=cap(x);return x*x*(3-2*x);};
const bell=(x,c,r)=>smooth(1-Math.abs(x-c)/r);
export function speechSupportMix({jaw=0,round=0,spread=0,press=0}={}){
 const free=1-smooth((cap(press)-.25)/.50);
 return [cap(jaw)*free,cap(round)*free*(1-.5*cap(spread)),cap(spread)*free*(1-.5*cap(round))];
}
export function speechSupportFields({count,position,retained,map}){
 if(count!==21833||!retained||map?.method!=="verified-source-uv-rims-v1")throw Error("Unverified speech support topology");
 const seeds=Object.values(map.rims).flat().map(p=>p.p),groups=new Map(),[cx,cy,cz]=map.center.lower.p,w=map.width/2;
 for(let i=0;i<=14516;i++)if(retained.has(i)){
  const p=[0,1,2].map(k=>position(i,k)),key=p.map(v=>Math.round(v*1e5)).join(",");
  if(!groups.has(key))groups.set(key,{p,ids:[]});groups.get(key).ids.push(i);
 }
 const values=SPEECH_SUPPORT_CHANNELS.map(()=>new Float32Array(count*3)),affected=[0,0,0],max=[0,0,0],sides=[[0,0],[0,0],[0,0]];
 for(const {p,ids} of groups.values()){
  const x=p[0]-cx,y=p[1]-cy,z=p[2]-cz,sign=Math.sign(x);
  if(Math.abs(x)>.072||y<-.045||y>.032||z<-.055)continue;
  const distance=Math.min(...seeds.map(s=>Math.hypot(...p.map((v,k)=>v-s[k]))));
  const protect=smooth((distance-.008)/.008),front=smooth((z+.052)/.028);
  const chin=bell(x,0,.046)*bell(y,-.022,.023)*front*protect;
  const jawSide=bell(Math.abs(x),w+.012,.028)*bell(y,-.010,.026)*front*protect*smooth((-y+.002)/.012);
  const cheek=bell(Math.abs(x),w+.013,.028)*bell(y,.003,.029)*front*protect*smooth((Math.abs(x)-w*.75)/.012);
  const offsets=[[sign*.00035*jawSide,-.0028*chin-.0014*jawSide,-.0007*chin],[-sign*.0020*cheek,.00025*cheek,.0011*cheek],[sign*.0022*cheek,.0005*cheek,-.00065*cheek]];
  for(let k=0;k<3;k++){
   const d=offsets[k],n=Math.hypot(...d);if(n<1e-6)continue;
   const limit=Math.min(1,.003/n);
   for(const i of ids){values[k].set(d.map(v=>v*limit),i*3);affected[k]++;sides[k][x<0?0:1]++;}
   max[k]=Math.max(max[k],n*limit);
  }
 }
 return {method:"rim-protected-speech-support-v1",values,affected,max,sides};
}
// The projected triangle normal along a linearly interpolated morph is
// quadratic. Check the exact minimum, including its interior extremum,
// not merely a set of discrete weights. This is a local bind-space signed
// area certificate, not collision detection or a post-skinning guarantee.
function quadraticMin(a,b,c,scale){
 let v=Math.min(a,a+b*scale+c*scale*scale);
 if(c>0){const t=-b/(2*c);if(t>0&&t<scale)v=Math.min(v,a+b*t+c*t*t);}
 return v;
}
export function createSpeechSupportGuard({count,position,indices,support}){
 if(count!==21833||support.length!==3||support.some(v=>v.length!==count*3)||indices.length%3)throw Error("Invalid speech support guard");
 const used=new Set(),raw=[];
 for(let j=0;j<indices.length;j+=3){
  const t=indices.slice(j,j+3);if(t.some(i=>i<0||i>14516)||!t.some(i=>support.some(a=>a[i*3]||a[i*3+1]||a[i*3+2])))continue;
  raw.push(t);t.forEach(i=>used.add(i));
 }
 const lookup=new Map([...used].map((v,i)=>[v,i*3])),rest=new Float64Array(used.size*3),local=support.map(()=>new Float64Array(rest.length));
 for(const [i,o] of lookup)for(let k=0;k<3;k++){rest[o+k]=position(i,k);support.forEach((v,j)=>local[j][o+k]=v[i*3+k]);}
 const sub=(p,a,b)=>[p[a]-p[b],p[a+1]-p[b+1],p[a+2]-p[b+2]],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 const triangles=raw.map(t=>{const [a,b,c]=t.map(i=>lookup.get(i)),n=cross(sub(rest,b,a),sub(rest,c,a)),area=Math.hypot(...n);return {a,b,c,n,area};}).filter(t=>t.area>=1e-10);
 if(!triangles.length)throw Error("Missing speech support triangles");
 function evaluate({fields=[],weights=[],jaw=0,round=0,spread=0,press=0}={}){
  const requested=speechSupportMix({jaw,round,spread,press}),info={method:"continuous-signed-area-support-v1",requested,weights:[0,0,0],scale:0,checkedTriangles:triangles.length,baselineUnsafe:0,limited:false};
  if(!requested.some(x=>x>1e-8))return info;
  if(fields.length!==weights.length||fields.some(v=>v.length!==count*3)||weights.some(v=>!Number.isFinite(v)))throw Error("Invalid support pose");
  const base=rest.slice(),d=new Float64Array(rest.length);
  for(const [i,o] of lookup)for(let k=0;k<3;k++){for(let j=0;j<fields.length;j++)if(weights[j])base[o+k]+=fields[j][i*3+k]*weights[j];for(let j=0;j<3;j++)d[o+k]+=local[j][o+k]*requested[j];}
  const constraints=[];
  for(const t of triangles){
   const u=sub(base,t.b,t.a),v=sub(base,t.c,t.a),du=sub(d,t.b,t.a),dv=sub(d,t.c,t.a);
   const n0=cross(u,v),m=cross(u,dv),n1=cross(du,v).map((x,k)=>x+m[k]),n2=cross(du,dv),a=Math.hypot(...n0);
   if(a<1e-12||!Number.isFinite(a)){info.limited=true;return info;}
   const b0=dot(n0,t.n)/(t.area*t.area);
   if(b0<.08)info.baselineUnsafe++;
   constraints.push([1,dot(n1,n0)/(a*a),dot(n2,n0)/(a*a),.20]);
   // If the existing pose is already below the rest-space floor, do not
   // certify it or permit the support to worsen its projected orientation.
   constraints.push([b0,dot(n1,t.n)/(t.area*t.area),dot(n2,t.n)/(t.area*t.area),Math.min(.08,b0)]);
  }
  const safe=s=>constraints.every(([a,b,c,f])=>quadraticMin(a,b,c,s)>=f-1e-8);
  let scale=1;if(!safe(1)){let lo=0,hi=1;for(let i=0;i<18;i++){const mid=(lo+hi)/2;if(safe(mid))lo=mid;else hi=mid;}scale=lo*.98;}
  if(!safe(scale)||scale<1e-5)scale=0;
  info.scale=scale;info.weights=requested.map(x=>x*scale);info.limited=scale<.999;return info;
 }
 return {evaluate,checkedTriangles:triangles.length};
}
