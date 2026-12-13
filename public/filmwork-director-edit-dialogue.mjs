// Dialogue time is edited-film time. Trimmed phrases are approximated by word positions.
import {normalizeProsody,speechWindow,trimSpeech} from "./filmwork-dialogue-prosody.mjs";
import {normalizeVoice} from "./filmwork-voice-profiles.mjs";
export function editedDialogue(clips,sources){
 const slots=[];let offset=0;
 for(const clip of clips){
  const source=sources.find(s=>s.id===clip.source),scene=source?.director?.scene;let t=0;
  for(const line of scene?.lines||[]){
   const start=t,end=t+line.duration;t=end;
   const a=Math.max(start,clip.start),b=Math.min(end,clip.end);
   if(b<=a||!line.text.trim())continue;
   const words=line.text.trim().split(/\s+/),from=Math.min(words.length-1,Math.floor((a-start)/line.duration*words.length)),to=Math.max(from+1,Math.ceil((b-start)/line.duration*words.length));
   const role=scene[line.role]||{},prosody=normalizeProsody(line,line.duration),w=speechWindow({...line,start,end});
   const sa=Math.max(a,w.speechStart),sb=Math.min(b,w.speechEnd),speechText=trimSpeech(line.spokenText?.trim()||line.text,w.speechStart,w.speechEnd,sa,sb);
   slots.push({id:clip.id+"-"+slots.length,role:line.role,text:words.slice(from,to).join(" "),start:offset+a-clip.start,end:offset+b-clip.start,...normalizeVoice(role),delivery:prosody.delivery,speechStart:offset+sa-clip.start,speechEnd:offset+sb-clip.start,speechText});
  }
  offset+=clip.end-clip.start;
 }
 return slots;
}
export function dialogueAfter(slots,at){
 return slots.filter(s=>s.end>at).map(s=>{
  if(s.start>=at)return s;
  const words=s.text.split(/\s+/),from=Math.min(words.length-1,Math.floor((at-s.start)/(s.end-s.start)*words.length));
  const a=Math.max(at,s.speechStart??s.start),b=s.speechEnd??s.end;
  return {...s,start:at,text:words.slice(from).join(" "),...(s.speechText!==undefined?{speechStart:a,speechText:trimSpeech(s.speechText,s.speechStart,s.speechEnd,a,b)}:{})};
 });
}

// SRT captions are derived from the edited timeline, including source trims.
export function srtTimestamp(seconds){
 const ms=Math.max(0,Math.round(seconds*1000)),pad=(v,n=2)=>String(v).padStart(n,"0");
 return pad(Math.floor(ms/3600000))+":"+pad(Math.floor(ms/60000)%60)+":"+pad(Math.floor(ms/1000)%60)+","+pad(ms%1000,3);
}
export function subtitlesSrt(slots){
 const valid=slots.filter(s=>Number.isFinite(s.start)&&Number.isFinite(s.end)&&s.start>=0&&s.end>s.start&&Math.round(s.end*1000)>Math.round(s.start*1000)&&typeof s.text==="string"&&s.text.trim()).slice().sort((a,b)=>a.start-b.start);
 return valid.map((s,i)=>(i+1)+"\r\n"+srtTimestamp(s.start)+" --> "+srtTimestamp(s.end)+"\r\n"+s.text.replace(/[\r\n\t]+/g," ").trim()+"\r\n").join("\r\n");
}
