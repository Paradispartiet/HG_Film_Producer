// Deterministic candidate gaze and blink motion in bind coordinates.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,Number.isFinite(v)?v:0));
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
const cadence=Object.freeze({
 "actor-01":[3.17,4.62,2.78,5.11],
 "actor-02":[4.18,2.91,4.79,3.32],
 "actor-03":[2.94,5.02,3.77,4.21]
});
export function partnerGazeYaw(position,rotation,target){
 if(!Array.isArray(position)||!Array.isArray(target)||![position[0],position[2],target[0],target[2],rotation].every(Number.isFinite))return 0;
 const x=target[0]-position[0],z=target[2]-position[2];
 if(Math.hypot(x,z)<.001)return 0;
 const angle=Math.atan2(x,z)-rotation;
 const local=Math.atan2(Math.sin(angle),Math.cos(angle));
 // The eyes cannot look behind the head; full turns belong to the body rig.
 return Math.abs(local)>Math.PI/2?0:clamp(local,-.24,.24);
}
export function eyePerformance({seconds=0,role="A",id="actor-02",direction="neutral",speaking=false,animate=true,attention=0,targetYaw=0,embodiment=null}={}){
 const t=clamp(seconds,0,480),offset=(role==="B"?.83:0)+(id==="actor-03"?.42:0);
 if(!animate)return {yaw:0,pitch:0,blink:0};
 const directionBias={neutral:0,guarded:-.045,curious:.06,uneasy:-.085,resolved:0}[direction]??0;
 const focus=clamp(attention,0,1),target=clamp(targetYaw,-.24,.24);
 // A subtle drifting baseline and eased, intermittent focus toward the partner.
 const glance=smooth((Math.sin((t+offset)*1.37)+.55)/1.35);
 const openness=clamp(embodiment?.openness,0,1),tension=clamp(embodiment?.tension,0,1),concern=clamp(embodiment?.concern,0,1),engagement=clamp(embodiment?.engagement,0,1);
 const contact=clamp(focus*(.60+.40*glance)+engagement*(.16*openness-.18*concern),0,1);
 const idleYaw=directionBias+Math.sin((t+offset)*1.21)*.045;
 const yaw=clamp(idleYaw*(1-contact)+target*contact,-.24,.24);
 const pitch=clamp(Math.sin((t+offset)*.85)*(.035-.015*contact)+(direction==="uneasy"?-.045:0)+engagement*(.025*openness-.035*concern-.012*tension),-.13,.13);
 const intervals=cadence[id]??cadence["actor-02"];
 let center=1.54+offset,blink=0,index=0;
 // Actor- and role-specific intervals; deterministic when seeking backwards.
 while(center<=t+.2){
  const d=t-center,close=.075+index%3*.008,open=.13+index%2*.025;
  blink=Math.max(blink,d<0?smooth(1+d/close):smooth(1-d/open));
  center+=intervals[index++%intervals.length];
 }
 return {yaw,pitch,blink};
}
export function lidDeltas({count,position,centers}){
 if(count!==21833||centers.length!==2)throw Error("Unverified blink topology");
 const out=new Float32Array(count*3);let affected=0,upper=0,lower=0,lash=0,max=0;
 for(let i=0;i<count;i++){
  if(i>14516&&(i<17161||i>17410))continue;
  const px=position(i,0),py=position(i,1),pz=position(i,2),c=centers[px>=0?0:1].center,x=px-c[0],y=py-c[1],z=pz-c[2];
  const w=smooth(1-Math.abs(x)/.024)*smooth((z-.002)/.009)*smooth(1-Math.abs(y)/.022);
  if(w<=.04)continue;
  const delta=clamp((-0.001-y)*w*(y>=-.001?1.2:.72),-.011,.008);
  out[i*3+1]=delta;affected++;if(y>=0)upper++;else lower++;if(i>=17161)lash++;max=Math.max(max,Math.abs(delta));
 }
 return {position:out,affected,upper,lower,lash,max};
}

// RC23.3: expressive eye aperture is separate from the deterministic blink.
// A full blink always wins, and the expression returns continuously on reopening.
export function emotionLidMix(weights,blink=0){
 const [smile,drop,lift,knit]=Array.from({length:4},(_,i)=>clamp(weights?.[i],0,1));
 const free=1-clamp(blink,0,1);
 const narrow=clamp(.24*smile+.17*knit+.05*drop,0,.30);
 const wide=clamp(.23*lift*(1-.72*smile)*(1-.65*knit),0,.23);
 return [free*Math.max(0,narrow-wide*.55),free*Math.max(0,wide-narrow*.55)];
}
