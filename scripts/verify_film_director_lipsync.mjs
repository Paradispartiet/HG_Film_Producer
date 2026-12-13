import assert from "node:assert/strict";
import {estimatedTrack,estimatePhones} from "../public/filmwork-director-estimated-alignment.mjs";
import {normalizePhoneTrack,phonePoseAt,parsePhoneTrack} from "../public/filmwork-director-phonemes.mjs";
import {analyseDialogue,mouthAt,recordedFace,recordedViseme,ENVELOPE_HZ} from "../public/filmwork-director-lipsync.mjs";
const rate=16000,signal=new Float32Array(rate*2);
for(let i=rate/2;i<rate;i++)signal[i]=.35*Math.sin(i*2*Math.PI*180/rate);
const buffer={sampleRate:rate,duration:2,numberOfChannels:1,getChannelData:()=>signal};
const e=analyseDialogue(buffer);assert.equal(e.values.length,100);assert.equal(e.hz,ENVELOPE_HZ);
const a={envelope:e,offset:2,level:.8},b={envelope:e,offset:4,level:.8};
assert.equal(mouthAt(a,1),0);assert.equal(mouthAt(a,2.2),0);assert(mouthAt(a,2.75)>.5);assert.equal(mouthAt(a,3.6),0);assert.equal(mouthAt(a,4),0);
assert.equal(mouthAt({...a,mute:true},2.75),0);assert.equal(mouthAt({...a,level:0},2.75),0);assert.equal(mouthAt(null,2.75),null);
assert(recordedFace({A:a,B:b},2.75).A>.5);assert.equal(recordedFace({A:a,B:b},2.75).B,0);
assert(recordedFace({A:a,B:b},4.75).B>.5);assert.equal(recordedFace({A:a},4.75).A,0);assert.equal(recordedFace({A:a},4.75).B,null);assert.equal(recordedFace({A:a},2.75,false),null);
assert.deepEqual(analyseDialogue(buffer).values,e.values);
const silent=analyseDialogue({...buffer,getChannelData:()=>new Float32Array(rate*2)});assert(silent.values.every(x=>x===0));
const stereo=analyseDialogue({...buffer,numberOfChannels:2,getChannelData:i=>i===0?signal:Float32Array.from(signal,x=>-x)});assert(stereo.values[40]>.5);
assert.throws(()=>analyseDialogue({...buffer,duration:999}));
console.log("PASS 50 Hz recorded amplitude curves, silence, role offsets, mute, stereo and deterministic seeking");

const makeTone=(freq,rate=16000)=>{const x=Float32Array.from({length:rate},(_,i)=>.25*Math.sin(2*Math.PI*freq*i/rate));return {sampleRate:rate,duration:1,numberOfChannels:1,getChannelData:()=>x};};
const bass=analyseDialogue(makeTone(180)),bright=analyseDialogue(makeTone(3400));
assert(bass.round[25]>bright.round[25]);assert(bright.spread[25]>bass.spread[25]);
assert.deepEqual(analyseDialogue(makeTone(180)),bass);
assert(silent.round.every(x=>x===0)&&silent.spread.every(x=>x===0));
for(const curve of [bass,bright,stereo,e])for(let i=0;i<curve.values.length;i++){assert(curve.round[i]>=0&&curve.round[i]<=curve.values[i]+1e-6);assert(curve.spread[i]>=0&&curve.spread[i]<=curve.values[i]+1e-6);}
const v=recordedViseme(a,2.75);assert.equal(v.jaw,mouthAt(a,2.75));assert.equal(v.source,"recorded-spectral-proxy");
for(const recording of [{...a,mute:true},{...a,level:0}])assert.deepEqual(recordedViseme(recording,2.75).weights,[0,0,0]);
assert.equal(recordedViseme(null,2.75),null);assert.equal(recordedFace({A:a},2.75).visemes.B,null);
assert.deepEqual(recordedViseme({...a,envelope:{hz:e.hz,duration:e.duration,values:e.values}},2.75).weights,[0,0,0]);
console.log("PASS spectral proxy, independent roles, offset, silence, stereo, and legacy amplitude");

const aligned=normalizePhoneTrack({version:1,unit:"seconds",cues:[{start:.2,end:.4,phoneme:"m"},{start:.4,end:.7,phoneme:"ɑː"},{start:.8,end:1,phoneme:"ʉ"}]},2);
const alignedA={...a,phoneTrack:aligned};
assert.equal(recordedFace({A:alignedA,B:b},2.3).visemes.A.id,"closed");
assert.equal(recordedFace({A:alignedA,B:b},2.55).A,.8);
assert.equal(recordedFace({A:alignedA,B:b},2.75).A,0);
assert.equal(recordedFace({A:{...alignedA,mute:true}},2.55).A,0);
assert.equal(recordedFace({A:alignedA,B:b},2.55).visemes.B.source,"recorded-spectral-proxy");
assert.deepEqual(parsePhoneTrack(JSON.stringify(aligned),2),aligned);
assert.throws(()=>normalizePhoneTrack({...aligned,cues:[{start:0,end:3,phoneme:"m"}]},2));
assert.throws(()=>normalizePhoneTrack({...aligned,cues:[{start:0,end:1,phoneme:"?"}]},2));
assert.throws(()=>normalizePhoneTrack({...aligned,cues:[{start:0,end:1,phoneme:"m"},{start:.9,end:1.2,phoneme:"a"}]},2));
console.log("PASS imported phone alignment, silent gaps, offsets, mute and validation");

const estimated=estimatedTrack("Mamma",e);assert.equal(estimated.method,"script-estimate-v1");assert.deepEqual(estimatePhones("skjorte"),["ʂ","u","ʈ","e"]);assert.deepEqual(normalizePhoneTrack(estimated,2),estimated);assert(estimated.cues.every(c=>c.start>=.4&&c.end<=1.3));assert.equal(recordedFace({A:{...a,phoneTrack:estimated}},2.1).visemes.A.source,"estimated-script-alignment");assert.equal(recordedFace({A:{...a,phoneTrack:estimated}},2.1).A,0);assert.throws(()=>estimatedTrack("Mamma",silent));assert.throws(()=>estimatedTrack("   ",e));console.log("PASS estimated script alignment, quiet gaps and explicit provenance");

const piperTrack=normalizePhoneTrack({version:1,unit:"seconds",method:"piper-synthesis-alignment-v1",cues:[{start:.2,end:.5,phoneme:"m"},{start:.5,end:1,phoneme:"ɑ"}]},2);
assert.equal(phonePoseAt(piperTrack,.7).source,"piper-synthesis-alignment");assert.equal(phonePoseAt(piperTrack,1.5).source,"piper-synthesis-alignment");assert.deepEqual(parsePhoneTrack(JSON.stringify(piperTrack),2),piperTrack);
console.log("PASS native synthesis timing provenance");
