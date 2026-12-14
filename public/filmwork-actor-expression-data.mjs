// RC10 candidate expression model. Original source meshes remain unchanged.
import {MOUTH_DELTAS} from "./filmwork-actor-mouth-transfer-data.mjs";
export const EXPRESSION_NAMES=Object.freeze(["cornerLift","cornerDrop","browLift","browKnit"]);
const cap=v=>Math.max(0,Math.min(1,Number.isFinite(v)?v:0));
const smooth=v=>{v=cap(v);return v*v*(3-2*v);};
const bell=(v,c,r)=>smooth(1-Math.abs(v-c)/r);
export const EXPRESSIONS=Object.freeze(Object.fromEntries(Object.entries({
 neutral:[0,0,0,0],smile:[1,0,.18,0],anger:[0,.38,0,1],
 sadness:[0,.85,.45,.25],fear:[0,.45,.85,.18],
 surprise:[0,0,1,0],focus:[0,.12,0,.7]
}).map(([k,v])=>[k,Object.freeze(v)])));
export function expressionWeights(id="neutral",intensity=1){
 return (Object.hasOwn(EXPRESSIONS,id)?EXPRESSIONS[id]:EXPRESSIONS.neutral).map(v=>v*cap(intensity));
}
export function directedExpression(direction){
 return Object.hasOwn(DIRECTION_MAP,direction)?DIRECTION_MAP[direction].slice():["neutral",0];
}
const DIRECTION_MAP=Object.freeze({neutral:["neutral",0],guarded:["focus",.35],curious:["surprise",.35],uneasy:["fear",.55],resolved:["focus",.6]});
export function expressionDeltas({count,position,centers,retained,enhanced=true}){
 if(count!==21833||centers.length!==2||!retained)throw Error("Unverified expression topology");
 const anchors=MOUTH_DELTAS.map(([i])=>[position(i,0),position(i,1),position(i,2)]);
 const my=anchors.reduce((n,p)=>n+p[1],0)/anchors.length,mz=Math.max(...anchors.map(p=>p[2]));
 const mx=Math.max(...anchors.map(p=>Math.abs(p[0])));
 if(![my,mz,mx].every(Number.isFinite)||mx<.005||mx>.07)throw Error("Unexpected mouth anchors");
 const speechAnchors=new Set(MOUTH_DELTAS.map(([i])=>i));
 const values=EXPRESSION_NAMES.map(()=>new Float32Array(count*3)),affected=[0,0,0,0],max=[0,0,0,0];
 for(let i=0;i<=14516;i++){
  if(!retained.has(i))continue;
  const x=position(i,0),y=position(i,1),z=position(i,2),sign=Math.sign(x);
  const c=centers[x>=0?0:1].center;
  const mouth=bell(Math.abs(x),mx*.83,.024)*bell(y,my,.023)*smooth((z-mz+.025)/.018);
  const brow=bell(Math.abs(x),Math.abs(c[0]),.03)*bell(y,c[1]+.027,.014)*smooth((z-c[2]+.003)/.014);
  // Cheek and forehead movement accompanies the existing four controls.
  // Feather out at the lips and eyelid margin; speech and blink remain independent.
  const cheek=bell(Math.abs(x),mx*1.40,.028)*bell(y,my+.026,.021)*smooth((z-mz+.044)/.026)*(1-mouth);
  const forehead=bell(Math.abs(x),Math.abs(c[0]),.034)*bell(y,c[1]+.044,.021)*smooth((z-c[2]+.015)/.022)*(1-brow);
  const inner=bell(Math.abs(x),Math.abs(c[0])*.58,.026)*bell(y,c[1]+.032,.018)*smooth((z-c[2]+.008)/.018);
  const offsets=[[sign*(.003*mouth+.0006*cheek),.005*mouth+.0026*cheek,.0011*cheek],[-sign*.0015*mouth,-.004*mouth-.0010*cheek,-.0005*cheek],[0,.005*brow+.0015*forehead,0],[-sign*(.003*brow+.0011*inner),-.0035*brow-.0011*inner,.00065*inner]];
  for(const d of offsets){const n=Math.hypot(...d);if(n>.00595)for(let k=0;k<3;k++)d[k]*=.00595/n;}
  // RC22.6: broaden the cheek/outer mouth response and strengthen the
  // upper-face reaction. The old field is unchanged at all transferred
  // mouth anchors; added motion fades out near the eyelid margin.
  if(enhanced&&!speechAnchors.has(i)){
   const lidGuard=1-bell(Math.abs(x),Math.abs(c[0]),.026)*bell(y,c[1],.019);
   const lipGuard=smooth((Math.abs(y-my)-.005)/.012);
   const cheekWide=bell(Math.abs(x),mx*1.32,.032)*bell(y,my+.022,.027)*smooth((z-mz+.045)/.030)*lipGuard*lidGuard;
   const upper=bell(Math.abs(x),Math.abs(c[0]),.036)*bell(y,c[1]+.035,.023)*smooth((z-c[2]+.018)/.024)*lidGuard;
   const additions=[[sign*.0018*cheekWide,.0040*cheekWide,.0017*cheekWide],[-sign*.0012*cheekWide,-.0032*cheekWide,-.0008*cheekWide],[0,.0032*upper,.0005*upper],[-sign*.0013*upper,-.0015*upper,.0004*upper]];
   for(let k=0;k<4;k++){for(let j=0;j<3;j++)offsets[k][j]+=additions[k][j];const n=Math.hypot(...offsets[k]);if(n>.0085)for(let j=0;j<3;j++)offsets[k][j]*=.0085/n;}
  }
  offsets.forEach((d,k)=>{const v=Math.hypot(...d);if(v<.00001)return;values[k].set(d,i*3);affected[k]++;max[k]=Math.max(max[k],v);});
 }
 return {values,affected,max};
}

