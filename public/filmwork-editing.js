/* Editing timeline: pure operations, independent of the visual renderer. */
(function(root){
"use strict";
const stock=Object.freeze([
 Object.freeze({id:"wide",label:"Oversikt",shot:0,composition:0,movement:0,acting:0}),
 Object.freeze({id:"reaction",label:"Reaksjon",shot:1,composition:0,movement:0,acting:1}),
 Object.freeze({id:"detail",label:"Detalj",shot:2,composition:0,movement:0,acting:2})
]);
let sources=stock;
function setTakes(takes){const list=root.FilmWorkTakes?root.FilmWorkTakes.normalize(takes):[];sources=Object.freeze([...stock,...list.map(t=>Object.freeze({id:t.id,label:t.label,...t.recipe,sound:t.sound,...(t.director?{director:t.director}:{})}))]);return sources;}
const LIMIT=6, SOURCE_LENGTH=6, MIN=.5;
function sourceLength(source,available=sources){return available.find(s=>s.id===source)?.director?.duration??SOURCE_LENGTH;}
const quantize=x=>Math.round(x*2)/2;
const bounded=(x,min,max)=>Math.max(min,Math.min(max,quantize(x)));
function normalize(input,available=sources){
 if(!Array.isArray(input))return [];
 const seen=new Set();
 return input.filter(c=>c&&typeof c.id==="string"&&c.id.length<=80&&available.some(s=>s.id===c.source)&&Number.isFinite(c.start)&&Number.isFinite(c.end)).slice(0,LIMIT).flatMap(c=>{
  if(seen.has(c.id))return [];seen.add(c.id);
  const length=sourceLength(c.source,available),start=bounded(c.start,0,length-MIN),end=bounded(c.end,start+MIN,length);
  return [{id:c.id,source:c.source,start,end}];
 });
}
function initial(){return [{id:"a",source:"wide",start:0,end:3},{id:"b",source:"reaction",start:1,end:4},{id:"c",source:"detail",start:1.5,end:3.5}];}
function validate(input,takes){
 const available=[...stock,...(root.FilmWorkTakes?.normalize(takes)||[])];
 if(!Array.isArray(input))throw Error('Ugyldig tidslinje.');
 const clean=normalize(input,available);
 if(clean.length!==input.length||clean.some((c,i)=>c.id!==input[i].id||c.source!==input[i].source||c.start!==input[i].start||c.end!==input[i].end))throw Error('Tidslinjen inneholder ugyldige eller manglende opptak.');
 return clean;
}
function trim(clips,id,edge,delta){
 if(!Number.isFinite(delta))return normalize(clips);
 return normalize(clips).map(c=>c.id!==id?c:edge==="start"?{...c,start:bounded(c.start+delta,0,c.end-MIN)}:edge==="end"?{...c,end:bounded(c.end+delta,c.start+MIN,sourceLength(c.source))}:c);
}
function move(clips,id,delta){const result=normalize(clips),i=result.findIndex(c=>c.id===id);if(i<0||![-1,1].includes(delta)||i+delta<0||i+delta>=result.length)return result;[result[i],result[i+delta]]=[result[i+delta],result[i]];return result;}
function add(clips,source,id){const s=sources.find(s=>s.id===source);return normalize([...normalize(clips),{id,source,start:0,end:s?.director?sourceLength(source):3}]);}
function remove(clips,id){return normalize(clips).filter(c=>c.id!==id);}
function duration(clips){return clips.reduce((sum,c)=>sum+c.end-c.start,0);}
function locate(clips,time){
 if(!clips.length)return null;
 const total=duration(clips),t=Math.max(0,Math.min(total,Number.isFinite(time)?time:0));
 let offset=0;
 for(let i=0;i<clips.length;i++){const c=clips[i],len=c.end-c.start;
  if(t<offset+len||i===clips.length-1)return {clip:c,index:i,sourceTime:Math.min(c.end,c.start+t-offset),offset};
  offset+=len;
 }
 return null;
}
root.FilmWorkEditing={get sources(){return sources;},setTakes,LIMIT,SOURCE_LENGTH,sourceLength,normalize,validate,initial,trim,move,add,remove,duration,locate};
})(typeof window!=="undefined"?window:globalThis);
