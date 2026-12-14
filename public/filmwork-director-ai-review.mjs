// AHA-AI film-mentor blob 8be8ead6a553d18d6093213f2ba40383020063c4
// Host injects FilmWork catalogs. No historical verification, fabricated quotations or auto-application.
export function createFilmMentor({catalog,authorize,copy}){
 if(typeof authorize!=='function'||typeof copy!=='function')throw Error('missing dependencies');
 const tables={lessons:'mentor_lessons.json',mentors:'mentors.json',knowledge:'knowledge_entries.json',techniques:'techniques.json',films:'films.json'};
 const data={};
 for(const [key,file] of Object.entries(tables)){
  if(!Array.isArray(catalog?.[key]))throw Error('missing catalog '+key);
  const rows=copy(catalog[key]);const map=new Map();
  for(const row of rows){if(typeof row?.id!=='string'||!row.id||map.has(row.id))throw Error('invalid catalog '+key);map.set(row.id,row);}
  data[key]=map;
 }
 const aliases={
 'scenen mangler spenning':'scene_lacks_tension','spenningen forsvinner når jeg klipper':'cutting_breaks_intensity','midten av filmen går for sakte':'middle_feels_slow','jeg må vise at tiden går':'time_must_pass','karakteren virker flat':'character_feels_flat','følelsene kommer ikke frem':'emotion_is_hidden','bildet virker kunstig':'image_feels_artificial','for mye forklaring':'exposition_is_heavy','voiceover gjentar bildet':'voiceover_feels_redundant','scenen føles for liten':'scene_feels_small','stedet virker generisk':'location_feels_generic','kulissene virker usammenhengende':'sets_feel_inconsistent','filmmusikken virker generisk':'score_feels_generic','musikken overdriver følelsene':'emotion_is_overstated','traileren mangler et tydelig anslag':'trailer_has_no_hook','produksjonen er for omfattende':'production_scope_is_unfocused'};
 const labels={directing:'Regi',editing:'Klipp',acting:'Skuespillerkunst',cinematography:'Foto',screenwriting:'Manus',sound:'Lyd',locations:'Location',producing:'Produksjon',marketing:'Lansering',production_design:'Scenografi',music:'Filmmusikk'};
 function ref(key,id){return {file:'data/film/'+tables[key],id,repository:'Paradispartiet/HG_Film_Producer'};}
 function guard(actor,project){if(typeof actor!=='string'||!actor||typeof project!=='string'||!project||authorize(actor,'film:mentor:read',{world:'film',project})!==true)throw Error('forbidden');}
 function lessonView(l){
  const mentor=data.mentors.get(l.mentorId),tech=data.techniques.get(l.techniqueId),knowledge=data.knowledge.get(l.knowledgeEntryId),film=data.films.get(knowledge?.relatedHistoricalFilmId);
  return {lessonId:l.id,title:l.title,area:labels[l.focusArea]||l.focusArea,advice:l.advice,principle:l.examplePrinciple,experiment:l.suggestedAction,attribution:mentor?{name:mentor.name,kind:'catalog-mentor-not-direct-quotation',reference:ref('mentors',mentor.id)}:null,technique:tech?{name:tech.name,summary:tech.summary,reference:ref('techniques',tech.id)}:null,knowledge:knowledge?{title:knowledge.title,explanation:knowledge.explanation,reference:ref('knowledge',knowledge.id)}:null,filmExample:film?{title:film.title,year:film.year,director:film.director,reference:ref('films',film.id),evidenceStatus:'mapped'}:null,evidenceStatus:'mapped',reference:ref('lessons',l.id),unresolvedReferences:[['mentors',l.mentorId,mentor],['techniques',l.techniqueId,tech],['knowledge',l.knowledgeEntryId,knowledge],['films',knowledge?.relatedHistoricalFilmId,film]].filter(([,id,row])=>id!=null&&!row).map(([key,id])=>ref(key,id)),reflection:'Sammenlign forslaget med originalen. Hvilken virkning passer best til din hensikt?'};
 }
 function advise({actor,project,text,problemTags,limit=3}){
  guard(actor,project);
  if(!Number.isInteger(limit)||limit<1||limit>5)throw Error('invalid limit');
  if(text!==undefined&&(typeof text!=='string'||text.length>250))return {status:'clarify',readOnly:true,lessons:[]};
  if(problemTags!==undefined&&(!Array.isArray(problemTags)||problemTags.length>8||problemTags.some(t=>typeof t!=='string'||t.length>100)))throw Error('invalid tags');
  const normalized=typeof text==='string'?text.normalize('NFC').toLocaleLowerCase('nb-NO').trim().replace(/\s+/gu,' ').replace(/[.!?]$/u,''):'';
  const tag=Object.hasOwn(aliases,normalized)?aliases[normalized]:null;
  const tags=new Set([...(problemTags||[]),...(tag?[tag]:[])]);
  if(!tags.size)return {status:'clarify',readOnly:true,lessons:[]};
  const ranked=[...data.lessons.values()].map((l,index)=>({l,index,count:[...new Set(l.problemTags||[])].filter(t=>tags.has(t)).length})).filter(x=>x.count).sort((a,b)=>b.count-a.count||a.index-b.index);
  return {status:ranked.length?'ok':'no-match',readOnly:true,lessons:ranked.slice(0,limit).map(x=>lessonView(x.l)),note:'Faglige forslag fra FilmWork-katalogen, ikke direkte sitater, dokumenterte filmhistoriske påstander eller automatiske endringer.'};
 }
 function technique({actor,project,id}){
  guard(actor,project);const t=data.techniques.get(id);
  if(!t)return {status:'no-match',readOnly:true};
  const k=data.knowledge.get(t.knowledgeEntryId),film=data.films.get(k?.relatedHistoricalFilmId);
  return {status:'ok',readOnly:true,evidenceStatus:'mapped',name:t.name,summary:t.summary,problem:t.solves,reference:ref('techniques',id),knowledge:k?{title:k.title,explanation:k.explanation,reference:ref('knowledge',k.id)}:null,filmExample:film?{title:film.title,year:film.year,reference:ref('films',film.id),evidenceStatus:'mapped'}:null};
 }
 return {advise,technique};
}

