// Candidate upper-body garment shells derived from the source skin; not cloth simulation.
export const TOP_STYLES=Object.freeze([{id:"surface",label:"Standardkostyme"},{id:"shirt",label:"Kortermet skjorte"},{id:"sweater",label:"Genser"},{id:"jacket",label:"Jakke"}].map(Object.freeze));
export const topStyle=id=>TOP_STYLES.find(s=>s.id===id)||TOP_STYLES[0];
const SPECS=Object.freeze({shirt:{offset:.006,sleeve:"short",roughness:.83},sweater:{offset:.011,sleeve:"long",roughness:.97},jacket:{offset:.017,sleeve:"long",roughness:.72}});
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
  if(y>=.49&&y<=.87&&other<.26&&torso+sleeve>=.74&&(spec.sleeve!=="short"||lower<.12))allowed[i]=1;
 }
 const source=[];for(let i=0;i<indices.length;i+=3){const a=indices[i],b=indices[i+1],c=indices[i+2];if(allowed[a]&&allowed[b]&&allowed[c])source.push(a,b,c);}
 const vertices=[...new Set(source)],map=new Map(vertices.map((v,i)=>[v,i])),positions=[],normals=[],colors=[];
 if(source.length<300)throw Error("Incomplete upper garment");
 for(const v of vertices){const x=position(v,0),y=(position(v,1)-min)/h,z=position(v,2);
  const front=z>.07,zip=style==="jacket"&&front&&Math.abs(x)<.009&&y<.82;
  const rib=style==="sweater"?.0011*Math.sin(x*460):0;
  const hem=.75+.25*Math.min(1,Math.max(0,(y-.49)/.035)),offset=(spec.offset+rib)*hem;
  for(let k=0;k<3;k++){const n=normal(v,k);positions.push(position(v,k)+n*offset);normals.push(n);}
  const shade=zip?.42:style==="shirt"?.94+.035*Math.sin(x*220):style==="sweater"?.82+.12*Math.sin(x*460)**2:.9+.07*Math.sin(y*100)**2;colors.push(shade,shade,shade);
 }
 return {style,vertices,indices:source.map(v=>map.get(v)),positions,normals,colors,roughness:spec.roughness};
}
