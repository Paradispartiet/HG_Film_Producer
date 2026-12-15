// Deterministic amplitude and broad spectral cues; not phoneme recognition or forced alignment.
import {phonePoseAt,framePhonePoseAt} from "./filmwork-director-phonemes.mjs";
export const ENVELOPE_HZ=50;
const clamp01=v=>Math.max(0,Math.min(1,Number.isFinite(v)?v:0));
export function analyseDialogue(buffer){
 const rate=buffer?.sampleRate,duration=buffer?.duration,channels=buffer?.numberOfChannels;
 if(!Number.isFinite(rate)||rate<1000||!Number.isFinite(duration)||duration<=0||duration>480||!Number.isInteger(channels)||channels<1)throw Error("Ugyldig lydsignal");
 const tracks=Array.from({length:Math.min(channels,8)},(_,i)=>buffer.getChannelData(i)),length=tracks[0].length,n=Math.ceil(duration*ENVELOPE_HZ),raw=new Float32Array(n),out=new Float32Array(n),lowRatio=new Float32Array(n),highRatio=new Float32Array(n),round=new Float32Array(n),spread=new Float32Array(n);
 const step=Math.max(1,Math.floor(rate/12000)),dt=step/rate;
 const lowA=1-Math.exp(-2*Math.PI*650*dt),midA=1-Math.exp(-2*Math.PI*2200*dt);
 const lo=tracks.map(()=>0),mid=tracks.map(()=>0);
 for(let i=0;i<n;i++){
  const a=Math.floor(i*rate/ENVELOPE_HZ),b=Math.min(length,Math.floor((i+1)*rate/ENVELOPE_HZ));let square=0,count=0,low=0,high=0;
  for(let ch=0;ch<tracks.length;ch++){const data=tracks[ch];for(let j=a;j<b;j+=step){const x=data[j];if(!Number.isFinite(x))continue;lo[ch]+=lowA*(x-lo[ch]);mid[ch]+=midA*(x-mid[ch]);square+=x*x;low+=lo[ch]*lo[ch];high+=(x-mid[ch])**2;count++;}}
  raw[i]=count?Math.sqrt(square/count):0;
  lowRatio[i]=square>1e-12?clamp01(low/square):0;highRatio[i]=square>1e-12?clamp01(high/square):0;
 }
 const voiced=Array.from(raw).filter(x=>x>.008).sort((a,b)=>a-b),reference=Math.max(.025,voiced[Math.floor(voiced.length*.9)]||0),gate=Math.max(.008,reference*.035);
 let smooth=0,r=0,s=0;
 for(let i=0;i<n;i++){
  const target=clamp01((raw[i]-gate)/Math.max(.01,reference-gate));smooth+=(target-smooth)*(target>smooth?.72:.48);out[i]=smooth<.012?0:Math.min(.86,smooth*.86);
  // Broad energy distribution drives subtle lip-shape variation only; no vowel labels inferred.
  const activity=out[i],low=clamp01((lowRatio[i]-.22)/.6),high=clamp01((highRatio[i]-.035)/.32);
  const rt=target>0?activity*.65*low*(1-high):0,st=target>0?activity*.55*high:0;
  r+=(rt-r)*.65;s+=(st-s)*.65;round[i]=activity?Math.min(activity,r):0;spread[i]=activity?Math.min(activity,s):0;
 }
 return {hz:ENVELOPE_HZ,duration,values:out,round,spread,method:"amplitude-spectral-proxy-v1"};
}
export function mouthAt(recording,seconds){
 if(!recording?.envelope)return null;
 const e=recording.envelope,t=seconds-(Number(recording.offset)||0);
 if(recording.mute||recording.level===0||!Number.isFinite(t)||t<0||t>=e.duration)return 0;
 const x=t*e.hz,i=Math.floor(x),p=x-i,a=e.values[i]||0,b=e.values[i+1]||0;
 return clamp01(a+(b-a)*p);
}
export function recordedViseme(recording,seconds,frameRate=null){
 const jaw=mouthAt(recording,seconds);if(jaw===null)return null;
 const e=recording.envelope,t=seconds-(Number(recording.offset)||0);
 if(recording.phoneTrack){if(recording.mute||recording.level===0||!Number.isFinite(t)||t<0||t>=e.duration)return phonePoseAt(recording.phoneTrack,-1);return frameRate===null?phonePoseAt(recording.phoneTrack,t):framePhonePoseAt(recording.phoneTrack,t,frameRate);}
 if(!jaw||!e.round||!e.spread)return {id:"rest",jaw,weights:[0,0,0],source:"recorded-spectral-proxy"};
 const x=t*e.hz,i=Math.floor(x),p=x-i,at=a=>clamp01((a[i]||0)+((a[i+1]||0)-(a[i]||0))*p),r=at(e.round),s=at(e.spread);
 return {id:jaw<.012?"rest":r>s?"round":s>r?"spread":"other",jaw,weights:[Math.min(jaw,r),Math.min(jaw,s),0],source:"recorded-spectral-proxy"};
}
export function recordedFace(recordings,seconds,enabled=true,frameRate=null){
 if(!enabled)return null;
 const A=mouthAt(recordings?.A,seconds),B=mouthAt(recordings?.B,seconds);
 const va=recordedViseme(recordings?.A,seconds,frameRate),vb=recordedViseme(recordings?.B,seconds,frameRate);
 return A===null&&B===null?null:{A:va?.jaw??A,B:vb?.jaw??B,source:[recordings?.A,recordings?.B].some(r=>r?.phoneTrack&&r.phoneTrack.method!=="script-estimate-v1")?"recorded-phoneme-timing":[recordings?.A,recordings?.B].some(r=>r?.phoneTrack?.method==="script-estimate-v1")?"recorded-estimated-alignment":"recorded-amplitude",visemes:{A:va,B:vb}};
}
