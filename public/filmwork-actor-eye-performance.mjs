// Deterministic candidate gaze and blink motion in bind coordinates. No random frame state.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,Number.isFinite(v)?v:0));
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
export function eyePerformance({seconds=0,role="A",id="actor-02",direction="neutral",speaking=false,animate=true}={}){
 const t=Math.max(0,Number.isFinite(seconds)?seconds:0),offset=(role==="B"?.76:0)+(id==="actor-03"?.42:0);
 if(!animate)return {yaw:0,pitch:0,blink:0};
 const directionBias={neutral:0,guarded:-.045,curious:.06,uneasy:-.085,resolved:0}[direction]??0;
 const yaw=clamp(directionBias+Math.sin((t+offset)*1.21)*.055+(speaking?.018:-.025)*(role==="B"?-1:1),-.19,.19);
 const pitch=clamp(Math.sin((t+offset)*.85)*.035+(direction==="uneasy"?-.045:0),-.13,.13);
 const cycle=(t+offset+1.1)%3.8,d=cycle-2.6;
 const blink=d<0?smooth(1+d/.085):smooth(1-d/.16);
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
