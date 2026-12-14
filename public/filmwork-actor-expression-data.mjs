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
export function expressionDeltas({count,position,centers,retained}){
 if(count!==21833||centers.length!==2||!retained)throw Error("Unverified expression topology");
 const anchors=MOUTH_DELTAS.map(([i])=>[position(i,0),position(i,1),position(i,2)]);
 const my=anchors.reduce((n,p)=>n+p[1],0)/anchors.length,mz=Math.max(...anchors.map(p=>p[2]));
 const mx=Math.max(...anchors.map(p=>Math.abs(p[0])));
 if(![my,mz,mx].every(Number.isFinite)||mx<.005||mx>.07)throw Error("Unexpected mouth anchors");
 const values=EXPRESSION_NAMES.map(()=>new Float32Array(count*3)),affected=[0,0,0,0],max=[0,0,0,0];
 for(let i=0;i<=14516;i++){
  if(!retained.has(i))continue;
  const x=position(i,0),y=position(i,1),z=position(i,2),sign=Math.sign(x);
  const c=centers[x>=0?0:1].center;
  const mouth=bell(Math.abs(x),mx*.83,.024)*bell(y,my,.023)*smooth((z-mz+.025)/.018);
  const brow=bell(Math.abs(x),Math.abs(c[0]),.03)*bell(y,c[1]+.027,.014)*smooth((z-c[2]+.003)/.014);
  // Cheek and forehead movement accompanies the existing four controls.\n  // Feather out at the lips and eyelid margin; speech and blink remain independent.\n  const cheek=bell(Math.abs(x),mx*1.40,.028)*bell(y,my+.026,.021)*smooth((z-mz+.044)/.026)*(1-mouth);\n  const forehead=bell(Math.abs(x),Math.abs(c[0]),.034)*bell(y,c[1]+.044,.021)*smooth((z-c[2]+.015)/.022)*(1-brow);\n  const inner=bell(Math.abs(x),Math.abs(c[0])*.58,.026)*bell(y,c[1]+.032,.018)*smooth((z-c[2]+.008)/.018);\n  const offsets=[[sign*(.003*mouth+.0006*cheek),.005*mouth+.0026*cheek,.0011*cheek],[-sign*.0015*mouth,-.004*mouth-.0010*cheek,-.0005*cheek],[0,.005*brow+.0015*forehead,0],[-sign*(.003*brow+.0011*inner),-.0035*brow-.0011*inner,.00065*inner]];\n  for(const d of offsets){const n=Math.hypot(...d);if(n>.00595)for(let k=0;k<3;k++)d[k]*=.00595/n;}
  offsets.forEach((d,k)=>{const v=Math.hypot(...d);if(v<.00001)return;values[k].set(d,i*3);affected[k]++;max[k]=Math.max(max[k],v);});
 }
 return {values,affected,max};
}
