import {create} from "./filmwork-actor3d.mjs";
import {EXPANDED_CAST,DIRECTIONS,WARDROBE,BLOCKING} from "./filmwork-actor-direction.mjs";
import {createDialogueVoice} from "./filmwork-actor-live-dialogue.mjs";
import {defaultScene,normalizeScene,compileScene,frameAt,loadScene,saveScene,MAX_LINES} from "./filmwork-director-timeline.mjs";
const $=id=>document.getElementById(id);
let scene;try{scene=loadScene(localStorage);}catch{scene=defaultScene();}
let engine=null,voice=null,compiled=null,playing=false,raf=0,position=0,started=0,last=-Infinity;
const fields=["title","environment","blocking","light"];
function options(select,items){select.replaceChildren(...items.map(i=>new Option(i.label,i.id)));}
function fill(){
 options($("environment"),[{id:0,label:"Fabrikk"},{id:1,label:"Leilighet"},{id:2,label:"Korridor"}]);options($("blocking"),BLOCKING);options($("light"),[{id:0,label:"Sidelys"},{id:1,label:"Frontlys"},{id:2,label:"Baklys"}]);
 for(const r of ["A","B"]){options($(r+"cast"),EXPANDED_CAST);options($(r+"costume"),WARDROBE);options($(r+"direction"),DIRECTIONS);for(const k of ["cast","costume","direction","rate","pitch"])$(r+k).value=scene[r][k];}
 for(const k of fields)$(k).value=scene[k];
 refreshVoices();renderLines();update();
}
function refreshVoices(){const voices=window.speechSynthesis?.getVoices?.().filter(v=>/^(nb|no|nn)(-|$)/i.test(v.lang))||[];for(const r of ["A","B"]){const select=$(r+"voiceURI");options(select,[{id:"",label:"Automatisk norsk"},...voices.map(v=>({id:v.voiceURI,label:v.name}))]);select.value=scene[r].voiceURI;if(select.selectedIndex<0)select.value="";}}
function readFields(){for(const k of fields)scene[k]=$(k).value;for(const r of ["A","B"])for(const k of ["cast","costume","direction","voiceURI","rate","pitch"])scene[r][k]=$(r+k).value;scene=normalizeScene(scene);}
function renderLines(){
 const host=$("lines");host.replaceChildren();
 scene.lines.forEach((line,i)=>{
  const row=document.createElement("div");row.className="line";row.dataset.index=i;
  const add=(label,input)=>{const l=document.createElement("label");l.textContent=label;l.append(input);row.append(l);return input;};
  const role=add("Rolle",document.createElement("select"));options(role,[{id:"A",label:"A"},{id:"B",label:"B"}]);role.value=line.role;
  const text=add("Replikk",document.createElement("textarea"));text.rows=2;text.maxLength=240;text.value=line.text;
  const duration=add("Sekunder",document.createElement("input"));duration.type="number";duration.min=2;duration.max=10;duration.step=.5;duration.value=line.duration;
  const camera=add("Kamera",document.createElement("select"));options(camera,[{id:"wide",label:"Begge"},{id:"A",label:"Nær A"},{id:"B",label:"Nær B"}]);camera.value=line.camera;
  const dir=add("Instruksjon",document.createElement("select"));options(dir,[{id:"inherit",label:"Fra rollen"},...DIRECTIONS]);dir.value=line.direction;
  for(const [key,input] of Object.entries({role,text,duration,camera,direction:dir}))input.addEventListener("change",()=>{stop();scene.lines[i][key]=input.value;scene=normalizeScene(scene);duration.value=scene.lines[i].duration;update();});
  const actions=document.createElement("div");actions.className="line-actions";for(const [delta,label] of [[-1,"↑"],[1,"↓"]]){const move=document.createElement("button");move.textContent=label;move.setAttribute("aria-label",delta<0?"Flytt replikk opp":"Flytt replikk ned");move.disabled=i+delta<0||i+delta>=scene.lines.length;move.onclick=()=>{stop();[scene.lines[i],scene.lines[i+delta]]=[scene.lines[i+delta],scene.lines[i]];renderLines();update();};actions.append(move);}
  const remove=document.createElement("button");remove.textContent="Fjern";remove.disabled=scene.lines.length===1;remove.onclick=()=>{stop();scene.lines.splice(i,1);renderLines();update();};actions.append(remove);row.append(actions);host.append(row);
 });$("add").disabled=scene.lines.length>=MAX_LINES;
}
function update(){compiled=compileScene(scene);position=Math.min(position,compiled.duration);$("seek").max=compiled.duration;$("seek").value=position;const host=$("timeline");host.replaceChildren(...compiled.slots.map(s=>{const b=document.createElement("button");b.style.flexGrow=s.duration;b.textContent=s.role+" · "+s.duration+"s";b.title=s.text;b.onclick=()=>{stop();position=s.start;draw();};return b;}));draw();}
function draw(){if(!compiled)return;const f=frameAt(compiled,position),s=compiled.scene;$("seek").value=position;$("clock").textContent=position.toFixed(1)+" / "+compiled.duration.toFixed(1)+" s";$("caption").textContent=f.text?f.speaking+": "+f.text:"";$("cameraLabel").textContent=f.camera==="wide"?"Totalbilde":"Nærbilde "+f.camera;for(const [i,b] of [...$("timeline").children].entries())b.setAttribute("aria-pressed",String(f.slotId==="line-"+i));
 if(!engine)return;
 try{engine.draw({environment:s.environment,direction:s.light,softness:1,fillLight:.55,power:.75,shot:0,duet:true,cast:s.A.cast,partnerCast:s.B.cast,costume:s.A.costume,partnerCostume:s.B.costume,directionId:f.directionA,partnerDirection:f.directionB,blocking:s.blocking,time:(position%6)/6,directorTime:position,directorFrame:f,dialogAnimate:!matchMedia("(prefers-reduced-motion: reduce)").matches,liveDialogue:true,speechState:playing?voice?.state():null},{playback:playing});}
 catch(e){stop();engine.dispose();engine=null;$("play").disabled=true;$("status").textContent="3D-visningen stoppet: "+e.message;}
}
function stop(){playing=false;cancelAnimationFrame(raf);voice?.stop();$("play").textContent="Spill scene";}
function play(){if(playing){stop();draw();return;}if(!engine)return;stop();position=0;playing=true;started=performance.now();last=-Infinity;$("play").textContent="Stopp";if($("speech").checked&&voice)voice.begin(compiled.slots);function tick(now){if(!playing)return;position=Math.min(compiled.duration,(now-started)/1000);if(now-last>=1000/24||position===compiled.duration){voice?.advance(position);draw();last=now;}if(!playing)return;if(position<compiled.duration)raf=requestAnimationFrame(tick);else{stop();draw();}}raf=requestAnimationFrame(tick);}
for(const k of [...fields,...["A","B"].flatMap(r=>["cast","costume","direction","voiceURI","rate","pitch"].map(k=>r+k))])$(k).addEventListener("change",()=>{stop();readFields();update();});
$("add").onclick=()=>{if(scene.lines.length>=MAX_LINES)return;stop();scene.lines.push({role:scene.lines.at(-1).role==="A"?"B":"A",text:"",duration:4,camera:"wide",direction:"inherit"});renderLines();update();};
$("save").onclick=()=>{try{readFields();saveScene(localStorage,scene);$("status").textContent="Scene lagret på denne enheten.";}catch{$("status").textContent="Kunne ikke lagre scenen.";}};
$("reset").onclick=()=>{stop();scene=defaultScene();position=0;fill();};
$("play").onclick=play;$("seek").oninput=()=>{stop();position=Number($("seek").value);draw();};$("speech").onchange=()=>{if(!$("speech").checked)voice?.stop();};
window.speechSynthesis?.addEventListener?.("voiceschanged",refreshVoices);
if(window.speechSynthesis&&window.SpeechSynthesisUtterance)voice=createDialogueVoice({synth:window.speechSynthesis,makeUtterance:t=>new SpeechSynthesisUtterance(t),onStatus:t=>{$("status").textContent=t;}});else $("speech").disabled=true;
document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();});
window.addEventListener("pagehide",()=>{stop();engine?.dispose();});
window.FilmWorkDirectorInfo=()=>({ready:!!engine,scene:compiled?.scene,duration:compiled?.duration,frame:compiled?frameAt(compiled,position):null,render:engine?.info().last});
fill();
try{engine=await create($("preview"),{expanded:true});$("play").disabled=false;$("status").textContent="Klar · eksperimentell 3D";draw();}catch(e){$("status").textContent="3D-visning utilgjengelig: "+e.message;}
