import * as THREE from "three";
import {GLTFLoader} from "./vendor/three-r180/loaders/GLTFLoader.js";
import {ACTOR_IDS,loadActorBytes,applyNativeMouth} from "./filmwork-actor-assets.mjs";
import {prepareTransferredMouth} from "./filmwork-actor-mouth-transfer.mjs";
import {eyePerformance} from "./filmwork-actor-eye-performance.mjs";
import {APPEARANCE_FIELDS,loadProfiles,saveProfile,deleteProfile} from "./filmwork-actor-profiles.mjs";
import {prepareWardrobe} from "./filmwork-actor-wardrobe.mjs";
const el=id=>document.getElementById(id);
const ui={canvas:el("preview"),actor:el("actor"),clip:el("clip"),phase:el("phase"),mouth:el("mouth"),viseme:el("viseme"),contactPreview:el("contactPreview"),supportPreview:el("supportPreview"),angle:el("angle"),framing:el("framing"),costume:el("costume"),topStyle:el("topStyle"),trouserStyle:el("trouserStyle"),shoeStyle:el("shoeStyle"),topColor:el("topColor"),topMaterial:el("topMaterial"),trouserColor:el("trouserColor"),trouserMaterial:el("trouserMaterial"),shoeColor:el("shoeColor"),shoeMaterial:el("shoeMaterial"),skin:el("skinMode"),diagnostic:el("diagnosticMode"),geometry:el("geometryMode"),eyes:el("eyeColor"),gaze:el("gaze"),pitch:el("gazePitch"),blink:el("blink"),autoEyes:el("autoEyes"),expression:el("expression"),expressionIntensity:el("expressionIntensity"),hairStyle:el("hairStyle"),hairColor:el("hairColor"),beardStyle:el("beardStyle"),beardColor:el("beardColor"),status:el("status"),play:el("play"),info:el("info")};
let renderer, current=null, loading=false, generation=0, playing=false, raf=0, lastTime=0;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x202831);
const camera=new THREE.PerspectiveCamera(35,1,.01,30);
const clay=new THREE.MeshStandardMaterial({color:0xaaa7a0,roughness:.9,metalness:0,side:THREE.DoubleSide});
const normals=new THREE.MeshNormalMaterial({side:THREE.DoubleSide});
const key=new THREE.DirectionalLight(0xffe4d0,3);key.position.set(-2,3,4);scene.add(key);
const fill=new THREE.DirectionalLight(0xc3d9ff,1.3);fill.position.set(3,2,2);scene.add(fill);
const rim=new THREE.DirectionalLight(0xffd9a0,2);rim.position.set(0,2,-3);scene.add(rim,new THREE.HemisphereLight(0xe6edff,0x51433a,1.4));
function release(model){
 const seen=new Set(),dispose=x=>{if(x&&!seen.has(x)){seen.add(x);x.dispose?.();}};
 model.traverse(o=>{if(o.isSkinnedMesh)dispose(o.skeleton);if(o.isMesh){dispose(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){for(const v of Object.values(m))if(v?.isTexture)dispose(v);dispose(m);}}});
}
function stop(){playing=false;cancelAnimationFrame(raf);ui.play.textContent="Spill av";ui.play.setAttribute("aria-pressed","false");}
function removeCurrent(){if(!current)return;current.mixer.stopAllAction();current.mixer.uncacheRoot(current.model);scene.remove(current.model);for(const m of current.unlit.values())m.dispose();release(current.model);current=null;}
function resize(){if(!renderer)return;const w=Math.max(1,ui.canvas.clientWidth),h=Math.max(1,ui.canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
function draw(){
 if(!current||!renderer||loading)return;
 const {model,mixer,clips,head,bounds,height,manifest,meshes}=current;
 const clip=clips.get(ui.clip.value);if(!clip)return;
 const phase=Number(ui.phase.value),mouth=Number(ui.mouth.value);
 mixer.stopAllAction();const action=mixer.clipAction(clip);action.reset().setLoop(THREE.LoopOnce,1);action.clampWhenFinished=true;action.play();mixer.setTime(phase*clip.duration);
 for(const mesh of meshes)applyNativeMouth(mesh,mouth);
 model.updateMatrixWorld(true);
 current.wardrobe.set(ui.costume.value);current.wardrobe.skin?.set(ui.skin.value);current.wardrobe.geometryMode?.(ui.geometry.value);current.wardrobe.eyes?.set(ui.eyes.value);current.wardrobe.tops?.set(ui.topStyle.value,ui.costume.value,ui.geometry.value,ui.topColor.value,ui.topMaterial.value);current.wardrobe.trousers?.set(ui.trouserStyle.value,ui.costume.value,ui.geometry.value,ui.trouserColor.value,ui.trouserMaterial.value);current.wardrobe.shoes?.set(ui.shoeStyle.value,ui.costume.value,ui.geometry.value,ui.shoeColor.value,ui.shoeMaterial.value);
 const ep=ui.autoEyes.checked?eyePerformance({seconds:phase*clip.duration,id:manifest.id}):{yaw:Number(ui.gaze.value),pitch:Number(ui.pitch.value),blink:Number(ui.blink.value)};current.wardrobe.eyes?.pose(ep.yaw,ep.pitch);current.wardrobe.blink?.set(ep.blink);current.wardrobe.expression?.set(ui.expression.value,Number(ui.expressionIntensity.value));
 current.wardrobe.visemes?.preview(ui.viseme.value);current.wardrobe.expression?.syncArticulation();current.wardrobe.blink?.syncEmotion(current.wardrobe.expression?.info().weights);ui.contactPreview.disabled=ui.supportPreview.disabled=!current.wardrobe.visemes||ui.geometry.value!=="clean";current.wardrobe.visemes?.syncContact(ui.contactPreview.checked&&ui.geometry.value==="clean",ui.supportPreview.checked&&ui.geometry.value==="clean");current.wardrobe.hair?.set(ui.hairStyle.value,ui.hairColor.value);current.wardrobe.beard?.set(ui.beardStyle.value,ui.beardColor.value);
 current.wardrobe.tops?.fitPose();
 const full=ui.framing.value==="full",bust=ui.framing.value==="bust";
 const target=full?bounds.getCenter(new THREE.Vector3()):head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,height*(bust?-.043:.047),0));
 const distance=full?height*1.9:height*(bust?.68:.36),angle=Number(ui.angle.value)*Math.PI/180;
 camera.position.set(target.x+Math.sin(angle)*distance,target.y,target.z+Math.cos(angle)*distance);camera.lookAt(target);
 const mode=ui.diagnostic.value,swaps=[];
 try{
  if(mode==="clay"||mode==="normals")scene.overrideMaterial=mode==="clay"?clay:normals;
  if(mode==="texture")for(const mesh of meshes){const original=mesh.material,items=Array.isArray(original)?original:[original],mapped=items.map(m=>{let basic=current.unlit.get(m);if(!basic){basic=new THREE.MeshBasicMaterial({map:m.map,color:m.color||0xffffff,side:m.side,toneMapped:false});current.unlit.set(m,basic);}basic.color.copy(m.color);basic.transparent=m.transparent;basic.depthWrite=m.depthWrite;basic.depthTest=m.depthTest;if(basic.alphaTest!==m.alphaTest){basic.alphaTest=m.alphaTest;basic.needsUpdate=true;}return basic;});swaps.push([mesh,original]);mesh.material=Array.isArray(original)?mapped:mapped[0];}
  renderer.render(scene,camera);
 }finally{scene.overrideMaterial=null;for(const [mesh,original] of swaps)mesh.material=original;}
}
function controls(enabled){
 el("saveProfile").disabled=!enabled;
 for(const e of [ui.clip,ui.phase,ui.angle,ui.play])e.disabled=!enabled;
 ui.mouth.disabled=!enabled||!(current?.capabilities.nativeMouthMorph||current?.transferred);
 ui.framing.disabled=!enabled;ui.viseme.disabled=!enabled||!current?.wardrobe.visemes;ui.contactPreview.disabled=ui.supportPreview.disabled=!enabled||!current?.wardrobe.visemes||ui.geometry.value!=="clean";
 ui.costume.disabled=!enabled;ui.topStyle.disabled=!enabled||!current?.wardrobe.tops;ui.trouserStyle.disabled=!enabled||!current?.wardrobe.trousers;ui.shoeStyle.disabled=!enabled||!current?.wardrobe.shoes;for(const e of [ui.topColor,ui.topMaterial])e.disabled=!enabled||!current?.wardrobe.tops;for(const e of [ui.trouserColor,ui.trouserMaterial])e.disabled=!enabled||!current?.wardrobe.tops;for(const e of [ui.shoeColor,ui.shoeMaterial])e.disabled=!enabled||!current?.wardrobe.tops;ui.skin.disabled=!enabled||!current?.wardrobe.skin;ui.diagnostic.disabled=!enabled;ui.geometry.disabled=!enabled||!current?.wardrobe.geometryMode;ui.eyes.disabled=!enabled||!current?.wardrobe.eyes;for(const e of [ui.gaze,ui.pitch,ui.blink,ui.autoEyes])e.disabled=!enabled||!current?.wardrobe.eyes;for(const e of [ui.expression,ui.expressionIntensity])e.disabled=!enabled||!current?.wardrobe.expression;for(const e of [ui.hairStyle,ui.hairColor])e.disabled=!enabled||!current?.wardrobe.hair;for(const e of [ui.beardStyle,ui.beardColor])e.disabled=!enabled||!current?.wardrobe.beard;
}
async function select(id,appearance=null){
 stop();const token=++generation;loading=true;controls(false);ui.status.textContent="Laster "+id+" …";ui.info.textContent="";
 removeCurrent();if(renderer)renderer.clear();
 let model;
 try{
  if(!renderer){renderer=new THREE.WebGLRenderer({canvas:ui.canvas,antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;resize();}
  const {manifest,bytes,root,capabilities}=await loadActorBytes(id);
  const gltf=await new GLTFLoader().parseAsync(bytes.buffer,root.href);model=gltf.scene;
  if(token!==generation){release(model);return;}
  const meshes=[];model.traverse(o=>{if(o.isSkinnedMesh){meshes.push(o);o.frustumCulled=false;}});
  if(meshes.length!==manifest.meshes||meshes.some(m=>m.skeleton.bones.length!==manifest.joints))throw Error("Skjelett avviker fra manifestet");
  model.updateMatrixWorld(true);const bounds=new THREE.Box3().setFromObject(model),height=bounds.max.y-bounds.min.y;
  if(!Number.isFinite(height)||height<.8||height>3)throw Error("Uventet modellhøyde");
  const head=meshes[0].skeleton.bones.find(b=>b.name==="head");if(!head)throw Error("Mangler hodeledd");
  const clips=new Map(gltf.animations.map(c=>[c.name,c]));if(!clips.has("idle"))throw Error("Mangler hvileanimasjon");
  const transferred=id==="actor-03"&&prepareTransferredMouth(meshes[0],id);const wardrobe=prepareWardrobe(model,id);
  current={model,manifest,capabilities,meshes,head,bounds,height,clips,wardrobe,transferred,unlit:new Map(),mixer:new THREE.AnimationMixer(model)};scene.add(model);
  ui.clip.replaceChildren(...[...clips.keys()].map(n=>new Option(({idle:"Hvile",glance:"Blikk",recoil:"Reaksjon",run:"Løp",walk:"Gange",wave:"Vinke"})[n]||n,n)));
  ui.eyes.value=wardrobe.eyes?.info().palette||"brown";ui.gaze.value="0";ui.pitch.value="0";ui.blink.value="0";ui.autoEyes.checked=false;ui.expression.value="neutral";ui.expressionIntensity.value="1";ui.hairStyle.value="none";ui.hairColor.value="brown";ui.beardStyle.value="none";ui.beardColor.value="brown";ui.geometry.value="clean";ui.skin.value="depth";ui.diagnostic.value="standard";ui.clip.value="idle";ui.phase.value="0";ui.mouth.value="0";ui.viseme.value="rest";ui.contactPreview.checked=ui.supportPreview.checked=true;ui.angle.value="0";ui.framing.value="face";
  ui.topStyle.value="surface";ui.trouserStyle.value="surface";ui.shoeStyle.value="surface";ui.topColor.value="inherit";ui.topMaterial.value="inherit";ui.trouserColor.value="inherit";ui.trouserMaterial.value="inherit";ui.shoeColor.value="inherit";ui.shoeMaterial.value="inherit";ui.costume.options[0].disabled=id!=="actor-01";ui.costume.value=id==="actor-01"?"original":"charcoal";
  ui.info.textContent=manifest.joints+" ledd · "+meshes.length+" skinnede mesh · "+clips.size+" animasjoner · "+(capabilities.nativeMouthMorph?"Original munnform":transferred?"Overført munnform · prototype":"Ingen anatomisk munnform")+" · "+(capabilities.hasSeparateSuit?"Separat kostyme":"Overflatekostyme · prototype");
  if(appearance)applyAppearance(appearance);loading=false;controls(true);draw();ui.status.textContent="Klar for modellprøve";if(id!=="actor-01"){ui.info.textContent+=" · Hjelpelag skjult i standardvisning · Ikke visuelt godkjent";}
 }catch(e){if(token!==generation){if(model)release(model);return;}if(current)removeCurrent();else if(model)release(model);loading=false;controls(false);ui.status.textContent="Modellen kunne ikke vises: "+e.message;}
}
function appearanceControl(k){return k==="cast"?ui.actor:k==="eyeColor"?ui.eyes:ui[k];}
function readAppearance(){return Object.fromEntries(APPEARANCE_FIELDS.map(k=>[k,appearanceControl(k).value]));}
function applyAppearance(a){for(const k of APPEARANCE_FIELDS){if(k==="cast")continue;const e=appearanceControl(k);let v=a[k];if(k==="costume"&&v==="default")v=ui.actor.value==="actor-01"?"original":"charcoal";if(k==="eyeColor"&&v==="default")v=current.wardrobe.eyes?.info().palette||"brown";if([...e.options].some(o=>o.value===v))e.value=v;}}
function refreshProfiles(){const e=el("savedProfile"),previous=e.value,profiles=loadProfiles(localStorage);e.replaceChildren(new Option("Velg lagret utseende",""),...profiles.map(p=>new Option(p.name,p.name)));e.value=profiles.some(p=>p.name===previous)?previous:"";el("loadProfile").disabled=el("deleteProfile").disabled=!e.value;}
el("savedProfile").addEventListener("change",refreshProfiles);
el("saveProfile").addEventListener("click",()=>{if(!current||loading)return;try{const p=saveProfile(localStorage,el("profileName").value,readAppearance());refreshProfiles();el("savedProfile").value=p.name;refreshProfiles();el("profileStatus").textContent="Lagret: "+p.name;}catch(e){el("profileStatus").textContent=e.message;}});
el("loadProfile").addEventListener("click",()=>{const p=loadProfiles(localStorage).find(p=>p.name===el("savedProfile").value);if(!p)return;ui.actor.value=p.appearance.cast;el("profileName").value=p.name;select(ui.actor.value,p.appearance);el("profileStatus").textContent="Henter: "+p.name;});
el("deleteProfile").addEventListener("click",()=>{const name=el("savedProfile").value;if(!name)return;try{deleteProfile(localStorage,name);refreshProfiles();el("profileStatus").textContent="Slettet: "+name;}catch(e){el("profileStatus").textContent=e.message;}});
try{refreshProfiles();}catch(e){el("profileStatus").textContent="Lokalt bibliotek utilgjengelig";}
ui.actor.addEventListener("change",()=>select(ui.actor.value));
for(const e of [ui.clip,ui.phase,ui.mouth,ui.viseme,ui.contactPreview,ui.supportPreview,ui.angle,ui.framing,ui.costume,ui.topStyle,ui.trouserStyle,ui.shoeStyle,ui.topColor,ui.topMaterial,ui.trouserColor,ui.trouserMaterial,ui.shoeColor,ui.shoeMaterial,ui.skin,ui.diagnostic,ui.geometry,ui.eyes,ui.gaze,ui.pitch,ui.blink,ui.autoEyes,ui.expression,ui.expressionIntensity,ui.hairStyle,ui.hairColor,ui.beardStyle,ui.beardColor])e.addEventListener("input",()=>{stop();draw();});
ui.play.addEventListener("click",()=>{if(playing){stop();return;}if(!current)return;playing=true;ui.play.textContent="Pause";ui.play.setAttribute("aria-pressed","true");lastTime=performance.now();const tick=t=>{if(!playing||!current)return;const clip=current.clips.get(ui.clip.value);ui.phase.value=(Number(ui.phase.value)+(t-lastTime)/1000/Math.max(.01,clip.duration))%1;lastTime=t;draw();raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);});
new ResizeObserver(()=>{resize();draw();}).observe(ui.canvas);
window.addEventListener("pagehide",()=>{generation++;stop();removeCurrent();clay.dispose();normals.dispose();renderer?.dispose();});
window.FilmWorkActorReviewInfo=()=>current&&!loading?{id:current.manifest.id,joints:current.manifest.joints,meshes:current.meshes.length,clips:[...current.clips.keys()],mouth:current.meshes.map(m=>m.morphTargetInfluences?.[m.morphTargetDictionary?.mouthOpen]??null),mouthRig:current.transferred?"transferred":current.capabilities.nativeMouthMorph?"native":"none",capabilities:current.capabilities,skin:current.wardrobe.skin?.info()||null,diagnostic:ui.diagnostic.value,contactPreview:{checked:ui.contactPreview.checked,effective:!!current.wardrobe.visemes&&ui.geometry.value==="clean"&&ui.contactPreview.checked},supportPreview:{checked:ui.supportPreview.checked,effective:!!current.wardrobe.visemes&&ui.geometry.value==="clean"&&ui.supportPreview.checked},geometry:current.wardrobe.geometryInfo?.()||null,eyes:current.wardrobe.eyes?.info()||null,blink:current.wardrobe.blink?.info()||null,expression:current.wardrobe.expression?.info()||null,viseme:current.wardrobe.visemes?.info()||null,hair:current.wardrobe.hair?.info()||null,beard:current.wardrobe.beard?.info()||null,top:current.wardrobe.tops?.info()||null,trousers:current.wardrobe.trousers?.info()||null,shoes:current.wardrobe.shoes?.info()||null,wardrobe:{kind:current.wardrobe.kind,counts:current.wardrobe.counts,palette:ui.costume.value}}:null;
const initial=new URLSearchParams(location.search).get("actor");ui.actor.value=ACTOR_IDS.includes(initial)?initial:"actor-01";select(ui.actor.value);
