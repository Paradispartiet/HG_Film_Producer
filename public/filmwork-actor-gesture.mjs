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
const savedPose=new WeakMap();
export function restoreGesture(rig){if(!rig)return;const saved=savedPose.get(rig);if(saved){for(const [bone,q] of saved)bone.quaternion.copy(q);savedPose.delete(rig);}}
export function applyGesture(rig,cue,motion){
 if(!rig)return {id:"none",joints:0,offsets:{}};
 restoreGesture(rig);
 const offsets=gesturePose(cue,motion),bones=rig.skeleton.bones,previous=[];
 for(const [name,angles] of Object.entries(offsets)){
  const bone=bones.find(b=>b.name===name);if(!bone)continue;
  previous.push([bone,bone.quaternion.clone()]);
  bone.quaternion.multiply(bone.quaternion.clone().setFromEuler(bone.rotation.clone().set(...angles,"XYZ"))).normalize();
 }
 if(previous.length)savedPose.set(rig,previous);
 return {id:cue?.id||"none",joints:previous.length,offsets};
}
