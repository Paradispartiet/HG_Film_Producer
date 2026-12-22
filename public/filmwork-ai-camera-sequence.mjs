// Deterministic camera sequences from explicit dialogue cues. No rendered-image or semantic quality claims.
import {normalizeScene,compileScene,frameAt} from "./filmwork-director-timeline.mjs";
import {cameraPlan} from "./filmwork-director-camera.mjs";
import {reviewDialogueDramaturgy} from "./aha-film-ai/film-dialogue-dramaturgy.mjs";
const copy=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
export const CAMERA_SEQUENCE_PROFILES=Object.freeze([
 Object.freeze({id:"dialogue",title:"Tydelig samtale",aim:"Etabler rommet og følg den som snakker.",tradeoff:"Tydelig orientering, men færre reaksjonsbilder."}),
 Object.freeze({id:"reaction",title:"Reaksjoner og relasjoner",aim:"Vurder medspillerens reaksjon ved eksplisitt avvisning, avsløring eller beslutning.",tradeoff:"Kan vektlegge relasjonen, men skjuler den talende karakterens uttrykk."}),
 Object.freeze({id:"tension",title:"Tettere dramaturgiske øyeblikk",aim:"Bruk lengre brennvidde ved tydelige replikkmarkører.",tradeoff:"Kan vektlegge et øyeblikk, men gjør ikke i seg selv scenen mer spennende."})
]);
const turns=new Set(["explicit-refusal","explicit-decision","explicit-disclosure"]);
const opposite=r=>r==="A"?"B":"A";
const framing=l=>({camera:l.camera,mode:l.cameraSetup.mode,lens:l.cameraSetup.lens,distance:l.cameraSetup.distance});
const sameFraming=(a,b)=>same(a,b);
function geometry(scene){
 const compiled=compileScene(scene);
 let samples=0;
 for(const slot of compiled.slots){
  for(const phase of [0,.5,.99]){
   const frame=frameAt(compiled,slot.start+slot.duration*phase),p=cameraPlan(frame);
   if(![...p.position,...p.target,p.fov].every(Number.isFinite)||p.position[2]<p.target[2]+.449999||p.fov<=0||p.fov>=180)throw Error("Kameragrunnlaget kunne ikke valideres.");
   samples++;
  }
 }
 return samples;
}
export function planCameraSequences(input,{protectedShots=[]}={}){
 const scene=normalizeScene(input);
 if(!same(scene,input))throw Error("Velg en normalisert regiscene.");
 if(!Array.isArray(protectedShots)||new Set(protectedShots).size!==protectedShots.length||protectedShots.some(n=>!Number.isInteger(n)||n<1||n>scene.lines.length))throw Error("Ugyldig kamerabeskyttelse.");
 const dialogue=reviewDialogueDramaturgy(scene);if(dialogue.status!=="review")throw Error("Ugyldig replikkgrunnlag.");
 const protectedSet=new Set(protectedShots);
 const automatic=scene.lines.map((l,i)=>l.motion!=="hold"||!["follow","locked"].includes(l.cameraSetup.mode)?i+1:null).filter(Boolean);
 for(const n of automatic)protectedSet.add(n);
 const protectedList=[...protectedSet].sort((a,b)=>a-b);
 const original={id:"original",title:"Originalen",shots:scene.lines.map((l,i)=>({shot:i+1,...framing(l),start:dialogue.beats[i].start,end:dialogue.beats[i].end}))};
 const options=CAMERA_SEQUENCE_PROFILES.map(profile=>{
  const proposed=copy(scene),edits=[],shots=[];
  for(const [i,l] of scene.lines.entries()){
   const beat=dialogue.beats[i],previous=dialogue.beats[i-1];
   const locked=protectedSet.has(i+1);
   let reason,patch={};
   if(locked)reason=automatic.includes(i+1)?"Behold eksisterende kamerabevegelse eller fysisk handling.":"Brukerbeskyttet kamerainnstilling.";
   else{
    let subject=l.role,lens=50;
    if(i===0&&scene.lines.length>1){subject="wide";lens=28;reason="Etabler rom og relasjon før nærere utsnitt.";}
    else if(beat.kind==="silence"){subject="wide";lens=28;reason="Åpent bilde i stille segment; ingen antakelse om reaksjonen.";}
    else if(profile.id==="reaction"&&(beat.kind==="explicit-disclosure"||beat.kind==="explicit-decision"||(beat.kind==="explicit-refusal"&&previous?.kind==="question"&&previous.role!==l.role))){subject=opposite(l.role);lens=50;reason="Mulig reaksjonsbilde av medspilleren ved en eksplisitt replikkmarkør.";}
    else if(profile.id==="tension"&&turns.has(beat.kind)){lens=70;reason="Tettere utsnitt ved eksplisitt replikkmarkør; vurder betydningen i avspilling.";}
    else reason="Følg den som har replikken.";
    patch={camera:subject,lens,distance:subject==="wide"?3.9:1.4,mode:"locked"};
    // Keep existing angle, height, movement amount and all look/lighting fields.
    const delta=Object.fromEntries(Object.entries(patch).filter(([k,v])=>(k==="camera"?l.camera:l.cameraSetup[k])!==v));
    if(Object.keys(delta).length){edits.push({index:i,patch:delta});for(const [k,v] of Object.entries(delta)){if(k==="camera")proposed.lines[i].camera=v;else proposed.lines[i].cameraSetup[k]=v;}}
   }
   const after=framing(proposed.lines[i]);
   shots.push({shot:i+1,start:beat.start,end:beat.end,role:l.role,quote:l.text,marker:beat.kind,protected:locked,before:framing(l),after,reason});
  }
  if(!same(normalizeScene(proposed),proposed))throw Error("Kameraforslaget er utenfor scenemodellen.");
  const geometrySamples=geometry(proposed),framingChanges=shots.slice(1).filter((s,i)=>!sameFraming(s.after,shots[i].after)).length;
  return {...profile,status:edits.length?"plan":"no-change",steps:edits.length?[{key:"film:camera-shots",args:{edits}}]:[],shots,protectedShots:protectedList,changedShots:edits.map(e=>e.index+1),geometrySamples,framingChanges,preserve:["dialogue","director","lighting","editing","sound"],interpretation:profile.aim+" Forslaget endrer bare motiv, objektiv, avstand og låst/følgende kameramodus."};
 });
 return {readOnly:true,method:"bounded-dialogue-camera-sequences",duration:dialogue.duration,original,options,limitations:["Ett kameravalg per eksisterende replikksegment. Ingen nye klipp, reaksjoner eller replikker opprettes.","Forslagene bruker replikkmarkører, ikke bekreftet undertekst, skuespilleruttrykk eller kunstnerisk kvalitet.","Kamerageometri kontrolleres ved tre punkter per segment. Det er ikke en visuell kontroll av utsnitt, siktlinjer eller kollisjon med kulisser.","Manuell kamera, kamerabevegelse og fysisk handling beskyttes. Kontroller resten i avspilling før lagring."]};
}
