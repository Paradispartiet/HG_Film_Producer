// Two independently verified eyeball components in each of the original candidate meshes.
export const EYE_RANGES=Object.freeze([[17001,17080],[17081,17160]].map(Object.freeze));
export const EYE_COLORS=Object.freeze({brown:0x65442a,hazel:0x747344,blue:0x547a91,grey:0x68777d});
export function eyeColorFor(id){return id==="actor-02"?"brown":"hazel";}
export function eyeGeometry(indices,position){
 const centers=EYE_RANGES.map(([lo,hi])=>{
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
  for(let i=lo;i<=hi;i++)for(let k=0;k<3;k++){const v=position(i,k);if(!Number.isFinite(v))throw Error("Invalid eye position");min[k]=Math.min(min[k],v);max[k]=Math.max(max[k],v);}
  const center=min.map((x,k)=>(x+max[k])/2),radius=min.map((x,k)=>(max[k]-x)/2);
  if(radius.some(r=>r<.013||r>.018))throw Error("Unexpected eye size");
  return {center,radius};
 });
 const eyes=[],body=[],counts=[0,0],region=i=>EYE_RANGES.findIndex(([lo,hi])=>i>=lo&&i<=hi);
 for(let i=0;i<indices.length;i+=3){
  const t=indices.slice(i,i+3),r=t.map(region);if(r.some(x=>x!==r[0])&&r.some(x=>x>=0))throw Error("Cross-eye triangle");
  if(r[0]>=0){counts[r[0]]++;eyes.push(...t);}else body.push(...t);
 }
 if(counts.some(n=>n!==140))throw Error("Unexpected eyeball triangles");
 return {eyes,body,counts,centers};
}
