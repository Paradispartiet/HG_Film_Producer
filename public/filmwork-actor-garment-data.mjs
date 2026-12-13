// Candidate upper-body garment shells derived from the source skin; not cloth simulation.
export const TOP_STYLES=Object.freeze([{id:"surface",label:"Standardkostyme"},{id:"shirt",label:"Kortermet skjorte"},{id:"sweater",label:"Genser"},{id:"jacket",label:"Jakke"}].map(Object.freeze));
export const topStyle=id=>TOP_STYLES.find(s=>s.id===id)||TOP_STYLES[0];
const SPECS=Object.freeze({shirt:{offset:.006,sleeve:"short",roughness:.83},sweater:{offset:.011,sleeve:"long",roughness:.97},jacket:{offset:.017,sleeve:"long",roughness:.72}});
const cap=v=>Math.max(0,Math.min(1,v));
const smooth=v=>{v=cap(v);return v*v*(3-2*v);};
// Rest-pose tailoring only: retain original skin weights and a positive shell offset.
export function tailoredOffset(kind,style,{x,y,z}){
 if(![x,y,z].every(Number.isFinite))throw Error("Invalid tailoring coordinates");
 if(kind==="top"){
  const spec=SPECS[style];if(!spec)throw Error("Unknown tailored top");
  const hem=.78+.22*smooth((y-.49)/.035);
  const shoulder=smooth((y-.71)/.10)*smooth((.89-y)/.045);
  const waist=smooth((y-.52)/.07)*smooth((.68-y)/.06);
  const arm=smooth((Math.abs(x)-.12)/.15);
  const ease=(style==="jacket"?.0045:style==="sweater"?.0028:.0015)*shoulder*(1-.65*arm);
  const taper=(style==="jacket"?.002:style==="shirt"?.0014:.0006)*waist*(1-arm);
  const rib=style==="sweater"?.0007*Math.sin(x*460):0;
  return Math.max(.003,(spec.offset+ease-taper+rib)*hem);
 }
 if(kind!=="trousers"&&kind!=="shoes")throw Error("Unknown garment kind");
 const base=(kind==="trousers"?{straight:.007,denim:.009,wide:.019}:{trainer:.012,formal:.007,boot:.013})[style];
 if(!base)throw Error("Unknown lower garment");
 if(kind==="shoes")return base+.0015*smooth((.03-y)/.018)+(style==="boot"?.0015*smooth((y-.06)/.045):0);
 const knee=smooth((y-.18)/.06)*smooth((.36-y)/.07);
 const ankle=smooth((.16-y)/.095);
 const fold=.00065*knee*Math.sin(y*140+x*35);
 return Math.max(.003,base+fold+(style==="wide"?.006*ankle:style==="denim"?-.0012*ankle:0));
}
// A shared waist band overlaps the trouser rise. Neck clearance follows the
// source neck, not the bounding height of the generated shell.
export function upperCoverage({x,y,torso,upper,lower,other,style}){
 const short=style==="shirt",sleeve=short?upper:upper+lower;
 const central=Math.abs(x)<.18,waist=central&&y>=.475&&y<.53&&torso>=.52&&other<.48;
 const shoulder=central&&y>=.79&&y<=.877&&torso+upper>=.65&&other<.35;
 const regular=y>=.49&&y<=.87&&other<.26&&torso+sleeve>=.74;
 return (waist||shoulder||regular)&&(!short||lower<.12);
}
export function garmentMesh({count,position,normal,joint,weight,bones,indices},id){
 const style=topStyle(id).id;if(style==="surface")return null;
 if(count!==21833||bones.length!==53||indices.length%3)throw Error("Unverified garment topology");
 const spec=SPECS[style],names=new Set(bones);
 for(const name of ["pelvis","spine_01","spine_02","spine_03","upperarm_l","upperarm_r","lowerarm_l","lowerarm_r","head","hand_l","hand_r"])if(!names.has(name))throw Error("Missing garment joint");
 let min=Infinity,max=-Infinity;for(let i=0;i<count;i++){const y=position(i,1);min=Math.min(min,y);max=Math.max(max,y);}
 const h=max-min,allowed=new Uint8Array(count);
 for(let i=0;i<=14516;i++){
  const y=(position(i,1)-min)/h;
  let torso=0,upper=0,lower=0,other=0;
  for(let k=0;k<4;k++){const name=bones[joint(i,k)],w=weight(i,k);if(!Number.isFinite(w)||w<0)throw Error("Invalid garment skin weight");
   if(/^(pelvis|spine_|clavicle_)/.test(name))torso+=w;else if(/^upperarm_/.test(name))upper+=w;else if(/^lowerarm_/.test(name))lower+=w;else other+=w;
  }
  const sleeve=spec.sleeve==="short"?upper:upper+lower;
  if(upperCoverage({x:position(i,0),y,torso,upper,lower,other,style}))allowed[i]=1;
 }
 const source=[];for(let i=0;i<indices.length;i+=3){const a=indices[i],b=indices[i+1],c=indices[i+2];if(allowed[a]&&allowed[b]&&allowed[c])source.push(a,b,c);}
 const vertices=[...new Set(source)],map=new Map(vertices.map((v,i)=>[v,i])),positions=[],normals=[],colors=[],shellOffsets=[];
 if(source.length<300)throw Error("Incomplete upper garment");
 for(const v of vertices){const x=position(v,0),y=(position(v,1)-min)/h,z=position(v,2);
  const front=z>.07,zip=style==="jacket"&&front&&Math.abs(x)<.009&&y<.82;
  const offset=tailoredOffset("top",style,{x,y,z});shellOffsets.push(offset);
  for(let k=0;k<3;k++){const n=normal(v,k);positions.push(position(v,k)+n*offset);normals.push(n);}
  const shade=zip?.42:style==="shirt"?.94+.035*Math.sin(x*220):style==="sweater"?.82+.12*Math.sin(x*460)**2:.9+.07*Math.sin(y*100)**2;colors.push(shade,shade,shade);
 }
 return {style,vertices,indices:source.map(v=>map.get(v)),positions,normals,colors,shellOffsets,roughness:spec.roughness};
}

