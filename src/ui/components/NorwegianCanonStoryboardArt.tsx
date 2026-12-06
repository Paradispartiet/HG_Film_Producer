import type { StoryboardArt } from "../../core/norwegianCanonStoryboardArt";
export function NorwegianCanonStoryboardArt({art,shot,scenarioId,waveLevel}:{readonly art:StoryboardArt;readonly shot:0|1|2;readonly scenarioId:string;readonly waveLevel?:number}){
 const f=art.frames[shot], [dark,mid,light,ink]=art.palette;
 return <svg viewBox="0 0 160 90" className="norwegian-storyboard-art" data-art-frame={scenarioId+":"+shot} aria-hidden="true" focusable="false">
 <g data-art-static="">
 <rect width="160" height="90" fill={dark}/>
 {f.background.split("|").map((d,i)=><path key={i} d={d} fill={i===0?dark:mid} opacity={i===0?1:.55}/>)}
 {f.middle.split("|").map((d,i)=><path key={i} d={d} fill={mid}/>)}
 {f.subject.split("|").map((d,i)=><path key={i} d={d} fill={light}/>)}
 {f.line.split("|").map((d,i)=><path key={i} d={d} stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>)}
 {f.detail.split("|").map((d,i)=><path key={i} d={d} stroke={light} strokeWidth=".8" opacity=".45" fill="none"/>)}
 <path d="M0 0H160V5H0ZM0 85H160V90H0Z" fill={ink} opacity=".72"/>
 </g>
 {waveLevel!==undefined && <path data-art-wave={waveLevel} d={Array.from({length:137},(_,i)=>`${i===0?"M":"L"}${12+i} ${44+waveLevel*21*Math.sin(i*.91)*Math.sin(i*.17)}`).join(" ")} stroke="#8bc2db" strokeWidth="2" fill="none"/>}
 </svg>;
}
