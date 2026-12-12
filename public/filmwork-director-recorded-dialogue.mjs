// User-supplied recorded dialogue; independent tracks on the EDITED film timeline.
// Audio buffers are in memory; source blobs can be saved explicitly in IndexedDB.
export const MAX_DIALOGUE_BYTES=40*1024*1024;
export const MAX_DIALOGUE_SECONDS=480;
const bounded=(v,lo,hi,f)=>Number.isFinite(Number(v))?Math.max(lo,Math.min(hi,Number(v))):f;
export function normalizeRecording(raw={}){
 return {offset:bounded(raw.offset,0,MAX_DIALOGUE_SECONDS,0),level:bounded(raw.level,0,1,.8),mute:raw.mute===true};
}
export function recordingWindow(recording,at,end){
 const r=normalizeRecording(recording),duration=recording.buffer?.duration;
 if(r.mute||!Number.isFinite(duration)||duration<=0||!Number.isFinite(at)||!Number.isFinite(end)||end<=at)return null;
 const start=Math.max(at,r.offset),stop=Math.min(end,r.offset+duration);
 return stop>start?{delay:start-at,sourceOffset:start-r.offset,duration:stop-start,level:r.level}:null;
}
export async function decodeRecording(file,context){
 if(!file||!Number.isFinite(file.size)||file.size<=0||file.size>MAX_DIALOGUE_BYTES)throw Error("Velg en lydfil på opptil 40 MB.");
 const buffer=await context.decodeAudioData(await file.arrayBuffer());
 if(!Number.isFinite(buffer.duration)||buffer.duration<=0||buffer.duration>MAX_DIALOGUE_SECONDS)throw Error("Lydfilen må være mellom 0 og 480 sekunder.");
 return buffer;
}
export function createRecordedDialogue(context,destination=context.destination){
 let active=[];
 function stop(){for(const {source,gain} of active){try{source.stop();}catch{}source.disconnect();gain.disconnect();}active=[];}
 function start(recordings,at,end,master=1){
  stop();const now=context.currentTime;
  for(const recording of recordings){
   const w=recordingWindow(recording,at,end);if(!w)continue;
   const source=context.createBufferSource(),gain=context.createGain();source.buffer=recording.buffer;gain.gain.value=w.level*bounded(master,0,1,1);
   source.connect(gain);gain.connect(destination);source.start(now+w.delay,w.sourceOffset,w.duration);active.push({source,gain});
  }
 }
 return {start,stop,dispose:stop};
}
