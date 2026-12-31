// Explicit director-controlled timing and delivery. Browser TTS may approximate the requested sound.
import {normalizeVoice} from "./filmwork-voice-profiles.mjs";
export const DELIVERIES=Object.freeze([{id:"neutral",label:"Nøytral",rate:1,pitch:1,volume:1},{id:"thoughtful",label:"Ettertenksom",rate:.85,pitch:.97,volume:.9},{id:"urgent",label:"Hastende",rate:1.16,pitch:1.08,volume:1},{id:"emphatic",label:"Betont",rate:.96,pitch:1.07,volume:1},{id:"subdued",label:"Dempet",rate:.91,pitch:.92,volume:.65}].map(Object.freeze));
const clamp=(v,a,b,d=0)=>v!==null&&v!==""&&Number.isFinite(Number(v))?Math.min(b,Math.max(a,Number(v))):d;
export function normalizeProsody(input={},duration=4){
 const d=clamp(duration,0,80,4),max=Math.max(0,d-.6);
 let pauseBefore=clamp(input?.pauseBefore,0,Math.min(2,max)),pauseAfter=clamp(input?.pauseAfter,0,Math.min(2,max));
 if(pauseBefore+pauseAfter>max){const scale=max/(pauseBefore+pauseAfter);pauseBefore*=scale;pauseAfter*=scale;}
 return {delivery:DELIVERIES.find(p=>p.id===input?.delivery)?.id||"neutral",pauseBefore,pauseAfter};
}
export function speechWindow(slot){
 const start=slot.start,end=slot.end,d=end-start,p=normalizeProsody(slot,d);
 if(!Number.isFinite(start)||!Number.isFinite(end)||end<=start)return {speechStart:0,speechEnd:0};
 return {speechStart:start+p.pauseBefore,speechEnd:end-p.pauseAfter};
}
export function deliveredVoice(slot){
 const base=normalizeVoice(slot),p=DELIVERIES.find(x=>x.id===slot.delivery)||DELIVERIES[0];
 return normalizeVoice({...base,rate:base.rate*p.rate,pitch:base.pitch*p.pitch,voiceVolume:base.voiceVolume*p.volume});
}
export function trimSpeech(text,start,end,a,b){
 if(!text?.trim()||end<=start||b<=a)return "";
 const words=text.trim().split(/\s+/),n=words.length;
 const from=Math.max(0,Math.min(n-1,Math.floor((a-start)/(end-start)*n))),to=Math.max(from+1,Math.min(n,Math.ceil((b-start)/(end-start)*n)));
 return words.slice(from,to).join(" ");
}
export function speechSchedule(slots,at=0){
 return slots.flatMap(slot=>{
  const w=Number.isFinite(slot.speechStart)&&Number.isFinite(slot.speechEnd)?slot:speechWindow(slot);
  const start=Math.max(slot.start,w.speechStart),end=Math.min(slot.end,w.speechEnd),a=Math.max(start,at),text=slot.speechText??(slot.text?.trim()?(slot.spokenText?.trim()||slot.text):"");
  if(!text?.trim()||!Number.isFinite(a)||!Number.isFinite(end)||a>=end)return [];
  return [{...slot,...deliveredVoice(slot),text:trimSpeech(text,start,end,a,end),start:a,end}];
 });
}
