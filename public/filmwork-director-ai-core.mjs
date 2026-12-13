// AHA-AI film-director.mjs blob 01bee148e21f35a4b1c970dcd8e45a42d937ee42
// Compatible with FilmWork PR 1103 snapshot e8ce0e1f; host owns authorization, rendering and revision checks.
export function createDirectorAssistant({directions,gestures,motions,blocking,copy}){
  if(typeof copy!=='function')throw Error('missing copy');
  const catalog=(items)=>new Set(items.map(x=>x.id));
  const d=catalog(directions),g=catalog(gestures),m=catalog(motions),b=catalog(blocking);
  function lineAt(scene,index){
    if(!scene||!Array.isArray(scene.lines)||scene.lines.length<1||scene.lines.length>8||!Number.isInteger(index)||index<0||index>=scene.lines.length)throw Error('invalid shot');
    const line=scene.lines[index];
    if(!['A','B'].includes(line.role))throw Error('invalid role');
    return line;
  }
  const phrases=[
    ['spill mer tilbakeholdent','direction','guarded'],['spill mer urolig','direction','uneasy'],
    ['spill mer nysgjerrig','direction','curious'],['spill mer besluttsomt','direction','resolved'],
    ['spill nøytralt','direction','neutral'],['vis nervøsitet','gesture','nervous'],
    ['vis sinne','gesture','anger'],['vis usikkerhet','gesture','uncertain'],
    ['lytt aktivt','gesture','listen'],['vær rolig og åpen','gesture','calm'],
    ['stå stille','motion','hold'],['vink','motion','wave'],
    ['skap avstand mellom skuespillerne','blocking','distance'],
    ['la skuespillerne stå i konfrontasjon','blocking','confrontation'],
    ['bruk samtaleposisjon','blocking','dialogue']
  ];
  function validate(scene,{index,role,field,value}){
    const line=lineAt(scene,index);
    if(!['A','B'].includes(role))throw Error('invalid target role');
    if(field==='direction'){
      if(role!==line.role)throw Error('direction applies to active role');
      if(!d.has(value))throw Error('unsupported direction');
      return {key:'direction',before:line.direction,scope:'shot'};
    }
    if(field==='gesture'){
      if(!g.has(value))throw Error('unsupported gesture');
      return {key:'gesture'+role,before:line['gesture'+role],scope:'shot'};
    }
    if(field==='motion'){
      if(role!==line.role)throw Error('motion applies to active role');
      if(!m.has(value)||!['hold','wave'].includes(value))throw Error('movement target required');
      return {key:'motion',before:line.motion,scope:'shot'};
    }
    if(field==='blocking'){
      if(!b.has(value))throw Error('unsupported blocking');
      return {key:'blocking',before:scene.blocking,scope:'scene'};
    }
    throw Error('unsupported field');
  }
  function propose({scene,index,role,text,revision}){
    if(typeof text!=='string'||text.length>240||!Number.isSafeInteger(revision)||revision<0)return {status:'clarify'};
    const normalized=text.normalize('NFC').trim().toLocaleLowerCase('nb-NO').replace(/\s+/gu,' ').replace(/[.!]$/u,'');
    const p=phrases.find(x=>x[0]===normalized);
    if(!p)return {status:'clarify',message:'Velg en konkret spillestil, gest, bevegelse eller sceneplassering. Fri blikkstyring og nøyaktige pauser krever egne kontroller.'};
    const args={index,role,field:p[1],value:p[2]};
    try{
      const v=validate(scene,args);
      if(v.before===args.value)return {status:'no-change'};
      const line=lineAt(scene,index);
      const caveat=args.field==='gesture'&&['walk','run','wave'].includes(line.motion)?'Bevegelsesmotoren kan begrense armgesten.':args.field==='blocking'?'Dette endrer grunnplasseringen i hele scenen.':args.field==='motion'?'Dette kan endre utgangsposisjonen for senere klipp.':'';
      return {status:'proposal',action:'director-cue',args,expectedRevision:revision,before:v.before,after:args.value,scope:v.scope,caveat};
    }catch(e){return {status:'clarify',message:e.message};}
  }
  function apply(state,args){
    const v=validate(state?.scene,args);
    if(v.before===args.value)throw Error('no change');
    const next=copy(state);
    if(v.scope==='scene')next.scene.blocking=args.value;
    else next.scene.lines[args.index][v.key]=args.value;
    return {state:next,explanation:`${v.scope==='scene'?'Hele scenen':'Klipp '+(args.index+1)}: ${v.key} ${v.before} → ${args.value}. Bruk FilmWorks avspilling for å vurdere resultatet.`};
  }
  return {propose,actions:{'film:director-cue':apply}};
}