// Relative normal correction from retained body triangles; preserve the authored
// source normals rather than replacing them with a new absolute normal field.
export function expressionNormalDeltas({count,position,indices,values}){
 if(count!==21833||indices.length%3||values.length!==count*3)throw Error("Invalid expression normal topology");
 const rest=new Float64Array(count*3),posed=new Float64Array(count*3),touched=new Uint8Array(count);
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sub=(a,b)=>a.map((v,k)=>v-b[k]);
 for(let i=0;i<indices.length;i+=3){
  const ids=[indices[i],indices[i+1],indices[i+2]];if(ids.some(v=>v>14516||v<0))continue;
  const p=ids.map(v=>[position(v,0),position(v,1),position(v,2)]),q=p.map((a,k)=>a.map((v,j)=>v+values[ids[k]*3+j]));
  const n=cross(sub(p[1],p[0]),sub(p[2],p[0])),m=cross(sub(q[1],q[0]),sub(q[2],q[0]));
  const changed=ids.some(v=>values[v*3]||values[v*3+1]||values[v*3+2]);
  for(const v of ids){if(changed)touched[v]=1;for(let k=0;k<3;k++){rest[v*3+k]+=n[k];posed[v*3+k]+=m[k];}}
 }
 const result=new Float32Array(count*3);let affected=0,max=0;
 for(let i=0;i<=14516;i++){
  if(!touched[i])continue;
  const r=rest.subarray(i*3,i*3+3),p=posed.subarray(i*3,i*3+3),rl=Math.hypot(...r),pl=Math.hypot(...p);
  if(rl<1e-10||pl<1e-10)continue;
  const d=[0,1,2].map(k=>p[k]/pl-r[k]/rl),n=Math.hypot(...d);
  if(n<1e-7)continue;const scale=Math.min(1,.4/n);
  for(let k=0;k<3;k++)result[i*3+k]=d[k]*scale;
  affected++;max=Math.max(max,n*scale);
 }
 return {values:result,affected,max};
}

