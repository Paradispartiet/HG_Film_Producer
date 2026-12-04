export const CAPSTONE_STEPS=["concept","research","direction","camera","production","sound","delivery"] as const;
export type CapstoneStep=typeof CAPSTONE_STEPS[number];
export const CAPSTONE_NOTE_LIMIT=2000;
export const CAPSTONE_TITLE_LIMIT=120;
export type CapstoneEntry={readonly done:boolean;readonly note:string};
export type Capstone={readonly title?:string;readonly steps:Readonly<Partial<Record<CapstoneStep,CapstoneEntry>>>};
function record(value:unknown):value is Record<string,unknown>{return typeof value==="object"&&value!==null&&!Array.isArray(value);}
export function parseCapstone(value:unknown):Capstone|undefined{
 if(!record(value)||!record(value.steps))return undefined;
 const steps:Partial<Record<CapstoneStep,CapstoneEntry>>={};
 for(const id of CAPSTONE_STEPS){
  const e=value.steps[id];
  if(record(e))steps[id]={done:e.done===true,note:typeof e.note==="string"?e.note.slice(0,CAPSTONE_NOTE_LIMIT):""};
 }
 const title=typeof value.title==="string"?value.title.slice(0,CAPSTONE_TITLE_LIMIT):undefined;
 return {steps,...(title!==undefined?{title}:{})};
}
export function updateCapstone(capstone:Capstone|undefined,id:CapstoneStep,change:Partial<CapstoneEntry>):Capstone{
 const c=capstone??{steps:{}};
 if(!CAPSTONE_STEPS.includes(id))return c;
 const prior=c.steps[id]??{done:false,note:""};
 return {...c,steps:{...c.steps,[id]:{done:typeof change.done==="boolean"?change.done:prior.done,note:typeof change.note==="string"?change.note.slice(0,CAPSTONE_NOTE_LIMIT):prior.note}}};
}
export function capstoneProgress(capstone:Capstone|undefined){
 const completed=CAPSTONE_STEPS.filter(id=>capstone?.steps[id]?.done===true).length;
 return {completed,total:CAPSTONE_STEPS.length,next:CAPSTONE_STEPS.find(id=>!capstone?.steps[id]?.done)};
}
export function exportCapstone(project:{readonly id:string;readonly format:string;readonly phase:string;readonly areas:readonly string[];readonly references:readonly string[];readonly capstone?:Capstone},includeNotes:boolean){
 const c=project.capstone??{steps:{}};
 return JSON.stringify({version:1,projectId:project.id,format:project.format,phase:project.phase,areas:project.areas,references:project.references,progress:capstoneProgress(c),steps:CAPSTONE_STEPS.map(id=>({id,done:c.steps[id]?.done===true,...(includeNotes?{note:c.steps[id]?.note??""}:{})})),...(includeNotes?{title:c.title??""}:{})},null,2);
}
