// Source-audio-relative, externally aligned IPA phone cues. No automatic recognition.
import {VISEMES} from "./filmwork-actor-viseme-data.mjs";
export const MAX_PHONE_CUES=12000,MAX_PHONE_BYTES=1024*1024;
const groups={rest:["sil","sp","pau","_"],open:["a","ɑ","æ","ɛ","e","ʌ","ə","ɐ"],round:["u","ʉ","o","ɔ","ø","œ","ʊ","y","ʏ"],spread:["i","ɪ","j"],closed:["m","b","p"],contact:["f","v","ʋ"],other:["t","d","n","l","r","ɾ","ɹ","ɽ","s","z","ʃ","ʂ","ç","ɕ","ɲ","ŋ","k","g","ɡ","h","ʈ","ɖ","ɳ","ɭ","x","ʔ","ts","tʃ","dʒ"]};
const table=new Map(Object.entries(groups).flatMap(([id,phones])=>phones.map(p=>[p,id])));
export function phoneViseme(phone){return typeof phone==="string"?table.get(phone.normalize("NFC").replace(/[ːˑˈˌ]/gu,""))||null:null;}
export function normalizePhoneTrack(raw,duration=480){
 if(!raw||raw.version!==1||raw.unit!=="seconds"||!Array.isArray(raw.cues)||!raw.cues.length||raw.cues.length>MAX_PHONE_CUES)throw Error("Ugyldig fonemfil: forventer version 1, unit seconds og cues.");
 if(!Number.isFinite(duration)||duration<=0||duration>480)throw Error("Ugyldig lydlengde.");
 let previous=0;
 const cues=raw.cues.map(c=>{
  if(typeof c?.start!=="number"||typeof c?.end!=="number"||!Number.isFinite(c.start)||!Number.isFinite(c.end)||c.start<previous||c.end<=c.start||c.end>duration+1e-7)throw Error("Fonemtidskoder overlapper eller ligger utenfor lydfilen.");
  const phoneme=typeof c.phoneme==="string"?c.phoneme.trim().normalize("NFC"):"",id=phoneViseme(phoneme);
  if(!id||phoneme.length>12)throw Error("Ukjent IPA-fonem: "+phoneme.slice(0,12));
  previous=c.end;return {start:c.start,end:Math.min(c.end,duration),phoneme};
 });
 return {version:1,unit:"seconds",...(["script-estimate-v1","piper-synthesis-alignment-v1"].includes(raw.method)?{method:raw.method}:{}),cues};
}
export function parsePhoneTrack(text,duration){if(typeof text!=="string"||text.length>MAX_PHONE_BYTES)throw Error("Fonemfilen er for stor.");return normalizePhoneTrack(JSON.parse(text),duration);}
const sourceFor=track=>track?.method==="script-estimate-v1"?"estimated-script-alignment":track?.method==="piper-synthesis-alignment-v1"?"piper-synthesis-alignment":"imported-phoneme-timing";
const rest=track=>({id:"rest",jaw:0,weights:[0,0,0],source:sourceFor(track)});
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
const mix=(a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t);
export function phonePoseAt(track,t){
 if(!track?.cues||!Number.isFinite(t))return rest(track);
 const a=track.cues;let lo=0,hi=a.length;
 while(lo<hi){const mid=(lo+hi)>>1;if(a[mid].end<=t)lo=mid+1;else hi=mid;}
 const i=lo,c=a[i];if(!c||t<c.start)return rest(track);
 const id=phoneViseme(c.phoneme);if(!id)return rest(track);
 const current=VISEMES[id],prev=a[i-1],next=a[i+1],width=Math.min(.04,(c.end-c.start)*.35);
 const left=prev&&Math.abs(prev.end-c.start)<1e-7?mix(VISEMES[phoneViseme(prev.phoneme)],current,.5):VISEMES.rest;
 const right=next&&Math.abs(next.start-c.end)<1e-7?mix(current,VISEMES[phoneViseme(next.phoneme)],.5):VISEMES.rest;
 let w=current;if(t-c.start<width)w=mix(left,current,smooth((t-c.start)/width));else if(c.end-t<width)w=mix(current,right,smooth(1-(c.end-t)/width));
 return {id,jaw:w[0],weights:w.slice(1),source:sourceFor(track)};
}


// RC25.5: bounded visual sampling for fixed-frame exports. Exact-time
// playback, the original alignment and the audio remain unchanged.
export function framePhonePoseAt(track,t,fps){
 const base=phonePoseAt(track,t);
 if(!Number.isInteger(fps)||fps<12||fps>60||!Number.isFinite(t)||t<0||!track?.cues?.length||track.method==="script-estimate-v1")return base;
 if(base.id==="closed"&&base.weights[2]>=.72)return base;
 const half=.5/fps,a=track.cues;let lo=0,hi=a.length;
 while(lo<hi){const m=(lo+hi)>>1;if(a[m].end<t-half)lo=m+1;else hi=m;}
 let best=null;
 for(let i=lo;i<a.length&&a[i].start<=t+half;i++){
  const c=a[i];if(phoneViseme(c.phoneme)!=="closed")continue;
  const midpoint=(c.start+c.end)/2,distance=Math.abs(midpoint-t);
  if(distance>half+1e-10)continue;
  if(!best||distance<best.distance-1e-10)best={c,midpoint,distance};
 }
 if(!best)return base;
 const pose=phonePoseAt(track,best.midpoint);
 return {...pose,frameContact:{method:"bounded-bilabial-frame-v1",sampleTime:best.midpoint,offset:best.midpoint-t,phoneme:best.c.phoneme,start:best.c.start,end:best.c.end}};
}
