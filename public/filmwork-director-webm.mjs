// Minimal bounded WebM writer for VP8 and Opus, millisecond timecode scale.
// No seek index; finite Segment length and Duration permit ordinary playback.
function bytes(...items){return Uint8Array.from(items);}
function join(parts){const n=parts.reduce((a,p)=>a+p.length,0),out=new Uint8Array(n);let i=0;for(const p of parts){out.set(p,i);i+=p.length;}return out;}
function uint(n){if(!Number.isSafeInteger(n)||n<0)throw Error("Invalid EBML integer");const a=[];do{a.unshift(n%256);n=Math.floor(n/256);}while(n);return Uint8Array.from(a);}
function vint(n){if(!Number.isSafeInteger(n)||n<0)throw Error("Invalid EBML size");let k=1;while(n>=2**(7*k)-1)k++;if(k>6)throw Error("WebM size limit");const a=new Uint8Array(k);for(let i=k-1;i>=0;i--){a[i]=n%256;n=Math.floor(n/256);}a[0]|=1<<(8-k);return a;}
function id(n){return uint(n);}
function element(tag,data){return join([id(tag),vint(data.length),data]);}
const num=(tag,n)=>element(tag,uint(n)),str=(tag,s)=>element(tag,Uint8Array.from([...s].map(c=>c.charCodeAt(0))));
function float(tag,n){const a=new Uint8Array(8);new DataView(a.buffer).setFloat64(0,n);return element(tag,a);}
const group=(tag,parts)=>element(tag,join(parts));
export function frameSchedule(seconds,fps=24){if(!Number.isFinite(seconds)||seconds<=0||seconds>60||!Number.isInteger(fps)||fps<1||fps>60)throw Error("Frame export is limited to 60 seconds");const count=Math.ceil(seconds*fps);return Array.from({length:count},(_,i)=>({time:i/fps,timestamp:Math.round(i*1e6/fps),duration:Math.round(Math.min(seconds,(i+1)/fps)*1e6)-Math.round(i*1e6/fps)}));}
export function opusHead(channels=2){const a=new Uint8Array(19);a.set(Uint8Array.from([79,112,117,115,72,101,97,100,1,channels]));const d=new DataView(a.buffer);d.setUint16(10,312,true);d.setUint32(12,48000,true);return a;}
export function muxWebm({width,height,fps,duration,video,audio,opusPrivate=opusHead()}){
 if(!video.length||!audio.length||!video[0].key||duration<=0||duration>60)throw Error("Incomplete WebM tracks");
 // Validate in the actual millisecond units written into EBML, not just raw microseconds.
 let previousAudioTime=-1;
 for(const p of audio){
  if(!Number.isSafeInteger(p.timestamp))throw Error("Invalid Opus packet timestamp");
  const t=Math.max(0,Math.round(p.timestamp/1000));
  if(t<=previousAudioTime)throw Error("Opus packet timestamps must be strictly increasing");
  previousAudioTime=t;
 }
 const ebml=group(0x1a45dfa3,[num(0x4286,1),num(0x42f7,1),num(0x42f2,4),num(0x42f3,8),str(0x4282,"webm"),num(0x4287,4),num(0x4285,2)]);
 const info=group(0x1549a966,[num(0x2ad7b1,1000000),float(0x4489,duration*1000),str(0x4d80,"FilmWork"),str(0x5741,"FilmWork")]);
 const v=group(0xae,[num(0xd7,1),num(0x73c5,1),num(0x83,1),num(0x9c,0),str(0x86,"V_VP8"),num(0x23e383,Math.round(1e9/fps)),group(0xe0,[num(0xb0,width),num(0xba,height)])]);
 const preskip=opusPrivate.length>=12?new DataView(opusPrivate.buffer,opusPrivate.byteOffset,opusPrivate.byteLength).getUint16(10,true):312;
 const a=group(0xae,[num(0xd7,2),num(0x73c5,2),num(0x83,2),num(0x9c,0),str(0x86,"A_OPUS"),element(0x63a2,opusPrivate),num(0x56aa,Math.round(preskip/48000*1e9)),num(0x56bb,80000000),group(0xe1,[float(0xb5,48000),num(0x9f,2)])]);
 const tracks=group(0x1654ae6b,[v,a]),packets=[...video.map(p=>({...p,track:1})),...audio.map(p=>({...p,track:2,key:true}))].sort((a,b)=>a.timestamp-b.timestamp||a.track-b.track);
 let start=-1,blocks=[],clusters=[];
 const flush=()=>{if(blocks.length)clusters.push(group(0x1f43b675,[num(0xe7,start),...blocks]));blocks=[];};
 for(const p of packets){const t=Math.max(0,Math.round(p.timestamp/1000));if(start<0||t-start>=1000){flush();start=t;}const delta=t-start;blocks.push(element(0xa3,join([bytes(0x80|p.track,delta>>8,delta&255,p.key?0x80:0),p.data])));}
 flush();return join([ebml,group(0x18538067,[info,tracks,...clusters])]);
}
