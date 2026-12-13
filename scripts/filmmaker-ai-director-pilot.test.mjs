import test from 'node:test';
import assert from 'node:assert/strict';
import {createDirectorAiPilot,createDirectorAssistant,createCameraAssistant,createLightingAssistant,createFilmTeam,creativePlan} from '../public/filmwork-director-ai-core.mjs';
function checks(factory,m){
 const out=[],test=(name,fn)=>{try{fn();out.push({name,pass:true});}catch(e){out.push({name,pass:false,error:String(e)});}};
 const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error('unexpected value '+JSON.stringify(a));};
 const throws=(f,msg)=>{try{f();}catch(e){if(e.message===msg)return;throw e;}throw Error('expected '+msg);};
 const copy=x=>JSON.parse(JSON.stringify(x)),ids=a=>a.map(id=>({id}));
 const line={role:'A',text:'Hei',duration:4,camera:'A',direction:'inherit',motion:'wave',gestureA:'none',gestureB:'listen',cameraSetup:{mode:'follow',lens:50,distance:1.4,angle:0,height:0,amount:.6,x:0,y:1.5,z:3,look:'original',exposure:0,keyPower:.75,fillPower:.55,bounce:0,softness:.5}};
 const original={title:'Møtet',blocking:'dialogue',lines:[line,{...copy(line),role:'B'}],props:[{id:'keep'}]};
 function fixture(normalize=copy){
  let scene=copy(original),writes=0;
  const adapters={director:m.director({directions:ids(['neutral','guarded','curious','uneasy','resolved']),gestures:ids(['none','nervous','anger','listen']),motions:ids(['hold','walk','run','wave']),blocking:ids(['dialogue','distance','confrontation']),copy}),camera:m.camera({modes:ids(['follow','locked','pan','push','pull','truck','arc','manual']),lenses:[24,28,35,50,70,85],copy}),lighting:m.lighting({looks:ids(['original','warm','cool','noir','soft']),copy})};
  const p=factory({getScene:()=>scene,setScene:s=>{scene=s;writes++;},normalizeScene:normalize,teamFactory:m.team.createFilmTeam,creativePlan:m.team.creativePlan,adapters,copy});
  return {p,run:(specialist,text,extra={})=>p.propose({specialist,text,index:0,role:'A',...extra}),get:()=>scene,writes:()=>writes,manual:fn=>fn(scene)};
 }
 for(const [specialist,text] of [['director','spill mer tilbakeholdent'],['camera','kjør forsiktig inn'],['lighting','gjør bildet mørkere'],['team','gjør scenen roligere']])test(specialist+' preview apply undo',()=>{const f=fixture(),p=f.run(specialist,text);eq(p.status,'preview');eq(f.writes(),0);f.p.apply(p.id);eq(f.writes(),1);f.p.undo(p.id);eq(f.get(),original);});
 test('team changes three departments',()=>{const f=fixture(),p=f.run('team','gjør scenen mer intens, men ikke overdriv');eq(p.notes.length,3);f.p.apply(p.id);eq(f.get().lines[0].direction,'guarded');eq(f.get().lines[0].cameraSetup.mode,'push');eq(f.get().lines[0].cameraSetup.fillPower,.35);});
 test('preserve other shot dialogue props',()=>{const f=fixture(),p=f.run('team','gjør scenen roligere');f.p.apply(p.id);eq(f.get().lines[1],original.lines[1]);eq(f.get().lines[0].text,'Hei');eq(f.get().props,original.props);});
 test('manual edit invalidates proposal',()=>{const f=fixture(),p=f.run('camera','kjør inn');f.manual(s=>s.title='New');throws(()=>f.p.apply(p.id),'stale proposal');eq(f.writes(),0);});
 test('manual edit invalidates undo',()=>{const f=fixture(),p=f.run('camera','kjør inn');f.p.apply(p.id);f.manual(s=>s.title='New');throws(()=>f.p.undo(p.id),'stale receipt');eq(f.get().title,'New');});
 test('discard',()=>{const f=fixture(),p=f.run('camera','kjør inn');f.p.discard(p.id);throws(()=>f.p.apply(p.id),'invalid proposal');});
 test('unknown text',()=>eq(fixture().run('camera','slett filmen').status,'clarify'));
 test('wrong role',()=>eq(fixture().run('director','spill mer tilbakeholdent',{role:'B'}).status,'clarify'));
 test('invalid clip',()=>eq(fixture().run('camera','kjør inn',{index:99}).status,'clarify'));
 test('unsupported department',()=>eq(fixture().run('sound','demp musikken').status,'clarify'));
 test('normalizer mismatch blocks write',()=>{const f=fixture(s=>({...copy(s),title:'changed'})),p=f.run('camera','kjør inn');throws(()=>f.p.apply(p.id),'Forslaget endrer verdier utenfor scenemodellen.');eq(f.writes(),0);});
 test('tampered preview ignored',()=>{const f=fixture(),p=f.run('camera','kjør inn');p.changes[0].after='manual';f.p.apply(p.id);eq(f.get().lines[0].cameraSetup.mode,'push');});
 test('no change',()=>eq(fixture().run('camera','følg motivet').status,'no-change'));
 return out;
}
for(const c of checks(createDirectorAiPilot,{director:createDirectorAssistant,camera:createCameraAssistant,lighting:createLightingAssistant,team:{createFilmTeam,creativePlan}}))test(c.name,()=>assert.ok(c.pass,c.error));
