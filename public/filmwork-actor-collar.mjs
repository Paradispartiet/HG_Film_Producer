// RC21.2: resample real garment neckline paths; retain fallback at ambiguous branches.
const sub=(a,b)=>a.map((v,k)=>v-b[k]),add=(a,b)=>a.map((v,k)=>v+b[k]),mul=(a,s)=>a.map(v=>v*s),dot=(a,b)=>a.reduce((s,v,k)=>s+v*b[k],0),len=a=>Math.hypot(...a),mix=(a,b,t)=>add(mul(a,1-t),mul(b,t)),unit=a=>{const n=len(a);if(n<1e-9)throw Error("Degenerate collar direction");return mul(a,1/n);};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const point=(a,i)=>a.slice(i*3,i*3+3);
const SPECS={shirt:[.009,.0025],sweater:[.012,.0035],jacket:[.016,.0045]};
function weights(a,b,t){
 const w=new Map();for(const [p,s] of [[a,1-t],[b,t]])p.joints.forEach((j,k)=>w.set(j,(w.get(j)||0)+p.weights[k]*s));
 const best=[...w].filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]||a[0]-b[0]).slice(0,4),total=best.reduce((s,p)=>s+p[1],0);
 if(total<=0)throw Error("Invalid collar weights");const joints=best.map(p=>p[0]),weights=best.map(p=>p[1]/total);while(joints.length<4){joints.push(0);weights.push(0);}return {joints,weights};
}
export function collarPaths(d){
 const nodes=new Map(),edges=new Map(),key=i=>point(d.positions,i).map(v=>Math.round(v*100000)).join(",");
 function node(k,i){if(!nodes.has(k))nodes.set(k,{i,edges:[]});return nodes.get(k);}
 for(const s of d.detail.collarSeams){
  const a=key(s.a),b=key(s.b);if(a===b)continue;
  const e={a,b,seam:s};edges.set(s.bridge,e);node(a,s.bridge+2).edges.push(e);node(b,s.bridge+3).edges.push(e);
 }
 const paths=[],seen=new Set();let ambiguous=0;
 for(const start of nodes.keys()){
  if(seen.has(start))continue;
  const stack=[start],component=[],set=new Set();seen.add(start);
  while(stack.length){const k=stack.pop();component.push(k);for(const e of nodes.get(k).edges){set.add(e);const q=e.a===k?e.b:e.a;if(!seen.has(q)){seen.add(q);stack.push(q);}}}
  const ends=component.filter(k=>nodes.get(k).edges.length===1),closed=ends.length===0;
  if(component.length<3||component.some(k=>nodes.get(k).edges.length>2)||(!closed&&ends.length!==2)){ambiguous+=set.size;continue;}
  const anchorKeys=[],used=new Set(),first=closed?component[0]:ends[0];let k=first;
  for(;;){anchorKeys.push(k);const e=nodes.get(k).edges.find(e=>!used.has(e));if(!e)break;used.add(e);k=e.a===k?e.b:e.a;if(k===first)break;}
  if(used.size!==set.size||anchorKeys.length<3){ambiguous+=set.size;continue;}
  paths.push({closed,anchors:anchorKeys.map(k=>nodes.get(k).i),inward:anchorKeys.map(k=>nodes.get(k).edges.reduce((sum,e)=>{const b=e.seam.bridge,from=e.a===k?b-4:b-3,to=e.a===k?b-1:b-2;return add(sum,sub(point(d.positions,to),point(d.positions,from)));},[0,0,0])),seams:[...used].map(e=>e.seam)});
 }
 return {paths,ambiguous,total:d.detail.collarSeams.length};
}
export function independentCollar(d,{joint,weight}){
 const [width,height]=SPECS[d.style]??[];if(!width)throw Error("Invalid collar style");
 const {paths,ambiguous,total}=collarPaths(d),positions=[],normals=[],colors=[],skinIndex=[],skinWeight=[],uv=[],indices=[],replaced=[],details=[],attachments=[];
 let skipped=ambiguous;
 for(const path of paths){
  try{
   const anchors=path.anchors.map((i,k)=>{const source=d.vertices[i];return {anchor:i,inward:path.inward[k],position:point(d.positions,i),normal:unit(point(d.normals,i)),joints:Array.from({length:4},(_,k)=>joint(source,k)),weights:Array.from({length:4},(_,k)=>weight(source,k))};});
   const n=anchors.length,closed=path.closed,segments=closed?n:n-1,at=i=>anchors[closed?(i+n)%n:Math.max(0,Math.min(n-1,i))],samples=[],center=[0,anchors.reduce((s,a)=>s+a.position[1],0)/n,anchors.reduce((s,a)=>s+a.position[2],0)/n];let largestShift=0;
   // Resample by cubic Hermite with a bounded tangential correction.
   for(let i=0;i<segments;i++){const a=at(i),b=at(i+1),prev=at(i-1),next=at(i+2);for(let k=0;k<4+(i===segments-1&&!closed?1:0);k++){
    const t=k/4,t2=t*t,t3=t2*t,linear=mix(a.position,b.position,t),normal=unit(mix(a.normal,b.normal,t));
    const curve=add(add(mul(a.position,2*t3-3*t2+1),mul(sub(b.position,prev.position),.5*(t3-2*t2+t))),add(mul(b.position,-2*t3+3*t2),mul(sub(next.position,a.position),.5*(t3-t2))));
    let delta=sub(curve,linear);delta=sub(delta,mul(normal,dot(delta,normal)));delta=mul(delta,Math.min(1,.0025/Math.max(len(delta),1e-12)));largestShift=Math.max(largestShift,len(delta));
    samples.push({position:add(linear,delta),linear,a:a.anchor,b:b.anchor,t,inward:mix(a.inward,b.inward,t),normal,...weights(a,b,t)});
   }}
   const p=[],no=[],col=[],si=[],sw=[],tex=[],idx=[],bindings=[],count=samples.length;
   // Duplicate the first row for the closed UV seam. Do not bridge open paths.
   for(let i=0;i<count+(closed?1:0);i++){
    const k=i%count,a=samples[k],before=samples[closed?(k+count-1)%count:Math.max(0,k-1)],after=samples[closed?(k+1)%count:Math.min(count-1,k+1)],tangent=unit(sub(after.position,before.position));let out=unit(cross(tangent,a.normal));if(dot(out,len(a.inward)>1e-9?a.inward:sub(a.position,center))<0)out=mul(out,-1);
    bindings.push({start:i*4,a:a.a,b:a.b,t:a.t});
    for(let j=0;j<4;j++){const u=Math.max(0,(j-1)/2),h=.00035+height*Math.sin(Math.PI*u);p.push(...(j===0?a.linear:add(add(a.position,mul(out,width*u)),mul(a.normal,h))));no.push(...a.normal);col.push(.87,.87,.87);si.push(...a.joints);sw.push(...a.weights);tex.push(i/(closed?count:count-1),j/3);}
   }
   for(let i=0;i<(closed?count:count-1);i++)for(let j=0;j<3;j++){const a=i*4+j,b=a+4;idx.push(a,b,a+1,a+1,b,b+1);}
   for(let i=0;i<idx.length;i+=3){const [a,b,c]=idx.slice(i,i+3),face=cross(sub(point(p,b),point(p,a)),sub(point(p,c),point(p,a)));if(len(face)<1e-10)throw Error("Degenerate strip");if(dot(face,point(no,a))<0)[idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]];}
   if(!p.every(Number.isFinite)||!sw.every(Number.isFinite))throw Error("Invalid strip");
   const offset=positions.length/3;positions.push(...p);normals.push(...no);colors.push(...col);skinIndex.push(...si);skinWeight.push(...sw);uv.push(...tex);indices.push(...idx.map(i=>i+offset));attachments.push(...bindings.map(b=>({...b,start:b.start+offset})));replaced.push(...path.seams.map(s=>s.bridge));details.push({anchors:n,closed,samples:count,triangles:idx.length/3,rows:4,largestShift});
  }catch{skipped+=path.seams.length;}
 }
 // Remove only the former raised top strips where independent replacements exist;
 // the original attachment bridges and inner return walls stay in place.
 const removed=new Set(replaced.flatMap(b=>[b-4,b-3,b-2,b-1])),baseIndices=[];
 for(let i=0;i<d.indices.length;i+=3){const tri=d.indices.slice(i,i+3);if(!tri.every(v=>removed.has(v)))baseIndices.push(...tri);}
 return {positions,normals,colors,skinIndex,skinWeight,uv,indices,baseIndices,attachments,info:{method:"independent-resampled-collar-v2",paths:details,replacedEdges:replaced.length,fallbackEdges:total-replaced.length,ambiguousEdges:skipped,triangles:indices.length/3}};
}