// AHA-AI film-camera.mjs blob 981250665fd8303d4c61bdcdd2b4fd7083e76e22
// FilmWork PR 1103 e8ce0e1f camera contract; host owns authorization, revision and rendering.
export function createCameraAssistant({modes,lenses,copy}){
 if(!Array.isArray(modes)||!Array.isArray(lenses)||typeof copy!=='function')throw Error('missing camera dependencies');
 const modeIds=new Set(modes.map(x=>x.id)),lensIds=new Set(lenses);
 const limits={angle:[-35,35],height:[-.35,.65],distance:[.8,5.5],amount:[0,1],x:[-1.35,1.35],y:[.65,2.65],z:[.65,5.5]};
 const has=(obj,k)=>Object.hasOwn(obj,k);
 function shot(scene,index){
  if(!scene||!Array.isArray(scene.lines)||scene.lines.length<1||scene.lines.length>8||!Number.isInteger(index)||index<0||index>=scene.lines.length)throw Error('invalid shot');
  const line=scene.lines[index];
  if(!line.cameraSetup||!['wide','A','B'].includes(line.camera))throw Error('invalid camera state');
  return line;
 }
 function validated(scene,edits){
  if(!Array.isArray(edits)||edits.length<1||edits.length>8)throw Error('invalid edits');
  const seen=new Set();
  return edits.map(e=>{
   const line=shot(scene,e.index);
   if(seen.has(e.index))throw Error('duplicate shot');
   seen.add(e.index);
   if(!e.patch||typeof e.patch!=='object'||Array.isArray(e.patch)||!Object.keys(e.patch).length)throw Error('invalid patch');
   const changes=[];
   for(const [k,v] of Object.entries(e.patch)){
    if(k==='camera'){if(!['wide','A','B'].includes(v))throw Error('invalid subject');}
    else if(k==='mode'){if(!modeIds.has(v))throw Error('invalid mode');}
    else if(k==='lens'){if(!lensIds.has(v))throw Error('invalid lens');}
    else if(has(limits,k)){const [lo,hi]=limits[k];if(!Number.isFinite(v)||v<lo||v>hi)throw Error('out of range');}
    else throw Error('unsupported camera field');
    if(k!=='camera'&&!has(line.cameraSetup,k))throw Error('camera must be normalized');
    const before=k==='camera'?line.camera:line.cameraSetup[k];
    if(before!==v)changes.push({index:e.index,field:k,before,after:v});
   }
   return changes;
  }).flat();
 }
 function preview({scene,edits,revision}){
  if(!Number.isSafeInteger(revision)||revision<0)return {status:'clarify',message:'Oppdater scenen først.'};
  try{
   const changes=validated(scene,edits);
   if(!changes.length)return {status:'no-change'};
   return {status:'proposal',action:'camera-shots',args:{edits:copy(edits)},expectedRevision:revision,changes,scope:'camera-only',caveat:'Utsnitt og bevegelse må vurderes i avspillingen. Kameraets bane begrenses av scenemotoren.'};
  }catch(e){return {status:'clarify',message:e.message};}
 }
 function parse(text,line){
  const t=text.normalize('NFC').trim().toLocaleLowerCase('nb-NO').replace(/\s+/gu,' ').replace(/[.!]$/u,'');
  const moves={'følg motivet':'follow','lås kameraet':'locked','bruk panorering':'pan','kjør inn':'push','kjør ut':'pull','bruk sidekjøring':'truck','bruk buekjøring':'arc'};
  if(has(moves,t))return {mode:moves[t]};
  if(t==='kjør forsiktig inn')return {mode:'push',amount:.25};
  if(t==='kjør forsiktig ut')return {mode:'pull',amount:.25};
  if(t==='bruk totalbilde')return {camera:'wide',lens:28,distance:3.9,mode:'locked'};
  const close=t.match(/^bruk nærbilde av ([ab])$/u);
  if(close)return {camera:close[1].toUpperCase(),lens:70,distance:1.4,mode:'locked'};
  const follow=t.match(/^følg skuespiller ([ab])$/u);
  if(follow)return {camera:follow[1].toUpperCase(),mode:'follow'};
  const lens=t.match(/^bruk (\d+) mm(?: objektiv)?$/u);
  if(lens)return {lens:Number(lens[1])};
  const angle=t.match(/^sett kameravinkelen til (-?\d+(?:[,.]\d+)?) grader$/u);
  if(angle)return {angle:Number(angle[1].replace(',','.'))};
  const distance=t.match(/^sett kameraavstanden til (\d+(?:[,.]\d+)?) meter$/u);
  if(distance)return {distance:Number(distance[1].replace(',','.'))};
  if(t==='hev kameraet'&&Number.isFinite(line.cameraSetup.height))return {height:Math.min(.65,line.cameraSetup.height+.1)};
  if(t==='senk kameraet'&&Number.isFinite(line.cameraSetup.height))return {height:Math.max(-.35,line.cameraSetup.height-.1)};
  return null;
 }
 function propose({scene,index,text,revision}){
  if(typeof text!=='string'||text.length>250)return {status:'clarify'};
  try{const patch=parse(text,shot(scene,index));if(!patch)return {status:'clarify',message:'Velg ett klipp og én konkret kamerainstruksjon.'};return preview({scene,edits:[{index,patch}],revision});}
  catch(e){return {status:'clarify',message:e.message};}
 }
 function apply(state,args){
  const changes=validated(state?.scene,args?.edits);
  if(!changes.length)throw Error('no change');
  const next=copy(state);
  for(const c of changes){const l=next.scene.lines[c.index];if(c.field==='camera')l.camera=c.after;else l.cameraSetup[c.field]=c.after;}
  return {state:next,explanation:`${changes.length} kamerainnstillinger endret i ${new Set(changes.map(c=>c.index)).size} klipp. Replikker, skuespillerinstruksjoner og lys er bevart.`};
 }
 return {propose,preview,actions:{'film:camera-shots':apply}};
}

