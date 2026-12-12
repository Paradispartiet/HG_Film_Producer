// Candidate-only procedural hair caps; source meshes, skeletons and animation clips unchanged.
export const HAIR_STYLES=Object.freeze([{id:"none",label:"Uten hår"},{id:"buzz",label:"Kortklipt"},{id:"part",label:"Sideskill"},{id:"swept",label:"Bakovergredd"}].map(Object.freeze));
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
 return result;
}
export function hairMesh(fit,id){
 const style=hairStyle(id).id;
 if(style==="none")return null;
 const {top,cx,cz,rx,rz}=fit,segments=64,rings=20,positions=[],colors=[],indices=[];
 const bulk={buzz:.004,part:.013,swept:.019}[style];
 const ry=.101,cy=top-ry;
 function vertex(x,y,z,shade){positions.push(x,y,z);colors.push(shade,shade,shade);}
 vertex(cx,top+bulk,cz,.95);
 for(let j=1;j<=rings;j++)for(let i=0;i<segments;i++){
  const a=2*Math.PI*i/segments,front=Math.cos(a),side=Math.sin(a),u=j/rings;
  const edge=1.62-.43*front+.06*Math.cos(2*a);
  const theta=edge*u,sin=Math.sin(theta),cos=Math.cos(theta);
  const ridge=style==="part"?Math.pow(Math.max(0,Math.cos(a-.6)),4)*Math.sin(Math.PI*u)*.007:style==="swept"?Math.max(0,front)*Math.sin(Math.PI*u)*.013:0;
  const texture=style==="buzz"?0:.0012*Math.sin(14*a+5*u+(style==="swept"?2*u:0))*Math.sin(Math.PI*u);
  const radial=bulk*(.65+.35*Math.max(0,cos))+texture;
  const x=cx+(rx+radial+.003)*sin*side;
  const z=cz+(rz+radial+.003)*sin*front;
  const y=cy+(ry+bulk)*cos+ridge+texture;
  vertex(x,y,z,.87+.11*(.5+.5*Math.sin(14*a+5*u)));
 }
 for(let i=0;i<segments;i++)indices.push(0,1+i,1+(i+1)%segments);
 for(let j=1;j<rings;j++)for(let i=0;i<segments;i++){const a=1+(j-1)*segments+i,b=1+(j-1)*segments+(i+1)%segments,c=a+segments,d=b+segments;indices.push(a,c,b,b,c,d);}
 return {positions,colors,indices,style};
}
