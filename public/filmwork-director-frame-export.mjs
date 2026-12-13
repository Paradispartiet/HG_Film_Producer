import {frameSchedule,muxWebm,opusHead} from "./filmwork-director-webm.mjs";
import {exportPreset} from "./filmwork-director-export.mjs";
// Offline render, fixed video timestamps, independently rendered soundtrack.
export async function frameExportSupported(preset="preview"){
 try{if(!globalThis.VideoEncoder||!globalThis.AudioEncoder||!globalThis.VideoFrame||!globalThis.AudioData||!globalThis.OfflineAudioContext)return false;
 const q=exportPreset(preset);
 return (await VideoEncoder.isConfigSupported({codec:"vp8",width:q.width,height:q.height,bitrate:q.bitrate,framerate:q.fps,latencyMode:"quality"})).supported&&(await AudioEncoder.isConfigSupported({codec:"opus",sampleRate:48000,numberOfChannels:2,bitrate:96000})).supported;
 }catch{return false;}
}
export async function renderFrameMovie({canvas,duration,preset="preview",draw,makeAudio,signal,onProgress=()=>{}}){
 const q=exportPreset(preset),schedule=frameSchedule(duration,q.fps);
 if(!await frameExportSupported(preset))throw Error("Bilde-for-bilde-eksport støttes ikke. Velg sanntidsopptak.");
 if(canvas.width!==q.width||canvas.height!==q.height)throw Error("Eksportoppløsningen stemmer ikke.");
 const check=()=>{if(signal?.aborted)throw Error("Eksport avbrutt.");if(failure)throw failure;};
 const video=[],audio=[];let failure=null,ve,ae,privateData=opusHead(),totalBytes=0;
 function packet(chunk,list){const data=new Uint8Array(chunk.byteLength);chunk.copyTo(data);totalBytes+=data.length;if(totalBytes>100*1024*1024){failure=Error("Eksporten overstiger 100 MB.");return;}list.push({data,timestamp:chunk.timestamp,key:chunk.type==="key"});}
 try{
  check();ve=new VideoEncoder({output:c=>packet(c,video),error:e=>{failure=e;}});
  ve.configure({codec:"vp8",width:q.width,height:q.height,bitrate:q.bitrate,framerate:q.fps,latencyMode:"quality"});
  for(let i=0;i<schedule.length;i++){check();const f=schedule[i];draw(f.time);const image=new VideoFrame(canvas,{timestamp:f.timestamp,duration:f.duration});try{ve.encode(image,{keyFrame:i%q.fps===0});}finally{image.close();}
   if(ve.encodeQueueSize>=16)await ve.flush();if(i%4===0||i===schedule.length-1){onProgress(.85*(i+1)/schedule.length,{phase:"video",completed:i+1,total:schedule.length});await new Promise(requestAnimationFrame);}}
  await ve.flush();check();if(video.length!==schedule.length)throw Error("Videokoderen utelot bilder.");
  onProgress(.86,{phase:"audio"});const pcm=await makeAudio(duration);check();if(pcm.sampleRate!==48000||pcm.numberOfChannels!==2)throw Error("Ugyldig lydmiks.");
  ae=new AudioEncoder({output:(c,m)=>{if(m?.decoderConfig?.description){const d=new Uint8Array(m.decoderConfig.description);if(d.length>=19)privateData=d.slice();}packet(c,audio);},error:e=>{failure=e;}});
  ae.configure({codec:"opus",sampleRate:48000,numberOfChannels:2,bitrate:96000});
  const n=960,l=pcm.getChannelData(0),r=pcm.getChannelData(1);
  for(let i=0;i<pcm.length;i+=n){check();const size=Math.min(n,pcm.length-i),data=new Float32Array(n*2);data.set(l.subarray(i,i+size),0);data.set(r.subarray(i,i+size),n);
   const f=new AudioData({format:"f32-planar",sampleRate:48000,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(i/48000*1e6),data});try{ae.encode(f);}finally{f.close();}
   // Flushing Opus midstream can emit padding and duplicate the next packet's PTS.
   // Drain queued input by yielding instead; flush exactly once, at end of stream.
   while(ae.encodeQueueSize>=64){check();await new Promise(resolve=>setTimeout(resolve,10));}
   if((i/n)%64===0||i+n>=pcm.length){onProgress(.86+.12*Math.min(1,(i+n)/pcm.length),{phase:"audio"});await new Promise(requestAnimationFrame);}}
  await ae.flush();check();onProgress(.99,{phase:"mux"});
  const data=muxWebm({width:q.width,height:q.height,fps:q.fps,duration,video,audio,opusPrivate:privateData});
  onProgress(1,{phase:"complete"});return {blob:new Blob([data],{type:"video/webm"}),extension:"webm",frames:video.length,fps:q.fps};
 }finally{if(ve&&ve.state!=="closed")ve.close();if(ae&&ae.state!=="closed")ae.close();}
}
