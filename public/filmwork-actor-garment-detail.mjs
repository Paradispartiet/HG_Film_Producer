// Raised seam/cuff/collar bands and subtle rest-pose folds. No source mesh edits.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const point=(a,i)=>a.slice(i*3,i*3+3);
const dist=(a,b)=>Math.hypot(...a.map((v,k)=>v-b[k]));
const mix=(a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t);
const lift=(p,n,d)=>p.map((v,k)=>v+n[k]*d);
function edgeKey(p){return p.map(v=>Math.round(v*100000)).join(",");}
export function detailGarment(data,kind){
 if(!data||!["top","trousers","shoes"].includes(kind))throw Error("Invalid garment detail input");
 const n=data.vertices.length,positions=data.positions.slice(),normals=data.normals.slice(),colors=data.colors.slice(),vertices=data.vertices.slice(),indices=data.indices.slice();
 const top=Math.max(...Array.from({length:n},(_,i)=>positions[i*3+1])),bottom=Math.min(...Array.from({length:n},(_,i)=>positions[i*3+1])),height=top-bottom;
 if(height<=0||positions.length!==n*3||normals.length!==n*3||colors.length!==n*3)throw Error("Invalid garment detail geometry");
 const foldAmplitude=({shirt:.0008,sweater:.0013,jacket:.00055,straight:.0006,denim:.00105,wide:.00115,trainer:.0003,formal:.00012,boot:.00045})[data.style]??.0005;
 for(let i=0;i<n;i++){
  const [x,y,z]=point(data.positions,i),u=(y-bottom)/height;
  const edgeFade=Math.sin(Math.PI*clamp(u,0,1));
  const zone=kind==="trousers"?.35+.65*Math.exp(-((u-.43)**2)/.035):kind==="top"?.4+.6*Math.exp(-((u-.29)**2)/.04):.4+.6*Math.exp(-((u-.63)**2)/.06);
  const fold=foldAmplitude*edgeFade*zone*Math.sin(y*116+x*39)*Math.sin(z*34+x*17);
  for(let k=0;k<3;k++)positions[i*3+k]+=normals[i*3+k]*fold;
 }
 // Weld coincident positions for edge detection only, to ignore UV splits.
 const keys=Array.from({length:n},(_,i)=>edgeKey(point(data.positions,i))),edges=new Map();
 for(let i=0;i<data.indices.length;i+=3){
  const tri=data.indices.slice(i,i+3);
  for(let k=0;k<3;k++){
   const a=tri[k],b=tri[(k+1)%3],c=tri[(k+2)%3],key=[keys[a],keys[b]].sort().join("|");
   if(keys[a]===keys[b])continue;
   const prior=edges.get(key);if(prior)prior.count++;else edges.set(key,{a,b,c,count:1});
  }
 }
 const bands={collar:0,cuff:0,hem:0,waist:0,opening:0,edge:0,collarReturn:0,collarBridge:0},detailStart=indices.length/3;
 const collarReturns=[],collarSeams=[];
 if(kind==="top"&&(!Array.isArray(data.shellOffsets)||data.shellOffsets.length!==n||!data.shellOffsets.every(v=>Number.isFinite(v)&&v>=.003)))throw Error("Missing collar shell clearances");
 function classify(mid){
  const [x,y]=mid,u=(y-bottom)/height;
  if(kind==="top"){if(Math.abs(x)>.19)return "cuff";if(u>.72&&Math.abs(x)<.15)return "collar";if(u<.16)return "hem";}
  if(kind==="trousers"){if(u<.18)return "hem";if(u>.8)return "waist";}
  if(kind==="shoes"&&u>.55)return "opening";
  return "edge";
 }
 // Join the collar boundary by welded source keys. Smooth only along existing
 // adjacent edges, never across separate openings or into the neck cavity.
 const collarEdges=[...edges.values()].filter(({a,b,c,count})=>count===1&&classify(mix(point(positions,a),point(positions,b),.5))==="collar"&&dist(point(positions,a),point(positions,b))>=.0001&&dist(point(positions,a),point(positions,c))>=.0001&&dist(point(positions,b),point(positions,c))>=.0001);
 const collarNodes=new Map();
 function node(i){
  const key=keys[i];
  if(!collarNodes.has(key))collarNodes.set(key,{i,neighbors:new Set()});
  return collarNodes.get(key);
 }
 for(const {a,b} of collarEdges){node(a).neighbors.add(keys[b]);node(b).neighbors.add(keys[a]);}
 const rounded=new Map();
 for(const [key,{i,neighbors}] of collarNodes){
  const p=point(positions,i),nrm=point(normals,i);
  if(neighbors.size!==2){rounded.set(key,p);continue;}
  const [a,b]=[...neighbors].map(k=>point(positions,collarNodes.get(k).i));
  const target=mix(a,b,.5),delta=target.map((v,k)=>v-p[k]);
  // Tangent-only smoothing, bounded to avoid shrinking through source skin.
  const nn=nrm.reduce((n,v)=>n+v*v,0)||1,normalComponent=delta.reduce((n,v,k)=>n+v*nrm[k],0)/nn;
  const tangent=delta.map((v,k)=>v-normalComponent*nrm[k]),length=Math.hypot(...tangent);
  const scale=Math.min(.45,.0022/Math.max(length,1e-9));
  rounded.set(key,p.map((v,k)=>v+tangent[k]*scale));
 }
 for(const {a,b,c,count} of edges.values()){
  if(count!==1)continue;
  const pa=point(positions,a),pb=point(positions,b),pc=point(positions,c),na=point(normals,a),nb=point(normals,b),mid=mix(pa,pb,.5);
  if(dist(pa,pb)<.0001||dist(pa,pc)<.0001||dist(pb,pc)<.0001)continue;
  const type=classify(mid),width=(type==="collar"?(data.style==="jacket"?.006:.004):type==="cuff"||type==="hem"||type==="waist"?(data.style==="sweater"?.004:.003):.0015);
  const ta=clamp(width/dist(pa,pc),.03,.22),tb=clamp(width/dist(pb,pc),.03,.22),raise=type==="collar"?.0018:.0012;
  const collar=type==="collar",edgeA=collar?rounded.get(keys[a])||pa:pa,edgeB=collar?rounded.get(keys[b])||pb:pb;
  const q=[lift(edgeA,na,raise),lift(edgeB,nb,raise),lift(mix(pb,pc,tb),nb,raise),lift(mix(pa,pc,ta),na,raise)];
  const offset=vertices.length;
  for(let k=0;k<4;k++){const v=k===0||k===3?a:b;vertices.push(data.vertices[v]);positions.push(...q[k]);normals.push(...point(normals,v));const color=point(colors,v).map(x=>x*(type==="collar"?.79:.86));colors.push(...color);}
  indices.push(offset,offset+1,offset+2,offset,offset+2,offset+3);bands[type]++;
  // Turn the raised collar edge back toward the source skin. No cap across the neck.
  // Each outer/inner pair retains the same source vertex and bone weights.
  if(type==="collar"){
   // A continuous seam uses a common rounded edge at each welded node.
   // Bridge the original garment edge to the rounded lip without moving skin.
   const bridge=vertices.length;
   for(let k=0;k<4;k++){
    const v=k%2===0?a:b;
    vertices.push(data.vertices[v]);positions.push(...[pa,pb,q[0],q[1]][k]);normals.push(...point(normals,v));colors.push(...point(colors,v).map(x=>x*.88));
   }
   indices.push(bridge,bridge+2,bridge+1,bridge+1,bridge+2,bridge+3);
   bands.collarBridge++;collarSeams.push({bridge,a,b,shiftA:dist(pa,edgeA),shiftB:dist(pb,edgeB)});
   const depthA=Math.min(.018,Math.max(.001,data.shellOffsets[a]-.0025));
   const depthB=Math.min(.018,Math.max(.001,data.shellOffsets[b]-.0025));
   const start=vertices.length,returnPoints=[q[0],q[1],lift(pa,na,-depthA),lift(pb,nb,-depthB)];
   for(let k=0;k<4;k++){
    const v=k%2===0?a:b;vertices.push(data.vertices[v]);positions.push(...returnPoints[k]);normals.push(...point(normals,v));
    colors.push(...point(colors,v).map(x=>x*(k<2?.83:.73)));
   }
   indices.push(start,start+2,start+1,start+1,start+2,start+3);
   bands.collarReturn++;collarReturns.push({start,depthA,depthB});
  }
 }
 return {...data,vertices,positions,normals,colors,indices,detail:{baseVertices:n,baseTriangles:detailStart,detailTriangles:indices.length/3-detailStart,bands,collarReturns,collarSeams,collarNodes:collarNodes.size,roundedNodes:[...collarNodes.values()].filter(n=>n.neighbors.size===2).length,foldAmplitude,method:kind==="top"?"connected-rounded-collar-v3":"raised-edge-bands-v2"}};
}
