/* Independent soundtrack model. All times are on the edited timeline, not source footage. */
(function(root){
"use strict";
const tracks=Object.freeze(["room","pulse","effect"]);
const defaults=()=>({room:{level:.55,mute:false},pulse:{level:.3,mute:true},effect:{level:.65,mute:false},cue:2,master:.65});
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
function normalize(input){const d=defaults(),o=input&&typeof input==="object"?input:{};for(const k of tracks){const t=o[k];if(t&&typeof t==="object"){if(Number.isFinite(t.level))d[k].level=clamp(t.level,0,1);if(typeof t.mute==="boolean")d[k].mute=t.mute;}}if(Number.isFinite(o.cue))d.cue=clamp(o.cue,0,480);if(Number.isFinite(o.master))d.master=clamp(o.master,0,1);return d;}
function gains(input,solo=null){const m=normalize(input);return Object.fromEntries(tracks.map(k=>[k,(m[k].mute||(solo&&solo!==k)?0:m[k].level)*m.master*.28]));}
function cueOffset(cue,start,end){return cue>=start&&cue<end?cue-start:null;}
function createAudio(ctx,{destination=ctx.destination}={}){
 const master=ctx.createGain();master.gain.value=1;master.connect(destination);
 const bus=Object.fromEntries(tracks.map(k=>{const g=ctx.createGain();g.gain.value=0;g.connect(master);return [k,g];}));
 let active=[],cueNode=null,anchor=0,position=0,end=0,mix=defaults(),solo=null;
 function update(next,s){mix=normalize(next);solo=s;const levels=gains(mix,solo);for(const k of tracks)bus[k].gain.setTargetAtTime(levels[k],ctx.currentTime,.025);}
 function stopCue(){if(cueNode){try{cueNode.stop();}catch{}cueNode.disconnect();cueNode=null;}}
 function stop(){stopCue();for(const n of active){try{n.stop();}catch{}n.disconnect();}active=[];}
 function noiseBuffer(seconds){const b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*seconds),ctx.sampleRate),d=b.getChannelData(0);let seed=12345,prev=0;for(let i=0;i<d.length;i++){seed=(Math.imul(1664525,seed)+1013904223)>>>0;prev=.94*prev+.06*(seed/2147483648-1);d[i]=prev;}return b;}
 const roomBuffer=noiseBuffer(3),fxBuffer=noiseBuffer(.35);
 function scheduleCue(){stopCue();if(!active.length)return;const elapsed=ctx.currentTime-anchor,nowPos=position+Math.max(0,elapsed);const offset=cueOffset(mix.cue,nowPos,end);if(offset===null)return;const t=ctx.currentTime+offset;const n=ctx.createBufferSource();n.buffer=fxBuffer;const env=ctx.createGain();env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(1,t+.015);env.gain.exponentialRampToValueAtTime(.001,t+.32);n.connect(env);env.connect(bus.effect);n.onended=()=>env.disconnect();n.start(t);n.stop(Math.min(t+.35,anchor+end-position));cueNode=n;}
 function start(at,total,next,s){stop();position=at;end=total;anchor=ctx.currentTime;update(next,s);if(total<=at)return;const until=anchor+total-at;
 const room=ctx.createBufferSource();room.buffer=roomBuffer;room.loop=true;room.connect(bus.room);room.start(anchor,at%3);room.stop(until);active.push(room);
 const pulse=ctx.createOscillator();pulse.type="sine";pulse.frequency.value=55;const amp=ctx.createGain();amp.gain.value=.5;const lfo=ctx.createOscillator();lfo.frequency.value=1.5;const depth=ctx.createGain();depth.gain.value=.45;lfo.connect(depth);depth.connect(amp.gain);pulse.connect(amp);amp.connect(bus.pulse);pulse.start(anchor);lfo.start(anchor);pulse.stop(until);lfo.stop(until);active.push(pulse,lfo);pulse.onended=()=>{amp.disconnect();depth.disconnect();};scheduleCue();}
 function dispose(){stop();for(const g of Object.values(bus))g.disconnect();master.disconnect();}
 return {start,stop,update,reschedule:scheduleCue,dispose};
}
root.FilmWorkSound={tracks,defaults,normalize,gains,cueOffset,createAudio};
})(typeof window!=="undefined"?window:globalThis);
