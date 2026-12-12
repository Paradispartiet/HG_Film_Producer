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
