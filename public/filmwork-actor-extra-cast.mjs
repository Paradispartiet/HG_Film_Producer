import * as THREE from "three";
import {GLTFLoader} from "./vendor/three-r180/loaders/GLTFLoader.js";
import {loadActorBytes,applyNativeMouth} from "./filmwork-actor-assets.mjs";
import {makeGroundProbe} from "./filmwork-actor-grounding.mjs";
import {prepareTransferredMouth} from "./filmwork-actor-mouth-transfer.mjs";
import {prepareWardrobe} from "./filmwork-actor-wardrobe.mjs";
import {directedExpression} from "./filmwork-actor-expression-data.mjs";
import {eyeColorFor} from "./filmwork-actor-eye-data.mjs";
import {eyePerformance,partnerGazeYaw} from "./filmwork-actor-eye-performance.mjs";
import {facialPose} from "./filmwork-actor-face.mjs";
import {applyGesture,restoreGesture} from "./filmwork-actor-gesture.mjs";
export const EXTRA_IDS=Object.freeze(["actor-02","actor-03"]);
export function performanceFor(acting){return acting===1?"look":acting===2?"recoil":"idle";}
function release(model){const seen=new Set(),free=o=>{if(o&&!seen.has(o)){seen.add(o);o.dispose?.();}};model.traverse(o=>{if(o.isSkinnedMesh)free(o.skeleton);if(o.isMesh){free(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){for(const v of Object.values(m))if(v?.isTexture)free(v);free(m);}}});}
async function makeActor(asset){
 const {manifest,bytes,root}=asset;let model=null,stage="GLB parsing";
 try{
  const gltf=await new GLTFLoader().parseAsync(bytes.buffer,root.href);model=gltf.scene;stage="geometry and skeleton";
  model.updateMatrixWorld(true);const bounds=new THREE.Box3().setFromObject(model),height=bounds.max.y-bounds.min.y;
  if(!Number.isFinite(height)||height<1.2||height>2.5)throw Error("Unexpected review actor height");
  const meshes=[];model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}if(o.isSkinnedMesh){meshes.push(o);o.frustumCulled=false;}});
  if(meshes.length!==1||meshes[0].skeleton.bones.length!==53)throw Error("Unexpected review actor rig");
  const head=meshes[0].skeleton.bones.find(b=>b.name==="head");if(!head)throw Error("Missing review head");
  stage="mouth morph";const transferred=prepareTransferredMouth(meshes[0],manifest.id);stage="wardrobe, eyes, eyelids and expressions";const wardrobe=prepareWardrobe(model,manifest.id);stage="body animations";
  const idle=gltf.animations.find(c=>c.name==="idle");if(!idle||idle.duration<=0)throw Error("Missing idle clip");
  const mixer=new THREE.AnimationMixer(model),actions=new Map(gltf.animations.map(c=>{const clip=c.clone();if(c.name==="walk"||c.name==="run"){for(const track of clip.tracks){if(/(?:^|\.)Root\.position$|^Root\.position$/i.test(track.name)){for(let i=0;i<track.values.length;i+=3){track.values[i]=track.values[0];track.values[i+2]=track.values[2];}}}}const a=mixer.clipAction(clip);a.setLoop(THREE.LoopOnce,1);a.clampWhenFinished=true;return [c.name,{action:a,duration:clip.duration}];}));
  stage="ground contact";const ground=makeGroundProbe(meshes,bounds.min.y,height);model.visible=false;
  return {ground,id:manifest.id,model,height,minY:bounds.min.y,head,meshes,wardrobe,transferred,mixer,actions,idle};
 }catch(e){if(model)try{release(model);}catch{}throw new Error(manifest.id+" / "+stage+": "+(e?.message||String(e)),{cause:e});}
}
export async function createExtraCast(scene){
 const actors=new Map();
 try{
  // Fetch each GLB once, parse independently for each role. No shared mutable materials or bones.
  for(const id of EXTRA_IDS){
   let asset;try{asset=await loadActorBytes(id);}catch(e){throw new Error(id+" / asset load: "+(e?.message||String(e)),{cause:e});}
   for(const role of ["A","B"]){let a;try{a=await makeActor(asset);}catch(e){throw new Error("Role "+role+" / "+(e?.message||String(e)),{cause:e});}actors.set(role+":"+id,a);scene.add(a.model);}
  }
 }catch(e){for(const a of actors.values()){scene.remove(a.model);try{release(a.model);}catch{}}throw e;}
 function hide(){for(const a of actors.values())a.model.visible=false;}
 function draw(role,{cast,instruction,costume,position,rotation,partnerPosition=null,seconds,line,lineTime,animate,voiceMouth=null,listener={nod:0,turn:0,tilt:0},acting=0,motion=null,gesture=null,expressionPose=null,visemePose=null,speaking=null,eyeColor="default",hairStyle="none",hairColor="brown",beardStyle="none",beardColor="brown",topStyle="surface",trouserStyle="surface",shoeStyle="surface",topColor="inherit",topMaterial="inherit",trouserColor="inherit",trouserMaterial="inherit",shoeColor="inherit",shoeMaterial="inherit"}){
  const a=actors.get(role+":"+cast.id);if(!a)return null;
  a.model.visible=true;a.model.position.set(position[0],-a.minY*cast.height,position[2]);a.model.rotation.y=rotation;a.model.scale.set(cast.width,cast.height,cast.width);
  a.wardrobe.set(costume==="default"?"charcoal":costume);a.wardrobe.tops.set(topStyle,costume==="default"?"charcoal":costume,"clean",topColor,topMaterial);a.wardrobe.trousers.set(trouserStyle,costume==="default"?"charcoal":costume,"clean",trouserColor,trouserMaterial);a.wardrobe.shoes.set(shoeStyle,costume==="default"?"charcoal":costume,"clean",shoeColor,shoeMaterial);a.wardrobe.hair.set(hairStyle,hairColor);
  const clipName=motion&&a.actions.has(motion.motion)?motion.motion:"idle",clip=a.actions.get(clipName),idle=a.actions.get("idle");restoreGesture(a.meshes[0]);a.mixer.stopAllAction();
  const blend=clipName==="idle"?0:Math.max(0,Math.min(1,motion.blend??1));idle.action.reset().setEffectiveWeight(1-blend).play();idle.action.time=Math.max(0,seconds)%idle.duration;if(clipName!=="idle"){clip.action.reset().setEffectiveWeight(blend).play();clip.action.time=Math.max(0,motion.phase)%clip.duration;}a.mixer.update(0);
  const beat=animate?Math.sin(Math.PI*Math.min(1,Math.max(0,(seconds-.6)/1.8))):0;
  const mode=performanceFor(acting);
  a.head.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(instruction.nod+listener.nod+(mode==="recoil"?-.16*beat:0),instruction.turn+listener.turn+(mode==="look"?.4*beat:0),instruction.tilt+listener.tilt,"XYZ"))).normalize();
  const face=facialPose(instruction.id,line,lineTime,animate);if(voiceMouth!==null)face[0]=voiceMouth;if(visemePose)face[0]=visemePose.jaw;const native=a.meshes.some(m=>applyNativeMouth(m,face[0]));
  const eyePose=eyePerformance({seconds,role,id:a.id,direction:instruction.id,speaking:speaking??(voiceMouth!==null&&voiceMouth>.05),animate,attention:expressionPose?.attention??0,embodiment:expressionPose?.embodiment,targetYaw:partnerGazeYaw(position,rotation+instruction.turn+listener.turn,partnerPosition)});a.wardrobe.eyes.set(eyeColor==="default"?eyeColorFor(a.id):eyeColor);a.wardrobe.eyes.pose(eyePose.yaw,eyePose.pitch);a.wardrobe.blink.set(eyePose.blink);
  if(expressionPose)a.wardrobe.expression.setTimeline(expressionPose);else a.wardrobe.expression.set(...directedExpression(instruction.id));
  a.wardrobe.visemes.set(visemePose);a.wardrobe.expression.syncArticulation();a.wardrobe.blink.syncEmotion(a.wardrobe.expression.info().weights);a.wardrobe.visemes.syncContact();a.wardrobe.beard.set(beardStyle,beardColor);
  const bodyGesture=applyGesture(a.meshes[0],gesture,motion?.motion,{seconds,role,id:a.id,attention:expressionPose?.attention??0,animate,direction:instruction.id,motionBlend:blend,beats:expressionPose?.beats,embodiment:expressionPose?.embodiment});
  const ground=a.ground(a.model,!!motion);a.model.updateMatrixWorld(true);a.wardrobe.tops.fitPose();return {ground,eyes:a.wardrobe.eyes.info(),blink:a.wardrobe.blink.info(),expression:a.wardrobe.expression.info(),viseme:a.wardrobe.visemes.info(),hair:a.wardrobe.hair.info(),beard:a.wardrobe.beard.info(),top:a.wardrobe.tops.info(),trousers:a.wardrobe.trousers.info(),shoes:a.wardrobe.shoes.info(),geometry:a.wardrobe.geometryInfo?.()||null,gesture:bodyGesture,id:a.id,height:a.height*cast.height,bones:a.meshes[0].skeleton.bones,head:a.head.quaternion.toArray(),face:native?[face[0]]:[],nativeMouth:native&&!a.transferred,mouthRig:a.transferred?"transferred":native?"native":"none",costume:costume==="default"?"charcoal":costume,position:a.model.position.toArray(),animation:clipName+" + "+mode};
 }
 function dispose(){for(const a of actors.values()){a.mixer.stopAllAction();a.mixer.uncacheRoot(a.model);scene.remove(a.model);release(a.model);}actors.clear();}
 return {hide,draw,dispose};
}
