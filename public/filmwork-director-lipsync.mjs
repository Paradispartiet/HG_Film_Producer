// Deterministic amplitude-based mouth animation, not phoneme or viseme recognition.
export const ENVELOPE_HZ=50;
const clamp01=v=>Math.max(0,Math.min(1,Number.isFinite(v)?v:0));
export function analyseDialogue(buffer){
 const rate=buffer?.sampleRate,duration=buffer?.duration,channels=buffer?.numberOfChannels;
 if(!Number.isFinite(rate)||rate<1000||!Number.isFinite(duration)||duration<=0||duration>480||!Number.isInteger(channels)||channels<1)throw Error("Ugyldig lydsignal");
 const tracks=Array.from({length:Math.min(channels,8)},(_,i)=>buffer.getChannelData(i)),length=tracks[0].length,n=Math.ceil(duration*ENVELOPE_HZ),raw=new Float32Array(n),out=new Float32Array(n);
 const step=Math.max(1,Math.floor(rate/12000));
 for(let i=0;i<n;i++){
  const a=Math.floor(i*rate/ENVELOPE_HZ),b=Math.min(length,Math.floor((i+1)*rate/ENVELOPE_HZ));let square=0,count=0;
  for(const data of tracks)for(let j=a;j<b;j+=step){const x=data[j];if(Number.isFinite(x)){square+=x*x;count++;}}
  raw[i]=count?Math.sqrt(square/count):0;
 }
 const voiced=Array.from(raw).filter(x=>x>.008).sort((a,b)=>a-b),reference=Math.max(.025,voiced[Math.floor(voiced.length*.9)]||0),gate=Math.max(.008,reference*.035);
 let smooth=0;
 for(let i=0;i<n;i++){const target=clamp01((raw[i]-gate)/Math.max(.01,reference-gate));smooth+=(target-smooth)*(target>smooth?.72:.48);out[i]=smooth<.012?0:Math.min(.86,smooth*.86);}
 return {hz:ENVELOPE_HZ,duration,values:out};
}
export function mouthAt(recording,seconds){
 if(!recording?.envelope)return null;
 const e=recording.envelope,t=seconds-(Number(recording.offset)||0);
 if(recording.mute||recording.level===0||!Number.isFinite(t)||t<0||t>=e.duration)return 0;
 const x=t*e.hz,i=Math.floor(x),p=x-i,a=e.values[i]||0,b=e.values[i+1]||0;
 return clamp01(a+(b-a)*p);
}
export function recordedFace(recordings,seconds,enabled=true){
 if(!enabled)return null;
 const A=mouthAt(recordings?.A,seconds),B=mouthAt(recordings?.B,seconds);
 return A===null&&B===null?null:{A,B,source:"recorded-amplitude"};
}
