import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolveCraftInstruction} from '../src/ui/filmCraftLanguage.mjs';
const postOptions=Object.fromEntries(['edit','sound','music','color'].map(k=>[k+'Decisions',JSON.parse(readFileSync(new URL('../data/film/'+k+'_decisions.json',import.meta.url),'utf8'))]));
const scriptIds=JSON.parse(readFileSync(new URL('../src/core/applyScriptProducerNote.ts',import.meta.url),'utf8').match(/SCRIPT_PRODUCER_NOTE_IDS = (\[[^\]]+\])/)[1]);
function checks(resolve,scriptIds,postOptions){
 const out=[],test=(name,fn)=>{try{fn();out.push({name,pass:true});}catch(e){out.push({name,pass:false,error:String(e)});}};
 const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error('unexpected '+JSON.stringify(a));};
 for(const [text,id] of [['gi karakterene mer dybde','character_depth'],['styrk karakterutviklingen','character_depth'],['øk konflikten','dramatic_stakes'],['gjør konflikten tydeligere','dramatic_stakes'],['øk tempoet','scene_momentum'],['manuset går for sakte','scene_momentum']])test(text,()=>eq(resolve({mode:'script',text,scriptIds}),{status:'proposal',kind:'script',id}));
 for(const [text,kind,id] of [['behold lange tagninger','edit','edit_preserve_long_takes'],['stram opp andre akt','edit','edit_tighten_middle_act'],['bruk montasje','edit','edit_montage_acceleration'],['gjør dialogen tydeligere','sound','sound_dialogue_clarity'],['bruk stillhet for spenning','sound','sound_silence_tension'],['bruk mindre filmmusikk','music','music_minimal_score'],['bruk tilbakevendende musikalsk motiv','music','music_recurring_motif'],['bruk naturlige farger','color','color_naturalistic_grade'],['gi filmen et kaldere urbant uttrykk','color','color_cold_urban_palette'],['bruk noir-kontrast','color','color_high_contrast_noir']])test(text,()=>{const d=postOptions[kind+'Decisions'].find(x=>x.id===id);eq(resolve({mode:'post',text,postOptions}),{status:'proposal',kind,id,title:d.title,description:d.description,cost:d.cost});});
 test('unknown command rejected',()=>eq(resolve({mode:'post',text:'låse filmen',postOptions}).status,'clarify'));
 test('compound command rejected',()=>eq(resolve({mode:'post',text:'bruk montasje og lås filmen',postOptions}).status,'clarify'));
 test('negation rejected',()=>eq(resolve({mode:'script',text:'ikke øk tempoet',scriptIds}).status,'clarify'));
 test('missing option rejected',()=>eq(resolve({mode:'post',text:'bruk montasje',postOptions:{}}).status,'clarify'));
 test('wrong stage rejected',()=>eq(resolve({mode:'script',text:'bruk montasje',scriptIds}).status,'clarify'));
 test('normalization',()=>eq(resolve({mode:'script',text:'  ØK   TEMPOET! ',scriptIds}).id,'scene_momentum'));
 test('invalid price rejected',()=>eq(resolve({mode:'post',text:'bruk montasje',postOptions:{editDecisions:[{id:'edit_montage_acceleration',type:'edit',cost:-1}]}}).status,'clarify'));
 test('source unchanged',()=>{const before=JSON.stringify(postOptions);resolve({mode:'post',text:'bruk montasje',postOptions});eq(JSON.stringify(postOptions),before);});
 return out;
}
for(const c of checks(resolveCraftInstruction,scriptIds,postOptions)){assert.ok(c.pass,c.name+': '+c.error);console.log('PASS '+c.name);}
