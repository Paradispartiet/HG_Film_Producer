import {loadProfiles,applyProfile} from "./filmwork-actor-profiles.mjs";
import {create} from "./filmwork-actor3d.mjs";
import {GARMENT_COLORS,GARMENT_MATERIALS} from "./filmwork-actor-garment-appearance.mjs";
import {TOP_STYLES,TROUSER_STYLES,SHOE_STYLES} from "./filmwork-actor-garment-data.mjs";
import {BEARD_STYLES} from "./filmwork-actor-beard-data.mjs";
import {HAIR_STYLES,HAIR_COLORS} from "./filmwork-actor-hair-data.mjs";
import {EXPANDED_CAST,DIRECTIONS,WARDROBE,BLOCKING} from "./filmwork-actor-direction.mjs";
import {DELIVERIES} from "./filmwork-dialogue-prosody.mjs";
import {loadVoiceProfiles,saveVoiceProfile,deleteVoiceProfile,applyVoiceProfile,configureUtterance} from "./filmwork-voice-profiles.mjs";
import {createDialogueVoice} from "./filmwork-actor-live-dialogue.mjs";
import {defaultScene,normalizeScene,compileScene,frameAt,loadScene,saveScene,MAX_LINES} from "./filmwork-director-timeline.mjs";
import {MOTIONS,targetFor} from "./filmwork-director-movement.mjs";
import {GESTURES} from "./filmwork-actor-gesture.mjs";
import {LOOKS} from "./filmwork-director-look.mjs";
import {CAMERA_MODES,LENSES,normalizeCamera} from "./filmwork-director-camera.mjs";
import {PROPS,MAX_PROPS,normalizeProps,newProp,exampleProps,propFootprint,sceneryWarnings} from "./filmwork-director-scenery.mjs";
import {captureScene,directorRecipe} from "./filmwork-director-capture.mjs";
import {TOOLS,viewportPoint,cameraDrag,lineIndex} from "./filmwork-director-interaction.mjs";
import {sampleScene} from "./filmwork-director-sample.mjs";
import {mountWorkspace} from "./filmwork-director-workspace.mjs";
const $=id=>document.getElementById(id);
let scene;try{scene=loadScene(localStorage);}catch{scene=defaultScene();}
const sampleParams=new URLSearchParams(location.search),requestedSample=sampleScene(sampleParams.get("sample"),sampleParams.get("variant"));if(requestedSample)scene=requestedSample;
let selectedProp=null,engine=null,voice=null,compiled=null,playing=false,raf=0,position=0,started=0,last=-Infinity;
const fields=["title","environment","blocking","light"];const workspace=mountWorkspace();
function options(select,items){select.replaceChildren(...items.map(i=>new Option(i.label,i.id)));}
function fill(){
 options($("environment"),[{id:0,label:"Fabrikk"},{id:1,label:"Leilighet"},{id:2,label:"Korridor"}]);options($("blocking"),BLOCKING);options($("light"),[{id:0,label:"Sidelys"},{id:1,label:"Frontlys"},{id:2,label:"Baklys"}]);
 for(const r of ["A","B"]){options($(r+"cast"),EXPANDED_CAST);options($(r+"eyeColor"),[{id:"default",label:"Modellens original"},{id:"brown",label:"Brun"},{id:"hazel",label:"Hassel"},{id:"blue",label:"Blå"},{id:"grey",label:"Grå"}]);options($(r+"costume"),WARDROBE);options($(r+"topStyle"),TOP_STYLES);options($(r+"trouserStyle"),TROUSER_STYLES);options($(r+"shoeStyle"),SHOE_STYLES);options($(r+"topColor"),GARMENT_COLORS);options($(r+"topMaterial"),GARMENT_MATERIALS);options($(r+"trouserColor"),GARMENT_COLORS);options($(r+"trouserMaterial"),GARMENT_MATERIALS);options($(r+"shoeColor"),GARMENT_COLORS);options($(r+"shoeMaterial"),GARMENT_MATERIALS);options($(r+"hairStyle"),HAIR_STYLES);options($(r+"hairColor"),HAIR_COLORS);options($(r+"beardStyle"),BEARD_STYLES);options($(r+"beardColor"),HAIR_COLORS);options($(r+"direction"),DIRECTIONS);for(const k of ["cast","costume","eyeColor","topStyle","trouserStyle","shoeStyle","topColor","topMaterial","trouserColor","trouserMaterial","shoeColor","shoeMaterial", "hairStyle","hairColor","beardStyle","beardColor","direction","voiceLanguage","voiceVolume","rate","pitch"])$(r+k).value=scene[r][k];}
 for(const k of fields)$(k).value=scene[k];
 refreshProfiles();refreshVoiceProfiles();refreshVoices();renderLines();renderScenery();update();
}
function refreshProfiles(){let profiles=[];try{profiles=loadProfiles(localStorage);}catch{}for(const r of ["A","B"]){const e=$(r+"profile"),old=e.value;options(e,[{id:"",label:"Velg fra skuespillerverkstedet"},...profiles.map(p=>({id:p.name,label:p.name}))]);e.value=profiles.some(p=>p.name===old)?old:"";$(r+"applyProfile").disabled=!e.value;}}
for(const r of ["A","B"]){$(r+"profile").addEventListener("change",()=>{$(r+"applyProfile").disabled=!$(r+"profile").value;});$(r+"applyProfile").addEventListener("click",()=>{try{const p=loadProfiles(localStorage).find(p=>p.name===$(r+"profile").value);if(!p)return;stop();readFields();scene[r]=applyProfile(scene[r],p);fill();$("actorProfileStatus").textContent=p.name+" er brukt på rolle "+r+". Scenen er ikke lagret automatisk.";}catch(e){$("actorProfileStatus").textContent=e.message;}});}
window.addEventListener("storage",refreshProfiles);window.addEventListener("focus",refreshProfiles);
function refreshVoices(){const voices=window.speechSynthesis?.getVoices?.().filter(v=>/^(nb|no|nn)(-|$)/i.test(v.lang))||[];for(const r of ["A","B"]){const select=$(r+"voiceURI"),selected=scene[r].voiceURI,items=[{id:"",label:"Automatisk norsk"},...voices.map(v=>({id:v.voiceURI,label:v.name+" · "+v.lang}))];if(selected&&!items.some(v=>v.id===selected))items.push({id:selected,label:"Lagret stemme · ikke tilgjengelig"});options(select,items);select.value=selected;}}
function refreshVoiceProfiles(){let all=[];try{all=loadVoiceProfiles(localStorage);}catch{}for(const r of ["A","B"]){const e=$(r+"voiceProfile"),old=e.value;options(e,[{id:"",label:"Velg lagret stemme"},...all.map(p=>({id:p.name,label:p.name}))]);e.value=all.some(p=>p.name===old)?old:"";$(r+"applyVoiceProfile").disabled=$(r+"deleteVoiceProfile").disabled=!e.value;}}
let audition=false;
function cancelAudition(){if(audition){audition=false;window.speechSynthesis?.cancel();}}
for(const r of ["A","B"]){
 $(r+"voiceProfile").addEventListener("change",refreshVoiceProfiles);
 $(r+"saveVoiceProfile").onclick=()=>{try{stop();readFields();const p=saveVoiceProfile(localStorage,$(r+"voiceName").value,scene[r]);refreshVoiceProfiles();$(r+"voiceProfile").value=p.name;refreshVoiceProfiles();$("actorProfileStatus").textContent="Stemme lagret: "+p.name;}catch(e){$("actorProfileStatus").textContent=e.message;}};
 $(r+"deleteVoiceProfile").onclick=()=>{try{deleteVoiceProfile(localStorage,$(r+"voiceProfile").value);refreshVoiceProfiles();}catch(e){$("actorProfileStatus").textContent=e.message;}};
 $(r+"applyVoiceProfile").onclick=()=>{try{const p=loadVoiceProfiles(localStorage).find(v=>v.name===$(r+"voiceProfile").value);if(!p)return;stop();readFields();scene[r]=applyVoiceProfile(scene[r],p);fill();$("actorProfileStatus").textContent="Stemme brukt på rolle "+r+". Utseendet er uendret.";}catch(e){$("actorProfileStatus").textContent=e.message;}};
 $(r+"previewVoice").onclick=()=>{stop();readFields();if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){$("actorProfileStatus").textContent="Nettleseren støtter ikke stemmeprøve.";return;}try{const u=new SpeechSynthesisUtterance((()=>{const line=scene.lines.find(l=>l.role===r&&l.text.trim());return line?.spokenText?.trim()||line?.text||"Hei. Dette er min stemme.";})()),v=configureUtterance(u,window.speechSynthesis.getVoices(),scene[r]);audition=true;u.onend=()=>{audition=false;};u.onerror=()=>{audition=false;$("actorProfileStatus").textContent="Stemmeprøven kunne ikke spilles.";};$("actorProfileStatus").textContent=v.missing?"Lagret stemme utilgjengelig. Prøver reservestemme.":"Stemmeprøve · "+r;window.speechSynthesis.speak(u);}catch(e){audition=false;$("actorProfileStatus").textContent=e.message;}};
}
window.addEventListener("storage",refreshVoiceProfiles);window.addEventListener("focus",refreshVoiceProfiles);
function readFields(){for(const k of fields)scene[k]=$(k).value;for(const r of ["A","B"])for(const k of ["cast","costume","eyeColor","topStyle","trouserStyle","shoeStyle","topColor","topMaterial","trouserColor","trouserMaterial","shoeColor","shoeMaterial", "hairStyle","hairColor","beardStyle","beardColor","direction","voiceURI","voiceLanguage","voiceVolume","rate","pitch"])scene[r][k]=$(r+k).value;scene=normalizeScene(scene);}
function renderLines(){
 scene=normalizeScene(scene);
 const host=$("lines");host.replaceChildren();
 scene.lines.forEach((line,i)=>{
  const row=document.createElement("div");row.className="line";row.dataset.index=i;
  const add=(label,input)=>{const l=document.createElement("label");l.textContent=label;l.append(input);row.append(l);return input;};
  const role=add("Rolle",document.createElement("select"));options(role,[{id:"A",label:"A"},{id:"B",label:"B"}]);role.value=line.role;
  const text=add("Replikk",document.createElement("textarea"));text.rows=2;text.maxLength=240;text.value=line.text;text.dataset.field="text";
  const spokenText=add("Uttale (valgfritt)",document.createElement("textarea"));spokenText.rows=2;spokenText.maxLength=240;spokenText.value=line.spokenText;spokenText.dataset.field="spokenText";spokenText.placeholder="Alternativ skrivemåte for talesyntese; underteksten beholdes";
  const duration=add("Sekunder",document.createElement("input"));duration.type="number";duration.min=2;duration.max=10;duration.step=.5;duration.value=line.duration;
  const camera=add("Kamera",document.createElement("select"));options(camera,[{id:"wide",label:"Begge"},{id:"A",label:"Nær A"},{id:"B",label:"Nær B"}]);camera.value=line.camera;
  const motion=add("Handling",document.createElement("select"));options(motion,MOTIONS);motion.value=line.motion||"hold";
  const tx=add("Mål X",document.createElement("input")),tz=add("Mål Z",document.createElement("input"));for(const [el,key] of [[tx,"targetX"],[tz,"targetZ"]]){el.type="number";el.step=.1;el.value=line[key];}tx.min=line.role==="A"?-1.1:.35;tx.max=line.role==="A"?-.35:1.1;tz.min=-.9;tz.max=.4;
  const dir=add("Instruksjon",document.createElement("select"));options(dir,[{id:"inherit",label:"Fra rollen"},...DIRECTIONS]);dir.value=line.direction;
  for(const [key,input] of Object.entries({role,text,spokenText,duration,camera,direction:dir,motion,targetX:tx,targetZ:tz}))input.addEventListener("change",()=>{stop();scene.lines[i][key]=input.value;if(key==="camera"){scene.lines[i].cameraSetup=normalizeCamera({},input.value);renderLines();}scene=normalizeScene(scene);duration.value=scene.lines[i].duration;tx.value=scene.lines[i].targetX;tz.value=scene.lines[i].targetZ;tx.min=scene.lines[i].role==="A"?-1.1:.35;tx.max=scene.lines[i].role==="A"?-.35:1.1;update();});
  const delivery=add("Talemåte",document.createElement("select"));options(delivery,DELIVERIES);delivery.value=line.delivery;
  const before=add("Pause før (s)",document.createElement("input")),after=add("Pause etter (s)",document.createElement("input"));
  for(const [key,e] of [["pauseBefore",before],["pauseAfter",after]]){e.type="number";e.min=0;e.max=2;e.step=.1;e.value=line[key];e.addEventListener("change",()=>{stop();scene.lines[i][key]=e.value;scene=normalizeScene(scene);before.value=scene.lines[i].pauseBefore;after.value=scene.lines[i].pauseAfter;update();});}
  delivery.addEventListener("change",()=>{stop();scene.lines[i].delivery=delivery.value;update();});
  duration.addEventListener("change",()=>{before.value=scene.lines[i].pauseBefore;after.value=scene.lines[i].pauseAfter;});
  const gestureFields=document.createElement("div");gestureFields.className="gesture-fields";
  for(const r of ["A","B"]){const select=add("Kroppsspråk "+r,document.createElement("select"));gestureFields.append(select.parentElement);options(select,GESTURES);select.value=line["gesture"+r];select.addEventListener("change",()=>{stop();scene.lines[i]["gesture"+r]=select.value;update();});}
  const strength=add("Intensitet",document.createElement("input"));gestureFields.append(strength.parentElement);strength.type="range";strength.min=0;strength.max=1;strength.step=.1;strength.value=line.gestureIntensity;strength.addEventListener("input",()=>{stop();scene.lines[i].gestureIntensity=Number(strength.value);update();});row.append(gestureFields);
  const cameraPanel=document.createElement("details");cameraPanel.className="camera-fields";const summary=document.createElement("summary");summary.textContent="Kameraverksted · "+line.cameraSetup.lens+" mm";cameraPanel.append(summary);const cameraControls=document.createElement("div");cameraControls.className="camera-grid";cameraPanel.append(cameraControls);
  const camField=(label,key,el)=>{const l=document.createElement("label");l.textContent=label;l.append(el);cameraControls.append(l);el.value=line.cameraSetup[key];el.addEventListener("change",()=>{stop();scene.lines[i].cameraSetup=normalizeCamera({...scene.lines[i].cameraSetup,[key]:el.value},scene.lines[i].camera);el.value=scene.lines[i].cameraSetup[key];summary.textContent="Kameraverksted · "+scene.lines[i].cameraSetup.lens+" mm";update();});return el;};
  const mode=document.createElement("select");options(mode,CAMERA_MODES);camField("Kamerabevegelse","mode",mode);const lens=document.createElement("select");options(lens,LENSES.map(n=>({id:n,label:n+" mm"})));camField("Objektiv","lens",lens);
  for(const [label,key,min,max,step] of [["Vinkel °","angle",-35,35,1],["Høydejustering","height",-.35,.65,.05],["Avstand","distance",.8,5.5,.1],["Bevegelsesstyrke","amount",0,1,.1],["Manuell X","x",-1.35,1.35,.05],["Manuell Y","y",.65,2.65,.05],["Manuell Z","z",.65,5.5,.1]]){const e=document.createElement("input");e.type="number";e.min=min;e.max=max;e.step=step;camField(label,key,e);}
  const look=document.createElement("select");options(look,LOOKS);camField("Filmprofil","look",look);
  for(const [label,key,min,max,step] of [["Dybdeuskarphet","aperture",0,1,.05],["Fokusjustering (m)","focusOffset",-.6,1.5,.05],["Eksponering (EV)","exposure",-1,1,.1],["Hovedlys","keyPower",.1,1,.05],["Utfyllingslys","fillPower",0,1,.05],["Reflektert lys","bounce",0,1,.05],["Lysmykhet","softness",0,1,.05]]){const e=document.createElement("input");e.type="number";e.min=min;e.max=max;e.step=step;camField(label,key,e);}
  row.append(cameraPanel);
  const actions=document.createElement("div");actions.className="line-actions";for(const [delta,label] of [[-1,"↑"],[1,"↓"]]){const move=document.createElement("button");move.textContent=label;move.setAttribute("aria-label",delta<0?"Flytt replikk opp":"Flytt replikk ned");move.disabled=i+delta<0||i+delta>=scene.lines.length;move.onclick=()=>{stop();[scene.lines[i],scene.lines[i+delta]]=[scene.lines[i+delta],scene.lines[i]];renderLines();update();};actions.append(move);}
  const remove=document.createElement("button");remove.textContent="Fjern";remove.disabled=scene.lines.length===1;remove.onclick=()=>{stop();scene.lines.splice(i,1);renderLines();update();};actions.append(remove);row.append(actions);host.append(row);
 });$("add").disabled=scene.lines.length>=MAX_LINES;
}
function update(){compiled=compileScene(scene);drawSceneryMap();position=Math.min(position,compiled.duration);$("seek").max=compiled.duration;$("seek").value=position;const host=$("timeline");host.replaceChildren(...compiled.slots.map(s=>{const b=document.createElement("button");b.style.flexGrow=s.duration;b.textContent=s.role+" · "+s.duration+"s";b.title=s.text;b.onclick=()=>{stop();position=s.start;draw();};return b;}));draw();}
function draw(){if(!compiled)return;const f=frameAt(compiled,position),s=compiled.scene;$("seek").value=position;$("clock").textContent=position.toFixed(1)+" / "+compiled.duration.toFixed(1)+" s";$("caption").textContent=f.text?f.speaking+": "+f.text:"";$("cameraLabel").textContent=(f.camera==="wide"?"Totalbilde":"Nærbilde "+f.camera)+" · "+f.cameraSetup.lens+" mm";for(const [i,b] of [...$("timeline").children].entries())b.setAttribute("aria-pressed",String(f.slotId==="line-"+i));
 workspace?.highlight(lineIndex(compiled.slots,position));drawMap(f);
 if(!engine)return;
 try{engine.draw(directorRecipe(compiled,position,{animate:!matchMedia("(prefers-reduced-motion: reduce)").matches,speechState:playing?voice?.state():null}),{playback:playing});}
 catch(e){stop();engine.dispose();engine=null;$("play").disabled=true;$("capture").disabled=true;$("status").textContent="3D-visningen stoppet: "+e.message;}
}
function drawMap(f){for(const r of ["A","B"]){const p=f.movement[r],g=$(r+"marker");g.setAttribute("transform","translate("+(160+p.x*95)+" "+(105+p.z*78)+")");}const slot=compiled.slots.find(s=>s.id===f.slotId);const target=$("moveTarget");if(slot){target.hidden=false;target.setAttribute("visibility","visible");target.setAttribute("cx",160+slot.targetX*95);target.setAttribute("cy",105+slot.targetZ*78);$("movementHint").textContent="Klipp "+(compiled.slots.indexOf(slot)+1)+" · rolle "+slot.role+" · trykk i rollefeltet for gangmål";}else{target.setAttribute("visibility","hidden");$("movementHint").textContent="Velg et klipp for å sette gangmål.";}}
$("stageMap").addEventListener("pointerdown",e=>{if(!compiled)return;const slot=compiled.slots.find(s=>position>=s.start&&position<s.end);if(!slot)return;stop();const svg=$("stageMap"),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(svg.getScreenCTM().inverse()),t=targetFor(slot.role,(q.x-160)/95,(q.y-105)/78),i=compiled.slots.indexOf(slot);scene.lines[i]={...scene.lines[i],motion:"walk",targetX:t.x,targetZ:t.z};renderLines();update();});
function renderScenery(){
 scene.props=normalizeProps(scene.props);
 if(!scene.props.some(p=>p.id===selectedProp))selectedProp=scene.props[0]?.id||null;
 options($("propType"),PROPS);options($("propSelect"),scene.props.map(p=>({id:p.id,label:PROPS.find(d=>d.id===p.type).label+" · "+p.id})));$("propSelect").value=selectedProp||"";
 $("propAdd").disabled=scene.props.length>=MAX_PROPS;$("propCount").textContent=scene.props.length+" / "+MAX_PROPS;
 const p=scene.props.find(p=>p.id===selectedProp);$("propFields").hidden=!p;$("propRemove").disabled=!p;$("propDuplicate").disabled=!p||scene.props.length>=MAX_PROPS;
 if(p){for(const k of ["x","z","rotation","scale","color"])$("prop-"+k).value=p[k];$("prop-lit").checked=p.lit;$("prop-lit").disabled=p.type!=="lamp";}
 drawSceneryMap();
}
function drawSceneryMap(){
 const host=$("propMarkers"),ns="http://www.w3.org/2000/svg";host.replaceChildren();
 for(const p of scene.props||[]){
  const d=PROPS.find(v=>v.id===p.type),g=document.createElementNS(ns,"g");g.setAttribute("transform","translate("+(160+p.x*105)+" "+(35+(-p.z-1.5)*70)+") rotate("+(-p.rotation)+")");
  const rect=document.createElementNS(ns,"rect");rect.setAttribute("x",-d.width*p.scale*52.5);rect.setAttribute("y",-d.depth*p.scale*35);rect.setAttribute("width",d.width*p.scale*105);rect.setAttribute("height",d.depth*p.scale*70);rect.setAttribute("rx",4);rect.setAttribute("fill",p.color);rect.setAttribute("stroke",p.id===selectedProp?"#f5d79b":"#81909d");rect.setAttribute("stroke-width",p.id===selectedProp?3:1);g.append(rect);
  const text=document.createElementNS(ns,"text");text.setAttribute("text-anchor","middle");text.setAttribute("y",4);text.setAttribute("font-size","10");text.setAttribute("fill","white");text.setAttribute("paint-order","stroke");text.setAttribute("stroke","#222");text.setAttribute("stroke-width","2");text.textContent=d.label;g.append(text);g.addEventListener("pointerdown",e=>{e.stopPropagation();selectedProp=p.id;renderScenery();});host.append(g);
 }
 const warnings=sceneryWarnings(scene.props,Number(scene.environment));$("propWarnings").textContent=warnings.length?warnings.map(w=>({wall:"Nær sideveggen",overlap:"Mulig overlapping","acting-area":"Nær spilleområdet","light-limit":"Maks tre aktive lamper"})[w.type]+": "+w.ids.join(", ")).join(" · "):"Ingen geometriske varsel i prøveområdet.";
}
function changeProp(key,value){const p=scene.props.find(p=>p.id===selectedProp);if(!p)return;stop();p[key]=value;scene.props=normalizeProps(scene.props);renderScenery();update();}
$("propSelect").onchange=()=>{selectedProp=$("propSelect").value;renderScenery();};
$("propAdd").onclick=()=>{stop();scene.props=newProp(scene.props,$("propType").value);selectedProp=scene.props.at(-1)?.id;renderScenery();update();};
$("propRemove").onclick=()=>{stop();scene.props=scene.props.filter(p=>p.id!==selectedProp);selectedProp=null;renderScenery();update();};
$("propDuplicate").onclick=()=>{const p=scene.props.find(p=>p.id===selectedProp);if(!p)return;stop();const next=newProp(scene.props,p.type);if(next.length===scene.props.length)return;const last=next.at(-1);Object.assign(last,{rotation:p.rotation,scale:p.scale,color:p.color,lit:p.lit});scene.props=normalizeProps(next);selectedProp=last.id;renderScenery();update();};
$("propExample").onclick=()=>{stop();scene.props=exampleProps();selectedProp=null;renderScenery();update();};
for(const k of ["x","z","rotation","scale","color"])$("prop-"+k).onchange=e=>changeProp(k,e.target.value);
$("prop-lit").onchange=e=>changeProp("lit",e.target.checked);
$("sceneryMap").addEventListener("pointerdown",e=>{const p=scene.props.find(p=>p.id===selectedProp);if(!p)return;const svg=$("sceneryMap"),q=svg.createSVGPoint();q.x=e.clientX;q.y=e.clientY;const xy=q.matrixTransform(svg.getScreenCTM().inverse());stop();p.x=(xy.x-160)/105;p.z=-1.5-(xy.y-35)/70;scene.props=normalizeProps(scene.props);renderScenery();update();});
function stop(){cancelAudition();playing=false;cancelAnimationFrame(raf);voice?.stop();$("play").textContent="Spill scene";}
function play(){if(playing){stop();draw();return;}if(!engine)return;stop();position=0;playing=true;started=performance.now();last=-Infinity;$("play").textContent="Stopp";if($("speech").checked&&voice)voice.begin(compiled.slots);function tick(now){if(!playing)return;position=Math.min(compiled.duration,(now-started)/1000);if(now-last>=1000/24||position===compiled.duration){voice?.advance(position);draw();last=now;}if(!playing)return;if(position<compiled.duration)raf=requestAnimationFrame(tick);else{stop();draw();}}raf=requestAnimationFrame(tick);}
for(const k of [...fields,...["A","B"].flatMap(r=>["cast","costume","eyeColor","topStyle","trouserStyle","shoeStyle","topColor","topMaterial","trouserColor","trouserMaterial","shoeColor","shoeMaterial", "hairStyle","hairColor","beardStyle","beardColor","direction","voiceURI","voiceLanguage","voiceVolume","rate","pitch"].map(k=>r+k))])$(k).addEventListener("change",()=>{stop();readFields();update();});
$("add").onclick=()=>{if(scene.lines.length>=MAX_LINES)return;stop();scene.lines.push({role:scene.lines.at(-1).role==="A"?"B":"A",text:"",duration:4,camera:"wide",direction:"inherit"});renderLines();update();};
$("save").onclick=()=>{try{readFields();saveScene(localStorage,scene);$("status").textContent="Scene lagret på denne enheten.";}catch{$("status").textContent="Kunne ikke lagre scenen.";}};
$("capture").onclick=()=>{if(!engine)return;stop();try{readFields();const snapshot=captureScene(scene),id="take-regi-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,9);const take=window.FilmWorkTakes.saveDirector(localStorage,id,snapshot);try{saveScene(localStorage,snapshot.scene);}catch{}$("status").textContent="Opptak lagret · "+take.director.duration+" s";$("toEditor").href="./editing-room.html?take="+encodeURIComponent(take.id);$("toEditor").hidden=false;}catch(e){$("status").textContent="Opptak ikke lagret: "+e.message;}};
$("reset").onclick=()=>{stop();scene=defaultScene();position=0;fill();};
$("play").onclick=play;$("seek").oninput=()=>{stop();position=Number($("seek").value);draw();};$("speech").onchange=()=>{if(!$("speech").checked)voice?.stop();};
window.speechSynthesis?.addEventListener?.("voiceschanged",refreshVoices);
if(window.speechSynthesis&&window.SpeechSynthesisUtterance)voice=createDialogueVoice({synth:window.speechSynthesis,makeUtterance:t=>new SpeechSynthesisUtterance(t),onStatus:t=>{$("status").textContent=t;}});else $("speech").disabled=true;
document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();});
window.addEventListener("pagehide",()=>{stop();engine?.dispose();});
window.FilmWorkDirectorInfo=()=>({ready:!!engine,scene:compiled?.scene,duration:compiled?.duration,frame:compiled?frameAt(compiled,position):null,render:engine?.info().last});
let viewportTool="view",pointer=null;
function selectViewportTool(id){
 viewportTool=id;for(const b of $("viewportTools").querySelectorAll("button"))b.setAttribute("aria-pressed",String(b.dataset.tool===id));
 $("viewportHint").textContent=({view:"Se scenen",camera:"Dra for vinkel og avstand",move:"Trykk på gulvet for gangmål",prop:"Trykk på gulvet for valgt rekvisitt"})[id];
 if(id==="move")workspace?.select("motion");if(id==="prop")workspace?.select("scenery");if(id==="camera")workspace?.select("script");
}
if(workspace){
 for(const tool of TOOLS){const b=document.createElement("button");b.type="button";b.dataset.tool=tool.id;b.textContent=tool.label;b.onclick=()=>selectViewportTool(tool.id);$("viewportTools").insertBefore(b,$("viewportHint"));}
 selectViewportTool("view");
 const canvas=$("preview");
 function screenPoint(e){const r=canvas.getBoundingClientRect(),aspect=canvas.width/canvas.height;const w=Math.min(r.width,r.height*aspect),h=w/aspect;return viewportPoint({left:r.left+(r.width-w)/2,top:r.top+(r.height-h)/2,width:w,height:h},e.clientX,e.clientY);}
 canvas.addEventListener("pointerdown",e=>{if(!engine||viewportTool==="view"||pointer||!e.isPrimary)return;const p=screenPoint(e);if(!p)return;const i=lineIndex(compiled.slots,position);if(i<0)return;stop();pointer={id:e.pointerId,p,i,tool:viewportTool,prop:selectedProp,initial:{...scene.lines[i].cameraSetup}};canvas.setPointerCapture?.(e.pointerId);e.preventDefault();});
 canvas.addEventListener("pointercancel",()=>{pointer=null;});
 canvas.addEventListener("lostpointercapture",()=>{pointer=null;});
 canvas.addEventListener("pointerup",e=>{if(!pointer||pointer.id!==e.pointerId)return;const g=pointer;pointer=null;const p=screenPoint(e);if(!p)return;const l=scene.lines[g.i];if(!l)return;
 if(g.tool==="camera"){l.cameraSetup=cameraDrag(g.initial,l.camera,p.u-g.p.u,p.v-g.p.v);renderLines();update();$("viewportHint").textContent="Kamera oppdatert · "+Math.round(l.cameraSetup.angle)+"°";return;}
 const point=engine.floorAt(p.u,p.v);if(!point){$("viewportHint").textContent="Velg et synlig gulvpunkt.";return;}
 if(g.tool==="move"){const t=targetFor(l.role,point.x,point.z);Object.assign(l,{motion:"walk",targetX:t.x,targetZ:t.z});renderLines();update();$("viewportHint").textContent="Gangmål satt for "+l.role;}
 if(g.tool==="prop"){const item=scene.props.find(o=>o.id===g.prop);if(!item){$("viewportHint").textContent="Velg eller legg til en rekvisitt først.";return;}item.x=point.x;item.z=point.z;scene.props=normalizeProps(scene.props);renderScenery();update();$("viewportHint").textContent="Rekvisitt flyttet til kulissefeltet.";}
 });
}

fill();
try{engine=await create($("preview"),{expanded:true});$("play").disabled=false;$("capture").disabled=false;$("status").textContent=requestedSample?"Prøvescene · ikke lagret":"Klar · eksperimentell 3D";draw();}catch(e){$("status").textContent="3D-visning utilgjengelig: "+e.message;}
