// Optional cinematic look saved independently for each shot.
export const LOOKS=Object.freeze([
 {id:"original",label:"Original",rgb:[1,1,1],contrast:1,saturation:1},
 {id:"warm",label:"Varm film",rgb:[1.12,1.015,.88],contrast:1.08,saturation:.88},
 {id:"cool",label:"Kald film",rgb:[.88,1.015,1.12],contrast:1.12,saturation:.85},
 {id:"noir",label:"Sort-hvitt",rgb:[1,1,1],contrast:1.25,saturation:0},
 {id:"soft",label:"Myk film",rgb:[1.03,1,.96],contrast:.87,saturation:.8}
].map(Object.freeze));
const bound=(v,lo,hi,f)=>v===undefined||v===null||v===""||!Number.isFinite(Number(v))?f:Math.max(lo,Math.min(hi,Number(v)));
export function normalizeLook(r={}){
 return {look:LOOKS.some(p=>p.id===r.look)?r.look:"original",aperture:bound(r.aperture,0,1,0),focusOffset:bound(r.focusOffset,-.6,1.5,0),exposure:bound(r.exposure,-1,1,0),keyPower:bound(r.keyPower,.1,1,.75),fillPower:bound(r.fillPower,0,1,.55),bounce:bound(r.bounce,0,1,0),softness:bound(r.softness,0,1,1)};
}
export function lookPlan(raw,distance){
 const r=normalizeLook(raw),p=LOOKS.find(l=>l.id===r.look);
 return {...r,rgb:p.rgb,contrast:p.contrast,saturation:p.saturation,focus:Math.max(.12,distance+r.focusOffset),exposureScale:Math.pow(2,r.exposure),post:r.look!=="original"||r.aperture>0};
}
export function blurRadius(depth,focus,aperture,width){
 if(!Number.isFinite(depth)||depth<=0||!Number.isFinite(focus)||focus<=0)return 0;
 return Math.min(1,Math.abs(depth-focus)/Math.max(depth,.12)*1.8)*bound(aperture,0,1,0)*width*.012;
}

// Camera-side fill for director shots. Zero fill remains a deliberate creative choice.
// Preserve mood in dark sets without forcing the actor into a silhouette.
export function directorFill(environment,raw){
 const p=normalizeLook(raw),night=environment===2;
 return {camera: p.fillPower*(night?1.25:.85),ambient:.13+p.fillPower*(night?.85:.48),bounce:p.bounce*.45};
}

// Bounded motivated rim light: separation from dark sets without overpowering key.
export function rimPlan(environment,raw){
 const p=normalizeLook(raw),night=environment===2;
 return {intensity:.06+p.keyPower*(night?.24:.14)+p.bounce*.08,
  color:night?0x9bbbd5:environment===1?0xffd8ae:0xffe2c7};
}
