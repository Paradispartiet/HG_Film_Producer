// Verified topology of the two existing CC0 source assets, not a generic mesh heuristic.
// Keep base connected body/head, tongue, and separate eye/teeth surfaces.
// Exclude the marker blocks and auxiliary clothing/coverage shells. Preserve all vertex IDs.
export const CANDIDATE_LAYERS=Object.freeze([
 {first:0,last:14516,triangles:26756,keep:true,label:"body"},
 {first:14517,last:14769,triangles:448,keep:true,label:"tongue"},
 {first:14770,last:17000,triangles:1488,keep:false,label:"markers"},
 {first:17001,last:17546,triangles:840,keep:true,label:"eye-mouth-details"},
 {first:17547,last:17788,triangles:364,keep:false,label:"auxiliary-coverage"},
 {first:17789,last:20650,triangles:5300,keep:false,label:"outer-shell"},
 {first:20651,last:21390,triangles:1368,keep:false,label:"lower-shell"},
 {first:21391,last:21832,triangles:408,keep:false,label:"head-shell"}
].map(Object.freeze));
export function candidateSurface({id,vertexCount,indexCount,indexAt}){
 if(!["actor-02","actor-03"].includes(id)||vertexCount!==21833||indexCount!==110916)throw Error("Unverified candidate topology");
 const lookup=new Uint8Array(vertexCount);for(let i=0;i<CANDIDATE_LAYERS.length;i++){const l=CANDIDATE_LAYERS[i];lookup.fill(i,l.first,l.last+1);}
 const counts=Array(CANDIDATE_LAYERS.length).fill(0),kept=[],hidden=[],used=new Set();
 for(let i=0;i<indexCount;i+=3){
  const t=[indexAt(i),indexAt(i+1),indexAt(i+2)];
  if(t.some(v=>!Number.isInteger(v)||v<0||v>=vertexCount))throw Error("Invalid source index");
  const k=lookup[t[0]];if(t.some(v=>lookup[v]!==k))throw Error("Unexpected cross-layer triangle");
  counts[k]++;const target=CANDIDATE_LAYERS[k].keep?kept:hidden;target.push(...t);if(target===kept)t.forEach(v=>used.add(v));
 }
 if(counts.some((n,i)=>n!==CANDIDATE_LAYERS[i].triangles))throw Error("Candidate layers differ from verified source");
 return {kept,hidden,counts,info:{sourceTriangles:indexCount/3,visibleTriangles:kept.length/3,hiddenTriangles:hidden.length/3,visibleVertices:used.size}};
}
