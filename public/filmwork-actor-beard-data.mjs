// Experimental facial-hair shells on verified candidate skin triangles.
import {MOUTH_DELTAS} from "./filmwork-actor-mouth-transfer-data.mjs";
export const BEARD_STYLES=Object.freeze([{id:"none",label:"Glattbarbert"},{id:"stubble",label:"Skjeggstubb"},{id:"mustache",label:"Bart"},{id:"goatee",label:"Hakeskjegg"},{id:"full",label:"Fullskjegg"}].map(Object.freeze));
export const beardStyle=id=>BEARD_STYLES.find(s=>s.id===id)||BEARD_STYLES[0];
const LENGTHS=Object.freeze({stubble:.0009,mustache:.0025,goatee:.0045,full:.0055});
export function beardRegions({count,position,normal,indices}){
 if(count!==21833||indices.length%3)throw Error("Unverified beard topology");
 const a=MOUTH_DELTAS.map(([i])=>[position(i,1),position(i,2)]);
 const my=a.reduce((n,p)=>n+p[0],0)/a.length,mz=Math.max(...a.map(p=>p[1]));
 if(!Number.isFinite(my)||!Number.isFinite(mz)||my<1.35||my>1.5)throw Error("Unexpected mouth anchors");
 function region(i){
  if(i>14516)return "";
  const x=Math.abs(position(i,0)),y=position(i,1)-my,z=position(i,2),nz=normal(i,2);
  if(z<mz-.065||nz<-.1)return "";
  if(x<.033&&y>.015&&y<.031&&z>mz-.012&&!(x<.008&&y>.021))return "mustache";
  if(y<-.006&&y>-.03&&x<.048&&z>mz-.052)return "chin";
  if(x>.035&&x<.077&&y>-.016&&y<.043&&z>mz-.061)return "cheek";
  return "";
 }
 const result={mustache:[],chin:[],cheek:[]};
 for(let i=0;i<indices.length;i+=3){const t=[indices[i],indices[i+1],indices[i+2]],r=region(t[0]);if(r&&t.every(v=>region(v)===r))result[r].push(...t);}
 if(Object.values(result).some(v=>v.length<30))throw Error("Missing facial hair region");
 return result;
}
export function beardMesh(regions,id){
 const style=beardStyle(id).id;if(style==="none")return null;
 const source=style==="mustache"?regions.mustache:style==="goatee"?regions.chin:[...regions.mustache,...regions.chin,...regions.cheek];
 const vertices=[...new Set(source)],map=new Map(vertices.map((v,i)=>[v,i]));
 return {style,vertices,indices:source.map(v=>map.get(v)),length:LENGTHS[style]};
}

// Feather exposed triangle edges into shorter facial hair. Preserve source vertices and skinning.
export function beardDetail(mesh){
 const counts=new Map();
 for(let i=0;i<mesh.indices.length;i+=3){
  const tri=mesh.indices.slice(i,i+3);
  for(let j=0;j<3;j++){
   const a=tri[j],b=tri[(j+1)%3],key=Math.min(a,b)+":"+Math.max(a,b);
   counts.set(key,(counts.get(key)||0)+1);
  }
 }
 const boundary=new Set();
 for(const [key,count] of counts)if(count===1)for(const v of key.split(":"))boundary.add(Number(v));
 const lengths=[],shades=[];
 for(let i=0;i<mesh.vertices.length;i++){
  const v=mesh.vertices[i],variation=Math.sin(v*12.9898)**2;
  lengths.push(mesh.length*(boundary.has(i)?.35+.35*variation:.8+.35*variation));
  shades.push(.65+.25*variation+.1*Math.sin(v*78.233)**2);
 }
 return {lengths,shades,boundary:boundary.size};
}

// RC17: a continuous skin-attached density field, rather than a stubble shell.
const smooth=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);};
export function stubbleDensity(x,y,z,nz){
 if(![x,y,z,nz].every(Number.isFinite))return 0;
 x=Math.abs(x);
 const lipClearance=smooth((Math.hypot(x/.038,y/.013)-1)/.8);
 const front=smooth((z+.068)/.025)*smooth((nz+.18)/.45);
 const edge=smooth((.079-x)/.017)*smooth((y+.058)/.018)*smooth((.043-y)/.014);
 const chin=smooth((-.004-y)/.016)*smooth((.060-x)/.02);
 const cheek=smooth((x-.026)/.021)*smooth((.043-y)/.019);
 const upper=smooth((y-.013)/.009)*smooth((.033-y)/.009)*smooth((.034-x)/.012)*smooth((x-.004)/.007);
 return Math.max(chin*.9,cheek*.76,upper*.64)*lipClearance*front*edge;
}
export function stubbleMask({count,position,normal,indices}){
 if(count!==21833||indices.length%3)throw Error("Unverified stubble topology");
 const anchors=MOUTH_DELTAS.map(([i])=>[position(i,1),position(i,2)]);
 const my=anchors.reduce((a,p)=>a+p[0],0)/anchors.length,mz=Math.max(...anchors.map(p=>p[1]));
 if(!Number.isFinite(my)||!Number.isFinite(mz)||my<1.35||my>1.5)throw Error("Unexpected stubble mouth anchors");
 const values=new Float32Array(count),retained=new Set(indices);
 let affected=0,max=0;
 for(const i of retained){
  if(i>14516)continue;
  const v=stubbleDensity(position(i,0),position(i,1)-my,position(i,2)-mz,normal(i,2));
  values[i]=v;if(v>0){affected++;max=Math.max(max,v);}
 }
 if(affected<30)throw Error("Missing stubble surface");
 return {values,affected,max};
}

// Stable average coverage when follicles become smaller than a screen pixel.
// Keep pigment bounded; preserve the continuous anatomical density mask.
export const STUBBLE_LOOK=Object.freeze({frequency:1450,clusterFrequency:460,base:.34,grain:.44,average:.52,fadeStart:.35,fadeEnd:1.5,pigment:.90,clusterWeight:.32});
export function stubbleCoverage(density,grain,footprint,enabled=true){
 if(!enabled||![density,grain,footprint].every(Number.isFinite))return 0;
 const c=x=>Math.max(0,Math.min(1,x)),p=STUBBLE_LOOK;
 const fade=smooth((Math.max(0,footprint)-p.fadeStart)/(p.fadeEnd-p.fadeStart));
 const detail=smooth((c(grain)-.38)/.4);
 return c(density)*(p.base+p.grain*(detail*(1-fade)+p.average*fade));
}
export function layeredStubbleCoverage(density,fine,coarse,footprint,enabled=true){
 if(!enabled||![density,fine,coarse,footprint].every(Number.isFinite))return 0;
 const p=STUBBLE_LOOK;
 return stubbleCoverage(density,fine,footprint)*(1-p.clusterWeight)+stubbleCoverage(density,coarse,footprint*p.clusterFrequency/p.frequency)*p.clusterWeight;
}
