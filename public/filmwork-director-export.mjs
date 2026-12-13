// Browser-native real-time video capture. System speech synthesis is intentionally excluded.
export const EXPORT_PRESETS=Object.freeze({
 preview:Object.freeze({width:480,height:270,fps:24,bitrate:1800000}),
 hd:Object.freeze({width:1280,height:720,fps:24,bitrate:4500000})
});
export function exportPreset(id){return EXPORT_PRESETS[id]||EXPORT_PRESETS.preview;}
export const EXPORT_TYPES=Object.freeze(["video/webm;codecs=vp8,opus","video/webm;codecs=vp9,opus","video/webm","video/mp4;codecs=avc1.42001f,mp4a.40.2","video/mp4"]);
export function selectExportType(isSupported){return EXPORT_TYPES.find(t=>isSupported(t))||"";}
export function extensionFor(type){return type.startsWith("video/mp4")?"mp4":"webm";}
export function exportAvailable(canvas,Recorder=globalThis.MediaRecorder){return !!(Recorder&&typeof Recorder.isTypeSupported==="function"&&canvas?.captureStream&&selectExportType(t=>Recorder.isTypeSupported(t)));}
export function compositeFrame(canvas,source,caption){
 const g=canvas.getContext("2d");g.fillStyle="#000";g.fillRect(0,0,canvas.width,canvas.height);
 g.drawImage(source,0,0,canvas.width,canvas.height);
 if(caption){
  const font=Math.max(16,Math.round(canvas.height*.06)),leading=Math.ceil(font*1.2);g.font=font+"px system-ui";g.textAlign="center";g.textBaseline="middle";
  const words=caption.split(/\s+/),lines=[];let line="";
  for(const w of words){const n=line?line+" "+w:w;if(g.measureText(n).width>canvas.width-36&&line){lines.push(line);line=w;}else line=n;}if(line)lines.push(line);
  const visible=lines.slice(0,4),y=canvas.height-Math.ceil(canvas.height*.055)-visible.length*leading;g.fillStyle="rgba(0,0,0,.75)";g.fillRect(12,y-5,canvas.width-24,visible.length*leading+10);g.fillStyle="#fff";visible.forEach((l,i)=>g.fillText(l,canvas.width/2,y+leading/2+i*leading,canvas.width-36));
 }
}
export async function verifyVideoBlob(blob,width,height,{documentRef=globalThis.document,url=globalThis.URL}={}){
 const video=documentRef.createElement("video"),src=url.createObjectURL(blob);
 try{video.muted=true;video.playsInline=true;await new Promise((resolve,reject)=>{
  const timeout=setTimeout(()=>reject(Error("Kunne ikke verifisere videosporet.")),10000);
  const finish=fn=>{clearTimeout(timeout);fn();};
  video.onloadedmetadata=()=>finish(resolve);video.onerror=()=>finish(()=>reject(Error("Videofilen kan ikke leses.")));video.src=src;
 });
 if(video.videoWidth!==width||video.videoHeight!==height)throw Error("Eksporten mangler gyldig videobilde i valgt oppløsning.");
 return {width:video.videoWidth,height:video.videoHeight};
 }finally{video.removeAttribute("src");video.load();url.revokeObjectURL(src);}
}
export async function recordMovie({canvas,duration,draw,audioStream,startAudio,stopAudio,signal,preset="preview",onProgress=()=>{}}){
 if(!Number.isFinite(duration)||duration<=0||duration>480)throw Error("Ugyldig filmlengde");
 if(!exportAvailable(canvas))throw Error("Videoeksport støttes ikke i denne nettleseren.");
 const quality=exportPreset(preset);if(canvas.width!==quality.width||canvas.height!==quality.height)throw Error("Eksportoppløsningen stemmer ikke.");const type=selectExportType(t=>MediaRecorder.isTypeSupported(t)),stream=canvas.captureStream(quality.fps);
 for(const track of audioStream?.getAudioTracks()||[])stream.addTrack(track);
 let recorder,raf=0,stopTimer=0,finished=false,aborted=false,resolve,reject,error=null;
 const done=new Promise((a,b)=>{resolve=a;reject=b;});done.catch(()=>{});
 const chunks=[];
 function finish(err){if(finished)return;finished=true;error=err||null;cancelAnimationFrame(raf);try{stopAudio?.();}catch{}if(recorder?.state==="recording"){stopTimer=setTimeout(()=>reject(error||Error("Videoopptak svarte ikke ved avslutning.")),10000);try{recorder.stop();}catch(e){clearTimeout(stopTimer);reject(e);}}else reject(error||Error("Opptaket startet ikke."));}
 const abort=()=>{aborted=true;finish(Error("Eksport avbrutt."));};
 try{
  if(signal?.aborted)throw Error("Eksport avbrutt.");
  recorder=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:quality.bitrate,audioBitsPerSecond:96000});
  recorder.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data);};
  recorder.onerror=e=>finish(e.error||Error("Videoopptak feilet."));
  recorder.onstop=()=>{clearTimeout(stopTimer);if(error||aborted){reject(error||Error("Eksport avbrutt."));return;}const blob=new Blob(chunks,{type:recorder.mimeType||type});if(!blob.size){reject(Error("Tom videofil."));return;}resolve({blob,extension:extensionFor(blob.type)});};
  draw(0);await new Promise(requestAnimationFrame);if(signal?.aborted)throw Error("Eksport avbrutt.");recorder.start(1000);draw(0);stream.getVideoTracks()[0]?.requestFrame?.();await new Promise(requestAnimationFrame);if(signal?.aborted)throw Error("Eksport avbrutt.");startAudio?.();const start=performance.now();
  signal?.addEventListener("abort",abort,{once:true});
  let lastDraw=-Infinity;
  function tick(now){if(finished)return;try{const t=Math.min(duration,(now-start)/1000);if(t<duration&&now-lastDraw<1000/quality.fps-1){raf=requestAnimationFrame(tick);return;}lastDraw=now;draw(t);stream.getVideoTracks()[0]?.requestFrame?.();onProgress(t/duration);if(t>=duration)finish();else raf=requestAnimationFrame(tick);}catch(e){finish(e);}}
  raf=requestAnimationFrame(tick);return await done;
 }catch(e){if(recorder?.state==="recording"){try{recorder.stop();}catch{}}throw e;}
 finally{clearTimeout(stopTimer);cancelAnimationFrame(raf);signal?.removeEventListener("abort",abort);try{stopAudio?.();}catch{}for(const track of stream.getTracks())track.stop();}
}