// AHA-AI film-lighting.mjs blob e490f1ea59fe1a1c17f012036bd7a0a04d1d0a9b
// FilmWork PR 1103 e8ce0e1f normalizeLook contract; host owns authorization, revision and rendering.
export function createLightingAssistant({looks,copy}){
 if(!Array.isArray(looks)||typeof copy!=='function')throw Error('missing dependencies');
 const ids=new Set(looks.map(l=>l.id));
 const limits={exposure:[-1,1],keyPower:[.1,1],fillPower:[0,1],bounce:[0,1],softness:[0,1]};
 function shot(scene,index){
  if(!Array.isArray(scene?.lines)||scene.lines.length<1||scene.lines.length>8||!Number.isInteger(index)||index<0||index>=scene.lines.length||!scene.lines[index]?.cameraSetup)throw Error('invalid shot');
  return scene.lines[index].cameraSetup;
 }
 function changesFor(scene,edits){
  if(!Array.isArray(edits)||edits.length<1||edits.length>8)throw Error('invalid edits');
  const used=new Set(),changes=[];
  for(const e of edits){
   const current=shot(scene,e.index);
   if(used.has(e.index))throw Error('duplicate shot');used.add(e.index);
   if(!e.patch||typeof e.patch!=='object'||Array.isArray(e.patch)||!Object.keys(e.patch).length)throw Error('invalid patch');
   for(const [field,value] of Object.entries(e.patch)){
    if(field==='look'){if(!ids.has(value))throw Error('unknown look');}
    else if(Object.hasOwn(limits,field)){const [lo,hi]=limits[field];if(!Number.isFinite(value)||value<lo||value>hi)throw Error('out of range');}
    else throw Error('unsupported lighting field');
    if(!Object.hasOwn(current,field))throw Error('unnormalized lighting');
    if(current[field]!==value)changes.push({index:e.index,field,before:current[field],after:value});
   }
  }
  return changes;
 }
 function preview({scene,edits,revision}){
  if(!Number.isSafeInteger(revision)||revision<0)return {status:'clarify',message:'Oppdater scenen først.'};
  try{
   const changes=changesFor(scene,edits);
   if(!changes.length)return {status:'no-change'};
   return {status:'proposal',action:'lighting-shots',args:{edits:copy(edits)},expectedRevision:revision,changes,scope:'shot-lighting-only',caveat:'Lysvirkningen må vurderes i avspillingen. Eksponering påvirker hele bildet, og mykhet avhenger av rendereren.'};
  }catch(e){return {status:'clarify',message:e.message};}
 }
 function parse(text,c){
  const t=text.normalize('NFC').trim().toLocaleLowerCase('nb-NO').replace(/\s+/gu,' ').replace(/[.!]$/u,'');
  const presets={'bruk varmt fargeuttrykk':{look:'warm'},'bruk kaldt fargeuttrykk':{look:'cool'},'bruk sort-hvitt':{look:'noir'},'bruk mykt fargeuttrykk':{look:'soft'},'bruk originalt fargeuttrykk':{look:'original'},'gjør lyset mykere':{softness:1},'gjør lyset hardere':{softness:.2},'fjern utfyllingslyset':{fillPower:0},'øk det reflekterte lyset':{bounce:Math.min(1,c.bounce+.15)},'gjør bildet mørkere':{exposure:Math.max(-1,c.exposure-.25)},'gjør bildet lysere':{exposure:Math.min(1,c.exposure+.25)},'øk hovedlyset':{keyPower:Math.min(1,c.keyPower+.15)},'demp utfyllingslyset':{fillPower:Math.max(0,c.fillPower-.15)},'øk utfyllingslyset':{fillPower:Math.min(1,c.fillPower+.15)}};
  if(Object.hasOwn(presets,t))return presets[t];
  if(t==='gjør bildet mørkere men behold hovedlyset')return {exposure:Math.max(-1,c.exposure-.25),keyPower:c.keyPower};
  const p=t.match(/^sett (hovedlyset|utfyllingslyset|reflektert lys|mykheten) til (\d+(?:[,.]\d+)?) prosent$/u);
  if(p){const f={'hovedlyset':'keyPower','utfyllingslyset':'fillPower','reflektert lys':'bounce','mykheten':'softness'}[p[1]];return {[f]:Number(p[2].replace(',','.'))/100};}
  const e=t.match(/^sett eksponeringen til (-?\d+(?:[,.]\d+)?)$/u);
  if(e)return {exposure:Number(e[1].replace(',','.'))};
  return null;
 }
 function propose({scene,index,text,revision}){
  if(typeof text!=='string'||text.length>250)return {status:'clarify'};
  try{const patch=parse(text,shot(scene,index));return patch?preview({scene,edits:[{index,patch}],revision}):{status:'clarify',message:'Velg en konkret lysjustering. Fri plassering av lyskilder støttes ikke av denne adapteren.'};}
  catch(e){return {status:'clarify',message:e.message};}
 }
 function apply(state,args){
  const changes=changesFor(state?.scene,args?.edits);
  if(!changes.length)throw Error('no change');
  const next=copy(state);
  for(const c of changes)next.scene.lines[c.index].cameraSetup[c.field]=c.after;
  return {state:next,explanation:`${changes.length} lys- og fargeinnstillinger endret i ${new Set(changes.map(c=>c.index)).size} klipp. Kamera, fokus, dialog og skuespillerinstruksjoner er bevart.`};
 }
 return {propose,preview,actions:{'film:lighting-shots':apply}};
}

