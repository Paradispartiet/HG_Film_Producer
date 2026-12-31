import assert from "node:assert/strict";
import {normalizeVoice,resolveVoice,configureUtterance,saveVoiceProfile,loadVoiceProfiles,deleteVoiceProfile,applyVoiceProfile} from "../public/filmwork-voice-profiles.mjs";
import {createDialogueVoice,dialogueSlots,speechMouth,speechViseme,listeningPose} from "../public/filmwork-actor-live-dialogue.mjs";
const spoken=[];let cancels=0;const synth={speak:u=>spoken.push(u),cancel:()=>cancels++,getVoices:()=>[{voiceURI:"a"},{voiceURI:"b"}]};
const voice=createDialogueVoice({synth,makeUtterance:text=>({text})});
const slots=dialogueSlots({text:"Hvem er der?",rate:.9,pitch:.8,voiceURI:"a"},{text:"Vi må gå nå.",rate:1.1,pitch:1.2,voiceURI:"b"},true);
voice.begin(slots);assert.equal(spoken.length,1);assert.equal(spoken[0].voice.voiceURI,"a");assert.equal(speechMouth(voice.state(),"A",0),0);
spoken[0].onstart();voice.advance(.4);spoken[0].onboundary();assert(speechMouth(voice.state(),"A",.4)>0);assert.equal(speechMouth(voice.state(),"B",.4),0);
voice.advance(2.8);assert.equal(cancels,1);assert.equal(speechMouth(voice.state(),"A",2.8),0);
voice.advance(3);assert.equal(spoken.length,2);assert.equal(spoken[1].voice.voiceURI,"b");assert.equal(spoken[1].pitch,1.2);
spoken[0].onend();assert.equal(voice.state().role,"B");spoken[1].onstart();assert(speechMouth(voice.state(),"B",3.2)>0);assert.equal(speechMouth(voice.state(),"A",3.2),0);
spoken[1].onend();assert.equal(speechMouth(voice.state(),"B",3.4),0);voice.advance(4);assert.equal(spoken.length,2);
voice.stop();assert.equal(speechMouth(voice.state(),"A",0),null);voice.begin(slots);assert.equal(spoken.length,3);spoken[2].onerror();assert.equal(voice.state().phase,"error");assert.equal(speechMouth(voice.state(),"A",0),null);voice.stop();
assert(listeningPose("B","A",.9).turn<0);assert(listeningPose("A","B",3.9).turn>0);assert.equal(listeningPose("A","A",.9).nod,0);
const automatic=[];const auto=createDialogueVoice({synth:{speak:u=>automatic.push(u),cancel(){},getVoices:()=>[{voiceURI:"en",lang:"en-US"},{voiceURI:"nb",lang:"nb-NO"}]},makeUtterance:text=>({text})});auto.begin(dialogueSlots({text:"Hei"},null,false));assert.equal(automatic[0].voice.voiceURI,"nb");auto.stop();
const repeat=[];const multi=createDialogueVoice({synth:{speak:u=>repeat.push(u),cancel(){},getVoices:()=>[]},makeUtterance:text=>({text})});multi.begin([{id:"one",role:"A",text:"En",start:0,end:2},{id:"two",role:"A",text:"To",start:2,end:4},{id:"three",role:"B",text:"Tre",start:4,end:6}]);multi.advance(2);multi.advance(4);assert.deepEqual(repeat.map(u=>u.text),["En","To","Tre"]);multi.stop();
console.log("PASS dialogue scheduling, cancellation, stale callbacks, voice settings and listener poses");

const take=[];let interrupted=0;const prosodyVoice=createDialogueVoice({synth:{speak:u=>take.push(u),cancel(){interrupted++;},getVoices:()=>[]},makeUtterance:text=>({text})});
prosodyVoice.begin([{id:"a",role:"A",text:"Vent litt.",start:0,end:4,pauseBefore:.5,pauseAfter:1,delivery:"thoughtful"},{id:"b",role:"B",text:"Nå!",start:4,end:6,delivery:"urgent"}]);
assert.equal(take.length,0);prosodyVoice.advance(.5);assert.equal(take.length,1);assert.equal(take[0].rate,.85);prosodyVoice.advance(3);assert.equal(interrupted,1);assert.equal(speechMouth(prosodyVoice.state(),"A",3),0);prosodyVoice.advance(4);assert.equal(take[1].rate,1.16);prosodyVoice.stop();console.log("PASS speech windows, delivery presets and silence");

const pronunciation=[];const pronunciationVoice=createDialogueVoice({synth:{speak:u=>pronunciation.push(u),cancel(){},getVoices:()=>[]},makeUtterance:text=>({text})});
pronunciationVoice.begin([{id:"pronunciation",role:"A",text:"Lukt",spokenText:"lokt",start:0,end:2}]);assert.equal(pronunciation[0].text,"lokt");
pronunciation[0].onstart();pronunciationVoice.advance(.2);pronunciation[0].onboundary({name:"word",charIndex:0});
assert.equal(speechViseme(pronunciationVoice.state(),"A",.3).source,"browser-word-estimate");assert.equal(speechViseme(pronunciationVoice.state(),"B",.3).jaw,0);
pronunciation[0].onend();assert.equal(speechViseme(pronunciationVoice.state(),"A",.4).jaw,0);pronunciationVoice.stop();
console.log("PASS separate pronunciation and word-event lip estimates");