// AHA-AI film-analysis blob 386ca8b7b725eb760d53de1ddc7b0fb677ae4c50
// Metadata-only project analysis; host must supply authorized project snapshots and genuine script review.
export function createFilmAnalysis({read,authorize,copy,scriptReview}){
 if([read,authorize,copy,scriptReview].some(f=>typeof f!=='function'))throw Error('missing analysis dependencies');
 const areas=['script','director','camera','lighting','editing','sound','post'];
 const between=(v,lo,hi)=>typeof v==='number'&&Number.isFinite(v)&&v>=lo&&v<=hi;
 const isId=v=>typeof v==='string'&&v.length>0;
 function analyze({actor,project,revision}){
  if(!isId(actor)||!isId(project)||!Number.isSafeInteger(revision)||revision<0)throw Error('invalid context');
  const context={world:'film',project};
  if(authorize(actor,'film:workspace',context)!==true||authorize(actor,'film:analysis:read',context)!==true)throw Error('forbidden');
  const s=copy(read(context));if(s?.revision!==revision||!s.state)throw Error('stale context');
  const state=s.state,findings=[],coverage={};
  function add(area,code,kind,message,evidence,question,command){
   findings.push({area,code,kind,message,evidence:copy(evidence),...(question?{question}:{}),...(command?{suggestedInstruction:command}:{})});
  }
  function area(key,available,fn){
   if(authorize(actor,'film:analysis:'+key,context)!==true){coverage[key]='restricted';return;}
   if(!available){coverage[key]='missing';return;}
   coverage[key]='reviewed';
   try{fn();}catch(e){coverage[key]='incomplete';add(key,'incomplete-data','missing','Kontrollen kunne ikke fullføres med tilgjengelige data.',{});}
  }
  const lines=Array.isArray(state.scene?.lines)?state.scene.lines:null;
  area('script',!!state.script&&Array.isArray(state.scenes),()=>{
   const review=scriptReview(copy(state));if(review?.readOnly!==true||!Array.isArray(review.questions))throw Error('invalid script review');
   for(const q of review.questions)for(const question of q.questions||[])add('script','dramaturgy-question','creative','Dramaturgisk refleksjon',{sceneId:q.sceneId,title:q.title,purpose:q.purpose},question);
  });
  area('director',!!lines,()=>{
   if(!lines.length){add('director','no-shots','missing','Ingen klipp registrert.',{});return;}
   for(const [i,l] of lines.entries()){
    if(!['A','B'].includes(l.role))add('director','unknown-role','technical','Ugyldig skuespillerrolle.',{index:i,role:l.role});
    if(!between(l.duration,2,10))add('director','shot-duration','technical','Klippvarigheten er utenfor filmmotorens intervall.',{index:i,duration:l.duration});
    if(['walk','run','wave'].includes(l.motion)&&[l.gestureA,l.gestureB].some(g=>g&&g!=='none'))add('director','gesture-motion','creative','Samtidig bevegelse og gest kan begrense armgesten.',{index:i,motion:l.motion,gestureA:l.gestureA,gestureB:l.gestureB},'Kontroller kroppsspråket i avspilling.');
   }
  });
  area('camera',!!lines,()=>{
   for(const [i,l] of lines.entries()){
    const c=l.cameraSetup;
    if(!c){add('camera','missing-setup','missing','Kamerainnstillinger mangler.',{index:i});continue;}
    if(!['wide','A','B'].includes(l.camera)||![24,28,35,50,70,85].includes(c.lens)||!between(c.distance,.8,5.5)||!['follow','locked','pan','push','pull','truck','arc','manual'].includes(c.mode))add('camera','invalid-camera','technical','Kameraet har en verdi utenfor gjeldende kamerakontrakt.',{index:i,camera:l.camera,lens:c.lens,distance:c.distance,mode:c.mode});
   }
   if(lines.length>=3&&lines.every(l=>l.camera===lines[0].camera&&l.cameraSetup?.lens===lines[0].cameraSetup?.lens)&&lines[0].cameraSetup)add('camera','repeated-framing','creative','Samme motivvalg og objektiv gjennom minst tre klipp.',{count:lines.length,camera:lines[0].camera,lens:lines[0].cameraSetup.lens},'Er kontinuiteten tilsiktet, eller vil et reaksjonsbilde tilføre noe?');
  });
  area('lighting',!!lines,()=>{
   for(const [i,l] of lines.entries()){
    const c=l.cameraSetup;if(!c){add('lighting','missing-light','missing','Lysinnstillinger mangler.',{index:i});continue;}
    for(const [k,lo,hi] of [['exposure',-1,1],['keyPower',.1,1],['fillPower',0,1],['bounce',0,1],['softness',0,1]])if(!between(c[k],lo,hi))add('lighting','invalid-light','technical','Lysverdi utenfor motorens intervall.',{index:i,field:k,value:c[k]});
    const p=lines[i-1]?.cameraSetup;
    if(p&&between(p.exposure,-1,1)&&between(c.exposure,-1,1)&&Math.abs(c.exposure-p.exposure)>=.75)add('lighting','exposure-jump','creative','Stor endring i registrert eksponering mellom klipp.',{from:i-1,to:i,before:p.exposure,after:c.exposure},'Er lysskiftet motivert av fortellingen?');
   }
  });
  area('editing',Array.isArray(state.clips),()=>{
   const clips=state.clips;if(!clips.length){add('editing','empty-timeline','missing','Tidslinjen har ingen klipp.',{});return;}
   const seen=new Set();let total=0,valid=true;
   if(clips.length>6)add('editing','clip-limit','technical','Tidslinjen overstiger pilotens seks klipp.',{count:clips.length});
   for(const c of clips){
    if(!isId(c.id)||seen.has(c.id)||!isId(c.source)||!between(c.start,0,480)||!between(c.end,0,480)||c.end-c.start<.5){valid=false;add('editing','invalid-clip','technical','Ugyldig klipp eller duplisert klipp-ID.',{id:c.id,start:c.start,end:c.end});}else total+=c.end-c.start;
    seen.add(c.id);
    const sources=Array.isArray(state.sources)?state.sources.filter(x=>x.id===c.source):[];
    if(sources.length!==1||!between(sources[0].duration,.5,480))add('editing','source-unverified','missing','Kildevarigheten er ikke bekreftet.',{id:c.id,source:c.source});
    else if(c.end>sources[0].duration)add('editing','source-overrun','technical','Klippet går forbi kildeopptakets slutt.',{id:c.id,end:c.end,sourceDuration:sources[0].duration});
   }
   if(valid&&Number.isFinite(state.duration)&&Math.abs(state.duration-total)>1e-6)add('editing','duration-mismatch','technical','Registrert filmvarighet avviker fra tidslinjen.',{registered:state.duration,calculated:total});
   if(!state.timing||state.timing.status!=='verified-clear'||state.timing.recordedDialogue!==false||state.timing.externalAudio!==false||state.timing.absoluteCues!==false)add('editing','timing-review','missing','Lydsynkronisering må kontrolleres før automatisk trimming.',{timingStatus:state.timing?.status??null});
   if(valid&&clips.length>=3&&clips.every(c=>Math.abs((c.end-c.start)-(clips[0].end-clips[0].start))<1e-6))add('editing','equal-length','creative','Alle klipp har samme registrerte varighet.',{count:clips.length,seconds:clips[0].end-clips[0].start},'Passer den jevne rytmen til filmens hensikt?');
  });
  area('sound',!!state.mix,()=>{
   const m=state.mix;let active=0;
   for(const k of ['room','pulse','effect']){
    const t=m[k];if(!t||!between(t.level,0,1)||typeof t.mute!=='boolean'){add('sound','invalid-track','technical','Ugyldige miksinnstillinger.',{track:k});continue;}
    if(!t.mute&&t.level>0)active++;
   }
   if(!between(m.master,0,1))add('sound','invalid-master','technical','Ugyldig hovednivå.',{master:m.master});
   else if(m.master===0)add('sound','silent-master','creative','Hovednivået er null.',{master:m.master},'Er stillheten i bakgrunnsmiksen tilsiktet?');
   if(m.effect?.mute===false&&Number.isFinite(state.duration)&&(!between(m.cue,0,480)||m.cue>=state.duration))add('sound','cue-outside','technical','Aktiv effekt er plassert utenfor filmens tidslinje.',{cue:m.cue,duration:state.duration});
   if(active>=2&&['A','B'].some(k=>state.recordings?.[k]?.available===true))add('sound','dialogue-balance','creative','Flere bakgrunnsspor er aktive samtidig med tilgjengelig dialogopptak.',{activeBackgroundTracks:active},'Kontroller taletydelighet ved lytting; innstillingsverdier alene måler ikke lydstyrke.','gi dialogen mer plass');
  });
  area('post',!!state.plan,()=>{
   if(state.plan.projectId!==project)add('post','project-mismatch','technical','Postproduksjonsplanen tilhører et annet prosjekt.',{});
   else if(state.plan.status==='locked')add('post','locked-plan','observation','Postproduksjonsplanen er låst.',{status:'locked'});
  });
  return {project,revision,readOnly:true,coverage,findings,summary:{technical:findings.filter(x=>x.kind==='technical').length,creative:findings.filter(x=>x.kind==='creative').length,missing:findings.filter(x=>x.kind==='missing').length,reviewed:areas.filter(k=>coverage[k]==='reviewed').length},limitations:['Kun registrerte prosjektdata, ikke bilde- eller lydanalyse.','Kreative spørsmål er ikke kvalitetsdommer.','Ingen endringer, automatisk scoring eller forslag utføres.']};
 }
 return {analyze};
}

