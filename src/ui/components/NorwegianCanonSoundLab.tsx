import { NorwegianCanonSpecialStudio } from "./NorwegianCanonSpecialStudio";
import { useCallback, useMemo, useRef, useState } from "react";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import { SOUND_LAB_SECONDS, soundLabWav, soundLabSamples, defaultSoundLabMix, SOUND_LAB_GAINS, type SoundLabMix, type SoundLabKind, type SoundLabVariant } from "../../core/norwegianCanonSoundLab";
type Pair=readonly [string,string,string,string];
const labels:Record<FilmWorkLanguage,{title:string;note:string;play:string;stop:string;ready:string;playing:string;ended:string;error:string;event:string;cueLabel:string;effort:Pair;cue:Pair}>={
 en:{title:"Interactive sound laboratory",note:"Original, quiet synthetic sound study, not film audio. Playback starts only when you press Play.",play:"Play 4 seconds",stop:"Stop",ready:"Ready",playing:"Playing",ended:"Finished",error:"Audio unavailable on this device",event:"Imagined visual event",cueLabel:"Sound cue",effort:["Footsteps + breathing","Footsteps only","The added breath texture may make the same steps feel more effortful.","Without breathing, the same steps convey less bodily detail."],cue:["Sound before image","Sound after image","The sound precedes the imagined event and creates anticipation.","The identical sound follows the imagined event and can suggest a consequence."]},
 nb:{title:"Interaktivt lydlaboratorium",note:"Egen, lavmælt syntetisk lydstudie, ikke lyd fra filmen. Avspilling starter bare når du trykker Spill av.",play:"Spill av 4 sekunder",stop:"Stopp",ready:"Klar",playing:"Spiller av",ended:"Ferdig",error:"Lyd er utilgjengelig på denne enheten",event:"Tenkt bildehendelse",cueLabel:"Lydsignal",effort:["Skritt og pust","Bare skritt","Pustelyden kan gjøre at de samme skrittene oppleves mer anstrengende.","Uten pustelyd formidler de samme skrittene mindre kroppslig informasjon."],cue:["Lyd før bilde","Lyd etter bilde","Lyden kommer før den tenkte hendelsen og skaper forventning.","Den samme lyden følger den tenkte hendelsen og kan antyde en konsekvens."]},
 fr:{title:"Laboratoire sonore interactif",note:"Étude sonore synthétique originale et discrète, sans son du film. La lecture démarre uniquement sur demande.",play:"Écouter 4 secondes",stop:"Arrêter",ready:"Prêt",playing:"Lecture",ended:"Terminé",error:"Son indisponible sur cet appareil",event:"Événement visuel imaginé",cueLabel:"Signal sonore",effort:["Pas et respiration","Pas seuls","La respiration peut faire paraître les mêmes pas plus difficiles.","Sans respiration, les mêmes pas transmettent moins de sensations corporelles."],cue:["Son avant l’image","Son après l’image","Le son précède l’événement imaginé et crée une attente.","Le même son suit l’événement imaginé et peut suggérer une conséquence."]},
 pt:{title:"Laboratório sonoro interativo",note:"Estudo sonoro sintético original e discreto, sem som do filme. A reprodução só começa a pedido.",play:"Reproduzir 4 segundos",stop:"Parar",ready:"Pronto",playing:"A reproduzir",ended:"Concluído",error:"Som indisponível neste dispositivo",event:"Evento visual imaginado",cueLabel:"Sinal sonoro",effort:["Passos e respiração","Só passos","A respiração pode fazer os mesmos passos parecerem mais difíceis.","Sem respiração, os mesmos passos transmitem menos informação corporal."],cue:["Som antes da imagem","Som depois da imagem","O som precede o evento imaginado e cria expectativa.","O mesmo som segue o evento imaginado e pode sugerir uma consequência."]},
};
type Phase="ready"|"playing"|"ended"|"error";
function wavDataUrl(kind:SoundLabKind,variant:SoundLabVariant,mix:SoundLabMix) {
 const bytes=soundLabWav(kind,variant,mix);
 let binary="";
 for(const byte of bytes)binary+=String.fromCharCode(byte);
 return "data:audio/wav;base64,"+btoa(binary);
}
const mixerLabels:Record<FilmWorkLanguage,{mixer:string;steps:string;breath:string;cue:string;earlier:string;later:string;reset:string;custom:string;silent:string;before:string;after:string;during:string}> = {
 nb:{mixer:"Lydmiks",steps:"Skritt",breath:"Pust",cue:"Lydsignal",earlier:"Tidligere",later:"Senere",reset:"Tilbakestill miks",custom:"Egen miks: sammenlign lagene med samme bildehendelse.",silent:"Alle relevante lydlag er dempet.",before:"Lydsignalet begynner før bildehendelsen.",after:"Lydsignalet begynner etter bildehendelsen.",during:"Lydsignalet begynner samtidig med bildehendelsen."},
 en:{mixer:"Sound mix",steps:"Footsteps",breath:"Breathing",cue:"Sound cue",earlier:"Earlier",later:"Later",reset:"Reset mix",custom:"Custom mix: compare the layers against the same imagined visual event.",silent:"All relevant sound layers are muted.",before:"The cue starts before the visual event.",after:"The cue starts after the visual event.",during:"The cue starts with the visual event."},
 fr:{mixer:"Mixage sonore",steps:"Pas",breath:"Respiration",cue:"Signal sonore",earlier:"Plus tôt",later:"Plus tard",reset:"Rétablir le mixage",custom:"Mixage personnalisé : comparez les couches avec le même événement visuel.",silent:"Toutes les couches sonores concernées sont coupées.",before:"Le signal commence avant l’événement visuel.",after:"Le signal commence après l’événement visuel.",during:"Le signal commence avec l’événement visuel."},
 pt:{mixer:"Mistura sonora",steps:"Passos",breath:"Respiração",cue:"Sinal sonoro",earlier:"Mais cedo",later:"Mais tarde",reset:"Repor mistura",custom:"Mistura personalizada: compare as camadas com o mesmo evento visual.",silent:"Todas as camadas sonoras relevantes estão silenciadas.",before:"O sinal começa antes do evento visual.",after:"O sinal começa depois do evento visual.",during:"O sinal começa com o evento visual."}
};
export function NorwegianCanonSoundLab({kind,language}:{readonly kind:SoundLabKind;readonly language:FilmWorkLanguage}){
 const [variant,setVariant]=useState<SoundLabVariant>("a");
 const [mix,setMix]=useState<SoundLabMix>(()=>defaultSoundLabMix("a"));
 const [phase,setPhase]=useState<Phase>("ready");
 const [elapsed,setElapsed]=useState(0);
 const audioRef=useRef<HTMLAudioElement | null>(null);
 const playbackRequest=useRef(0);
 const ui=labels[language], pair=ui[kind], mixer=mixerLabels[language];
 const defaults=defaultSoundLabMix(variant);
 const custom=kind==="effort"?(mix.steps!==defaults.steps||mix.breath!==defaults.breath):(mix.cue!==defaults.cue||mix.cueStartMs!==defaults.cueStartMs);
 const silent=kind==="effort"?mix.steps===0&&mix.breath===0:mix.cue===0;
 const feedback=silent?mixer.silent:custom?(kind==="cue"?(mix.cueStartMs<2000?mixer.before:mix.cueStartMs>2000?mixer.after:mixer.during):mixer.custom):pair[variant==="a"?2:3];
 const peaks=useMemo(()=>{
   const pcm=soundLabSamples(kind,variant,mix), result:number[]=[];
   const bins=140;
   for(let b=0;b<bins;b++){
     let peak=0;
     for(let i=Math.floor(b*pcm.length/bins);i<Math.floor((b+1)*pcm.length/bins);i++)peak=Math.max(peak,Math.abs(pcm[i]??0));
     result.push(peak/32767);
   }
   return result;
 },[kind,variant,mix]);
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
 const select=(v:SoundLabVariant)=>{stop();setVariant(v);setMix(defaultSoundLabMix(v));};
 const gain=(track:"steps"|"breath"|"cue",value:number)=>{stop();setMix(old=>({...old,[track]:value}));};
 const shift=(delta:number)=>{stop();setMix(old=>({...old,cueStartMs:Math.max(0,Math.min(3200,old.cueStartMs+delta))}));};
 const play=()=>{
   const audio=audioRef.current;if(!audio)return;
   stop();
   try{
     audio.src=wavDataUrl(kind,variant,mix);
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
     {mix.steps>0&&[.35,1.15,1.95,2.75,3.55].map(t=><rect key={t} x={x(t)} y="20" width="14" height="16" rx="3" fill="#f2c06b" opacity={mix.steps/100}/>)}
     {mix.breath>0&&[.65,2.15].map(t=><rect key={t} x={x(t)} y="44" width={66.5} height="16" rx="8" fill="#88b6d2" opacity={mix.breath/100}/>)}
   </>:<>
     {mix.cue>0&&<rect x={x(mix.cueStartMs/1000)} y="20" width="56" height="22" rx="5" fill="#f2c06b" opacity={mix.cue/100}/>}
     <rect x={x(2)-4} y="12" width="8" height="50" fill="#88b6d2"/>
   </>}
   <g data-audio-waveform={variant} stroke="#dbe5e7" strokeWidth=".7" opacity=".9">
    {peaks.map((p,i)=><path key={i} d={`M${21+i*2} ${67-p*90}V${67+p*90}`}/>)}
   </g>
   <path d={`M${x(elapsed)} 8V77`} stroke="#fff" strokeWidth="2"/>
  </svg>
  {kind==="cue"&&<p>{ui.event}: 2 s · {ui.cueLabel}: {(mix.cueStartMs/1000).toLocaleString(language==="nb"?"nb-NO":language)} s</p>}
  <section className="norwegian-sound-mixer" data-mix-custom={custom?"true":"false"} data-mix-silent={silent?"true":"false"}>
   <h5>{mixer.mixer}</h5>
   {(kind==="effort"?["steps","breath"] as const:["cue"] as const).map(track=><div key={track} className="norwegian-sound-mixer__track" data-mix-track={track} data-mix-gain={mix[track]}>
    <strong>{mixer[track]}</strong><div role="group" aria-label={mixer[track]} className="norwegian-sound-mixer__gains">
     {SOUND_LAB_GAINS.map(value=><button type="button" key={value} data-mix-value={value} aria-pressed={mix[track]===value} onClick={()=>gain(track,value)}>{value}%</button>)}
    </div>
   </div>)}
   {kind==="cue"&&<div className="norwegian-sound-mixer__timing" data-cue-start-ms={mix.cueStartMs}>
     <button type="button" data-cue-earlier disabled={mix.cueStartMs===0} onClick={()=>shift(-200)}>{mixer.earlier}</button>
     <output>{(mix.cueStartMs/1000).toLocaleString(language==="nb"?"nb-NO":language)} s</output>
     <button type="button" data-cue-later disabled={mix.cueStartMs===3200} onClick={()=>shift(200)}>{mixer.later}</button>
   </div>}
   <button type="button" data-mix-reset onClick={()=>select(variant)}>{mixer.reset}</button>
  </section>
  <audio ref={bindAudio} preload="none" onTimeUpdate={e=>{if(e.currentTarget===audioRef.current&&e.currentTarget.hasAttribute("src"))setElapsed(Math.min(SOUND_LAB_SECONDS,e.currentTarget.currentTime));}} onEnded={e=>{if(e.currentTarget===audioRef.current&&e.currentTarget.hasAttribute("src")){setPhase("ended");setElapsed(SOUND_LAB_SECONDS);}}} onError={e=>{if(e.currentTarget===audioRef.current&&e.currentTarget.hasAttribute("src"))setPhase("error");}}/>
  <div className="norwegian-visual-lab__controls">
   <button type="button" data-sound-play onClick={play} disabled={phase==="playing"}>{ui.play}</button>
   <button type="button" data-sound-stop onClick={stop} disabled={phase==="ready"}>{ui.stop}</button>
  </div>
  <p role="status" aria-live="polite" className="norwegian-sound-lab__status" data-sound-phase={phase} data-sound-selected={variant}>{ui[phase]} · {feedback}</p>
 </NorwegianCanonSpecialStudio>
  </details>;
}
