// Independent material and color choices; inherited palettes preserve earlier projects.
import {fabricFor} from "./filmwork-actor-wardrobe-data.mjs";
export const GARMENT_COLORS=Object.freeze([{id:"inherit",label:"Fra kostyme"},{id:"black",label:"Svart",hex:0x202124},{id:"white",label:"Offwhite",hex:0xe7dfd0},{id:"blue",label:"Blå",hex:0x355d90},{id:"green",label:"Grønn",hex:0x4a7153},{id:"red",label:"Burgunder",hex:0x843743},{id:"sand",label:"Sand",hex:0xbba17d},{id:"grey",label:"Grå",hex:0x777c83},{id:"brown",label:"Brun",hex:0x76503b}].map(Object.freeze));
export const GARMENT_MATERIALS=Object.freeze([{id:"inherit",label:"Fra plagg"},{id:"cotton",label:"Bomull",roughness:.88,bump:.0008},{id:"wool",label:"Ull",roughness:.98,bump:.0016},{id:"denim",label:"Denim",roughness:.91,bump:.0012},{id:"leather",label:"Skinn",roughness:.48,bump:.0005},{id:"satin",label:"Sateng",roughness:.29,bump:0}].map(Object.freeze));
export const garmentColor=id=>GARMENT_COLORS.find(x=>x.id===id)||GARMENT_COLORS[0];
export const garmentMaterial=id=>GARMENT_MATERIALS.find(x=>x.id===id)||GARMENT_MATERIALS[0];
export function garmentAppearance(kind,palette,color,material,baseRoughness){
 if(!["top","trousers","shoes"].includes(kind))throw Error("Invalid garment kind");
 const c=garmentColor(color),m=garmentMaterial(material);
 return {color:c.id,material:m.id,hex:c.hex??fabricFor(palette)[kind],roughness:m.roughness??baseRoughness,bump:m.bump??0};
}
export function garmentTexture(id){
 const m=garmentMaterial(id);if(!m.bump)return null;
 const size=32,data=new Uint8Array(size*size*4);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const noise=((x*73+y*151+x*y*19)%31)-15;
  const v=Math.round(128+(id==="cotton"?((x%4<2)!==(y%4<2)?18:-18):id==="wool"?26*Math.sin(x*1.7)*Math.sin(y*1.2):id==="denim"?24*Math.sin((x+y*2)*Math.PI/4):noise*1.4)+noise*.4);
  const i=(y*size+x)*4;data[i]=data[i+1]=data[i+2]=v;data[i+3]=255;
 }
 return {size,data};
}
