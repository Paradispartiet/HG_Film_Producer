export const PROJECT_CREDITS_LIMIT=4000;
export const PROJECT_PITCH_LIMIT=1200;
export type ProjectPresentation={readonly credits:string;readonly pitch:string};
export function parseProjectPresentation(value:unknown):ProjectPresentation|undefined{
 if(!value||typeof value!=="object"||Array.isArray(value))return undefined;
 const v=value as Record<string,unknown>;
 if(typeof v.credits!=="string"&&typeof v.pitch!=="string")return undefined;
 return {credits:typeof v.credits==="string"?v.credits.slice(0,PROJECT_CREDITS_LIMIT):"",pitch:typeof v.pitch==="string"?v.pitch.slice(0,PROJECT_PITCH_LIMIT):""};
}
export function presentationText(title:string,format:string,presentation:ProjectPresentation,labels:{pitch:string;credits:string}){
 return [title,format,"",labels.pitch,presentation.pitch,"",labels.credits,presentation.credits].join("\n");
}
