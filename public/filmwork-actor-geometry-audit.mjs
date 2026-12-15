// Reusable geometry audit. The accessor adapter is deliberately independent of WebGL.
export function auditActorGeometry({vertices,indices,jointCount,headJoint,position,normal,weight,joint,index}){
 if(!Number.isInteger(vertices)||vertices<3||!Number.isInteger(indices)||indices%3||indices<3)throw Error("Invalid geometry dimensions");
 let minY=Infinity,maxY=-Infinity;
 for(let i=0;i<vertices;i++){const p=[position(i,0),position(i,1),position(i,2)];if(!p.every(Number.isFinite))throw Error("Non-finite position");minY=Math.min(minY,p[1]);maxY=Math.max(maxY,p[1]);}
 const cutoff=minY+.89*(maxY-minY),seen=new Set();
 const report={vertices,triangles:indices/3,headVertices:0,headTriangles:0,lowHeadWeight:0,invalidNormals:0,invalidWeights:0,invalidJoints:0,degenerate:0,duplicate:0,flippedHeadTriangles:0,longHeadTriangles:0,maxHeadEdge:0};
 for(let i=0;i<vertices;i++){
  const length=Math.hypot(normal(i,0),normal(i,1),normal(i,2));
  if(!Number.isFinite(length)||Math.abs(length-1)>.02)report.invalidNormals++;
  let sum=0,head=0,invalid=false;
  for(let k=0;k<4;k++){const w=weight(i,k),j=joint(i,k);if(!Number.isFinite(w)||w<0||w>1)invalid=true;sum+=w;if(!Number.isInteger(j)||j<0||j>=jointCount)report.invalidJoints++;if(j===headJoint)head+=w;}
  if(invalid||!Number.isFinite(sum)||Math.abs(sum-1)>.01)report.invalidWeights++;
  if(position(i,1)>cutoff){report.headVertices++;if(head<.5)report.lowHeadWeight++;}
 }
 const vec=i=>[position(i,0),position(i,1),position(i,2)];
 for(let i=0;i<indices;i+=3){
  const ids=[index(i),index(i+1),index(i+2)];if(ids.some(v=>!Number.isInteger(v)||v<0||v>=vertices))throw Error("Invalid triangle index");
  const key=ids.slice().sort((a,b)=>a-b).join(",");if(seen.has(key))report.duplicate++;seen.add(key);
  const [u,v,w]=ids.map(vec),d=v.map((x,j)=>x-u[j]),e=w.map((x,j)=>x-u[j]),c=[d[1]*e[2]-d[2]*e[1],d[2]*e[0]-d[0]*e[2],d[0]*e[1]-d[1]*e[0]];
  if(Math.hypot(...c)/2<1e-10)report.degenerate++;
  if(ids.every(k=>position(k,1)>cutoff)){
   report.headTriangles++;const edge=Math.max(Math.hypot(...d),Math.hypot(...e),Math.hypot(...v.map((x,j)=>x-w[j])));
   report.maxHeadEdge=Math.max(report.maxHeadEdge,edge);if(edge>.07)report.longHeadTriangles++;
   const n=[0,1,2].map(k=>ids.reduce((sum,id)=>sum+normal(id,k),0));if(c.reduce((sum,x,j)=>sum+x*n[j],0)<0)report.flippedHeadTriangles++;
  }
 }
 return report;
}