// Separate lower garments; keep the original clothing base beneath the shells.
export const TROUSER_STYLES=Object.freeze([{id:"surface",label:"Standardbukse"},{id:"straight",label:"Rett bukse"},{id:"denim",label:"Jeans"},{id:"wide",label:"Vid bukse"}].map(Object.freeze));
export const SHOE_STYLES=Object.freeze([{id:"surface",label:"Standardsko"},{id:"trainer",label:"Joggesko"},{id:"formal",label:"Pensko"},{id:"boot",label:"Støvler"}].map(Object.freeze));
export const trouserStyle=id=>TROUSER_STYLES.find(s=>s.id===id)||TROUSER_STYLES[0];
export const shoeStyle=id=>SHOE_STYLES.find(s=>s.id===id)||SHOE_STYLES[0];
export function lowerGarmentMesh(input,kind,id){
 const {count,position,normal,joint,weight,bones,indices}=input,style=(kind==="trousers"?trouserStyle:shoeStyle)(id).id;
 if(style==="surface")return null;
 if(!["trousers","shoes"].includes(kind)||count!==21833||bones.length!==53||indices.length%3)throw Error("Invalid lower garment input");
 let min=Infinity,max=-Infinity;for(let i=0;i<count;i++){const y=position(i,1);min=Math.min(min,y);max=Math.max(max,y);}
 const height=max-min,allowed=new Uint8Array(count);
 for(let i=0;i<=14516;i++){
  const y=(position(i,1)-min)/height;let leg=0,foot=0;
  for(let k=0;k<4;k++){const name=bones[joint(i,k)],w=weight(i,k);if(!Number.isFinite(w)||w<0)throw Error("Invalid skin weight");if(/^(thigh_|calf_|pelvis$)/.test(name))leg+=w;else if(/^(foot_|ball_)/.test(name))foot+=w;}
  if(kind==="trousers"?y>=.055&&y<=.53&&leg>=.74:y<= (style==="boot"?.125:.075)&&foot+leg>=.94&&(foot>=.5||style==="boot"))allowed[i]=1;
 }
 const source=[];for(let i=0;i<indices.length;i+=3){const a=indices[i],b=indices[i+1],c=indices[i+2];if(allowed[a]&&allowed[b]&&allowed[c])source.push(a,b,c);}
 const vertices=[...new Set(source)],map=new Map(vertices.map((v,i)=>[v,i])),positions=[],normals=[],colors=[];
 if(source.length<90)throw Error("Incomplete lower garment");
 for(const v of vertices){const x=position(v,0),y=(position(v,1)-min)/height,z=position(v,2);
  const offset=tailoredOffset(kind,style,{x,y,z});
  for(let k=0;k<3;k++){const n=normal(v,k);positions.push(position(v,k)+n*offset);normals.push(n);}
  const sole=kind==="shoes"&&y<.018,shade=sole?.52:style==="denim"?.85+.12*Math.sin(y*700)**2:style==="formal"?.98:.9+.07*Math.sin(z*250)**2;colors.push(shade,shade,shade);
 }
 return {style,vertices,indices:source.map(v=>map.get(v)),positions,normals,colors,roughness:style==="formal"?.42:style==="denim"?.96:.83};
}
