// Experimental surface wardrobe: no separate garment geometry.
export const FABRICS=Object.freeze([
 {id:"charcoal",top:0x414952,trousers:0x292e35,shoes:0x171b20},
 {id:"navy",top:0x30486e,trousers:0x263346,shoes:0x191f28},
 {id:"olive",top:0x65704b,trousers:0x393e30,shoes:0x292a23},
 {id:"warm",top:0x88654e,trousers:0x49382c,shoes:0x2c211a},
 {id:"cream",top:0xc8bca4,trousers:0x777164,shoes:0x392e26}
].map(Object.freeze));
export const fabricFor=id=>FABRICS.find(x=>x.id===id)||FABRICS[0];
export function partitionSurface({vertexCount,indexCount,positionY,indexAt,headWeight}){
 if(!Number.isInteger(vertexCount)||vertexCount<3||!Number.isInteger(indexCount)||indexCount<3||indexCount%3)throw Error("Invalid wardrobe geometry");
 let min=Infinity,max=-Infinity;
 for(let i=0;i<vertexCount;i++){const y=positionY(i);if(!Number.isFinite(y))throw Error("Invalid position");min=Math.min(min,y);max=Math.max(max,y);}
 const h=max-min;if(h<=0)throw Error("Invalid wardrobe height");
 const region=new Uint8Array(vertexCount);
 for(let i=0;i<vertexCount;i++){const y=(positionY(i)-min)/h;region[i]=(y>=.89||(y>=.845&&headWeight(i)>=.8))?0:y<=.055?3:y<.51?2:1;}
 const groups=[[],[],[],[]];
 for(let i=0;i<indexCount;i+=3){
  const tri=[indexAt(i),indexAt(i+1),indexAt(i+2)];
  if(tri.some(v=>!Number.isInteger(v)||v<0||v>=vertexCount))throw Error("Invalid wardrobe index");
  const r=tri.map(v=>region[v]);
  const slot=r.every(v=>v===0)?0:r.every(v=>v===3)?3:r.every(v=>v===2||v===3)?2:1;
  groups[slot].push(...tri);
 }
 if(groups.some(g=>!g.length))throw Error("Incomplete wardrobe regions");
 return {groups,counts:groups.map(g=>g.length/3)};
}

// Keep a conservative fabric underlay on the torso when an independent top is
// selected. Do not color the neck, hands or exposed upper/lower arms.
export function splitTopUnderlay({vertexCount,position,joint,weight,bones,indices}){
 if(vertexCount!==21833||bones.length!==53||indices.length%3)throw Error("Unverified underlay topology");
 let min=Infinity,max=-Infinity;
 for(let i=0;i<vertexCount;i++){const y=position(i,1);min=Math.min(min,y);max=Math.max(max,y);}
 const h=max-min;if(!Number.isFinite(h)||h<=0)throw Error("Invalid underlay height");
 const eligible=new Uint8Array(vertexCount),waist=new Uint8Array(vertexCount),shoulder=new Uint8Array(vertexCount);
 for(let i=0;i<=14516;i++){
  const y=(position(i,1)-min)/h,x=Math.abs(position(i,0));
  let torso=0,pelvis=0,limb=0,shoulderWeight=0,neckWeight=0;
  for(let k=0;k<4;k++){
   const name=bones[joint(i,k)],w=weight(i,k);
   if(!Number.isFinite(w)||w<0)throw Error("Invalid underlay weight");
   if(/^(pelvis|spine_|clavicle_)/.test(name))torso+=w;
   if(/^(pelvis$|thigh_|spine_01$)/.test(name))pelvis+=w;
   if(/^(spine_03$|clavicle_|upperarm_)/.test(name))shoulderWeight+=w;
   if(/^(head$|neck)/.test(name))neckWeight+=w;
   if(/^(upperarm_|lowerarm_|hand_|head$|neck)/.test(name))limb+=w;
  }
  if(y>=.49&&y<=.82&&x<=.18&&torso>=.5)eligible[i]=1;
  // Protect the lateral shoulder while leaving the neck opening and sleeve free.
  if(y>=.79&&y<=.86&&x>=.065&&x<=.19&&shoulderWeight>=.65&&neckWeight<=.12)shoulder[i]=1;
  // Pelvis/thigh-weighted transition triangles can belong to the old top group
  // merely because one vertex crosses its height boundary. Keep those dressed.
  if(y>=.39&&y<=.57&&x<=.26&&pelvis>=.48&&limb<=.12)waist[i]=1;
 }
 const core=[],waistband=[],exposed=[];let recovered=0,recoveredShoulder=0;
 for(let i=0;i<indices.length;i+=3){
  const t=indices.slice(i,i+3);
  if(t.every(v=>waist[v])){
   waistband.push(...t);
   if(!t.every(v=>eligible[v]))recovered++;
  }else if(t.every(v=>eligible[v]||shoulder[v])){
   core.push(...t);if(!t.every(v=>eligible[v]))recoveredShoulder++;
  }else exposed.push(...t);
 }
 if(!core.length||!exposed.length||!waistband.length||!recovered)throw Error("Incomplete top underlay partition");
 return {core,waistband,exposed,recovered,recoveredShoulder};
}
