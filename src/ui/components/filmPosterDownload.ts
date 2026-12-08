import type {ProjectFormat} from "../../core/filmPersonalProjects";
import type {ProjectPoster} from "../../core/filmProjectPoster";
export function downloadLocalBlob(blob:Blob,name:string){
 const url=URL.createObjectURL(blob),a=document.createElement("a");
 try{a.href=url;a.download=name;document.body.appendChild(a);a.click();}finally{a.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);}
}
const formatColors={short:"#314a5c",feature:"#343c5c",documentary:"#344c43",animation:"#61465b"};
const colors={ink:"#15191f",paper:"#e6dfcd",rust:"#793d33",ocean:"#164d66"};
export async function renderPosterPng(title:string,format:ProjectFormat,formatLabel:string,poster:ProjectPoster):Promise<Blob>{
 const canvas=document.createElement("canvas");canvas.width=1200;canvas.height=1800;
 const ctx=canvas.getContext("2d");if(!ctx)throw Error("canvas");
 const bg=poster.palette==="format"?formatColors[format]:colors[poster.palette],fg=poster.image?"#fff":poster.palette==="paper"?"#23252a":"#f5f3ee";
 ctx.fillStyle=bg;ctx.fillRect(0,0,1200,1800);
 if(poster.image){
  const img=new Image();await new Promise<void>((resolve,reject)=>{img.onload=()=>resolve();img.onerror=()=>reject(Error("image"));img.src=poster.image;});
  const k=Math.max(1200/img.naturalWidth,1800/img.naturalHeight),w=img.naturalWidth*k,h=img.naturalHeight*k;
  ctx.drawImage(img,(1200-w)/2,(1800-h)/2,w,h);
  const gradient=ctx.createLinearGradient(0,0,0,1800);gradient.addColorStop(0,"rgba(0,0,0,.72)");gradient.addColorStop(.5,"rgba(0,0,0,.35)");gradient.addColorStop(1,"rgba(0,0,0,.85)");ctx.fillStyle=gradient;ctx.fillRect(0,0,1200,1800);
 }
 ctx.save();ctx.scale(10,10);ctx.strokeStyle=fg;ctx.fillStyle=fg;ctx.globalAlpha=.18;
 if(poster.motif==="geometry"){ctx.strokeRect(8,8,104,164);ctx.beginPath();ctx.moveTo(8,108);ctx.lineTo(112,24);ctx.moveTo(8,132);ctx.lineTo(112,48);ctx.stroke();ctx.beginPath();ctx.arc(93,36,21,0,Math.PI*2);ctx.fill();}
 if(poster.motif==="horizon"){ctx.beginPath();ctx.arc(84,49,24,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.moveTo(0,125);ctx.lineTo(36,82);ctx.lineTo(76,128);ctx.lineTo(120,96);ctx.lineTo(120,180);ctx.lineTo(0,180);ctx.closePath();ctx.fill();}
 if(poster.motif==="rings"){for(const r of [16,30,44,58]){ctx.beginPath();ctx.arc(60,85,r,0,Math.PI*2);ctx.stroke();}}
 ctx.restore();ctx.fillStyle=fg;ctx.textAlign="left";ctx.textBaseline="top";ctx.font="36px sans-serif";ctx.fillText(formatLabel.toUpperCase(),80,80,1040);
 const family=poster.typography==="serif"?"Georgia, serif":poster.typography==="mono"?"monospace":"sans-serif";
 function linesAt(size:number){ctx!.font="bold "+size+"px "+family;const lines:string[]=[];let line="";for(const char of Array.from(title)){if(line&&ctx!.measureText(line+char).width>1040){lines.push(line.trim());line="";}line+=char;}if(line.trim())lines.push(line.trim());return lines;}
 let size=120,lines=linesAt(size);while(lines.length>8&&size>40){size-=10;lines=linesAt(size);}
 const lineHeight=size*1.15,block=lines.length*lineHeight;
 const y=poster.layout==="top"?160:poster.layout==="center"?Math.max(160,(1800-block)/2):Math.max(160,1720-block);
 ctx.textAlign=poster.layout==="center"?"center":"left";for(let i=0;i<lines.length;i++)ctx.fillText(lines[i]!,poster.layout==="center"?600:80,y+i*lineHeight,1040);
 return new Promise<Blob>((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error("png")),"image/png"));
}
