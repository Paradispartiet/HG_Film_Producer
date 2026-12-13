/* Experimental real-mesh renderer. Existing ray-marched and SVG paths remain independent. */
import * as THREE from "three";
import {GLTFLoader} from "./vendor/three-r180/loaders/GLTFLoader.js";
import {resolveDirection,wardrobeColor,blockingFor} from "./filmwork-actor-direction.mjs";
import {FACE_NAMES,faceOffsets,facialPose} from "./filmwork-actor-face.mjs";
import {speechMouth,speechViseme,listeningPose} from "./filmwork-actor-live-dialogue.mjs";
import {duetFrame} from "./filmwork-actor-duet.mjs";

import {createExtraCast,EXTRA_IDS} from "./filmwork-actor-extra-cast.mjs";
import {loadActorBytes} from "./filmwork-actor-assets.mjs";
import {createScenery} from "./filmwork-director-scenery3d.mjs";
import {cameraPlan} from "./filmwork-director-camera.mjs";
import {applyGesture,restoreGesture} from "./filmwork-actor-gesture.mjs";
import {gaitPose} from "./filmwork-actor-locomotion-data.mjs";
import {lookPlan,directorFill,rimPlan} from "./filmwork-director-look.mjs";
import {createCinematicPass} from "./filmwork-actor-cinematic.mjs";
import {makeGroundProbe} from "./filmwork-actor-grounding.mjs";
const gaitSaved=new WeakMap();
function restoreGait(rig){for(const [b,q] of gaitSaved.get(rig)||[])b.quaternion.copy(q);gaitSaved.delete(rig);}
function legacyMovement(rig,motion){const previous=[];for(const [name,angles] of Object.entries(gaitPose(motion))){const b=rig.skeleton.bones.find(n=>n.name===name);if(b){previous.push([b,b.quaternion.clone()]);b.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(...angles,"XYZ"))).normalize();}}if(previous.length)gaitSaved.set(rig,previous);}

