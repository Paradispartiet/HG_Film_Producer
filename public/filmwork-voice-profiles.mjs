// Named browser voice settings, not cloned voices or rendered audio.
export const VOICE_PROFILE_KEY="filmwork-voice-profiles-v1";
export const MAX_VOICE_PROFILES=30;
const bounded=(v,a,b,d)=>v!==null&&v!==""&&Number.isFinite(Number(v))?Math.max(a,Math.min(b,Number(v))):d;
export function normalizeVoice(v={}){
 return {voiceURI:typeof v?.voiceURI==="string"?v.voiceURI.slice(0,300):"",voiceLanguage:v?.voiceLanguage==="nn-NO"?"nn-NO":"nb-NO",rate:bounded(v?.rate,.7,1.4,1),pitch:bounded(v?.pitch,.7,1.4,1),voiceVolume:bounded(v?.voiceVolume,0,1,1)};
}
const title=v=>typeof v==="string"?v.trim().slice(0,60):"";
export function loadVoiceProfiles(storage){
 try{const raw=JSON.parse(storage.getItem(VOICE_PROFILE_KEY)||"[]");if(!Array.isArray(raw))return [];const result=[],seen=new Set();for(const p of raw){const name=title(p?.name);if(!name||seen.has(name)||result.length>=MAX_VOICE_PROFILES)continue;seen.add(name);result.push({name,voice:normalizeVoice(p.voice)});}return result;}catch{return [];}
}
export function saveVoiceProfile(storage,name,voice){
 name=title(name);if(!name)throw Error("Gi stemmen et navn.");
 const all=loadVoiceProfiles(storage);if(all.some(p=>p.name===name))throw Error("Stemmenavnet finnes allerede.");if(all.length>=MAX_VOICE_PROFILES)throw Error("Stemmebiblioteket er fullt.");
 const p={name,voice:normalizeVoice(voice)};storage.setItem(VOICE_PROFILE_KEY,JSON.stringify([...all,p]));return p;
}
export function deleteVoiceProfile(storage,name){storage.setItem(VOICE_PROFILE_KEY,JSON.stringify(loadVoiceProfiles(storage).filter(p=>p.name!==name)));}
export function applyVoiceProfile(role,profile){return {...role,...normalizeVoice(profile.voice)};}
export function resolveVoice(voices,settings){
 const v=normalizeVoice(settings),list=Array.isArray(voices)?voices:[],norwegian=list.filter(x=>/^(nb|no|nn)(-|$)/i.test(x.lang||""));
 const exact=v.voiceURI?list.find(x=>x.voiceURI===v.voiceURI):null;
 const lang=v.voiceLanguage.slice(0,2),fallback=norwegian.find(x=>x.lang?.toLowerCase()===v.voiceLanguage.toLowerCase())||norwegian.find(x=>x.lang?.toLowerCase().startsWith(lang))||norwegian[0]||null;
 return {settings:v,voice:exact||fallback,missing:!!v.voiceURI&&!exact};
}
export function configureUtterance(utterance,voices,settings){
 const r=resolveVoice(voices,settings),v=r.settings;utterance.lang=r.voice?.lang||v.voiceLanguage;utterance.rate=v.rate;utterance.pitch=v.pitch;utterance.volume=v.voiceVolume;if(r.voice)utterance.voice=r.voice;return r;
}
