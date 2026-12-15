// Deterministic two-person blocking. Two independent skeletons share the same source asset.
export function duetFrame(seconds,lineA="who",lineB="leave"){
 const t=Number.isFinite(seconds)?Math.max(0,Math.min(6,seconds)):0;
 const speaking=t<2.7?"A":t>=3&&t<5.65?"B":null;
 return {speaking,lineA:speaking==="A"?lineA:"none",lineB:speaking==="B"?lineB:"none",timeA:t,timeB:Math.max(0,t-3)};
}
export function duetCaption(seconds,lineA,lineB,captionAt){
 const f=duetFrame(seconds,lineA,lineB);
 const text=f.speaking==="A"?captionAt(f.lineA,f.timeA):f.speaking==="B"?captionAt(f.lineB,f.timeB):"";
 return text?f.speaking+": "+text:"";
}
