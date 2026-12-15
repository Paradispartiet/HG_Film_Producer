import assert from 'node:assert/strict';
import '../public/filmwork-editing.js';
import '../public/filmwork-sound.js';
import {createRoomAi,createEditingAssistant,createSoundAssistant} from '../public/filmwork-room-ai.mjs';
async function checks(factory,editFactory,soundFactory,m,sound){
 const out=[];const test=async(name,fn)=>{try{await fn();out.push({name,pass:true});}catch(e){out.push({name,pass:false,error:String(e)});}};
 const copy=x=>JSON.parse(JSON.stringify(x)),eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error('unexpected '+JSON.stringify(a));};
 const rejects=async(fn,msg)=>{try{await fn();}catch(e){if(e.message.includes(msg))return;throw e;}throw Error('expected '+msg);};
 function fixture(mode='editing'){let state={clips:m.initial(),takes:[],sources:m.sources.map(s=>({id:s.id,duration:6,dialogueStatus:'verified',dialogueIntervals:[]})),timing:{status:'verified-clear',recordedDialogue:false,externalAudio:false,absoluteCues:false},mix:sound.defaults(),duration:8};state.mix.effect.mute=true;let selected='a',writes=0,dialogue=true,blocked=false,externalChange=false,save=true;
 const initial=copy(state),api=factory({mode,read:()=>({state,selected,blocked,externalChange}),commit:n=>{if(!save)return false;if(mode==='editing'){state.clips=m.validate(n.clips,[]);state.duration=m.duration(state.clips);}else state.mix=sound.normalize(n.mix);writes++;return true;},editing:editFactory({validate:m.validate,copy}),sound:soundFactory({tracks:sound.tracks,gains:sound.gains,copy}),checkDialogue:async()=>dialogue,copy});
 return {api,state:()=>state,initial,writes:()=>writes,select:id=>{selected=id;api.observe();},dialogue:v=>dialogue=v,block:()=>blocked=true,external:()=>externalChange=true,fail:()=>save=false};
 }
 await test('actual editor preview apply undo',async()=>{const f=fixture(),p=await f.api.propose('gjør klippet kortere');eq(p.status,'preview');eq(f.writes(),0);await f.api.apply(p.id);eq(f.state().duration,7.5);await f.api.undo(p.id);eq(f.state(),f.initial);});
 await test('actual reorder',async()=>{const f=fixture(),p=await f.api.propose('flytt klippet tilbake');await f.api.apply(p.id);eq(f.state().clips.map(x=>x.id),['b','a','c']);});
 await test('dialogue unknown blocks proposal',async()=>{const f=fixture();f.dialogue(false);await rejects(()=>f.api.propose('gjør klippet kortere'),'Dialogbiblioteket');eq(f.writes(),0);});
 await test('dialogue appears before apply',async()=>{const f=fixture(),p=await f.api.propose('gjør klippet kortere');f.dialogue(false);await rejects(()=>f.api.apply(p.id),'Dialogbiblioteket');eq(f.writes(),0);});
 await test('dialogue appears before undo',async()=>{const f=fixture(),p=await f.api.propose('gjør klippet kortere');await f.api.apply(p.id);f.dialogue(false);await rejects(()=>f.api.undo(p.id),'Dialogbiblioteket');eq(f.writes(),1);});
 await test('active effect blocks edit',async()=>{const f=fixture();f.state().mix.effect.mute=false;await rejects(()=>f.api.propose('gjør klippet kortere'),'Demp lydeffekten');});
 await test('non-stock clip blocked',async()=>{const f=fixture();f.state().clips[0].source='take-1';await rejects(()=>f.api.propose('gjør klippet kortere'),'prøveopptak');});
 await test('selected clip change invalidates',async()=>{const f=fixture(),p=await f.api.propose('gjør klippet kortere');f.select('b');await rejects(()=>f.api.apply(p.id),'Prosjektet er endret');});
 await test('selection ABA invalidates',async()=>{const f=fixture(),p=await f.api.propose('gjør klippet kortere');f.select('b');f.select('a');await rejects(()=>f.api.apply(p.id),'Prosjektet er endret');});
 await test('storage failure blocks commit',async()=>{const f=fixture(),p=await f.api.propose('gjør klippet kortere');f.fail();await rejects(()=>f.api.apply(p.id),'ikke lagres');eq(f.writes(),0);});
 await test('external tab change blocked',async()=>{const f=fixture(),p=await f.api.propose('gjør klippet kortere');f.external();await rejects(()=>f.api.apply(p.id),'annen fane');});
 await test('blocked storage before proposal',async()=>{const f=fixture();f.block();await rejects(()=>f.api.propose('gjør klippet kortere'),'skrivebeskyttet');});
 await test('actual sound gain and undo',async()=>{const f=fixture('sound'),p=await f.api.propose('sett romlyden til 25 prosent');eq(p.status,'preview');await f.api.apply(p.id);eq(sound.gains(f.state().mix).room,.25*.65*.28);eq(f.state().clips,f.initial.clips);await f.api.undo(p.id);eq(f.state(),f.initial);});
 await test('mute retains level',async()=>{const f=fixture('sound'),p=await f.api.propose('demp helt romlyden');await f.api.apply(p.id);eq(f.state().mix.room,{level:.55,mute:true});});
 await test('effect cue actual timeline bound',async()=>{const f=fixture('sound');eq((await f.api.propose('sett lydeffekten ved 8 sekunder')).status,'clarify');});
 await test('dialogue unavailable in sound room',async()=>{const f=fixture('sound');eq((await f.api.propose('sett dialog A til 90 prosent')).status,'clarify');});
 await test('sound manual change invalidates',async()=>{const f=fixture('sound'),p=await f.api.propose('demp romlyden');f.state().mix.master=.4;f.api.observe();await rejects(()=>f.api.apply(p.id),'Prosjektet er endret');});
 await test('discard',async()=>{const f=fixture(),p=await f.api.propose('gjør klippet kortere');f.api.discard(p.id);await rejects(()=>f.api.apply(p.id),'utløpt eller avvist');});
 return out;
}
for(const c of await checks(createRoomAi,createEditingAssistant,createSoundAssistant,globalThis.FilmWorkEditing,globalThis.FilmWorkSound)){assert.ok(c.pass,c.name+': '+c.error);console.log('PASS '+c.name);}
