export type SoundLabKind = "effort" | "cue";
export type SoundLabVariant = "a" | "b";
export const SOUND_LAB_RATE = 16000;
export const SOUND_LAB_SECONDS = 4;
export function getNorwegianSoundLab(id: string): SoundLabKind | undefined {
 if (id === "scenario_nine_lives_1957") return "effort";
 if (id === "scenario_thelma_2017") return "cue";
 return undefined;
}
export function soundLabCueStart(variant: SoundLabVariant): number {
 return variant === "a" ? 0.8 : 2.6;
}
export type SoundLabMix=Readonly<{steps:number;breath:number;cue:number;cueStartMs:number}>;
export const SOUND_LAB_GAINS=[0,25,50,75,100] as const;
export function defaultSoundLabMix(variant:SoundLabVariant):SoundLabMix {
 return {steps:100,breath:variant==="a"?100:0,cue:100,cueStartMs:Math.round(soundLabCueStart(variant)*1000)};
}
export function normalizeSoundLabMix(mix:SoundLabMix):SoundLabMix{
 const gain=(n:number)=>Number.isFinite(n)?Math.max(0,Math.min(100,n)):0;
 return {steps:gain(mix.steps),breath:gain(mix.breath),cue:gain(mix.cue),cueStartMs:Number.isFinite(mix.cueStartMs)?Math.max(0,Math.min(3200,Math.round(mix.cueStartMs))):800};
}
export function soundLabSamples(kind: SoundLabKind, variant: SoundLabVariant, mix:SoundLabMix=defaultSoundLabMix(variant)): Int16Array {
 const config=normalizeSoundLabMix(mix);
 const samples = new Int16Array(SOUND_LAB_RATE * SOUND_LAB_SECONDS);
 let seed = 123456789;
 let smooth = 0;
 const envelope = (t:number,start:number,duration:number) => {
   const x=(t-start)/duration;
   return x>0 && x<1 ? Math.sin(Math.PI*x)**2 : 0;
 };
 for(let i=0;i<samples.length;i++){
   const t=i/SOUND_LAB_RATE;
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const noise=seed/2147483648-1;
   smooth=0.94*smooth+0.06*noise;
   let value=0;
   if(kind==="effort"){
     // Identical soft footsteps; only the stylized breathing layer differs.
     for(const start of [0.35,1.15,1.95,2.75,3.55]){
       const e=envelope(t,start,0.20);
       value+=e*(0.085*Math.sin(2*Math.PI*76*t)+0.07*smooth)*(config.steps/100);
     }
     if(config.breath>0) for(const start of [0.65,2.15]) value+=envelope(t,start,0.95)*0.24*smooth*(config.breath/100);
   } else {
     const relative=(i-Math.round(config.cueStartMs*SOUND_LAB_RATE/1000))/SOUND_LAB_RATE;
     const e=envelope(relative,0,0.8);
     value=e*(0.10*Math.sin(2*Math.PI*110*relative)+0.028*Math.sin(2*Math.PI*173*relative))*(config.cue/100);
   }
   samples[i]=Math.round(Math.max(-0.22,Math.min(0.22,value))*32767);
 }
 return samples;
}
export function soundLabWav(kind: SoundLabKind,variant: SoundLabVariant,mix:SoundLabMix=defaultSoundLabMix(variant)): Uint8Array {
 const samples=soundLabSamples(kind,variant,mix);
 const bytes=new Uint8Array(44+samples.length*2);
 const view=new DataView(bytes.buffer);
 const ascii=(offset:number,s:string)=>{for(let i=0;i<s.length;i++)bytes[offset+i]=s.charCodeAt(i);};
 ascii(0,"RIFF");view.setUint32(4,bytes.length-8,true);ascii(8,"WAVE");
 ascii(12,"fmt ");view.setUint32(16,16,true);view.setUint16(20,1,true);
 view.setUint16(22,1,true);view.setUint32(24,SOUND_LAB_RATE,true);
 view.setUint32(28,SOUND_LAB_RATE*2,true);view.setUint16(32,2,true);view.setUint16(34,16,true);
 ascii(36,"data");view.setUint32(40,samples.length*2,true);
 for(let i=0;i<samples.length;i++)view.setInt16(44+i*2,samples[i]!,true);
 return bytes;
}
