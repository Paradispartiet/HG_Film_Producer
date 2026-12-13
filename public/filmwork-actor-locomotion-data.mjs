// Deterministic acceleration, turn and gait envelopes.
const unit=v=>Math.max(0,Math.min(1,Number.isFinite(v)?v:0));
export const smoothStep=v=>{const t=unit(v);return t*t*(3-2*t);};
export function travelProfile(local,duration,distance){
 if(!(duration>0)||!(distance>0))return {progress:0,weight:0,speed:0};
 const t=Math.max(0,Math.min(duration,local)),ramp=Math.min(.22,duration/4),peak=distance/(duration-ramp);
 const area=t<ramp?t*t/(2*ramp):t>duration-ramp?duration-ramp-(duration-t)**2/(2*ramp):t-ramp/2;
 return {progress:unit(area/(duration-ramp)),weight:smoothStep(Math.min(t,duration-t)/ramp),speed:peak*unit(Math.min(t,duration-t)/ramp)};
}
export function turnToward(a,b,weight){return a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*unit(weight);}
export function gaitPose(motion){
 if(!motion||!["walk","run","wave"].includes(motion.motion))return {};
 const w=unit(motion.blend??1),t=motion.phase,run=motion.motion==="run",out={};
 const set=(n,x,y=0,z=0)=>out[n]=[x*w,y*w,z*w];
 if(motion.motion==="wave"){set("upperarm_r",-.42,0,.14);set("lowerarm_r",-.65+.22*Math.sin(t*7));set("hand_r",.07*Math.sin(t*7));return out;}
 const phase=t*(run?12:7),s=Math.sin(phase)*(run?.48:.27);
 set("thigh_l",s);set("thigh_r",-s);set("calf_l",Math.max(0,-s)*.75);set("calf_r",Math.max(0,s)*.75);
 set("foot_l",-.18*Math.max(0,-Math.sin(phase)));set("foot_r",-.18*Math.max(0,Math.sin(phase)));
 set("upperarm_l",-s*.45);set("upperarm_r",s*.45);set("spine_01",run?.09:.035,0,.025*Math.sin(phase));set("spine_02",0,.035*Math.sin(phase),0);
 return out;
}
export function soleCorrection(minY,limit=.16){return Number.isFinite(minY)?Math.max(-limit,Math.min(limit,-minY)):0;}