export function createStudioReview({getScene,copy,catalog,mentorFactory,analysisFactory,reviewShots=()=>[]}){
 const actor='local-director',project='current-scene',context={actor,project};
 const allow=(a,k,c)=>a===actor&&c.world==='film'&&c.project===project&&['film:mentor:read','film:workspace','film:analysis:read','film:analysis:director','film:analysis:camera','film:analysis:lighting'].includes(k);
 const mentor=mentorFactory({catalog,authorize:allow,copy});
 let rev=0;
 function analyze(){
  const state={scene:copy(getScene())},revision=++rev;
  const analysis=analysisFactory({read:()=>({state,revision}),authorize:allow,copy,scriptReview:()=>{throw Error('script unavailable');}});
  const report=analysis.analyze({...context,revision});
  const shotFindings=reviewShots(state.scene);
  return {...report,findings:[...report.findings,...shotFindings],summary:{...report.summary,creative:report.summary.creative+shotFindings.filter(f=>f.kind==='creative').length},scope:'current-scene',sceneTitle:state.scene.title};
 }
 function advise(text){return mentor.advise({...context,text});}
 return {analyze,advise};
}
export function mountStudioReview({host,getScene,copy,loadCatalog,createReview}){
 const el=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n;};
 const section=el('section');section.className='muted';section.append(el('h2','Filmmentor og sceneanalyse'));
 const note=el('p','Faglige råd og kontroll av registrerte sceneinnstillinger. Ingen automatiske endringer.');section.append(note);
 const input=el('select');input.setAttribute('aria-label','Kreativt problem');
 for(const t of ['Scenen mangler spenning','Spenningen forsvinner når jeg klipper','Midten av filmen går for sakte','Jeg må vise at tiden går','Karakteren virker flat','Følelsene kommer ikke frem','Bildet virker kunstig','For mye forklaring','Voiceover gjentar bildet','Scenen føles for liten','Stedet virker generisk','Kulissene virker usammenhengende','Filmmusikken virker generisk','Musikken overdriver følelsene','Traileren mangler et tydelig anslag','Produksjonen er for omfattende']){const o=el('option',t);o.value=t;input.append(o);}
 input.style.width='100%';
 const results=el('div');results.setAttribute('aria-live','polite');let review=null,busy=false;
 const button=(text,fn)=>{const b=el('button',text);b.type='button';b.addEventListener('click',fn);return b;};
 async function run(fn){if(busy)return;busy=true;mentorButton.disabled=true;analysisButton.disabled=true;results.replaceChildren(el('p','Henter fagdata …'));try{if(!review)review=createReview({getScene,copy,catalog:await loadCatalog()});results.replaceChildren();fn(review);}catch(e){results.replaceChildren(el('p','Kunne ikke hente fagdata: '+e.message));}finally{busy=false;mentorButton.disabled=false;analysisButton.disabled=false;}}
 const mentorButton=button('Få faglig råd',()=>run(r=>{
  const report=r.advise(input.value);
  if(report.status!=='ok'){results.append(el('p','Ingen treff i mentorkatalogen.'));return;}
  for(const l of report.lessons){
   results.append(el('h3',l.title),el('p',l.area+' · Fagkatalog (engelsk)'));
   for(const v of [l.advice,l.principle,l.experiment])if(v)results.append(el('p',v));
   if(l.filmExample)results.append(el('p','Filmreferanse: '+l.filmExample.title+' ('+l.filmExample.year+')'));
   if(l.attribution)results.append(el('p','Mentortilknytning: '+l.attribution.name+' – ikke et direkte sitat.'));
   const link=el('a','Katalogkilde · '+l.lessonId);link.href='https://github.com/Paradispartiet/HG_Film_Producer/blob/e8ce0e1f62c323c10bba3ce0f1a7b63586bbce00/data/film/mentor_lessons.json';link.target='_blank';link.rel='noopener noreferrer';results.append(link,el('p',l.reflection));
  }
 }));
 const analysisButton=button('Analyser scenen',()=>run(r=>{
  const report=r.analyze();results.append(el('h3','Sceneanalyse: '+report.sceneTitle),el('p',report.summary.reviewed+' av 3 tilgjengelige fagområder kontrollert. '+report.summary.technical+' tekniske avvik · '+report.summary.creative+' kreative spørsmål.'));
  results.append(el('p','Manusmodell, klippetidslinje, lyd og postproduksjon inngår ikke i denne sceneanalysen.'));
  if(!report.findings.length)results.append(el('p','Ingen funn i de tilgjengelige kontrollene. Det er ikke en vurdering av filmens kvalitet.'));
  for(const f of report.findings){const tag={technical:'Teknisk avvik',creative:'Kreativt spørsmål',missing:'Manglende data',observation:'Observasjon'}[f.kind]||f.kind;results.append(el('p',tag+': '+f.message),...(f.question?[el('p',f.question)]:[]));}
  results.append(el('p','Øyeblikksbilde av innstillinger, ikke analyse av bilde eller lyd. Kjør på nytt etter endringer.'));
 }));
 section.append(input,mentorButton,analysisButton,results);host.append(section);
}