// RC23.1: separate corner articulation from the existing four emotion fields.
// Locate both commissures from the actual transferred mouth anchor positions.
// These are approximate geometric landmarks, not anatomical annotations.
export const CORNER_CHANNELS=Object.freeze(["lipCornerUp","lipCornerDown"]);
export function cornerArticulation({count,position,retained}){
 if(count!==21833||!retained)throw Error("Unverified corner topology");
 const anchors=MOUTH_DELTAS.map(([i,dx,dy,dz])=>({i,p:[position(i,0),position(i,1),position(i,2)],motion:Math.hypot(dx,dy,dz)}));
 if(anchors.some(a=>!a.p.every(Number.isFinite)))throw Error("Invalid mouth landmark");
 const landmarks=[-1,1].map(sign=>{
  const side=anchors.filter(a=>a.p[0]*sign>0).sort((a,b)=>Math.abs(b.p[0])-Math.abs(a.p[0])||a.i-b.i);
  if(side.length<8)throw Error("Missing lateral mouth anchors");
  const outer=side.slice(0,Math.max(4,Math.ceil(side.length*.20)));
  const center=[0,1,2].map(k=>outer.reduce((n,a)=>n+a.p[k],0)/outer.length);
  if(Math.abs(center[0])<.005||Math.abs(center[0])>.07)throw Error("Unexpected corner landmark");
  return {sign,center,anchors:outer.map(a=>a.i)};
 });
 // Retain the original lateral landmarks for cheek and speech-release fields.
 // For the actual commissure motion, prefer anterior anchors with nonzero
 // source jaw displacement rather than the outermost normal-only vertices.
 const front=Math.max(...anchors.map(a=>a.p[2]));
 const lipLandmarks=[-1,1].map(sign=>{
  const side=anchors.filter(a=>a.p[0]*sign>0&&a.motion>=.0005&&a.p[2]>=front-.026)
   .sort((a,b)=>Math.abs(b.p[0])-Math.abs(a.p[0])||a.i-b.i);
  if(side.length<5)throw Error("Missing active anterior mouth anchors");
  const outer=side.slice(0,5);
  return {sign,center:[0,1,2].map(k=>outer.reduce((n,a)=>n+a.p[k],0)/outer.length),anchors:outer.map(a=>a.i)};
 });
 const values=CORNER_CHANNELS.map(()=>new Float32Array(count*3)),affected=[0,0],max=[0,0];
 for(let i=0;i<=14516;i++){
  if(!retained.has(i))continue;
  const x=position(i,0),y=position(i,1),z=position(i,2),sign=x<0?-1:1;
  const [cx,cy,cz]=landmarks[sign<0?0:1].center;
  const lateral=smooth((Math.abs(x)-Math.abs(cx)*.36)/(Math.abs(cx)*.38));
  const region=bell(x,cx,.023)*bell(y,cy,.018)*bell(z,cz,.025)*lateral;
  const cheek=bell(x,cx+sign*.009,.026)*bell(y,cy+.012,.020)*bell(z,cz,.030)*lateral;
  const [lx,ly,lz]=lipLandmarks[sign<0?0:1].center;
  const core=bell(x,lx,.017)*bell(y,ly,.017)*bell(z,lz,.020)*lateral;
  const offsets=[[sign*(.0013*region+.0008*cheek+.0030*core),.0030*region+.0018*cheek+.0052*core,.0010*cheek+.0008*core],[-sign*(.0007*region+.0011*core),-.0025*region-.0010*cheek-.0042*core,-.0004*cheek]];

  for(let k=0;k<2;k++){
   const d=offsets[k],n=Math.hypot(...d);if(n<.00001)continue;
   const s=Math.min(1,.0065/n);values[k].set(d.map(v=>v*s),i*3);affected[k]++;max[k]=Math.max(max[k],n*s);
  }
 }
 return {values,affected,max,landmarks,lipLandmarks,profile:"active-anterior-anchors-v2"};
}
// Preserve the native jaw and viseme weights; only modulate extra corner motion.
// Strong rounding/pressing suppresses the extra expression, without a hard cut.
export function cornerMix(weights,{jaw=0,round=0,spread=0,press=0}={}){
 const lift=cap(weights?.[0]),drop=cap(weights?.[1]);
 const gain=1-.72*Math.max(cap(round),cap(press))-.15*cap(jaw);
 // A pressed-lip phoneme has priority over the extra commissure field.
 // Keep the existing rounded-vowel response; at full press release both
 // additional corner channels completely, with no discrete phoneme switch.
 const closure=1-cap(press);
 const up=lift*(1-drop*.5)*Math.max(.13,gain)*(1-.15*cap(spread))*closure;
 const down=drop*(1-lift*.5)*Math.max(.13,gain)*closure;
 return [cap(up),cap(down)];
}

