/* Takes are immutable virtual scene recipes (legacy 6s or director 2–80s), not video files. */
(function(root){
"use strict";
const KEY="filmwork-takes-v1",LIMIT=24;
const limits={environment:[0,2,1],direction:[0,2,1],softness:[0,1,1],fillLight:[0,1,0],power:[.1,1,0],shot:[0,2,1],composition:[-1,1,0],movement:[0,2,1],acting:[0,2,1],manualSet:[0,1,1],cameraX:[-2.45,2.45,0],cameraZ:[.7,3.6,0],cameraY:[.8,3.2,0],lampX:[-2.45,2.45,0],lampZ:[-2.8,3.6,0],lampY:[.8,3.2,0]};
const defaults={environment:0,direction:0,softness:1,fillLight:.6,power:.7,shot:0,composition:0,movement:0,acting:0,manualSet:0,cameraX:0,cameraZ:3.2,cameraY:1.3,lampX:-2.25,lampZ:1.45,lampY:2.65};
function recipe(input){const o=input&&typeof input==="object"?input:{};const r={};for(const [k,[lo,hi,integer]] of Object.entries(limits)){let n=Number.isFinite(o[k])?o[k]:defaults[k];n=Math.max(lo,Math.min(hi,n));r[k]=integer?Math.round(n):n;}
 if(r.environment===2){r.cameraX=Math.max(-1.3,Math.min(1.3,r.cameraX));r.lampX=Math.max(-1.3,Math.min(1.3,r.lampX));}
 if(r.environment!==0){r.cameraY=Math.min(2.65,r.cameraY);r.lampY=Math.min(2.65,r.lampY);}
 return r;
}
function directorSnapshot(input){
 if(!input||input.version!==1||!input.scene||input.scene.version!==1||!Array.isArray(input.scene.lines)||input.scene.lines.length<1||input.scene.lines.length>8||!Array.isArray(input.scene.props)||input.scene.props.length>12)return null;
 const s=input.scene;if(typeof s.title!=="string"||s.title.length>100||!s.A||!s.B||!Number.isInteger(s.environment)||s.environment<0||s.environment>2)return null;
 if(s.lines.some(l=>!l||typeof l.text!=="string"||l.text.length>240||!["A","B"].includes(l.role)||!Number.isFinite(l.duration)||l.duration<2||l.duration>10||l.duration*2!==Math.round(l.duration*2)))return null;
 const duration=s.lines.reduce((n,l)=>n+l.duration,0);if(input.duration!==duration)return null;
 try{const serialized=JSON.stringify(s);if(serialized.length>40000)return null;return {version:1,duration,scene:JSON.parse(serialized)};}catch{return null;}
}
function normalize(input){if(!Array.isArray(input))return [];const seen=new Set();return input.flatMap(t=>{if(!t||typeof t.id!=="string"||!/^take-[a-z0-9-]{1,70}$/.test(t.id)||seen.has(t.id)||!t.recipe||typeof t.recipe!=="object")return [];const director=t.director===undefined?null:directorSnapshot(t.director);if(t.director!==undefined&&!director)return [];seen.add(t.id);return [{id:t.id,label:typeof t.label==="string"?t.label.slice(0,40):"Opptak",recipe:recipe(t.recipe),sound:["silence","roomtone","pulse"].includes(t.sound)?t.sound:"silence",...(director?{director}:{})}];}).slice(0,LIMIT);}
function append(input,id,state,sound){const list=normalize(input);if(list.length>=LIMIT||list.some(t=>t.id===id))return list;return normalize([...list,{id,label:"Opptak "+(list.length+1),recipe:state,sound}]);}
function read(storage){const raw=storage.getItem(KEY);if(raw===null)return [];const parsed=JSON.parse(raw),valid=normalize(parsed);if(!Array.isArray(parsed)||valid.length!==parsed.length)throw Error("Opptaksregisteret inneholder ugyldige eller dupliserte opptak. Ingen data er endret.");return valid;}
function save(storage,id,state,sound){const before=read(storage),after=append(before,id,state,sound);if(after.length!==before.length+1)throw Error("Opptaksregisteret er fullt eller ID er ugyldig.");storage.setItem(KEY,JSON.stringify(after));return after[after.length-1];}
function saveDirector(storage,id,snapshot){
 const d=directorSnapshot(snapshot);if(!d)throw Error("Ugyldig regisscene.");
 const before=read(storage),after=normalize([...before,{id,label:d.scene.title.slice(0,32)+" · regi",recipe:{environment:d.scene.environment,shot:0},sound:"silence",director:d}]);
 if(after.length!==before.length+1)throw Error("Opptaksregisteret er fullt eller ID er ugyldig.");
 storage.setItem(KEY,JSON.stringify(after));return after.at(-1);
}
root.FilmWorkTakes={KEY,LIMIT,recipe,normalize,append,read,save,directorSnapshot,saveDirector};
})(typeof window!=="undefined"?window:globalThis);
