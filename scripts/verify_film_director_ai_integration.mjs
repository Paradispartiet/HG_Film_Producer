import assert from 'node:assert/strict';
import * as core from '../public/filmwork-director-ai-core.mjs';
import * as timeline from '../public/filmwork-director-timeline.mjs';
import * as camera from '../public/filmwork-director-camera.mjs';
import * as look from '../public/filmwork-director-look.mjs';
import * as direction from '../public/filmwork-actor-direction.mjs';
import * as movement from '../public/filmwork-director-movement.mjs';
import * as gesture from '../public/filmwork-actor-gesture.mjs';
function checks(core,timeline,camera,look,direction,movement,gesture){
 const out=[];const test=(name,fn)=>{try{fn();out.push({name,pass:true});}catch(e){out.push({name,pass:false,error:String(e)});}};
 const copy=x=>JSON.parse(JSON.stringify(x)),eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error('unexpected '+JSON.stringify(a));};
 const throws=(fn,msg)=>{try{fn();}catch(e){if(e.message===msg)return;throw e;}throw Error('expected '+msg);};
 function fixture(){let scene=timeline.defaultScene(),compiled=timeline.compileScene(scene),updates=0;const original=copy(scene);
 const adapters={director:core.createDirectorAssistant({directions:direction.DIRECTIONS,gestures:gesture.GESTURES,motions:movement.MOTIONS,blocking:direction.BLOCKING,copy}),camera:core.createCameraAssistant({modes:camera.CAMERA_MODES,lenses:camera.LENSES,copy}),lighting:core.createLightingAssistant({looks:look.LOOKS,copy})};
 const pilot=core.createDirectorAiPilot({getScene:()=>timeline.normalizeScene(scene),setScene:s=>{scene=s;pilot.observe();compiled=timeline.compileScene(scene);updates++;},normalizeScene:timeline.normalizeScene,teamFactory:core.createFilmTeam,creativePlan:core.creativePlan,adapters,copy});pilot.observe();
 return {pilot,original,scene:()=>scene,compiled:()=>compiled,updates:()=>updates,manual:fn=>{fn(scene);pilot.observe();compiled=timeline.compileScene(scene);},run:(specialist,text,index=0)=>pilot.propose({specialist,text,index,role:scene.lines[index]?.role})};}
 test('actual normalize and compile after team apply and undo',()=>{const f=fixture(),p=f.run('team','gjør scenen mer intens, men ikke overdriv');eq(p.status,'preview');eq(f.updates(),0);f.pilot.apply(p.id);eq(timeline.frameAt(f.compiled(),0).cameraSetup.mode,'push');eq(timeline.frameAt(f.compiled(),0).directionA,'guarded');eq(timeline.frameAt(f.compiled(),0).cameraSetup.fillPower,.35);f.pilot.undo(p.id);eq(f.scene(),f.original);eq(f.updates(),2);});
 test('actual camera plan follows changed lens',()=>{const f=fixture(),p=f.run('camera','bruk 85 mm objektiv');f.pilot.apply(p.id);const frame=timeline.frameAt(f.compiled(),0);eq(camera.cameraPlan(frame).lens,85);f.pilot.undo(p.id);eq(f.scene(),f.original);});
 test('actual look plan follows exposure',()=>{const f=fixture(),p=f.run('lighting','gjør bildet mørkere');f.pilot.apply(p.id);eq(look.lookPlan(timeline.frameAt(f.compiled(),0).cameraSetup,3).exposureScale,Math.pow(2,-.25));});
 test('dialogue and timeline duration preserved',()=>{const f=fixture(),p=f.run('team','gjør scenen roligere');f.pilot.apply(p.id);eq(f.scene().lines.map(l=>l.text),f.original.lines.map(l=>l.text));eq(f.compiled().duration,15);eq(f.scene().lines.slice(1),f.original.lines.slice(1));});
 test('manual ABA invalidates proposal',()=>{const f=fixture(),p=f.run('camera','kjør inn');f.manual(s=>s.title='Temp');f.manual(s=>s.title=f.original.title);throws(()=>f.pilot.apply(p.id),'stale proposal');eq(f.updates(),0);});
 test('manual ABA invalidates undo',()=>{const f=fixture(),p=f.run('camera','kjør inn');f.pilot.apply(p.id);f.manual(s=>s.title='Temp');f.manual(s=>s.title=f.original.title);throws(()=>f.pilot.undo(p.id),'stale receipt');});
 test('actual persistence roundtrip',()=>{const f=fixture(),p=f.run('camera','bruk 85 mm objektiv');f.pilot.apply(p.id);const map=new Map(),store={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)};timeline.saveScene(store,f.scene());eq(timeline.loadScene(store),f.scene());});
 return out;
}
for(const c of checks(core,timeline,camera,look,direction,movement,gesture)){assert.ok(c.pass,c.name+': '+c.error);console.log('PASS '+c.name);}