// RC23.2: lift the cheek mass along the line between the mouth corner and
// lower orbital region. Separate from the lips, jaw, and blink channels.
export const SMILE_CHEEK_CHANNEL="smileCheekLift";
export function smileCheekArticulation({count,position,retained,centers,landmarks}){
 if(count!==21833||!retained||centers?.length!==2||landmarks?.length!==2)throw Error("Unverified smile cheek topology");
 const anchors=new Set(MOUTH_DELTAS.map(([i])=>i)),values=new Float32Array(count*3),sides=[0,0],sideLift=[0,0];
 let affected=0,max=0;
 for(let i=0;i<=14516;i++){
  if(!retained.has(i)||anchors.has(i))continue;
  const x=position(i,0),y=position(i,1),z=position(i,2),sign=x<0?-1:1,k=sign<0?0:1;
  const [cx,cy,cz]=landmarks[k].center,[ex,ey,ez]=centers[sign>0?0:1].center,gap=ey-cy;
  if(!Number.isFinite(gap)||gap<.025||gap>.12)throw Error("Unexpected cheek landmark spacing");
  const centerX=.45*cx+.55*ex+sign*.009,centerY=cy+gap*.52,centerZ=.65*cz+.35*ez;
  const lower=smooth((y-cy-.006)/.014),upper=smooth((ey-.006-y)/.014);
  const side=smooth((Math.abs(x)-Math.abs(cx)*.45)/.015);
  const field=bell(x,centerX,.030)*bell(y,centerY,Math.min(.032,gap*.64))*bell(z,centerZ,.052)*lower*upper*side;
  const d=[sign*.0012*field,.0048*field,.0024*field],n=Math.hypot(...d);
  if(n<.00001)continue;
  values.set(d,i*3);affected++;sides[k]++;sideLift[k]+=d[1];max=Math.max(max,n);
 }
 return {values,affected,max,sides,sideLift};
}
// Cheek lift remains present during rounded or pressed speech. It is not
// a lip shape, so it follows the smile rather than the phoneme envelope.
export function smileCheekMix(weights,{jaw=0}={}){
 return cap(weights?.[0])*(1-.65*cap(weights?.[1]))*(1-.12*cap(jaw));
}

// RC23.4: cancel only the conflicting lower-face portion of the original
// expression fields during rounded/pressed speech. Keep the authored expression
// weights, jaw, visemes, cheek lift and upper-face motion unchanged.
export const SPEECH_CORRECTION_CHANNELS=Object.freeze(["speechCornerLiftRelease","speechCornerDropRelease"]);
export function speechExpressionCorrection({count,position,retained,fields,landmarks}){
 if(count!==21833||!retained||fields?.length!==4||landmarks?.length!==2||fields.some(v=>v.length!==count*3))throw Error("Unverified speech correction topology");
 const values=SPEECH_CORRECTION_CHANNELS.map(()=>new Float32Array(count*3)),affected=[0,0],max=[0,0];
 for(let i=0;i<=14516;i++){
  if(!retained.has(i))continue;
  const x=position(i,0),y=position(i,1),z=position(i,2),[cx,cy,cz]=landmarks[x<0?0:1].center;
  const vertical=bell(y,cy,.018),depth=bell(z,cz,.028);
  const lateral=1-smooth((Math.abs(x)-Math.abs(cx)*.9)/.026);
  const mask=vertical*depth*lateral;
  for(let k=0;k<2;k++){
   const d=Array.from(fields[k].subarray(i*3,i*3+3),v=>-v*mask);
   const n=Math.hypot(...d);if(n<.000001)continue;
   values[k].set(d,i*3);affected[k]++;max[k]=Math.max(max[k],n);
  }
 }
 return {values,affected,max};
}
export function speechCorrectionMix(weights,{round=0,press=0}={}){
 const conflict=.78*Math.max(cap(round),cap(press));
 return [cap(weights?.[0])*conflict,cap(weights?.[1])*conflict];
}
