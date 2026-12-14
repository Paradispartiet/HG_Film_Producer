import {MAX_DIALOGUE_BYTES,normalizeRecording} from "./filmwork-director-recorded-dialogue.mjs";
export function dialogueKey(clips,filmId=null,workspaceId=null){return JSON.stringify({...(workspaceId?{workspace:workspaceId}:{}),film:filmId||null,clips:clips.map(c=>[c.id,c.source,c.start,c.end])});}
export function libraryEntry(recordings){
 const out={};for(const role of ["A","B"]){const r=recordings[role];if(!r)continue;if(!(r.blob instanceof Blob)||!r.blob.size||r.blob.size>MAX_DIALOGUE_BYTES)throw Error("Ugyldig lydfil");out[role]={blob:r.blob,name:String(r.name||"Dialog").slice(0,180),...normalizeRecording(r)};}return out;
}
export function openDialogueLibrary(factory=globalThis.indexedDB){
 return new Promise((resolve,reject)=>{
  if(!factory){reject(Error("Lokal lydlagring støttes ikke."));return;}
  const request=factory.open("filmwork-dialogue-library",1);
  request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains("projects"))request.result.createObjectStore("projects");};
  request.onerror=()=>reject(request.error);request.onblocked=()=>reject(Error("Lydbiblioteket er låst."));
  request.onsuccess=()=>{const db=request.result;db.onversionchange=()=>db.close();
   const run=(mode,fn)=>new Promise((ok,fail)=>{let tx,req;try{tx=db.transaction("projects",mode);req=fn(tx.objectStore("projects"));}catch(e){fail(e);return;}tx.oncomplete=()=>ok(req.result);tx.onabort=()=>fail(tx.error||req.error||Error("Lagring avbrutt."));});
   // Each batch is a single IndexedDB transaction. add(), not put(), prevents overwrite.
   const batch=(mode,fn)=>new Promise((ok,fail)=>{
    let tx,requests;
    try{tx=db.transaction("projects",mode);requests=fn(tx.objectStore("projects"));}
    catch(e){try{tx?.abort();}catch{}fail(e);return;}
    tx.oncomplete=()=>ok(requests.map(r=>r.result));
    tx.onabort=()=>fail(tx.error||requests.find(r=>r.error)?.error||Error("Lagring avbrutt."));
   });
   resolve({read:k=>run("readonly",s=>s.get(k)),save:(k,v)=>run("readwrite",s=>s.put(libraryEntry(v),k)),remove:k=>run("readwrite",s=>s.delete(k)),
    readMany:keys=>batch("readonly",s=>keys.map(k=>s.get(k))),
    addMany:entries=>{const clean=entries.map(([k,v])=>[k,libraryEntry(v)]);return batch("readwrite",s=>clean.map(([k,v])=>s.add(v,k)));},
    removeMany:keys=>batch("readwrite",s=>keys.map(k=>s.delete(k))),
    close:()=>db.close()});
  };
 });
}
// Archive an independent copy, never fall back to mutable project audio.
export async function archiveDialogue(db,clips,filmId,workspaceId=null){
 if(typeof filmId!=="string"||!/^film-[a-z0-9-]{1,70}$/.test(filmId))throw Error("Ugyldig film-ID");
 const source=dialogueKey(clips,null,workspaceId),target=dialogueKey(clips,filmId,workspaceId);
 const existing=await db.read(target);if(existing!==undefined&&existing!==null)throw Error("Filmens dialog finnes allerede.");
 const saved=await db.read(source);
 if(!saved||!Object.keys(saved).length)return {key:target,count:0};
 const clean=libraryEntry(saved);await db.save(target,clean);
 return {key:target,count:Object.keys(clean).length};
}
export const MIC_TYPES=Object.freeze(["audio/mp4","audio/webm;codecs=opus","audio/webm","audio/ogg;codecs=opus"]);
export function microphoneType(Recorder){return MIC_TYPES.find(t=>Recorder.isTypeSupported?.(t))||"";}
export async function startMicrophone({mediaDevices=globalThis.navigator?.mediaDevices,Recorder=globalThis.MediaRecorder,onLimit=()=>{}}={}){
 if(!mediaDevices?.getUserMedia||!Recorder)throw Error("Mikrofonopptak støttes ikke.");
 const stream=await mediaDevices.getUserMedia({audio:true,video:false});let recorder,timer,finished=false,cancelled=false,size=0,released=false;
 const chunks=[],release=()=>{clearTimeout(timer);if(!released){released=true;for(const t of stream.getTracks())t.stop();}};
 let resolve,reject;const result=new Promise((a,b)=>{resolve=a;reject=b;});result.catch(()=>{});
 const stop=()=>{if(finished)return;finished=true;clearTimeout(timer);try{if(recorder.state!=="inactive")recorder.stop();else release();}catch(e){release();reject(e);}};
 try{const type=microphoneType(Recorder);recorder=new Recorder(stream,type?{mimeType:type}:undefined);
 recorder.ondataavailable=e=>{if(!e.data?.size||cancelled)return;size+=e.data.size;if(size>MAX_DIALOGUE_BYTES){cancelled=true;stop();}else chunks.push(e.data);};
 recorder.onerror=e=>{cancelled=true;release();reject(e.error||Error("Mikrofonopptak feilet."));stop();};
 recorder.onstop=()=>{release();if(cancelled){reject(Error("Opptak avbrutt eller for stort."));return;}const blob=new Blob(chunks,{type:recorder.mimeType||type});if(!blob.size)reject(Error("Tomt opptak."));else resolve(blob);};
 recorder.start(500);timer=setTimeout(()=>{onLimit();stop();},120000);
 }catch(e){release();throw e;}
 return {result,stop,cancel(){cancelled=true;stop();release();}};
}
