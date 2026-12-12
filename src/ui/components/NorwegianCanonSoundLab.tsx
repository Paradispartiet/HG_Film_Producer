import { NorwegianCanonSpecialStudio } from "./NorwegianCanonSpecialStudio";
import { useCallback, useMemo, useRef, useState } from "react";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import { SOUND_LAB_SECONDS, soundLabCueStart, soundLabWav, soundLabSamples, type SoundLabKind, type SoundLabVariant } from "../../core/norwegianCanonSoundLab";
type Pair=readonly [string,string,string,string];
const labels:Record<FilmWorkLanguage,{title:string;note:string;play:string;stop:string;ready:string;playing:string;ended:string;error:string;event:string;cueLabel:string;effort:Pair;cue:Pair}>={
 en:{title:"Interactive sound laboratory",note:"Original, quiet synthetic sound study, not film audio. Playback starts only when you press Play.",play:"Play 4 seconds",stop:"Stop",ready:"Ready",playing:"Playing",ended:"Finished",error:"Audio unavailable on this device",event:"Imagined visual event",cueLabel:"Sound cue",effort:["Footsteps + breathing","Footsteps only","The added breath texture may make the same steps feel more effortful.","Without breathing, the same steps convey less bodily detail."],cue:["Sound before image","Sound after image","The sound precedes the imagined event and creates anticipation.","The identical sound follows the imagined event and can suggest a consequence."]},
 nb:{title:"Interaktivt lydlaboratorium",note:"Egen, lavmælt syntetisk lydstudie, ikke lyd fra filmen. Avspilling starter bare når du trykker Spill av.",play:"Spill av 4 sekunder",stop:"Stopp",ready:"Klar",playing:"Spiller av",ended:"Ferdig",error:"Lyd er utilgjengelig på denne enheten",event:"Tenkt bildehendelse",cueLabel:"Lydsignal",effort:["Skritt og pust","Bare skritt","Pustelyden kan gjøre at de samme skrittene oppleves mer anstrengende.","Uten pustelyd formidler de samme skrittene mindre kroppslig informasjon."],cue:["Lyd før bilde","Lyd etter bilde","Lyden kommer før den tenkte hendelsen og skaper forventning.","Den samme lyden følger den tenkte hendelsen og kan antyde en konsekvens."]},
 fr:{title:"Laboratoire sonore interactif",note:"Étude sonore synthétique originale et discrète, sans son du film. La lecture démarre uniquement sur demande.",play:"Écouter 4 secondes",stop:"Arrêter",ready:"Prêt",playing:"Lecture",ended:"Terminé",error:"Son indisponible sur cet appareil",event:"Événement visuel imaginé",cueLabel:"Signal sonore",effort:["Pas et respiration","Pas seuls","La respiration peut faire paraître les mêmes pas plus difficiles.","Sans respiration, les mêmes pas transmettent moins de sensations corporelles."],cue:["Son avant l’image","Son après l’image","Le son précède l’événement imaginé et crée une attente.","Le même son suit l’événement imaginé et peut suggérer une conséquence."]},
 pt:{title:"Laboratório sonoro interativo",note:"Estudo sonoro sintético original e discreto, sem som do filme. A reprodução só começa a pedido.",play:"Reproduzir 4 segundos",stop:"Parar",ready:"Pronto",playing:"A reproduzir",ended:"Concluído",error:"Som indisponível neste dispositivo",event:"Evento visual imaginado",cueLabel:"Sinal sonoro",effort:["Passos e respiração","Só passos","A respiração pode fazer os mesmos passos parecerem mais difíceis.","Sem respiração, os mesmos passos transmitem menos informação corporal."],cue:["Som antes da imagem","Som depois da imagem","O som precede o evento imaginado e cria expectativa.","O mesmo som segue o evento imaginado e pode sugerir uma consequência."]},
};
type Phase="ready"|"playing"|"ended"|"error";
function wavDataUrl(kind:SoundLabKind,variant:SoundLabVariant) {
 const bytes=soundLabWav(kind,variant);
 let binary="";
 for(const byte of bytes)binary+=String.fromCharCode(byte);
 return "data:audio/wav;base64,"+btoa(binary);
}
export function NorwegianCanonSoundLab({kind,language}:{readonly kind:SoundLabKind;readonly language:FilmWorkLanguage}){
 const [variant,setVariant]=useState<SoundLabVariant>("a");
 const [phase,setPhase]=useState<Phase>("ready");
 const [elapsed,setElapsed]=useState(0);
 const audioRef=useRef<HTMLAudioElement | null>(null);
 const playbackRequest=useRef(0);
 const ui=labels[language], pair=ui[kind];
 const peaks=useMemo(()=>{
   const pcm=soundLabSamples(kind,variant), result:number[]=[];
   const bins=140;
   for(let b=0;b<bins;b++){
     let peak=0;
     for(let i=Math.floor(b*pcm.length/bins);i<Math.floor((b+1)*pcm.length/bins);i++)peak=Math.max(peak,Math.abs(pcm[i]??0));
     result.push(peak/32767);
   }
   return result;
 },[kind,variant]);
 const stop=()=>{
   playbackRequest.current++;
   const audio=audioRef.current;
   if(audio){audio.pause();audio.removeAttribute("src");audio.load();}
   setPhase("ready");setElapsed(0);
 };
 // Moving between inline and focused presentation replaces the audio node.
 const bindAudio=useCallback((node:HTMLAudioElement|null)=>{
   const previous=audioRef.current;
   if(previous && previous!==node){
     playbackRequest.current++;
     previous.pause();previous.removeAttribute("src");previous.load();
   }
   audioRef.current=node;
 },[]);
 const select=(v:SoundLabVariant)=>{stop();setVariant(v);};
 const play=()=>{
   const audio=audioRef.current;if(!audio)return;
   stop();
   try{
     audio.src=wavDataUrl(kind,variant);
     setPhase("playing");
     const request=playbackRequest.current;
     void audio.play().catch(()=>{if(playbackRequest.current===request)setPhase("error");});
   }catch{setPhase("error");}
 };
 const x=(t:number)=>20+70*t;
 return <details className="norwegian-sound-lab" data-sound-kind={kind} onToggle={e=>{if(!e.currentTarget.open)stop();}}>
  <summary>{ui.title}</summary>
   <NorwegianCanonSpecialStudio title={ui.title} language={language} onModeChange={stop}><p>{ui.note}</p>
  <div className="norwegian-visual-lab__controls" role="group" aria-label={ui.title}>
   <button type="button" data-sound-variant="a" aria-pressed={variant==="a"} onClick={()=>select("a")}>{pair[0]}</button>
   <button type="button" data-sound-variant="b" aria-pressed={variant==="b"} onClick={()=>select("b")}>{pair[1]}</button>
  </div>
  <svg viewBox="0 0 320 105" data-special-art={kind} className="norwegian-visual-lab__image" aria-hidden="true" focusable="false">
   <rect width="320" height="105" rx="7" fill={kind==="effort"?"#303c42":"#403747"}/>
   {kind==="effort"?<path d="M0 17L35 3L65 13L110 1L147 14L198 4L245 16L280 2L320 15V20H0Z" fill="#a5b3b2" opacity=".45"/>:<path d="M145 3H175L171 17H149Z" fill="#a8b8c2" stroke="#cbd7da" strokeWidth="1"/>}
   {[0,1,2,3,4].map(i=><path key={i} d={`M${x(i)} 16V75`} stroke="#c1cbd0" opacity=".13"/>)}
   <path d="M20 76H300" stroke="#a6b5c3" strokeWidth="2"/>
   {Array.from({length:5},(_,i)=><g key={i}><path d={`M${x(i)} 74V80`} stroke="#a6b5c3"/><text x={x(i)} y="95" textAnchor="middle" fontSize="10" fill="#d9e1e9">{i}s</text></g>)}
   {kind==="effort"?<>
     {[.35,1.15,1.95,2.75,3.55].map(t=><rect key={t} x={x(t)} y="20" width="14" height="16" rx="3" fill="#f2c06b"/>)}
     {variant==="a"&&[.65,2.15].map(t=><rect key={t} x={x(t)} y="44" width={66.5} height="16" rx="8" fill="#88b6d2"/>)}
   </>:<>
     <rect x={x(soundLabCueStart(variant))} y="20" width="56" height="22" rx="5" fill="#f2c06b"/>
     <rect x={x(2)-4} y="12" width="8" height="50" fill="#88b6d2"/>
   </>}
   <g data-audio-waveform={variant} stroke="#dbe5e7" strokeWidth=".7" opacity=".9">
    {peaks.map((p,i)=><path key={i} d={`M${21+i*2} ${67-p*30}V${67+p*30}`}/>)}
   </g>
   <path d={`M${x(elapsed)} 8V77`} stroke="#fff" strokeWidth="2"/>
  </svg>
  {kind==="cue"&&<p>{ui.event}: 2 s · {ui.cueLabel}: {soundLabCueStart(variant)} s</p>}
  <audio ref={bindAudio} preload="none" onTimeUpdate={()=>setElapsed(Math.min(SOUND_LAB_SECONDS,audioRef.current?.currentTime??0))} onEnded={()=>{setPhase("ended");setElapsed(SOUND_LAB_SECONDS);}} onError={()=>{if(audioRef.current?.getAttribute("src"))setPhase("error");}}/>
  <div className="norwegian-visual-lab__controls">
   <button type="button" data-sound-play onClick={play} disabled={phase==="playing"}>{ui.play}</button>
   <button type="button" data-sound-stop onClick={stop} disabled={phase==="ready"}>{ui.stop}</button>
  </div>
  <p role="status" aria-live="polite" className="norwegian-sound-lab__status" data-sound-phase={phase} data-sound-selected={variant}>{ui[phase]} · {pair[variant==="a"?2:3]}</p>
 </NorwegianCanonSpecialStudio>
  </details>;
}