// AHA-AI film-team.mjs blob e4fcda8b8c7cdaf90f61076fd7ef8312ba4fbb3e
// In-memory transaction coordinator for four actual FilmMaker adapters. Host owns authenticated actor, metadata snapshots and atomic compare-and-swap writes.
export function createFilmTeam({read,write,authorize,actions,copy,now=Date.now,ttlMs=300000}){
 if([read,write,authorize,copy,now].some(f=>typeof f!=='function')||!Number.isSafeInteger(ttlMs)||ttlMs<1)throw Error('invalid dependencies');
 const keys=['film:director-cue','film:camera-shots','film:lighting-shots','film:sound-mix'];
 const camera=['mode','lens','angle','height','distance','amount','x','y','z'];
 const lighting=['look','exposure','keyPower','fillPower','bounce','softness'];
 const pending=new Map(),receipts=new Map();let sequence=0;
 const has=(o,k)=>Object.hasOwn(o,k);
 function permitted(key,p){
  const [a,b,c,d,e]=p;
  if(key==='film:director-cue')return a==='scene'&&((p.length===2&&b==='blocking')||(p.length===4&&b==='lines'&&/^\d+$/.test(c)&&['direction','gestureA','gestureB','motion'].includes(d)));
  if(key==='film:camera-shots')return a==='scene'&&b==='lines'&&/^\d+$/.test(c)&&((p.length===4&&d==='camera')||(p.length===5&&d==='cameraSetup'&&camera.includes(e)));
  if(key==='film:lighting-shots')return a==='scene'&&b==='lines'&&/^\d+$/.test(c)&&p.length===5&&d==='cameraSetup'&&lighting.includes(e);
  if(key==='film:sound-mix')return (a==='mix'&&((p.length===2&&['master','cue'].includes(b))||(p.length===3&&['room','pulse','effect'].includes(b)&&['level','mute'].includes(c))))||(a==='recordings'&&p.length===3&&['A','B'].includes(b)&&['level','mute'].includes(c));
  return false;
 }
 function diff(a,b,path=[],out=[]){
  if(Object.is(a,b))return out;
  if(a!==null&&b!==null&&typeof a==='object'&&typeof b==='object'&&Array.isArray(a)===Array.isArray(b)){
   const ak=Object.keys(a),bk=Object.keys(b);
   if(ak.length!==bk.length||ak.some(k=>!has(b,k)))throw Error('structural change not allowed');
   for(const k of ak)diff(a[k],b[k],[...path,k],out);
  }else{
   if(typeof a==='object'||typeof b==='object'||typeof a==='undefined'||typeof b==='undefined')throw Error('structural change not allowed');
   out.push({path,before:a,after:b});
  }
  return out;
 }
 function contextFor(actor,project){
  if(typeof actor!=='string'||!actor||typeof project!=='string'||!project)throw Error('invalid identity');
  return {world:'film',project};
 }
 function allowed(actor,context,steps){
  if(authorize(actor,'film:team',context)!==true)throw Error('forbidden team');
  for(const s of steps)if(authorize(actor,s.key,context)!==true)throw Error('forbidden specialist');
 }
 function sweep(){const t=now();for(const map of [pending,receipts])for(const [id,p] of map)if(p.expiresAt<=t)map.delete(id);}
 function preview({actor,project,expectedRevision,steps}){
  sweep();const context=contextFor(actor,project);
  if(!Number.isSafeInteger(expectedRevision)||expectedRevision<0||expectedRevision>=Number.MAX_SAFE_INTEGER)throw Error('invalid revision');
  if(!Array.isArray(steps)||!steps.length||steps.length>8||steps.some(s=>!keys.includes(s?.key)||!has(actions,s.key)||typeof actions[s.key]!=='function'))throw Error('unsupported specialist');
  const plan=copy(steps);allowed(actor,context,plan);
  if(pending.size>=100)throw Error('pending limit');
  const snap=copy(read(context));if(snap?.revision!==expectedRevision||!snap.state)throw Error('stale context');
  let state=copy(snap.state);const touched=new Set(),changes=[],notes=[];
  for(const s of plan){
   const r=actions[s.key](copy(state),copy(s.args));
   if(!r?.state||typeof r.explanation!=='string')throw Error('invalid specialist result');
   const delta=diff(state,r.state);
   if(!delta.length)throw Error('empty specialist result');
   for(const c of delta){
    const path=JSON.stringify(c.path);
    if(!permitted(s.key,c.path))throw Error('specialist exceeded scope');
    if(touched.has(path))throw Error('conflicting edits');
    touched.add(path);changes.push({...c,specialist:s.key});
   }
   notes.push({specialist:s.key,explanation:r.explanation});state=copy(r.state);
  }
  const id=String(++sequence);
  pending.set(id,{actor,context,steps:plan,revision:expectedRevision,before:snap.state,after:state,expiresAt:now()+ttlMs});
  return {id,revision:expectedRevision,changes:copy(changes),notes:copy(notes),status:'preview',caveat:'Samlet forslag til innstillinger; vurder bilde og lyd i FilmWorks avspilling.'};
 }
 function apply({actor,id}){
  sweep();const p=pending.get(id);
  if(!p||p.actor!==actor)throw Error('invalid proposal');
  allowed(actor,p.context,p.steps);
  if(receipts.size>=100)throw Error('receipt limit');
  if(write(p.context,p.revision,copy(p.after))!==true)throw Error('stale proposal');
  pending.delete(id);receipts.set(id,{...p,expiresAt:now()+ttlMs});
  return {id,applied:true,revision:p.revision+1};
 }
 function undo({actor,id}){
  sweep();const p=receipts.get(id);
  if(!p||p.actor!==actor)throw Error('invalid receipt');
  allowed(actor,p.context,p.steps);
  if(write(p.context,p.revision+1,copy(p.before))!==true)throw Error('stale receipt');
  receipts.delete(id);return {id,undone:true,revision:p.revision+2};
 }
 function discard({actor,id}){sweep();const p=pending.get(id);if(!p||p.actor!==actor)throw Error('invalid proposal');pending.delete(id);return {discarded:true};}
 return {preview,apply,undo,discard};
}
export function creativePlan({state,index,role,text}){
 if(typeof text!=='string'||text.length>250||!Number.isInteger(index)||!['A','B'].includes(role))return {status:'clarify'};
 const l=state?.scene?.lines?.[index];
 if(!l||l.role!==role||!l.cameraSetup)return {status:'clarify',message:'Velg aktiv skuespiller og klipp.'};
 const t=text.normalize('NFC').toLocaleLowerCase('nb-NO').trim().replace(/\s+/gu,' ').replace(/[.!]$/u,'');
 const recipes={
  'gjør scenen mer intens, men ikke overdriv':{direction:'guarded',camera:{camera:role,mode:'push',lens:50,amount:.25,distance:1.6},lighting:{fillPower:.35,softness:.75}},
  'gjør scenen roligere':{direction:'neutral',camera:{mode:'locked',amount:0},lighting:{softness:1,fillPower:.65}},
  'skap en kjølig og distansert stemning':{direction:'guarded',camera:{camera:'wide',mode:'locked',lens:28,distance:3.9},lighting:{look:'cool',fillPower:.3,exposure:-.25}}
 };
 if(!Object.hasOwn(recipes,t))return {status:'clarify',message:'Instruksjonen krever fri språktolkning eller en annen fagassistent.'};
 const recipe=recipes[t],steps=[];
 if(l.direction!==recipe.direction)steps.push({key:'film:director-cue',args:{index,role,field:'direction',value:recipe.direction}});
 for(const [key,patch] of [['film:camera-shots',recipe.camera],['film:lighting-shots',recipe.lighting]]){
  const delta=Object.fromEntries(Object.entries(patch).filter(([k,v])=>(k==='camera'?l.camera:l.cameraSetup[k])!==v));
  if(Object.keys(delta).length)steps.push({key,args:{edits:[{index,patch:delta}]}});
 }
 return {status:steps.length?'plan':'no-change',steps,interpretation:'Foreslått kunstnerisk løsning, ikke en måling av intensitet eller kvalitet.'};
}

