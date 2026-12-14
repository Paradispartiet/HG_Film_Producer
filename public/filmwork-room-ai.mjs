// AHA-AI film-editing.mjs blob 82fa6e68f77433d60c98412ad4e54b269ae3b17b
// FilmWork PR 1103 editing contract. Host must supply verified timing metadata and actual validator. No rendering or live integration.
export function createEditingAssistant({validate,copy}){
 if(typeof validate!=='function'||typeof copy!=='function')throw Error('missing editing dependencies');
 function read(state){
  if(!Array.isArray(state?.clips)||!state.clips.length||state.clips.length>6||!Array.isArray(state.takes)||!Array.isArray(state.sources))throw Error('invalid timeline');
  if(state.timing?.status!=='verified-clear'||state.timing.recordedDialogue!==false||state.timing.externalAudio!==false||state.timing.absoluteCues!==false)throw Error('timing review required');
  const clips=validate(copy(state.clips),copy(state.takes));
  if(!Array.isArray(clips)||clips.length!==state.clips.length)throw Error('invalid validation result');
  for(let i=0;i<clips.length;i++){const c=clips[i],o=state.clips[i];if(!c||c.id!==o.id||c.source!==o.source||c.start!==o.start||c.end!==o.end)throw Error('validator changed timeline');}
  return clips;
 }
 function sourceInfo(state,id){
  const matches=state.sources.filter(s=>s.id===id);
  if(matches.length!==1)throw Error('unknown source');
  const s=matches[0];
  if(!Number.isFinite(s.duration)||s.duration<.5||s.dialogueStatus!=='verified'||!Array.isArray(s.dialogueIntervals))throw Error('source timing unknown');
  for(const i of s.dialogueIntervals)if(!Number.isFinite(i.start)||!Number.isFinite(i.end)||i.start<0||i.end<=i.start||i.end>s.duration)throw Error('invalid dialogue interval');
  return s;
 }
 const intersects=(a,b,i)=>Math.max(a,i.start)<Math.min(b,i.end);
 function edit(state,args){
  const clips=read(state),i=clips.findIndex(c=>c.id===args?.clipId);
  if(i<0)throw Error('unknown clip');
  const current=clips[i],s=sourceInfo(state,current.source);
  let next=copy(clips);
  if(args.operation==='trim'){
   if(!['start','end'].includes(args.edge)||!Number.isFinite(args.delta)||args.delta===0||!Number.isInteger(args.delta*2))throw Error('invalid trim');
   const boundary=current[args.edge]+args.delta;
   const c={...current,[args.edge]:boundary};
   if(c.start<0||c.end>s.duration||c.end-c.start<.5||!Number.isInteger(c.start*2)||!Number.isInteger(c.end*2))throw Error('trim outside source');
   if(s.dialogueIntervals.some(d=>intersects(Math.min(current[args.edge],boundary),Math.max(current[args.edge],boundary),d)))throw Error('dialogue review required');
   next[i]=c;
  }else if(args.operation==='move'){
   if(![-1,1].includes(args.delta)||i+args.delta<0||i+args.delta>=clips.length)throw Error('invalid move');
   const other=clips[i+args.delta],o=sourceInfo(state,other.source);
   if(s.dialogueIntervals.some(d=>intersects(current.start,current.end,d))||o.dialogueIntervals.some(d=>intersects(other.start,other.end,d)))throw Error('dialogue review required');
   [next[i],next[i+args.delta]]=[next[i+args.delta],next[i]];
  }else throw Error('unsupported editing operation');
  const checked=validate(copy(next),copy(state.takes));
  if(!Array.isArray(checked)||checked.length!==next.length||checked.some((c,j)=>['id','source','start','end'].some(k=>c[k]!==next[j][k])))throw Error('validator changed timeline');
  return next;
 }
 function preview({state,args,revision}){
  if(!Number.isSafeInteger(revision)||revision<0)return {status:'clarify',message:'Oppdater prosjektet først.'};
  try{const after=edit(state,args);return {status:'proposal',action:'editing-timeline',args:copy(args),expectedRevision:revision,before:copy(state.clips),after,durationBefore:state.clips.reduce((s,c)=>s+c.end-c.start,0),durationAfter:after.reduce((s,c)=>s+c.end-c.start,0),caveat:'Forhåndsvis klipperytme og kontinuitet. Ingen lyd- eller kildefiler endres.'};}
  catch(e){return {status:'clarify',message:e.message};}
 }
 function propose({state,clipId,text,revision}){
  if(typeof text!=='string'||text.length>250)return {status:'clarify'};
  const t=text.normalize('NFC').toLocaleLowerCase('nb-NO').trim().replace(/\s+/gu,' ').replace(/[.!]$/u,'');
  const commands={'gjør klippet kortere':{operation:'trim',edge:'end',delta:-.5},'gjør klippet lengre':{operation:'trim',edge:'end',delta:.5},'trim starten':{operation:'trim',edge:'start',delta:.5},'forleng starten':{operation:'trim',edge:'start',delta:-.5},'flytt klippet frem':{operation:'move',delta:-1},'flytt klippet tilbake':{operation:'move',delta:1}};
  let action=Object.hasOwn(commands,t)?commands[t]:null;
  const m=t.match(/^(forkort|forleng) klippet med (\d+(?:[,.]\d+)?) sekunder?$/u);
  if(m){const n=Number(m[2].replace(',','.'));action={operation:'trim',edge:'end',delta:(m[1]==='forkort'?-1:1)*n};}
  return action?preview({state,args:{clipId,...action},revision}):{status:'clarify',message:'Velg én konkret klippeendring.'};
 }
 function apply(state,args){
  const clips=edit(state,args);
  return {state:{...copy(state),clips},explanation:'Klippetidslinjen endret. Kildeopptak og replikktekst bevart. Avspilling og lydsynk må kontrolleres.'};
 }
 return {propose,preview,actions:{'film:editing-timeline':apply}};
}

