// Opt-in geometric listening cue; bounded head offsets, not eye tracking or speech comprehension.
export function listeningInteraction({enabled,animate,frame,role}={}){
 const zero=()=>({turn:0,nod:0,tilt:0});
 if(enabled!==true||animate!==true||!["A","B"].includes(role)||!frame||!["A","B"].includes(frame.speaking)||frame.speaking===role)return zero();
 const self=frame.movement?.[role],other=frame.movement?.[frame.speaking],cue=frame.gestures?.[role];
 if(!self||!other||!cue||![self.x,self.z,self.yaw,other.x,other.z,cue.local,cue.duration].every(Number.isFinite)||cue.duration<=0||cue.local<0||cue.local>=cue.duration)return zero();
 if(["walk","run","wave"].includes(self.motion)||cue.id==="listen")return zero();
 const dx=other.x-self.x,dz=other.z-self.z;
 if(Math.hypot(dx,dz)<.05)return zero();
 const delta=Math.atan2(Math.sin(Math.atan2(dx,dz)-self.yaw),Math.cos(Math.atan2(dx,dz)-self.yaw));
 // Do not twist a head toward someone behind the actor. This needs explicit blocking.
 if(Math.abs(delta)>Math.PI*.65)return zero();
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),smooth=v=>{const n=clamp(v,0,1);return n*n*(3-2*n);};
 const t=cue.local,fade=Math.min(.45,cue.duration/3),weight=smooth(t/fade)*smooth((cue.duration-t)/fade)*(cue.id==="none"?1:.4);
 const turn=clamp(delta*.22,-.17,.17)*weight;
 const beat=Math.sin(Math.PI*clamp((t-.4)/Math.max(.35,Math.min(1.5,cue.duration-.4)),0,1));
 return {turn,nod:.035*beat*weight,tilt:clamp(delta*.035,-.025,.025)*weight};
}
