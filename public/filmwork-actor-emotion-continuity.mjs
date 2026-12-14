// A deterministic, authored direction transition; not semantic emotion recognition.
export function emotionAt(scene,slots,time,role){
 if(scene?.bodyPerformance!=="natural"||!["A","B"].includes(role)||!Number.isFinite(time))return null;
 const allowed=["neutral","guarded","curious","uneasy","resolved"],valid=d=>allowed.includes(d)?d:"neutral",base=valid(scene[role]?.direction);
 let from=base,to=base,start=0,duration=0;
 for(const slot of slots){
  if(slot.start>time)break;
  if(slot.role!==role)continue;
  const next=slot.direction==="inherit"?base:valid(slot.direction);
  if(next===to)continue;
  from=to;to=next;start=slot.start;duration=Math.min(.65,slot.duration*.4);
 }
 const t=duration>0?Math.max(0,Math.min(1,(time-start)/duration)):1,weight=t*t*(3-2*t);
 return {from,to,weight};
}
export function blendEmotion(cue,resolve,legacy){
 if(!cue)return resolve(legacy);
 if(cue.weight<=0)return resolve(cue.from);
 if(cue.weight>=1)return resolve(cue.to);
 const a=resolve(cue.from),b=resolve(cue.to),w=cue.weight;
 return a.map((x,i)=>x+(b[i]-x)*w);
}
