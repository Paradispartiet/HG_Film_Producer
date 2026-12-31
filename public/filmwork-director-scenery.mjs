// Serializable set dressing. Dimensions are approximate virtual metres.
export const MAX_PROPS=12;
export const PROPS=Object.freeze([
 {id:"chair",label:"Stol",width:.55,depth:.55,color:"#795c44"},
 {id:"table",label:"Bord",width:1.05,depth:.65,color:"#76553c"},
 {id:"sofa",label:"Sofa",width:1.45,depth:.65,color:"#52664f"},
 {id:"crate",label:"Trekasse",width:.58,depth:.55,color:"#997348"},
 {id:"lamp",label:"Gulvlampe",width:.42,depth:.42,color:"#b09d72"},
 {id:"door",label:"Dørkulisse",width:.85,depth:.32,color:"#645549"},
 {id:"window",label:"Vinduskulisse",width:.92,depth:.28,color:"#718b9c"},
 {id:"plant",label:"Potteplante",width:.55,depth:.55,color:"#526d43"}
].map(Object.freeze));
const bound=(v,lo,hi,f)=>v===undefined||v===null||v===""||!Number.isFinite(Number(v))?f:Math.min(hi,Math.max(lo,Number(v)));
const round=v=>Math.round(v*1000)/1000;
const colorFor=(v,f)=>typeof v==="string"&&/^#[0-9a-f]{6}$/i.test(v)?v.toLowerCase():f;
export function normalizeProps(input){
 if(!Array.isArray(input))return [];
 const out=[],used=new Set();
 for(const raw of input){
  if(!raw||typeof raw!=="object")continue;
  const def=PROPS.find(p=>p.id===raw.type);if(!def)continue;
  let id=typeof raw.id==="string"&&/^[a-zA-Z0-9_-]{1,40}$/.test(raw.id)?raw.id:"prop-"+(out.length+1);
  if(used.has(id)){let n=out.length+1;while(used.has("prop-"+n))n++;id="prop-"+n;}
  used.add(id);
  out.push({id,type:def.id,x:round(bound(raw.x,-1.12,1.12,0)),z:round(bound(raw.z,-2.8,-1.5,-2)),rotation:round(bound(raw.rotation,-180,180,0)),scale:round(bound(raw.scale,.65,1.3,1)),color:colorFor(raw.color,def.color),lit:def.id==="lamp"&&raw.lit===true});
  if(out.length>=MAX_PROPS)break;
 }
 return out;
}
export function newProp(props,type){
 const existing=normalizeProps(props),def=PROPS.find(p=>p.id===type);
 if(!def||existing.length>=MAX_PROPS)return existing;
 let n=1;while(existing.some(p=>p.id==="prop-"+n))n++;
 const spots=[[-.95,-2.1],[.95,-2.1],[0,-2.65],[-.9,-2.7],[.9,-2.7],[0,-1.65]];
 const spot=spots.find(([x,z])=>existing.every(p=>Math.hypot(p.x-x,p.z-z)>.5))||[0,-2.15];
 return normalizeProps([...existing,{id:"prop-"+n,type,x:spot[0],z:spot[1],lit:type==="lamp"}]);
}
export function exampleProps(){return normalizeProps([{id:"prop-1",type:"chair",x:-.95,z:-2.2,rotation:20},{id:"prop-2",type:"table",x:.25,z:-2.55},{id:"prop-3",type:"lamp",x:1.08,z:-1.95,lit:true}]);}
export function propFootprint(p){
 const d=PROPS.find(o=>o.id===p.type),r=p.rotation*Math.PI/180,w=d.width*p.scale/2,h=d.depth*p.scale/2;
 return {x:Math.abs(Math.cos(r))*w+Math.abs(Math.sin(r))*h,z:Math.abs(Math.sin(r))*w+Math.abs(Math.cos(r))*h};
}
export function sceneryWarnings(props,environment=0){
 const p=normalizeProps(props),warnings=[],width=environment===2?1.55:environment===1?2.55:3.6;
 for(let i=0;i<p.length;i++){
  const a=p[i],f=propFootprint(a);
  if(Math.abs(a.x)+f.x>width)warnings.push({type:"wall",ids:[a.id]});
  if(a.z+f.z> -1.05)warnings.push({type:"acting-area",ids:[a.id]});
  for(let j=0;j<i;j++){const b=p[j],g=propFootprint(b);if(Math.abs(a.x-b.x)<f.x+g.x&&Math.abs(a.z-b.z)<f.z+g.z)warnings.push({type:"overlap",ids:[b.id,a.id]});}
 }
 if(p.filter(v=>v.lit).length>3)warnings.push({type:"light-limit",ids:p.filter(v=>v.lit).slice(3).map(v=>v.id)});
 return warnings;
}
