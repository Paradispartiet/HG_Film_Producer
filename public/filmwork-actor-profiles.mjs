// Local actor wardrobe library. Never changes a scene unless explicitly applied.
import {normalizeScene} from "./filmwork-director-timeline.mjs";
export const PROFILE_KEY="filmwork-actor-profiles-v1",MAX_PROFILES=30;
export const APPEARANCE_FIELDS=Object.freeze(["cast","costume","eyeColor","hairStyle","hairColor","beardStyle","beardColor","topStyle","topColor","topMaterial","trouserStyle","trouserColor","trouserMaterial","shoeStyle","shoeColor","shoeMaterial"]);
export function profileAppearance(value){
 const a=normalizeScene({A:{...value,costume:value?.costume==="original"?"default":value?.costume}}).A;
 return Object.fromEntries(APPEARANCE_FIELDS.map(k=>[k,a[k]]));
}
const nameFor=name=>typeof name==="string"?name.trim().slice(0,60):"";
export function normalizeProfiles(value){
 if(!Array.isArray(value))return [];
 const result=[],seen=new Set();
 for(const p of value){const name=nameFor(p?.name);if(!name||seen.has(name)||result.length>=MAX_PROFILES)continue;seen.add(name);result.push({name,appearance:profileAppearance(p.appearance)});}
 return result;
}
export function loadProfiles(storage){try{return normalizeProfiles(JSON.parse(storage.getItem(PROFILE_KEY)||"[]"));}catch{return [];}}
export function saveProfile(storage,name,appearance){
 const title=nameFor(name);if(!title)throw Error("Gi skuespilleren et navn.");
 const profiles=loadProfiles(storage);if(profiles.some(p=>p.name===title))throw Error("Navnet finnes allerede. Velg et nytt navn.");
 if(profiles.length>=MAX_PROFILES)throw Error("Skuespillerbiblioteket er fullt.");
 const p={name:title,appearance:profileAppearance(appearance)};storage.setItem(PROFILE_KEY,JSON.stringify([...profiles,p]));return p;
}
export function deleteProfile(storage,name){const profiles=loadProfiles(storage);storage.setItem(PROFILE_KEY,JSON.stringify(profiles.filter(p=>p.name!==name)));}
export function applyProfile(role,profile){return {...role,...profileAppearance(profile.appearance)};}