// AHA-AI film-sound.mjs blob b05ed457552df5b78865c84f64a490a824da16ed
// FilmWork PR 1103 sound contracts. recordings is metadata only, not AudioBuffers. Host owns playback, persistence, authorization and revision validation.
export function createSoundAssistant({tracks,gains,copy}){
 if(!Array.isArray(tracks)||typeof gains!=='function'||typeof copy!=='function')throw Error('missing sound dependencies');
 const ids=new Set(tracks), names={room:'romlyd',pulse:'musikalsk puls',effect:'lydeffekt'};
 const aliases={'romlyden':'room','atmosfæren':'room','pulsen':'pulse','musikken':'pulse','lydeffekten':'effect','hovedvolumet':'master','dialog a':'A','dialog b':'B'};
 const isLevel=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=1;
 const has=(o,k)=>Object.hasOwn(o,k);
 const round=v=>Math.round(v*1000)/1000;
 function inspect(state){
  if(!state?.mix||!isLevel(state.mix.master)||!Number.isFinite(state.mix.cue)||state.mix.cue<0||state.mix.cue>480)throw Error('invalid mix');
  for(const k of ids){const t=state.mix[k];if(!t||!isLevel(t.level)||typeof t.mute!=='boolean')throw Error('invalid track');}
 }
 function current(state,edit){
  if(!edit||typeof edit!=='object')throw Error('invalid edit');
  const {target,field,value}=edit;
  if(ids.has(target)){
   if(field==='level'&&!isLevel(value)||field==='mute'&&typeof value!=='boolean'||!['level','mute'].includes(field))throw Error('invalid track adjustment');
   return state.mix[target][field];
  }
  if(target==='master'){
   if(field!=='level'||!isLevel(value))throw Error('invalid master level');
   return state.mix.master;
  }
  if(target==='cue'){
   if(field!=='seconds'||typeof value!=='number'||!Number.isFinite(value)||value<0||value>480||!Number.isFinite(state.duration)||state.duration<=0||value>=state.duration)throw Error('cue outside timeline');
   return state.mix.cue;
  }
  if(target==='A'||target==='B'){
   const rec=state.recordings?.[target];
   if(!rec||rec.available!==true||!isLevel(rec.level)||typeof rec.mute!=='boolean')throw Error('recorded dialogue unavailable');
   if(field==='level'&&!isLevel(value)||field==='mute'&&typeof value!=='boolean'||!['level','mute'].includes(field))throw Error('invalid dialogue adjustment');
   return rec[field];
  }
  throw Error('unknown sound target');
 }
 function prepare(state,edits){
  inspect(state);
  if(!Array.isArray(edits)||!edits.length||edits.length>12)throw Error('invalid edits');
  const keys=new Set(),changes=[];
  for(const e of edits){
   const before=current(state,e),key=e.target+':'+e.field;
   if(keys.has(key))throw Error('duplicate sound adjustment');keys.add(key);
   if(before!==e.value)changes.push({target:e.target,field:e.field,before,after:e.value});
  }
  return changes;
 }
 function applyChanges(state,changes){
  const next={...state,mix:copy(state.mix),...(state.recordings?{recordings:copy(state.recordings)}:{})};
  for(const c of changes){
   if(c.target==='master')next.mix.master=c.after;
   else if(c.target==='cue')next.mix.cue=c.after;
   else if(ids.has(c.target))next.mix[c.target][c.field]=c.after;
   else next.recordings[c.target][c.field]=c.after;
  }
  return next;
 }
 function preview({state,edits,revision}){
  if(!Number.isSafeInteger(revision)||revision<0)return {status:'clarify',message:'Oppdater prosjektet først.'};
  try{
   const changes=prepare(state,edits);
   if(!changes.length)return {status:'no-change'};
   const next=applyChanges(state,changes);
   return {status:'proposal',action:'sound-mix',args:{edits:copy(edits)},expectedRevision:revision,changes,scope:'mix-metadata-only',busGainsBefore:gains(copy(state.mix)),busGainsAfter:gains(copy(next.mix)),caveat:'Busstyrke er ikke målt lydstyrke. Kontroller avspillingen. Musikken i denne piloten er en syntetisk puls; dialog gjelder bare tilgjengelige opptak.'};
  }catch(e){return {status:'clarify',message:e.message};}
 }
 function propose({state,text,revision}){
  if(typeof text!=='string'||text.length>250)return {status:'clarify'};
  const t=text.normalize('NFC').trim().toLocaleLowerCase('nb-NO').replace(/\s+/gu,' ').replace(/[.!]$/u,'');
  try{
   inspect(state);
   const edits=[];
   const level=t.match(/^sett (romlyden|atmosfæren|pulsen|musikken|lydeffekten|hovedvolumet|dialog a|dialog b) til (\d+(?:[,.]\d+)?) prosent$/u);
   const mute=t.match(/^(demp helt|slå på) (romlyden|atmosfæren|pulsen|musikken|lydeffekten|dialog a|dialog b)$/u);
   const relative=t.match(/^(demp|øk) (romlyden|atmosfæren|pulsen|musikken|lydeffekten|hovedvolumet|dialog a|dialog b)$/u);
   const cue=t.match(/^sett lydeffekten ved (\d+(?:[,.]\d+)?) sekunder?$/u);
   if(level)edits.push({target:aliases[level[1]],field:'level',value:Number(level[2].replace(',','.'))/100});
   else if(mute)edits.push({target:aliases[mute[2]],field:'mute',value:mute[1]==='demp helt'});
   else if(relative){
    const target=aliases[relative[2]],before=current(state,{target,field:'level',value:0});
    edits.push({target,field:'level',value:round(Math.max(0,Math.min(1,before+(relative[1]==='demp'?-.1:.1))))});
   }else if(cue)edits.push({target:'cue',field:'seconds',value:Number(cue[1].replace(',','.'))});
   else if(t==='gi dialogen mer plass'){
    if(!['A','B'].some(k=>state.recordings?.[k]?.available===true))throw Error('recorded dialogue unavailable');
    for(const k of ['room','pulse','effect'])if(ids.has(k)&&!state.mix[k].mute)edits.push({target:k,field:'level',value:round(Math.max(0,state.mix[k].level-.15))});
    if(!edits.length)return {status:'no-change'};
   }else return {status:'clarify',message:'Velg en konkret lydjustering. Stemmeopptak, EQ, komprimering og nye musikkspor støttes ikke av denne adapteren.'};
   return preview({state,edits,revision});
  }catch(e){return {status:'clarify',message:e.message};}
 }
 function apply(state,args){
  const changes=prepare(state,args?.edits);
  if(!changes.length)throw Error('no change');
  return {state:applyChanges(state,changes),explanation:changes.map(c=>`${names[c.target]||c.target} ${c.field}: ${c.before} → ${c.after}`).join('; ')+'. Lydfiler, klipp og leppesynkronisering er ikke redigert.'};
 }
 return {propose,preview,actions:{'film:sound-mix':apply}};
}

