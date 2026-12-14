// Optional deterministic torso micro-performance, sampled at absolute scene time.
export function naturalBodyPose({enabled,animate,seconds,role,motion}={}){
 if(enabled!==true||animate!==true||!Number.isFinite(seconds)||!["A","B"].includes(role)||!motion)return {};
 const blend=Number.isFinite(motion.blend)?Math.max(0,Math.min(1,motion.blend)):0;
 const gain=["walk","run","wave"].includes(motion.motion)?1-blend:1;
 if(gain<=1e-6)return {};
 const t=Math.max(0,Math.min(80,seconds)),phase=role==="A"?.37:2.15,side=role==="A"?1:-1;
 const breath=Math.sin(2*Math.PI*t/4.1+phase),sway=Math.sin(2*Math.PI*t/6.7+phase),settle=Math.sin(2*Math.PI*t/8.3+phase);
 const v=(x,y,z)=>[x*gain,y*gain,z*gain];
 // Small joint-local torso offsets only: no root displacement, foot or arm IK.
 return {spine_01:v(.009*breath,0,side*.016+.012*sway),spine_02:v(.018*breath,.009*settle,-side*.012+.008*sway),spine_03:v(.012*breath,-.006*settle,-.008*sway)};
}
const saved=new WeakMap();
export function restoreNaturalBody(rig){if(!rig)return;for(const [bone,q] of saved.get(rig)||[])bone.quaternion.copy(q);saved.delete(rig);}
export function applyNaturalBody(rig,options){restoreNaturalBody(rig);const offsets=naturalBodyPose(options),previous=[];for(const [name,angles] of Object.entries(offsets)){const bone=rig?.skeleton?.bones?.find(b=>b.name===name);if(!bone)continue;previous.push([bone,bone.quaternion.clone()]);bone.quaternion.multiply(bone.quaternion.clone().setFromEuler(bone.rotation.clone().set(...angles,"XYZ"))).normalize();}if(previous.length)saved.set(rig,previous);return {joints:previous.length,offsets};}
