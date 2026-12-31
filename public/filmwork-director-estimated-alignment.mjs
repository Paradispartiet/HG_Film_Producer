// Script-guided estimated alignment, not speech recognition or validated phonetic transcription.
import {normalizePhoneTrack,phoneViseme,MAX_PHONE_CUES} from "./filmwork-director-phonemes.mjs";
const letters={a:"ɑ",b:"b",c:"k",d:"d",e:"e",f:"f",g:"ɡ",h:"h",i:"i",j:"j",k:"k",l:"l",m:"m",n:"n",o:"u",p:"p",q:"k",r:"ɾ",s:"s",t:"t",u:"ʉ",v:"ʋ",w:"ʋ",x:"ks",y:"y",z:"s",æ:"æ",ø:"ø",å:"ɔ"};
const digraphs={skj:"ʂ",sj:"ʂ",kj:"ç",ng:"ŋ",rs:"ʂ",rt:"ʈ",rd:"ɖ",rn:"ɳ",rl:"ɭ"};
export function estimatePhones(text){
 if(typeof text!=="string"||text.length>6000)throw Error("Manuset må være på opptil 6000 tegn.");
 const words=text.toLocaleLowerCase("nb-NO").normalize("NFC").match(/[a-zæøå]+/gu)||[],out=[];
 for(const word of words){
  for(let i=0;i<word.length;){
   const dig=[word.slice(i,i+3),word.slice(i,i+2)].find(k=>Object.hasOwn(digraphs,k));
   if(dig){out.push(digraphs[dig]);i+=dig.length;continue;}
   const p=letters[word[i++]];if(p==="ks")out.push("k","s");else if(p)out.push(p);
  }
 }
 if(!out.length||out.length>MAX_PHONE_CUES)throw Error("Manuset inneholder ingen støttede språklyder, eller er for langt.");
 return out;
}
export function estimatedTrack(text,envelope){
 const phones=estimatePhones(text),{hz,duration,values}=envelope||{};
 if(!Number.isFinite(hz)||hz<10||hz>200||!Number.isFinite(duration)||duration<=0||duration>480||!values||values.length!==Math.ceil(duration*hz)||!Array.from(values).every(v=>Number.isFinite(v)&&v>=0&&v<=1))throw Error("Ugyldig lydanalyse.");
 // Quiet spans are skipped, with small margins to include weak consonants.
 const mask=Array.from(values,v=>v>=.08),active=mask.map((v,i)=>v||mask[i-1]||mask[i+1]);
 const spans=[];let start=-1;
 for(let i=0;i<=active.length;i++){
  if(active[i]&&start<0)start=i;
  if(!active[i]&&start>=0){const a=start/hz,b=Math.min(duration,i/hz);if(b>a)spans.push({a,b});start=-1;}
 }
 const voiced=spans.reduce((n,s)=>n+s.b-s.a,0);
 if(voiced<.06||voiced/phones.length<.025)throw Error("For lite registrert tale til manuset. Kontroller lyd og tekst.");
 const weights=phones.map(p=>["open","round","spread"].includes(phoneViseme(p))?1.6:.9),total=weights.reduce((a,b)=>a+b,0);
 // Allocate phones over active-time coordinates; split a cue at a quiet gap instead of spanning it.
 const cues=[];let cursor=0;
 for(let i=0;i<phones.length;i++){
  const a=cursor,b=i===phones.length-1?voiced:cursor+voiced*weights[i]/total;cursor=b;let pos=0;
  for(const span of spans){const size=span.b-span.a,from=Math.max(a,pos),to=Math.min(b,pos+size);if(to-from>1e-7){let begin=span.a+from-pos,end=Math.min(span.b,span.a+to-pos);if(cues.length)begin=Math.max(begin,cues.at(-1).end);if(end-begin>1e-7)cues.push({start:begin,end,phoneme:phones[i]});}pos+=size;if(pos>=b)break;}
  if(cues.length>MAX_PHONE_CUES)throw Error("For mange estimerte tidskoder.");
 }
 return normalizePhoneTrack({version:1,unit:"seconds",method:"script-estimate-v1",cues},duration);
}
