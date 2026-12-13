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
