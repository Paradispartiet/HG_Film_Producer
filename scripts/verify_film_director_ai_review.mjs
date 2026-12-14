import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createStudioReview,createFilmMentor,createFilmAnalysis} from '../public/filmwork-director-ai-review.mjs';
const {catalog}=JSON.parse(readFileSync(new URL('../public/filmwork-ai-mentor-catalog.json',import.meta.url),'utf8'));
function checks(factory,mentorFactory,analysisFactory,catalog){
 const out=[],test=(name,fn)=>{try{fn();out.push({name,pass:true});}catch(e){out.push({name,pass:false,error:String(e)});}};
 const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error('unexpected '+JSON.stringify(a));};
 const copy=x=>JSON.parse(JSON.stringify(x));
 const l={role:'A',text:'Hei',duration:4,camera:'A',motion:'hold',gestureA:'none',gestureB:'none',cameraSetup:{lens:50,mode:'follow',distance:1.4,exposure:0,keyPower:.75,fillPower:.55,bounce:0,softness:1}};
 function fixture(){const scene={title:'Møtet',lines:[copy(l),copy(l),copy(l)]};return {scene,api:factory({getScene:()=>scene,copy,catalog,mentorFactory,analysisFactory})};}
 for(const [text,id] of [['scenen mangler spenning','mentor_lesson_suspense_audience_information'],['midten av filmen går for sakte','mentor_lesson_montage_compress_progress'],['bildet virker kunstig','mentor_lesson_natural_light_schedule']])test(text,()=>{const r=fixture().api.advise(text);eq(r.lessons[0].lessonId,id);eq(r.readOnly,true);});
 test('historical reference from actual catalog',()=>{const r=fixture().api.advise('midten av filmen går for sakte');eq(r.lessons[0].filmExample.year,1925);eq(r.lessons[0].attribution.kind,'catalog-mentor-not-direct-quotation');});
 test('unknown question not invented',()=>eq(fixture().api.advise('oppfinn et sitat').status,'clarify'));
 test('three scene areas only',()=>{const r=fixture().api.analyze();eq(r.summary.reviewed,3);eq(r.coverage.script,'restricted');eq(r.coverage.editing,'restricted');eq(r.coverage.sound,'restricted');eq(r.coverage.post,'restricted');});
 test('camera repetition creative not error',()=>{const r=fixture().api.analyze();eq(r.findings.find(f=>f.code==='repeated-framing').kind,'creative');eq(r.summary.technical,0);});
 test('actual invalid lens technical',()=>{const f=fixture();f.scene.lines[0].cameraSetup.lens=100;eq(f.api.analyze().findings.find(x=>x.code==='invalid-camera').kind,'technical');});
 test('analysis reads latest scene',()=>{const f=fixture(),r=f.api.analyze();f.scene.lines[1].cameraSetup.exposure=.8;const n=f.api.analyze();eq(n.revision,r.revision+1);eq(n.findings.find(x=>x.code==='exposure-jump').kind,'creative');});
 test('scene untouched by both features',()=>{const f=fixture(),before=copy(f.scene);f.api.analyze();f.api.advise('scenen mangler spenning');eq(f.scene,before);});
 test('all mentor lessons routed by actual tags',()=>{const r=mentorFactory({catalog,copy,authorize:()=>true});for(const l of catalog.lessons)if(!r.advise({actor:'a',project:'p',problemTags:l.problemTags,limit:5}).lessons.some(x=>x.lessonId===l.id))throw Error(l.id);});
 return out;
}
for(const c of checks(createStudioReview,createFilmMentor,createFilmAnalysis,catalog)){assert.ok(c.pass,c.name+': '+c.error);console.log('PASS '+c.name);}

// Ensure the bundled teaching catalog cannot silently drift from the source files.
for(const [key,name] of Object.entries({lessons:'mentor_lessons',mentors:'mentors',knowledge:'knowledge_entries',techniques:'techniques',films:'films'})){
 assert.deepEqual(catalog[key],JSON.parse(readFileSync(new URL('../data/film/'+name+'.json',import.meta.url),'utf8')), 'Stale mentor catalog: '+name);
 console.log('PASS catalog matches source '+name);
}

import {reviewDirectorShotFacing} from '../public/filmwork-director-shot-review.mjs';
import {sampleScene} from '../public/filmwork-director-sample.mjs';
for (const id of [1,2]) {
 const scene=sampleScene(id),before=JSON.stringify(scene);
 const opts={getScene:()=>scene,copy:structuredClone,catalog,mentorFactory:createFilmMentor,analysisFactory:createFilmAnalysis};
 const baseline=createStudioReview(opts).analyze(),r=createStudioReview({...opts,reviewShots:reviewDirectorShotFacing}).analyze();
 assert.equal(r.summary.creative,baseline.summary.creative+1);
 assert.equal(r.summary.technical,baseline.summary.technical);
 assert.equal(r.findings.filter(x=>x.code==='rear-speaking-closeup').length,1);
 assert.equal(JSON.stringify(scene),before);
 console.log('PASS integrated geometry review for sample '+id);
}
