import {MAX_DIALOGUE_BYTES,normalizeRecording} from "./filmwork-director-recorded-dialogue.mjs";
export function dialogueKey(clips,filmId=null,workspaceId=null){return JSON.stringify({...(workspaceId?{workspace:workspaceId}:{}),film:filmId||null,clips:clips.map(c=>[c.id,c.source,c.start,c.end])});}
export function libraryEntry(recordings){
 const out={};for(const role of ["A","B"]){const r=recordings[role];if(!r)continue;if(!(r.blob instanceof Blob)||!r.blob.size||r.blob.size>MAX_DIALOGUE_BYTES)throw Error("Ugyldig lydfil");out[role]={blob:r.blob,name:String(r.name||"Dialog").slice(0,180),...normalizeRecording(r)};}return out;
}
// Store ordinary binary buffers instead of browser-backed File/Blob handles.
// Existing version-one Blob entries stay readable.
export async function encodeLibraryEntry(recordings){
 const clean=libraryEntry(recordings),out={};
 for(const [role,v] of Object.entries(clean)){
  const {blob,...metadata}=v;out[role]={...metadata,bytes:await blob.arrayBuffer(),type:blob.type};
 }
 return out;
}
export function decodeLibraryEntry(entry){
 if(entry===undefined||entry===null)return entry;
 const out={};
 for(const role of ["A","B"]){
  const v=entry[role];if(!v)continue;
  if(v.blob instanceof Blob)out[role]=v;
  else if(v.bytes instanceof ArrayBuffer&&v.bytes.byteLength>0&&v.bytes.byteLength<=MAX_DIALOGUE_BYTES&&typeof v.type==="string")out[role]={...v,blob:new Blob([v.bytes],{type:v.type})};
  else throw Error("Ugyldig lagret lydfil.");
 }
 return libraryEntry(out);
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
    tx.onabort=()=>fail(tx.error||Error("Lagring avbrutt."));
   });
   // Preflight every key inside the SAME exclusive readwrite transaction.
   // Do not issue any writes until all keys are known to be absent.
   function insertBatch(entries){
    return new Promise((ok,fail)=>{
     let tx,store,failure=null,remaining=entries.length,results=[];
     const conflict=()=>Object.assign(Error("Key already exists in the object store"),{name:"ConstraintError"});
     if(new Set(entries.map(([k])=>k)).size!==entries.length){fail(conflict());return;}
     if(!entries.length){ok([]);return;}
     try{tx=db.transaction("projects","readwrite");store=tx.objectStore("projects");}catch(e){fail(e);return;}
     const abort=e=>{if(!failure)failure=e;try{tx.abort();}catch{}};
     tx.onabort=()=>fail(failure||tx.error||Error("Lagring avbrutt."));
     tx.onerror=e=>{e.preventDefault();abort(e.target?.error||Error("Lagring avbrutt."));};
     tx.oncomplete=()=>{if(failure)fail(failure);else ok(results.map(r=>r.result));};
     function watch(request,success){
      request.onerror=e=>{e.preventDefault();e.stopPropagation();abort(request.error||Error("Lagring avbrutt."));};
      request.onsuccess=()=>{if(failure)return;try{success(request.result);}catch(e){abort(e);}};
     }
     try{
      for(const [key] of entries){
       watch(store.count(key),count=>{
        if(count!==0){abort(conflict());return;}
        if(--remaining!==0)return;
        // Sequential callbacks keep the transaction active in Safari/WebKit.
        function write(i){
         if(i===entries.length)return;
         const [k,v]=entries[i],req=store.add(v,k);results.push(req);
         watch(req,()=>write(i+1));
        }
        write(0);
       });
      }
     }catch(e){abort(e);}
    });
   }
   resolve({read:async k=>decodeLibraryEntry(await run("readonly",s=>s.get(k))),save:async(k,v)=>{const encoded=await encodeLibraryEntry(v);return run("readwrite",s=>s.put(encoded,k));},remove:k=>run("readwrite",s=>s.delete(k)),
    readMany:async keys=>(await batch("readonly",s=>keys.map(k=>s.get(k)))).map(decodeLibraryEntry),
    addMany:async entries=>{const clean=await Promise.all(entries.map(async([k,v])=>[k,await encodeLibraryEntry(v)]));return insertBatch(clean);},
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
