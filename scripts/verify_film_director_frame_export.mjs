import assert from "node:assert/strict";
import {frameSchedule,opusHead,muxWebm} from "../public/filmwork-director-webm.mjs";
const f=frameSchedule(14);assert.equal(f.length,336);assert.equal(f[0].timestamp,0);assert.equal(f.at(-1).timestamp+f.at(-1).duration,14000000);
for(let i=1;i<f.length;i++)assert.equal(f[i].timestamp,f[i-1].timestamp+f[i-1].duration);
assert.equal(frameSchedule(.1).length,3);assert.throws(()=>frameSchedule(61));assert.throws(()=>frameSchedule(0));
const head=opusHead();assert.equal(head.length,19);assert.equal(head[9],2);assert.equal(new DataView(head.buffer).getUint32(12,true),48000);
const p={timestamp:0,key:true,data:new Uint8Array([1,2,3])};
const m=muxWebm({width:480,height:270,fps:24,duration:1,video:[p],audio:[p]});
assert.deepEqual([...m.slice(0,4)],[26,69,223,163]);assert(m.length>100);
assert.throws(()=>muxWebm({width:480,height:270,fps:24,duration:1,video:[],audio:[p]}));
console.log("PASS 336 fixed video timestamps, WebM structure and Opus header");

const withAudio=audio=>muxWebm({width:480,height:270,fps:24,duration:2,video:[p],audio});
const pkt=timestamp=>({...p,timestamp});
assert.throws(()=>withAudio([pkt(0),pkt(20000),pkt(20000)]),/strictly increasing/);
assert.throws(()=>withAudio([pkt(0),pkt(40000),pkt(20000)]),/strictly increasing/);
assert.throws(()=>withAudio([pkt(0),pkt(499)]),/strictly increasing/);
assert.throws(()=>withAudio([pkt(-6500),pkt(0)]),/strictly increasing/);
assert.throws(()=>withAudio([pkt(NaN)]),/Invalid Opus/);
assert.throws(()=>withAudio([pkt(Infinity)]),/Invalid Opus/);
assert.throws(()=>withAudio([pkt(1.5)]),/Invalid Opus/);
assert(withAudio(Array.from({length:100},(_,i)=>pkt(i*20000))).length>100);
console.log("PASS eight Opus timestamp regression checks");


// Fixed-frame native/imported phonemes: preserve strong samples and recover
// short isolated bilabials without changing media timestamps or cue tracks.
import {normalizePhoneTrack,phonePoseAt,framePhonePoseAt} from "../public/filmwork-director-phonemes.mjs";
import {recordedFace,recordedViseme} from "../public/filmwork-director-lipsync.mjs";
const fixture=(cues,method="piper-synthesis-alignment-v1")=>normalizePhoneTrack({version:1,unit:"seconds",method,cues},2);
const cue=(start,end,phoneme)=>({start,end,phoneme});
const short=fixture([cue(0,.06,"a"),cue(.06,.08,"p"),cue(.08,.2,"a")]);
const t=2/24,exact=phonePoseAt(short,t),saved=JSON.stringify(short),rescued=framePhonePoseAt(short,t,24);
assert.equal(exact.id,"open");assert.equal(rescued.id,"closed");assert.equal(rescued.weights[2],.8);assert.equal(rescued.jaw,0);
assert.equal(rescued.frameContact.phoneme,"p");assert(Math.abs(rescued.frameContact.offset)<=.5/24+1e-10);
assert.equal(JSON.stringify(short),saved);assert.deepEqual(framePhonePoseAt(short,t,24),rescued);
assert.deepEqual(framePhonePoseAt(short,.07,24),phonePoseAt(short,.07));
assert.deepEqual(framePhonePoseAt(short,.18,24),phonePoseAt(short,.18));
assert.deepEqual(framePhonePoseAt(short,t,null),exact);
assert.deepEqual(framePhonePoseAt(short,t,120),exact);
assert.deepEqual(framePhonePoseAt(fixture(short.cues,"script-estimate-v1"),t,24),phonePoseAt(fixture(short.cues,"script-estimate-v1"),t));
const recording={envelope:{duration:2,hz:50,values:new Float32Array(100)},phoneTrack:short,offset:1,level:.8,mute:false};
assert.deepEqual(recordedViseme(recording,1+t),phonePoseAt(short,1+t-1));
assert.equal(recordedViseme(recording,1+t,24).id,"closed");
assert.equal(recordedViseme({...recording,mute:true},1+t,24).id,"rest");
assert.equal(recordedViseme({...recording,level:0},1+t,24).id,"rest");
assert.equal(recordedViseme(recording,.99,24).id,"rest");
assert.equal(recordedViseme(recording,3,24).id,"rest");
assert.equal(recordedFace({A:recording,B:{...recording,mute:true}},1+t,true,24).visemes.B.id,"rest");
assert.equal(recordedFace({A:recording},1+t,false,24),null);
let sampled=0,recovered=0;
for(const fps of [12,24,30,60])for(const phoneme of ["m","b","p"])for(let phase=1;phase<=24;phase++)for(const duration of [.008,.016,.024,.04]){
 const mid=.5+phase/24/fps,start=mid-duration/2,end=mid+duration/2;
 const track=fixture([cue(0,start,"a"),cue(start,end,phoneme),cue(end,1,"u")]);
 const frame=Math.round(mid*fps)/fps,base=phonePoseAt(track,frame),p=framePhonePoseAt(track,frame,fps);
 assert.equal(p.id,"closed");assert(p.weights[2]>=.72);assert(p.weights.every(Number.isFinite));
 if(p.frameContact){assert(Math.abs(p.frameContact.offset)<=.5/fps+1e-10);assert.equal(p.frameContact.phoneme,phoneme);recovered++;}
 else assert.deepEqual(p,base);
 sampled++;
}
console.log("PASS bounded bilabial fixed-frame sampling",JSON.stringify({sampled,recovered}));
