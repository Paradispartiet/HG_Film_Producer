// Additive, time-seekable acting cues. Joint-local offsets, not motion capture.
export const GESTURES=Object.freeze([
 {id:"none",label:"Ingen"},{id:"emphasis",label:"Understrek ordene"},{id:"guarded",label:"Tilbakeholden"},{id:"nervous",label:"Nervøs"},{id:"anger",label:"Sint"},{id:"uncertain",label:"Usikker"},{id:"listen",label:"Aktiv lytting"},{id:"calm",label:"Rolig og åpen"}
].map(Object.freeze));
const clamp01=x=>Number.isFinite(x)?Math.max(0,Math.min(1,x)):0;
const smooth=x=>{x=clamp01(x);return x*x*(3-2*x);};
export function gesturePose(cue,motion="hold"){
 if(!cue||cue.id==="none"||!Number.isFinite(cue.local)||!Number.isFinite(cue.duration)||cue.duration<=0)return {};
 const t=Math.max(0,cue.local),d=cue.duration,fade=Math.min(.45,d/3);
 const strength=clamp01(cue.intensity)*smooth(t/fade)*smooth((d-t)/fade);
 if(strength<=0)return {};
 const pulse=Math.sin(t*5),quick=Math.sin(t*9),breath=Math.sin(t*2.1),a={};
 const put=(name,x=0,y=0,z=0)=>{a[name]=[x*strength,y*strength,z*strength];};
 switch(cue.id){
 case "emphasis":
  put("spine_02",.045*pulse,0,.025);put("upperarm_r",-.2-.09*pulse,0,.16);put("lowerarm_r",-.45-.17*pulse);put("hand_r",.08*pulse,0,.12);break;
 case "guarded":
  put("spine_01",.08,0,0);put("spine_03",.055,0,-.035);put("clavicle_l",0,0,.07);put("clavicle_r",0,0,-.07);put("upperarm_l",-.1,.08,-.06);put("upperarm_r",-.1,-.08,.06);put("lowerarm_l",-.25);put("lowerarm_r",-.25);break;
 case "nervous":
  put("spine_02",.035*breath,0,.035*pulse);put("clavicle_l",.025,0,.04+.02*quick);put("clavicle_r",.025,0,-.04-.02*quick);put("lowerarm_l",-.23+.08*quick);put("lowerarm_r",-.28-.07*quick);put("hand_l",.09*quick,0,.06);put("hand_r",-.08*quick,0,-.06);break;
 case "anger":
  put("spine_01",.1);put("spine_03",.08,0,.02*pulse);put("clavicle_l",0,0,-.06);put("clavicle_r",0,0,.06);put("upperarm_r",-.24-.08*pulse,0,.2);put("lowerarm_r",-.32-.12*pulse);put("hand_r",-.12);break;
 case "uncertain":
  put("spine_03",.015,0,.06);put("clavicle_l",0,0,-.12);put("clavicle_r",0,0,.12);put("upperarm_l",-.12,0,-.17);put("upperarm_r",-.12,0,.17);put("lowerarm_l",-.36);put("lowerarm_r",-.36);put("hand_l",0,.09);put("hand_r",0,-.09);break;
 case "listen":
  put("spine_02",.05+.025*breath,0,.02);put("spine_03",.035);put("head",.035*pulse,0,.025);break;
 case "calm":
  put("spine_01",-.045);put("spine_03",-.025+.018*breath);put("clavicle_l",0,0,-.04);put("clavicle_r",0,0,.04);put("lowerarm_l",-.14);put("lowerarm_r",-.14);break;
 }
 // Preserve the locomotion/wave arm animation rather than stacking full gestures.
 if(["walk","run","wave"].includes(motion)){for(const name of Object.keys(a))if(/arm|hand|clavicle/.test(name))delete a[name];}
 return a;
}
// Small absolute-time acting offsets. No accumulating transforms, root motion or facial weights.
export function microPerformance({seconds=0,role="A",id="actor-02",attention=0,animate=true,motion="hold",direction="neutral",motionBlend=undefined}={}){
 if(!animate||!Number.isFinite(seconds)||seconds<0)return {};
 const locomotion=["walk","run","wave"].includes(motion),gain=locomotion?1-smooth(Number.isFinite(motionBlend)?motionBlend:1):1;
 if(gain<=0)return {};
 const t=seconds,phase=(role==="B"?1.7:0)+(id==="actor-03"?.83:0),focus=clamp01(attention);
 const anxious=direction==="uneasy"?.22:direction==="guarded"?.1:0;
 const breath=Math.sin((t+phase)*(1.65+anxious)+.15*Math.sin(t*.41));
 const drift=Math.sin(t*.72+phase)*.65+Math.sin(t*.29+phase*.7)*.35;
 const response=focus*Math.sin(t*1.07+phase);
 const pose={
  spine_01:[.006*breath,0,.009*drift],
  spine_02:[.012*breath+.008*focus,0,-.005*drift],
  spine_03:[.009*breath,.008*response,0],
  clavicle_l:[.007*breath,0,-.004*breath],
  clavicle_r:[.007*breath,0,.004*breath]
 };
 return Object.fromEntries(Object.entries(pose).map(([name,angles])=>[name,angles.map(v=>v*gain)]));
}
// Independent conversational head accents, smooth with the timeline attention envelope.
export function headAccent({seconds=0,role="A",id="actor-02",attention=0,animate=true,motion="hold",motionBlend=undefined}={}){
 if(!animate||!Number.isFinite(seconds)||seconds<0)return {};
 const gain=(["walk","run","wave"].includes(motion)?1-smooth(Number.isFinite(motionBlend)?motionBlend:1):1)*smooth(attention);
 if(gain<=0)return {};
 const phase=(role==="B"?1.43:0)+(id==="actor-03"?.69:0),t=seconds+phase;
 const nod=.018*Math.sin(t*2.15)+.009*Math.sin(t*.91);
 return {head:[gain*nod,gain*.012*Math.sin(t*.78),gain*.009*Math.sin(t*1.14)]};
}
// Approximate shoulder-girdle coordination for directed gestures. Drive it
// from the authored arm offsets rather than altering the original bone lengths.
export function shoulderFollow(offsets,motion="hold",motionBlend=undefined){
 if(!offsets||["walk","run","wave"].includes(motion))return {};
 const out={};
 for(const side of ["l","r"]){
  const a=offsets["upperarm_"+side];
  if(!Array.isArray(a)||a.length!==3||!a.every(Number.isFinite))continue;
  const [x,y,z]=a,clamp=(v,b)=>Math.max(-b,Math.min(b,v));
  const amount=Math.hypot(x,y,z);
  if(amount<1e-9)continue;
  const t=smooth(amount/.3);
  out["clavicle_"+side]=[clamp(x*.17,.065)*t,clamp(y*.12,.04)*t,clamp(z*.24,.075)*t];
 }
 return out;
}
// Small breath preparation and acknowledgment, driven by absolute speech beats.
export function dialogueBody({beats,animate=true,motion="hold",motionBlend}={}){
 if(!animate||!beats)return {};
 const gain=["walk","run","wave"].includes(motion)?1-smooth(Number.isFinite(motionBlend)?motionBlend:1):1;
 const a=clamp01(beats.anticipate)*gain,r=clamp01(beats.react)*gain;
 if(a+r<1e-9)return {};
 return {spine_02:[.014*a+.006*r,0,0],spine_03:[.009*a+.009*r,0,0],head:[.035*r-.012*a,0,0]};
}
// Small posture accents driven by the same continuous signal as the eyes.
export function emotionBody({embodiment,animate=true,motion="hold",motionBlend}={}){
 if(!animate||!embodiment)return {};
 const gain=["walk","run","wave"].includes(motion)?1-smooth(Number.isFinite(motionBlend)?motionBlend:1):1;
 const o=clamp01(embodiment.openness),t=clamp01(embodiment.tension),c=clamp01(embodiment.concern),e=clamp01(embodiment.engagement);
 if(gain*(o+t+c)*e<1e-9)return {};
 const scale=gain*e;
 return {spine_02:[scale*(.024*o-.018*t),0,0],spine_03:[scale*(.014*o-.012*c),0,0],head:[scale*(.022*c-.016*o),0,0],clavicle_l:[scale*.012*t,0,-scale*.014*t],clavicle_r:[scale*.012*t,0,scale*.014*t]};
}
const savedPose=new WeakMap();
export function restoreGesture(rig){if(!rig)return;const saved=savedPose.get(rig);if(saved){for(const [bone,q] of saved)bone.quaternion.copy(q);savedPose.delete(rig);}}
export function applyGesture(rig,cue,motion,performance=null){
 if(!rig)return {id:"none",joints:0,offsets:{}};
 restoreGesture(rig);
 const offsets=gesturePose(cue,motion),subtle=performance?microPerformance({...performance,motion}):{},combined={...offsets},bones=rig.skeleton.bones,previous=[];
 const accent=performance?headAccent({...performance,motion}):{};
 const shoulders=shoulderFollow(offsets,motion,performance?.motionBlend);
 const dialogue=performance?dialogueBody({...performance,motion}):{};
 const emotion=performance?emotionBody({...performance,motion}):{};
 for(const layer of [subtle,accent,shoulders,dialogue,emotion])for(const [name,v] of Object.entries(layer))combined[name]=(combined[name]||[0,0,0]).map((x,i)=>x+v[i]);
 for(const [name,angles] of Object.entries(combined)){
  const bone=bones.find(b=>b.name===name);if(!bone)continue;
  previous.push([bone,bone.quaternion.clone()]);
  bone.quaternion.multiply(bone.quaternion.clone().setFromEuler(bone.rotation.clone().set(...angles,"XYZ"))).normalize();
 }
 if(previous.length)savedPose.set(rig,previous);
 return {id:cue?.id||"none",joints:previous.length,offsets,microPerformance:subtle,headAccent:accent,shoulderFollow:shoulders,dialogueBody:dialogue,emotionBody:emotion};
}
