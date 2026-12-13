// Norwegian orthographic viseme approximation. No speech recognition or forced alignment.
import {MOUTH_DELTAS} from "./filmwork-actor-mouth-transfer-data.mjs";
export const VISEME_CHANNELS=Object.freeze(["lipRound","lipSpread","lipPress"]);
export const VISEMES=Object.freeze(Object.fromEntries(Object.entries({
 rest:[0,0,0,0],open:[.8,0,.08,0],round:[.38,.85,0,0],spread:[.32,0,.85,0],
 closed:[0,0,0,.8],contact:[.15,0,.12,.35],other:[.22,.05,.12,0]
}).map(([k,v])=>[k,Object.freeze(v)])));
const cap=v=>Math.max(0,Math.min(1,Number.isFinite(v)?v:0));
const smooth=v=>{v=cap(v);return v*v*(3-2*v);};
const bell=(v,c,r)=>smooth(1-Math.abs(v-c)/r);
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const kind=c=>/[aeæ]/u.test(c)?"open":/[ouåø]/u.test(c)?"round":/[iy]/u.test(c)?"spread":/[bmp]/u.test(c)?"closed":/[fv]/u.test(c)?"contact":"other";
export function compileVisemes(text,duration){
 const length=Number.isFinite(duration)?Math.max(0,duration):0;
 if(!length||typeof text!=="string"||!text.trim())return [];
 const tokens=text.toLocaleLowerCase("nb-NO").normalize("NFC").slice(0,240).match(/skj|kj|sj|ng|[a-zæøå]|[.,!?;:]+|\s+|[^\s]/gu)||[];
 const groups=tokens.map(token=>{
  const id=/^\s+$/u.test(token)||/^[.,!?;:]+$/u.test(token)?"rest":kind(token[0]);
  const weight=id==="rest"?(/[.!?]/u.test(token)?2.2:1):["open","round","spread"].includes(id)?1.65:1;
  return {token,id,weight};
 });
 const total=groups.reduce((n,g)=>n+g.weight,0);if(!total)return [];
 const padding=Math.min(.09,length*.08),active=length-padding*2;
 let t=padding;
 return groups.map((g,i)=>{const start=t;t+=active*g.weight/total;return {...g,start,end:i===groups.length-1?length-padding:t};});
}
export function visemeAt(track,time){
 const rest={id:"rest",jaw:0,weights:[0,0,0],source:"text-approximation"};
 if(!Number.isFinite(time)||!Array.isArray(track)||!track.length)return rest;
 const i=track.findIndex(v=>time>=v.start&&time<v.end);
 if(i<0)return rest;
 const slot=track[i],base=VISEMES[slot.id],prev=VISEMES[track[i-1]?.id]||VISEMES.rest,next=VISEMES[track[i+1]?.id]||VISEMES.rest;
 const width=Math.min(.055,(slot.end-slot.start)*.36);
 let w=base;
 if(time-slot.start<width)w=mix(mix(prev,base,.5),base,smooth((time-slot.start)/width));
 else if(slot.end-time<width)w=mix(base,mix(base,next,.5),smooth(1-(slot.end-time)/width));
 // Ease all channels to zero at the start and end of a line.
 const fade=smooth((time-track[0].start)/.055)*smooth((track.at(-1).end-time)/.055);
 w=w.map(v=>cap(v*fade));
 return {id:slot.id,jaw:w[0],weights:w.slice(1),source:"text-approximation"};
}
export function visemeDeltas({count,position,retained}){
 if(count!==21833||!retained)throw Error("Unverified viseme topology");
 const anchors=MOUTH_DELTAS.map(([i])=>[position(i,0),position(i,1),position(i,2)]);
 const my=anchors.reduce((s,p)=>s+p[1],0)/anchors.length,mz=Math.max(...anchors.map(p=>p[2])),mx=Math.max(...anchors.map(p=>Math.abs(p[0])));
 if(![my,mz,mx].every(Number.isFinite)||mx<.005||mx>.07)throw Error("Invalid viseme anchors");
 const values=VISEME_CHANNELS.map(()=>new Float32Array(count*3)),affected=[0,0,0],max=[0,0,0];
 for(let i=0;i<=14516;i++){
  if(!retained.has(i))continue;
  const x=position(i,0),y=position(i,1),z=position(i,2),sx=Math.sign(x),sy=Math.sign(y-my);
  const local=bell(Math.abs(x),0,mx+.014)*bell(y,my,.023)*smooth((z-mz+.022)/.016);
  const side=bell(Math.abs(x),mx*.78,.024)*bell(y,my,.02)*smooth((z-mz+.022)/.016);
  const deltas=[[-sx*.0028*side,sy*.0011*local,.0032*local],[sx*.004*side,0,-.0009*local],[0,-sy*.0016*local,.0005*local]];
  deltas.forEach((d,k)=>{const v=Math.hypot(...d);if(v<.00001)return;values[k].set(d,i*3);affected[k]++;max[k]=Math.max(max[k],v);});
 }
 return {values,affected,max};
}
