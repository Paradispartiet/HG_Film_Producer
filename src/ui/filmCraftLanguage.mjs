 // Maps language to existing Studio Career choices; never applies or locks a production.
export function resolveCraftInstruction({mode,text,scriptIds=[],postOptions={}}){
 if(typeof text!=='string'||text.length>250)return {status:'clarify'};
 const t=text.normalize('NFC').trim().toLocaleLowerCase('nb-NO').replace(/\s+/gu,' ').replace(/[.!?]$/u,'');
 const script={
  'gi karakterene mer dybde':'character_depth','styrk karakterutviklingen':'character_depth',
  'øk konflikten':'dramatic_stakes','gjør konflikten tydeligere':'dramatic_stakes',
  'øk tempoet':'scene_momentum','manuset går for sakte':'scene_momentum'
 };
 const post={
  'behold lange tagninger':['edit','edit_preserve_long_takes'],'stram opp andre akt':['edit','edit_tighten_middle_act'],'bruk montasje':['edit','edit_montage_acceleration'],
  'gjør dialogen tydeligere':['sound','sound_dialogue_clarity'],'bruk stillhet for spenning':['sound','sound_silence_tension'],
  'bruk mindre filmmusikk':['music','music_minimal_score'],'bruk tilbakevendende musikalsk motiv':['music','music_recurring_motif'],
  'bruk naturlige farger':['color','color_naturalistic_grade'],'gi filmen et kaldere urbant uttrykk':['color','color_cold_urban_palette'],'bruk noir-kontrast':['color','color_high_contrast_noir']
 };
 if(mode==='script'&&Object.hasOwn(script,t)&&scriptIds.includes(script[t]))return {status:'proposal',kind:'script',id:script[t]};
 if(mode==='post'&&Object.hasOwn(post,t)){
  const [kind,id]=post[t],d=postOptions[kind+'Decisions']?.find(x=>x.id===id&&x.type===kind);
  if(d&&Number.isFinite(d.cost)&&d.cost>=0)return {status:'proposal',kind,id,title:d.title,description:d.description,cost:d.cost};
 }
 return {status:'clarify'};
}