export function createDirectorAiPilot({getScene,setScene,normalizeScene,teamFactory,creativePlan,adapters,copy}){
 const ids={director:'film:director-cue',camera:'film:camera-shots',lighting:'film:lighting-shots'};
 const actor='local-director',project='current-scene',context={actor,project};
 let revision=0,signature=null,committing=false;
 const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 function read(){
  const scene=copy(getScene()),next=JSON.stringify(scene);
  if(signature!==null&&signature!==next)revision++;
  signature=next;return {state:{scene},revision};
 }
 function write(_context,expected,state){
  if(read().revision!==expected)return false;
  const scene=normalizeScene(copy(state.scene));
  if(!equal(scene,state.scene))throw Error('Forslaget endrer verdier utenfor scenemodellen.');
  committing=true;
  try{setScene(copy(scene));signature=JSON.stringify(scene);revision++;return true;}finally{committing=false;}
 }
 const actions={};for(const [k,id] of Object.entries(ids))actions[id]=adapters[k].actions[id];
 const team=teamFactory({read,write,authorize:(a,k,c)=>a===actor&&c.world==='film'&&c.project===project&&(k==='film:team'||Object.values(ids).includes(k)),actions,copy});
 function propose({specialist,text,index,role}){
  if(typeof text!=='string'||!text.trim()||text.length>250)return {status:'clarify',message:'Skriv én instruksjon på opptil 250 tegn.'};
  const {state,revision}=read();
  if(!Number.isInteger(index)||!state.scene.lines[index])return {status:'clarify',message:'Velg et klipp.'};
  let steps;
  if(specialist==='team'){
   const p=creativePlan({state,index,role,text});if(p.status!=='plan')return p;steps=p.steps;
  }else{
   if(!Object.hasOwn(ids,specialist))return {status:'clarify',message:'Velg fagassistent.'};
   const p=adapters[specialist].propose({scene:copy(state.scene),index,role,text,revision});
   if(p.status!=='proposal')return p;
   if('film:'+p.action!==ids[specialist]||p.expectedRevision!==revision)throw Error('invalid adapter proposal');
   steps=[{key:ids[specialist],args:p.args}];
  }
  const p=team.preview({...context,expectedRevision:revision,steps});
  return {...p,clip:index+1,role,scope:'local-scene'};
 }
 return {propose,observe:()=>committing?revision:read().revision,apply:id=>team.apply({actor,id}),undo:id=>team.undo({actor,id}),discard:id=>team.discard({actor,id})};
}
