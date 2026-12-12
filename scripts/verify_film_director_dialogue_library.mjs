import assert from "node:assert/strict";
import {dialogueKey,libraryEntry,microphoneType,startMicrophone} from "../public/filmwork-director-dialogue-library.mjs";
const clips=[{id:"x",source:"wide",start:0,end:3}];
assert.equal(dialogueKey(clips),dialogueKey(clips.map(c=>({...c,label:"ignore"}))));
assert.notEqual(dialogueKey(clips),dialogueKey([{...clips[0],end:2}]));
assert.notEqual(dialogueKey(clips),dialogueKey(clips,"film-a"));
const blob=new Blob(["audio"],{type:"audio/webm"});
const entry=libraryEntry({A:{blob,name:"A",level:2,offset:-1,buffer:{duration:1}}});
assert.equal(entry.A.blob,blob);assert.equal(entry.A.level,1);assert.equal(entry.A.offset,0);assert.equal("buffer" in entry.A,false);
assert.throws(()=>libraryEntry({B:{blob:new Blob([])}}));
let stopped=0;const track={stop(){stopped++;}},stream={getTracks:()=>[track]};
class Recorder{static isTypeSupported(t){return t==="audio/webm";}constructor(s,o){this.mimeType=o.mimeType;this.state="inactive";}start(){this.state="recording";}stop(){this.state="inactive";this.ondataavailable({data:blob});this.onstop();}}
assert.equal(microphoneType(Recorder),"audio/webm");
const session=await startMicrophone({Recorder,mediaDevices:{getUserMedia:async p=>{assert.equal(p.video,false);return stream;}}});session.stop();assert.equal((await session.result).size,5);assert.equal(stopped,1);
const cancel=await startMicrophone({Recorder,mediaDevices:{getUserMedia:async()=>stream}});cancel.cancel();await assert.rejects(cancel.result);assert.equal(stopped,2);
await assert.rejects(startMicrophone({Recorder,mediaDevices:{getUserMedia:async()=>{throw Error("denied")}}}));
console.log("PASS dialogue identity, blob preservation, microphone lifecycle and cancellation");