const clamp=(v,lo,hi,fallback=lo)=>Number.isFinite(v)?Math.min(hi,Math.max(lo,v)):fallback;
async function loadAsset(){
 const {manifest,bytes,root}=await loadActorBytes("actor-01");
 return {manifest,gltf:await new GLTFLoader().parseAsync(bytes.buffer,root.href)};
}
function block(group,xyz,size,color,options={}){
 const mesh=new THREE.Mesh(new THREE.BoxGeometry(...size),new THREE.MeshStandardMaterial({color,roughness:.85,...options}));mesh.position.set(...xyz);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);return mesh;
}
function makeRoom(id){
 const room=new THREE.Group(),factory=id===0,flat=id===1;
 const w=factory?7.4:flat?5.3:3.3,depth=factory?9:flat?6.4:12,h=factory?3.6:2.8,wall=factory?0x49535b:flat?0x9a8770:0x34444e;
 block(room,[0,-.06,-1],[w,.12,depth+5],factory?0x41454a:flat?0x654936:0x38434b);
 block(room,[0,h/2,-depth/2],[w,h,.12],wall);
 for(const x of [-w/2,w/2])block(room,[x,h/2,-1],[.12,h,depth+4],wall);
 if(factory||flat){
  const wx=factory?-1.8:-1.25,wy=factory?2:1.65,z=-depth/2+.08,ww=factory?2.25:1.5,wh=factory?1.55:1.35;
  block(room,[wx,wy,z],[ww,wh,.04],0x89a4b8,{emissive:0x3c586d,emissiveIntensity:.65});
  for(const x of [wx-ww/2,wx,wx+ww/2])block(room,[x,wy,z+.04],[.06,wh+.09,.08],0x242c32);
  for(const y of [wy-wh/2,wy,wy+wh/2])block(room,[wx,y,z+.04],[ww+.08,.06,.08],0x242c32);
  if(factory){for(let z=-3.4;z<3;z+=2){for(const x of [-3.35,3.35])block(room,[x,1.7,z],[.19,3.4,.19],0x303a40);block(room,[0,3.32,z],[6.8,.15,.19],0x303a40);}
   block(room,[2.1,.95,-3.9],[1.15,1.9,.55],0x65706b);
  }else{
   for(const x of [-2.05,-.45])block(room,[x,1.45,z+.2],[.31,2.65,.12],0x633d37);
   block(room,[1.4,.45,-2.6],[1.8,.6,.75],0x52604c);block(room,[1.4,.93,-2.91],[1.8,.7,.22],0x52604c);for(const x of [.49,2.31])block(room,[x,.71,-2.6],[.17,.39,.8],0x52604c);
   block(room,[-1.45,.65,-2.05],[.75,.07,.6],0x694932);block(room,[-1.45,.32,-2.05],[.07,.65,.07],0x694932);
   const lamp=new THREE.Mesh(new THREE.SphereGeometry(.18,20,12),new THREE.MeshStandardMaterial({color:0xd1ac6b,emissive:0x885923,emissiveIntensity:.9}));lamp.position.set(-1.45,1.04,-2.05);room.add(lamp);
  }
 }else{
  for(let z=-5.2;z<=1;z+=2){for(const x of [-1.58,1.58]){block(room,[x,1.03,z],[.08,2.06,.88],0x1d292f);for(const d of [-.46,.46])block(room,[x*.94,1.03,z+d],[.1,2.12,.07],0x66757d);}
   block(room,[0,2.72,z],[.75,.06,.16],0x9ebdd0,{emissive:0x587d95,emissiveIntensity:1.2});}
  block(room,[0,1.04,-5.91],[1.12,2.08,.08],0x24333b);
 }
 return room;
}
export async function create(canvas,{expanded=false}={}){
 const {manifest,gltf}=await loadAsset();
 const renderer=new THREE.WebGLRenderer({canvas,alpha:false,antialias:true,preserveDrawingBuffer:true});
 renderer.setPixelRatio(1);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x151c24);
 const camera=new THREE.PerspectiveCamera(36,16/9,.035,30);
 const rooms=[0,1,2].map(makeRoom);rooms.forEach(r=>scene.add(r));const scenery=createScenery(scene);
 const actor=gltf.scene;actor.updateMatrixWorld(true);const bounds=new THREE.Box3().setFromObject(actor);const height=bounds.max.y-bounds.min.y;
 if(!(height>1.2&&height<2.5))throw Error("Unexpected actor height");
 actor.position.y=-bounds.min.y;
 const skinned=[];actor.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}if(o.isSkinnedMesh){skinned.push(o);o.frustumCulled=false;}});
 if(skinned.length!==3||skinned.some(o=>o.skeleton.bones.length!==53))throw Error("Unexpected actor rig");
 const suitMaterials=[];actor.traverse(o=>{if(o.isMesh)for(const m of Array.isArray(o.material)?o.material:[o.material])if(m?.name==="Human.male_casualsuit01"&&m.color)suitMaterials.push({m,original:m.color.clone()});});
 scene.add(actor);
 const mixer=new THREE.AnimationMixer(actor),clips=new Map(gltf.animations.map(c=>[c.name,c]));
 if(!manifest.animations.every(name=>clips.has(name)))throw Error("Missing actor animation");
 const head=skinned[0].skeleton.bones.find(b=>b.name==="head");if(!head)throw Error("Missing head bone");
 const groundActor=makeGroundProbe(skinned,bounds.min.y,height);
 const body=skinned.find(o=>o.material?.name==="Human.body");
 let faceReady=false,faceVertexCount=0;
 if(body){
  const g=body.geometry,p=g.getAttribute("position"),j=g.getAttribute("skinIndex"),w=g.getAttribute("skinWeight");
  const h=body.skeleton.bones.findIndex(b=>b.name==="head");
  if(p?.count===8456&&j&&w&&h>=0){
   const buffers=FACE_NAMES.map(()=>new Float32Array(p.count*3));
   for(let i=0;i<p.count;i++){
    let weight=0;for(let k=0;k<4;k++)if(j.getComponent(i,k)===h)weight+=w.getComponent(i,k);
    const ds=faceOffsets(p.getX(i),p.getY(i),p.getZ(i),weight);
    if(ds.some(d=>d.some(v=>Math.abs(v)>1e-6)))faceVertexCount++;
    ds.forEach((d,k)=>buffers[k].set(d,i*3));
   }
   if(faceVertexCount>20&&buffers.every(b=>b.some(v=>Math.abs(v)>1e-6))){
    g.morphTargetsRelative=true;g.morphAttributes.position=buffers.map((b,i)=>{const a=new THREE.BufferAttribute(b,3);a.name=FACE_NAMES[i];return a;});
    body.updateMorphTargets();faceReady=true;
   }
  }
 }
 // Clone the hierarchy and remap every skin bone; do not share mutable skeleton state.
 let partner=null;
 function ensurePartner(){
  if(partner)return partner;
  const model=actor.clone(true),source=[],target=[];actor.traverse(o=>source.push(o));model.traverse(o=>target.push(o));
  const map=new Map(source.map((o,i)=>[o,target[i]])),suits=[];
  source.forEach((o,i)=>{
   if(!o.isMesh)return;
   const copy=target[i];
   copy.material=Array.isArray(o.material)?o.material.map(m=>m.clone()):o.material.clone();
   for(const m of Array.isArray(copy.material)?copy.material:[copy.material])if(m.name==="Human.male_casualsuit01")suits.push({m,original:suitMaterials[0]?.original.clone()||m.color.clone()});
   if(o.isSkinnedMesh){
    const bones=o.skeleton.bones.map(b=>map.get(b));if(bones.some(b=>!b))throw Error("Incomplete partner skeleton");
    copy.bind(new THREE.Skeleton(bones,o.skeleton.boneInverses.map(m=>m.clone())),o.bindMatrix.clone());
    if(copy.geometry.morphAttributes.position?.length)copy.updateMorphTargets();
   }
  });
  const rig=target.find(o=>o.isSkinnedMesh),partnerHead=rig.skeleton.bones.find(b=>b.name==="head"),partnerBody=target.find(o=>o.isSkinnedMesh&&o.material?.name==="Human.body");
  const animation=new THREE.AnimationMixer(model),action=animation.clipAction(clips.get("idle"));action.setLoop(THREE.LoopOnce,1);action.clampWhenFinished=true;
  scene.add(model);partner={model,head:partnerHead,body:partnerBody,suits,animation,action,rig,ground:makeGroundProbe(target,bounds.min.y,height)};return partner;
 }
 const key=new THREE.SpotLight(0xffddbb,30,13,.75,.5,2);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.near=.1;key.shadow.camera.far=13;key.shadow.bias=-.00035;key.shadow.normalBias=.015;scene.add(key,key.target);
 const fill=new THREE.DirectionalLight(0xb0c9ef,.35);fill.position.set(2.5,2.3,2.4);scene.add(fill);
 const cameraFill=new THREE.DirectionalLight(0xe4eaff,0);scene.add(cameraFill,cameraFill.target);
 const ambient=new THREE.HemisphereLight(0xd6e4ff,0x5e4935,.3);scene.add(ambient);
 const bounce=new THREE.HemisphereLight(0xe2d5bf,0x9d8166,0);scene.add(bounce);
 const rim=new THREE.DirectionalLight(0x8ca6bf,.12);rim.position.set(-1,2,-2);scene.add(rim);
 let extra=null,cinematic=null;
 if(expanded){try{extra=await createExtraCast(scene);}catch(e){dispose();throw e;}}
 let active=null,activeName=null,last=null;
 function draw(s,options={}){
  if(renderer.getContext().isContextLost())throw Error("Actor WebGL context lost");
  const env=Math.round(clamp(s.environment,0,2)),shot=Math.round(clamp(s.shot,0,2)),direction=Math.round(clamp(s.direction,0,2));
  const soft=clamp(s.softness,0,1),power=clamp(s.power,.1,1,.7),fillLevel=clamp(s.fillLight,0,1,.45),time=clamp(s.time,0,1),move=Math.round(clamp(s.movement,0,2));
  rooms.forEach((r,i)=>r.visible=i===env);scenery.sync(s.directorProps||[]);
  const name=["idle","glance","recoil"][Math.round(clamp(s.acting,0,2))];if(name!==activeName){mixer.stopAllAction();active=mixer.clipAction(clips.get(name));active.setLoop(THREE.LoopOnce,1);active.clampWhenFinished=true;activeName=name;}
  restoreGesture(skinned[0]);restoreGait(skinned[0]);mixer.stopAllAction();active.reset().play();mixer.setTime(time*6);
  const {cast,direction:instruction}=resolveDirection(extra?s:{...s,cast:EXTRA_IDS.includes(s.cast)?"actor-01":s.cast});
  actor.scale.set(cast.width,cast.height,cast.width);actor.position.y=-bounds.min.y*cast.height;
  for(const {m,original} of suitMaterials)m.color.copy(original).multiply(new THREE.Color(wardrobeColor(s.costume,cast.suit)));
  // Apply a head-direction offset to the sampled clip, not facial animation.
  const delta=new THREE.Quaternion().setFromEuler(new THREE.Euler(instruction.nod,instruction.turn,instruction.tilt,"XYZ"));
  head.quaternion.multiply(delta).normalize();
  const pair=s.duet===true,seconds=Number.isFinite(s.directorTime)?clamp(s.directorTime,0,80):time*6,turn=s.directorFrame?{speaking:s.directorFrame.speaking,lineA:"none",lineB:"none",timeB:seconds}:duetFrame(seconds,s.lineId,s.partnerLine);
  const textVisemes=s.dialogAnimate&&!s.recordedMouth&&!s.speechState?.enabled?s.directorFrame?.visemes:null;
  const voiceA=s.dialogAnimate?(s.recordedMouth?.A??speechMouth(s.speechState,"A",seconds)??s.directorFrame?.mouthA??null):null,voiceB=s.dialogAnimate?(s.recordedMouth?.B??speechMouth(s.speechState,"B",seconds)??s.directorFrame?.mouthB??null):null;
  const listenA=s.liveDialogue&&pair&&s.dialogAnimate?listeningPose("A",turn.speaking,seconds):{nod:0,turn:0,tilt:0};
  const listenB=s.liveDialogue&&pair&&s.dialogAnimate?listeningPose("B",turn.speaking,seconds):{nod:0,turn:0,tilt:0};
  head.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(listenA.nod,listenA.turn,listenA.tilt,"XYZ"))).normalize();
  const face=facialPose(instruction.id,pair?turn.lineA:s.lineId,seconds,s.dialogAnimate===true);if(voiceA!==null){face[0]=voiceA;face[1]=0;}if(faceReady)face.forEach((v,i)=>body.morphTargetInfluences[i]=v);
  const blocking=blockingFor(s.blocking),motionA=s.directorFrame?.movement?.A,motionB=s.directorFrame?.movement?.B;actor.position.x=pair?(motionA?.x??blocking.ax):0;actor.position.z=pair?(motionA?.z??blocking.az):0;actor.rotation.y=pair?(motionA?.yaw??blocking.ay):0;legacyMovement(skinned[0],motionA);const cueA=s.directorFrame?.gestures?.A,cueB=s.directorFrame?.gestures?.B,gestureA=applyGesture(skinned[0],cueA,motionA?.motion);
  let partnerInfo=null;
  if(pair){
   const p=ensurePartner(),other=resolveDirection({cast:!extra&&EXTRA_IDS.includes(s.partnerCast)?"actor-01-b":s.partnerCast||"actor-01-b",directionId:s.partnerDirection||"curious"});
   p.model.visible=true;p.model.position.set(motionB?.x??blocking.bx,-bounds.min.y*other.cast.height,motionB?.z??blocking.bz);p.model.rotation.y=motionB?.yaw??blocking.by;p.model.scale.set(other.cast.width,other.cast.height,other.cast.width);
   for(const {m,original} of p.suits)m.color.copy(original).multiply(new THREE.Color(wardrobeColor(s.partnerCostume,other.cast.suit)));
   restoreGesture(p.rig);restoreGait(p.rig);p.animation.stopAllAction();p.action.reset().play();p.animation.setTime(s.directorFrame?time*6:seconds);legacyMovement(p.rig,motionB);
   p.head.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(other.direction.nod,other.direction.turn,other.direction.tilt,"XYZ"))).normalize();
   p.head.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(listenB.nod,listenB.turn,listenB.tilt,"XYZ"))).normalize();
   const pFace=facialPose(other.direction.id,turn.lineB,turn.timeB,s.dialogAnimate===true);if(voiceB!==null){pFace[0]=voiceB;pFace[1]=0;}if(faceReady&&p.body)pFace.forEach((v,i)=>p.body.morphTargetInfluences[i]=v);
   const gestureB=applyGesture(p.rig,cueB,motionB?.motion),groundB=p.ground(p.model,!!motionB);
   partnerInfo={ground:groundB,gesture:gestureB,cast:other.cast.id,costume:wardrobeColor(s.partnerCostume,other.cast.suit),position:p.model.position.toArray(),head:p.head.quaternion.toArray(),face:faceReady?pFace:[],independentRig:p.rig.skeleton.bones.every(b=>!skinned[0].skeleton.bones.includes(b))};
  }else if(partner)partner.model.visible=false;
  extra?.hide();
  const groundA=groundActor(actor,!!motionA);
  const actualA=extra?.draw("A",{cast,instruction,costume:s.costume||"default",position:actor.position.toArray(),rotation:actor.rotation.y,partnerPosition:pair?partner.model.position.toArray():null,seconds,line:pair?turn.lineA:s.lineId,lineTime:seconds,animate:s.dialogAnimate===true,voiceMouth:voiceA,visemePose:s.dialogAnimate?(s.recordedMouth?.visemes?.A??(!s.recordedMouth?speechViseme(s.speechState,"A",seconds):null)??textVisemes?.A):null,listener:listenA,motion:motionA,gesture:cueA,topStyle:s.topStyle,trouserStyle:s.trouserStyle,shoeStyle:s.shoeStyle,topColor:s.topColor,topMaterial:s.topMaterial,trouserColor:s.trouserColor,trouserMaterial:s.trouserMaterial,shoeColor:s.shoeColor,shoeMaterial:s.shoeMaterial,eyeColor:s.eyeColor,hairStyle:s.hairStyle,hairColor:s.hairColor,beardStyle:s.beardStyle,beardColor:s.beardColor,expressionPose:s.dialogAnimate?s.directorFrame?.expressions?.A:null,speaking:pair?turn.speaking==="A":null,acting:Math.round(clamp(s.acting,0,2))});
  actor.visible=!actualA;
  let actualB=null;
  if(pair&&extra){
   const other=resolveDirection({cast:s.partnerCast||"actor-01-b",directionId:s.partnerDirection||"curious"});
   actualB=extra.draw("B",{cast:other.cast,instruction:other.direction,costume:s.partnerCostume||"default",position:partner.model.position.toArray(),rotation:partner.model.rotation.y,partnerPosition:actor.position.toArray(),seconds,line:turn.lineB,lineTime:turn.timeB,animate:s.dialogAnimate===true,voiceMouth:voiceB,visemePose:s.dialogAnimate?(s.recordedMouth?.visemes?.B??(!s.recordedMouth?speechViseme(s.speechState,"B",seconds):null)??textVisemes?.B):null,listener:listenB,motion:motionB,gesture:cueB,topStyle:s.partnerTopStyle,trouserStyle:s.partnerTrouserStyle,shoeStyle:s.partnerShoeStyle,topColor:s.partnerTopColor,topMaterial:s.partnerTopMaterial,trouserColor:s.partnerTrouserColor,trouserMaterial:s.partnerTrouserMaterial,shoeColor:s.partnerShoeColor,shoeMaterial:s.partnerShoeMaterial,eyeColor:s.partnerEyeColor,hairStyle:s.partnerHairStyle,hairColor:s.partnerHairColor,beardStyle:s.partnerBeardStyle,beardColor:s.partnerBeardColor,expressionPose:s.dialogAnimate?s.directorFrame?.expressions?.B:null,speaking:turn.speaking==="B"});
   if(actualB){partner.model.visible=false;partnerInfo={...partnerInfo,head:actualB.head,face:actualB.face,position:actualB.position,ground:actualB.ground,costume:actualB.costume,animation:actualB.animation,gesture:actualB.gesture};}
  }
  const bonesA=actualA?.bones||skinned[0].skeleton.bones,bonesB=pair?(actualB?.bones||partner.rig.skeleton.bones):[];
  if(partnerInfo)Object.assign(partnerInfo,{model:actualB?.id||"actor-01",eyes:actualB?.eyes||null,blink:actualB?.blink||null,expression:actualB?.expression||null,viseme:actualB?.viseme||null,hair:actualB?.hair||null,beard:actualB?.beard||null,top:actualB?.top||null,trousers:actualB?.trousers||null,shoes:actualB?.shoes||null,geometry:actualB?.geometry||null,nativeMouth:actualB?.nativeMouth||false,mouthRig:actualB?.mouthRig||(faceReady?"experimental":"none"),independentRig:bonesB.every(b=>!bonesA.includes(b))});
  const visibleHeight=actualA?.height||height*cast.height,sceneHeight=pair&&extra?Math.max(visibleHeight,actualB?.height||height*resolveDirection({cast:s.partnerCast}).cast.height):visibleHeight;
  const zoom=move===1?1-.16*time:move===2?.84+.16*time:1,dist=(pair?(blocking.id==="distance"?[5.2,4.5,3.8]:[4.3,3.4,2.7]):[3.2,1.75,.78])[shot]*zoom,targetY=sceneHeight*[.66,.84,.9][shot],offset=clamp(s.composition,-1,1,0)*.17*dist;
  let optical=null;camera.fov=36;
  if(s.directorFrame?.cameraSetup&&pair){optical=cameraPlan(s.directorFrame,{A:visibleHeight,B:actualB?.height||height*resolveDirection({cast:s.partnerCast}).cast.height},camera.aspect);camera.fov=optical.fov;camera.position.set(...optical.position);camera.lookAt(...optical.target);}
  else if(s.directorFrame&&pair&&["A","B"].includes(s.directorFrame.camera)){const isA=s.directorFrame.camera==="A",pos=isA?(actualA?.position||actor.position.toArray()):(actualB?.position||partner.model.position.toArray()),h=isA?visibleHeight:(actualB?.height||height*resolveDirection({cast:s.partnerCast}).cast.height);const y=h*.91;camera.position.set(pos[0]+(isA?.13:-.13),y+.025,pos[2]+.86);camera.lookAt(pos[0],y,pos[2]);}
  else if(s.manualSet>.5){camera.position.set(clamp(s.cameraX,-2.45,2.45,0)*zoom,clamp(s.cameraY,.8,3.2,1.4),clamp(s.cameraZ,.7,3.6,3.2)*zoom);camera.lookAt(0,targetY,0);}
  else{camera.position.set(offset,targetY+.025,dist);camera.lookAt(offset,targetY,0);}
  key.position.set(...(s.manualSet>.5?[clamp(s.lampX,-2.45,2.45,-2),clamp(s.lampY,.8,3.2,2.4),clamp(s.lampZ,-2.8,3.6,1.5)]:direction===0?[env===2?-1.25:-2.15,2.42,1.45]:direction===1?[.08,2.45,2.45]:[1.22,2.4,-1.9]));
  key.target.position.set(0,sceneHeight*.75,0);
  key.color.setHex(env===0?0xffd3aa:env===1?0xffc98c:0xb2d9ff);key.intensity=5+power*36;key.angle=.6+soft*.14;key.penumbra=.12+soft*.65;key.shadow.radius=1+soft*3;
  fill.position.set(env===2?1.25:2.4,2.1,1.7);fill.intensity=.08+.65*fillLevel;ambient.intensity=.13+.35*fillLevel;rim.intensity=.08+.10*power;rim.color.setHex(0x8ca6bf);
  const w=options.exportHD?1280:options.playback?320:480,h=options.exportHD?720:options.playback?180:270;if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false);
  camera.updateProjectionMatrix();
  const look=s.directorFrame?lookPlan(s.directorFrame.cameraSetup,optical?camera.position.distanceTo(new THREE.Vector3(...optical.target)):dist):null;
  renderer.toneMappingExposure=1.05*(look?.exposureScale??1);
  bounce.intensity=(look?.bounce??0)*.45;bounce.groundColor.setHex(env===1?0x9d7655:env===2?0x607c8b:0x7a8589);
  const facialLighting=look?directorFill(env,look):null;
  cameraFill.intensity=facialLighting?.camera??0;cameraFill.position.copy(camera.position);cameraFill.position.y+=.5;cameraFill.target.position.set(...(optical?.target||[0,targetY,0]));
  if(look){key.intensity=5+look.keyPower*36;key.penumbra=.12+look.softness*.65;key.shadow.radius=1+look.softness*3;key.angle=.6+look.softness*.14;fill.intensity=.08+.65*look.fillPower;ambient.intensity=facialLighting.ambient;const edge=rimPlan(env,look);rim.intensity=edge.intensity;rim.color.setHex(edge.color);}
  if(look?.post){cinematic??=createCinematicPass(renderer);cinematic.draw(scene,camera,w,h,look);}else renderer.render(scene,camera);
  last={model:actualA?.id||"actor-01",eyes:actualA?.eyes||null,blink:actualA?.blink||null,expression:actualA?.expression||null,viseme:actualA?.viseme||null,hair:actualA?.hair||null,beard:actualA?.beard||null,top:actualA?.top||null,trousers:actualA?.trousers||null,shoes:actualA?.shoes||null,geometry:actualA?.geometry||null,nativeMouth:actualA?.nativeMouth||false,mouthRig:actualA?.mouthRig||(faceReady?"experimental":"none"),animation:actualA?.animation||name,time:time*6,head:actualA?.head||head.quaternion.toArray(),environment:env,shot,renderWidth:w,renderHeight:h,cast:cast.id,directionId:instruction.id,face:actualA?actualA.face:faceReady?face:[],actorCount:pair?2:1,costume:actualA?.costume??wardrobeColor(s.costume,cast.suit),blocking:pair?blocking.id:null,position:actualA?.position||actor.position.toArray(),speaking:pair?turn.speaking:null,ground:actualA?.ground||groundA,gesture:actualA?.gesture||gestureA,movementA:motionA||null,movementB:motionB||null,scenery:scenery.info(),cameraPlan:optical,cinematicLook:look,facialLighting,directorCamera:s.directorFrame?.camera||null,mouthSource:s.recordedMouth?.source||"script",mouthInput:{A:voiceA,B:voiceB},speechPhase:s.speechState?.phase||"manual",listenerA:listenA,listenerB:listenB,partner:partnerInfo};
 }
 function floorAt(u,v){if(!last||![u,v].every(Number.isFinite)||u<0||u>1||v<0||v>1)return null;camera.updateMatrixWorld(true);const ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2(u*2-1,1-v*2),camera);const p=ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),new THREE.Vector3());return p&&Math.abs(p.x)<12&&Math.abs(p.z)<20?{x:p.x,z:p.z}:null;}
 function info(){return {model:manifest.id,meshes:skinned.length,joints:skinned[0].skeleton.bones.length,images:manifest.images,clips:[...clips.keys()],facialRig:faceReady,faceRigType:faceReady?"experimental-local-morphs":"none",faceVertexCount,faceChannels:faceReady?[...FACE_NAMES]:[],castVariantsShareModel:!extra,expandedCasting:!!extra,last};}
 function dispose(){cinematic?.dispose();scenery.dispose();extra?.dispose();mixer.stopAllAction();partner?.animation.stopAllAction();const disposed=new Set(),release=o=>{if(o&&!disposed.has(o)){disposed.add(o);o.dispose();}};scene.traverse(o=>{if(o.isSkinnedMesh)release(o.skeleton);if(o.isMesh){release(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){for(const v of Object.values(m))if(v?.isTexture)release(v);release(m);}}});renderer.dispose();}
 return {draw,info,dispose,floorAt};
}