export function createRoomAi({mode,read,commit,editing,sound,checkDialogue,copy}){
 if(!['editing','sound'].includes(mode)||[read,commit,checkDialogue,copy].some(f=>typeof f!=='function'))throw Error('invalid dependencies');
 const adapter=mode==='editing'?editing:sound,key=mode==='editing'?'film:editing-timeline':'film:sound-mix';
 let revision=0,signature=null,pending=null,receipt=null,seq=0,busy=false;
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 function observe(){const s=copy(read()),sig=JSON.stringify(s);if(signature!==null&&signature!==sig)revision++;signature=sig;return {s,revision};}
 function allowed(s){
  if(s.blocked)throw Error('Prosjektet er skrivebeskyttet eller lagringen er utilgjengelig.');
  if(s.externalChange)throw Error('Prosjektet er endret i en annen fane. Last siden på nytt.');
 }
 async function guard(before,after){
  if(mode!=='editing')return;
  if(!before.state.clips.length||before.state.clips.some(c=>!['wide','reaction','detail'].includes(c.source)))throw Error('AI-klipping støtter foreløpig bare dialogfrie prøveopptak.');
  if(before.state.mix.effect.mute!==true)throw Error('Demp lydeffekten i lydstudioet før AI-klipping.');
  if(await checkDialogue(before.state.clips,after.clips)!==true)throw Error('Dialogbiblioteket må kontrolleres før klipping.');
 }
 async function task(fn){if(busy)throw Error('En AI-kontroll pågår allerede.');busy=true;try{return await fn();}finally{busy=false;}}
 async function propose(text){return task(async()=>{
  pending=null;const {s,revision:r}=observe();allowed(s);
  if(mode==='editing')await guard(s,s.state);
  if(observe().revision!==r)throw Error('Prosjektet er endret. Lag et nytt forslag.');
  const p=adapter.propose({state:copy(s.state),clipId:s.selected,text,revision:r});
  if(p.status!=='proposal')return p;
  if('film:'+p.action!==key||p.expectedRevision!==r)throw Error('invalid proposal');
  const result=adapter.actions[key](copy(s.state),copy(p.args));
  await guard(s,result.state);
  if(observe().revision!==r)throw Error('Prosjektet er endret. Lag et nytt forslag.');
  const id=String(++seq);pending={id,r,before:s,after:copy(result.state),expires:Date.now()+300000};
  return {status:'preview',id,changes:mode==='editing'?{before:p.before,after:p.after,durationBefore:p.durationBefore,durationAfter:p.durationAfter}:p.changes,explanation:result.explanation,caveat:mode==='sound'?'Hovednivå kan også påvirke dialog i kinoen. Dialogopptak redigeres ikke her.':'Kun prøveopptak uten registrert dialog.'};
 });}
 async function apply(id){return task(async()=>{
  const p=pending;if(!p||p.id!==id||p.expires<=Date.now())throw Error('Forslaget er utløpt eller avvist.');
  const {s,revision:r}=observe();allowed(s);if(r!==p.r)throw Error('Prosjektet er endret. Lag et nytt forslag.');
  await guard(s,p.after);
  if(observe().revision!==r)throw Error('Prosjektet er endret. Lag et nytt forslag.');
  if(commit(copy(p.after),copy(s))!==true)throw Error('Endringen kunne ikke lagres.');
  pending=null;const after=observe();receipt={id,r:after.revision,before:p.before,expires:Date.now()+300000};return {applied:true};
 });}
 async function undo(id){return task(async()=>{
  const p=receipt;if(!p||p.id!==id||p.expires<=Date.now())throw Error('Angrefristen er utløpt.');
  const {s,revision:r}=observe();allowed(s);if(r!==p.r)throw Error('Prosjektet er endret. Angre kan overskrive nyere arbeid.');
  await guard(s,p.before.state);
  if(observe().revision!==r)throw Error('Prosjektet er endret.');
  if(commit(copy(p.before.state),copy(s))!==true)throw Error('Originalen kunne ikke lagres.');
  receipt=null;observe();return {undone:true};
 });}
 function discard(id){if(pending?.id===id)pending=null;}
 return {observe,propose,apply,undo,discard};
}
export function mountRoomAi({host,mode,pilot}){
 const d=document,el=(tag,text)=>{const n=d.createElement(tag);if(text)n.textContent=text;return n;};
 const launch=el('button','AI');launch.type='button';launch.setAttribute('aria-label','FilmMaker AI');host.append(launch);
 const dialog=el('dialog');dialog.className='room-ai-dialog';dialog.setAttribute('aria-label',mode==='editing'?'Klippe AI':'Lyd AI');d.body.append(dialog);
 const title=el('h2',mode==='editing'?'Klippe AI':'Lyd AI'),help=el('p',mode==='editing'?'Velg et prøveklipp. AI-klipping krever dempet effektspor og kontroll av dialogbiblioteket.':'Juster romlyd, pulstone, lydeffekt eller hovednivå.');const label=el('label','Instruksjon');const input=el('textarea');input.rows=3;input.maxLength=250;label.append(input);
 const status=el('p');status.setAttribute('role','status');const changes=el('ul');let pending=null,receipt=null,running=false;
 const btn=(text,fn)=>{const b=el('button',text);b.type='button';b.onclick=fn;return b;};
 function clear(){if(pending)pilot.discard(pending);pending=null;changes.replaceChildren();apply.disabled=true;}
 async function run(fn){if(running)return;running=true;preview.disabled=true;apply.disabled=true;undo.disabled=true;close.disabled=true;input.disabled=true;try{await fn();}catch(e){clear();status.textContent=e.message;}finally{running=false;preview.disabled=false;apply.disabled=!pending;undo.disabled=!receipt;close.disabled=false;input.disabled=false;}}
 const preview=btn('Foreslå endring',()=>run(async()=>{clear();const p=await pilot.propose(input.value);if(p.status!=='preview'){status.textContent=p.message||'Prøv en konkret instruksjon.';return;}pending=p.id;if(mode==='editing'){changes.append(el('li','Varighet: '+p.changes.durationBefore+' → '+p.changes.durationAfter+' s'));for(const c of p.changes.after)changes.append(el('li',c.source+': '+c.start+'–'+c.end+' s'));}else for(const c of p.changes)changes.append(el('li',c.target+' '+c.field+': '+c.before+' → '+c.after));status.textContent='Forslag klart. '+p.caveat;}));
 const apply=btn('Gjennomfør',()=>run(async()=>{const id=pending;await pilot.apply(id);clear();receipt=id;status.textContent='Endring lagret. Spill av for å vurdere.';}));
 const undo=btn('Angre AI-endring',()=>run(async()=>{await pilot.undo(receipt);receipt=null;clear();status.textContent='Originalen er gjenopprettet.';}));
 const close=btn('Lukk',()=>{clear();dialog.close();});
 const examples=el('div');examples.className='room-ai-actions';
 for(const t of mode==='editing'?['Gjør klippet kortere','Gjør klippet lengre','Flytt klippet tilbake']:['Demp romlyden','Sett musikken til 20 prosent','Slå på musikken','Sett hovedvolumet til 50 prosent'])examples.append(btn(t,()=>{if(!running){clear();input.value=t;status.textContent='Trykk Foreslå endring.';}}));
 const actions=el('div');actions.className='room-ai-actions';actions.append(preview,apply,undo,close);
 input.addEventListener('input',()=>{if(!running)clear();});dialog.addEventListener('cancel',e=>{if(running)e.preventDefault();else clear();});apply.disabled=true;undo.disabled=true;launch.onclick=()=>{pilot.observe();dialog.showModal();};dialog.append(title,help,label,examples,actions,status,changes);return {launch};
}
