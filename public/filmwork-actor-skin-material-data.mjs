// Candidate-only subtle skin material response in undeformed model coordinates.
// No new facial geometry, morph channels, or baked source texture changes.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const smooth=v=>{v=clamp(v,0,1);return v*v*(3-2*v);};
export function skinResponse(x,y,z){
 if(![x,y,z].every(Number.isFinite))return {warmth:0,roughness:.76};
 const xx=Math.abs(x);
 const cheek=Math.exp(-(((xx-.045)/.027)**2+((y+.012)/.033)**2+((z+.018)/.045)**2));
 const nose=Math.exp(-((xx/.022)**2+((y-.023)/.025)**2+((z-.006)/.031)**2));
 const face=smooth((z+.075)/.035)*smooth((y+.09)/.035)*smooth((.115-y)/.035);
 return {warmth:clamp(face*(.045*cheek+.025*nose),0,.07),roughness:clamp(.78-.10*face*nose+.055*face*cheek,.65,.85)};
}
export function skinMaterialField({count,position,indices,mouthAnchors}){
 if(count!==21833||!mouthAnchors.length)throw Error("Unverified skin response topology");
 const anchors=mouthAnchors.map(([i])=>[position(i,1),position(i,2)]);
 const my=anchors.reduce((s,p)=>s+p[0],0)/anchors.length,mz=Math.max(...anchors.map(p=>p[1]));
 if(!Number.isFinite(my)||!Number.isFinite(mz)||my<1.35||my>1.5)throw Error("Invalid skin response anchors");
 const values=new Float32Array(count*2);
 for(let i=0;i<count;i++)values[i*2+1]=.76;
 let affected=0;
 for(const i of new Set(indices)){
  if(i>14516)continue;
  const r=skinResponse(position(i,0),position(i,1)-my,position(i,2)-mz);
  values[i*2]=r.warmth;values[i*2+1]=r.roughness;if(r.warmth>.001)affected++;
 }
 return {values,affected};
}
