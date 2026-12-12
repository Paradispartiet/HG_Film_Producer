// Dialogue time is edited-film time. Trimmed phrases are approximated by word positions.
export function editedDialogue(clips,sources){
 const slots=[];let offset=0;
 for(const clip of clips){
  const source=sources.find(s=>s.id===clip.source),scene=source?.director?.scene;let t=0;
  for(const line of scene?.lines||[]){
   const start=t,end=t+line.duration;t=end;
   const a=Math.max(start,clip.start),b=Math.min(end,clip.end);
   if(b<=a||!line.text.trim())continue;
   const words=line.text.trim().split(/\s+/),from=Math.min(words.length-1,Math.floor((a-start)/line.duration*words.length)),to=Math.max(from+1,Math.ceil((b-start)/line.duration*words.length));
   const role=scene[line.role]||{};
   slots.push({id:clip.id+"-"+slots.length,role:line.role,text:words.slice(from,to).join(" "),start:offset+a-clip.start,end:offset+b-clip.start,rate:role.rate,pitch:role.pitch,voiceURI:role.voiceURI});
  }
  offset+=clip.end-clip.start;
 }
 return slots;
}
export function dialogueAfter(slots,at){
 return slots.filter(s=>s.end>at).map(s=>{
  if(s.start>=at)return s;
  const words=s.text.split(/\s+/),from=Math.min(words.length-1,Math.floor((at-s.start)/(s.end-s.start)*words.length));
  return {...s,start:at,text:words.slice(from).join(" ")};
 });
}
