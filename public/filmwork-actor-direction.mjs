// FilmWork actor direction pilot. Variants share one rig and texture set.
export const CAST=Object.freeze([
 Object.freeze({id:"actor-01",label:"Original",width:1,height:1,suit:0xffffff,rate:1,pitch:1}),
 Object.freeze({id:"actor-01-b",label:"Variant B · smal / blå dress",width:.94,height:1.035,suit:0x99b7e9,rate:.93,pitch:1.08}),
 Object.freeze({id:"actor-01-c",label:"Variant C · bred / varm dress",width:1.07,height:.97,suit:0xdab797,rate:.87,pitch:.88})
]);
export const EXPANDED_CAST=Object.freeze([...CAST,
 Object.freeze({id:"actor-02",label:"02 · Anatomisk munn (prøve)",width:1,height:1,suit:0xffffff,rate:1.04,pitch:1.12}),
 Object.freeze({id:"actor-03",label:"03 · Selvstendig modell (prøve)",width:1,height:1,suit:0xffffff,rate:.95,pitch:1.04})
]);
export const DIRECTIONS=Object.freeze([
 Object.freeze({id:"neutral",label:"Nøytral",nod:0,tilt:0,turn:0}),
 Object.freeze({id:"guarded",label:"Tilbakeholden",nod:.09,tilt:0,turn:.10}),
 Object.freeze({id:"curious",label:"Nysgjerrig",nod:-.055,tilt:.10,turn:.11}),
 Object.freeze({id:"uneasy",label:"Urolig",nod:-.08,tilt:-.08,turn:-.10}),
 Object.freeze({id:"resolved",label:"Besluttsom",nod:.035,tilt:0,turn:0})
]);
export const LINES=Object.freeze([
 Object.freeze({id:"none",label:"Ingen replikk",text:"",end:0}),
 Object.freeze({id:"who",label:"Hvem er der?",text:"Hvem er der?",end:3}),
 Object.freeze({id:"wait",label:"Vent. Jeg må tenke.",text:"Vent. Jeg må tenke.",end:4}),
 Object.freeze({id:"leave",label:"Vi må gå nå.",text:"Vi må gå nå.",end:3.5})
]);
export function resolveDirection(state={}){
 const cast=EXPANDED_CAST.find(p=>p.id===state.cast)||CAST[0];
 const direction=DIRECTIONS.find(p=>p.id===state.directionId)||DIRECTIONS[0];
 const line=LINES.find(p=>p.id===state.lineId)||LINES[0];
 return {cast,direction,line};
}
export function captionAt(id,seconds){
 const line=LINES.find(p=>p.id===id)||LINES[0];
 return Number.isFinite(seconds)&&seconds>=0&&seconds<line.end?line.text:"";
}

export const WARDROBE=Object.freeze([
 {id:"default",label:"Original kostyme",color:null},{id:"charcoal",label:"Koksgrå",color:0x777b85},{id:"navy",label:"Marineblå",color:0x7094d0},{id:"olive",label:"Olivengrønn",color:0x95ad74},{id:"warm",label:"Varm brun",color:0xcaa17d},{id:"cream",label:"Lys lin",color:0xd8c9ae}
].map(Object.freeze));
export const BLOCKING=Object.freeze([
 {id:"dialogue",label:"Samtale",ax:-.62,az:0,ay:.24,bx:.62,bz:-.08,by:-.24},
 {id:"confrontation",label:"Konfrontasjon",ax:-.72,az:0,ay:.64,bx:.72,bz:0,by:-.64},
 {id:"distance",label:"Avstand",ax:-.9,az:.12,ay:.12,bx:.9,bz:-.48,by:-.38}
].map(Object.freeze));
export const wardrobeColor=(id,fallback)=>WARDROBE.find(w=>w.id===id)?.color??fallback;
export const blockingFor=id=>BLOCKING.find(b=>b.id===id)||BLOCKING[0];
