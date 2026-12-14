export function mountDirectorAiPanel({host,pilot,getScene,getIndex}){
 if(!host)return null;
 const el=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n;};
 const label=(text,input)=>{const n=el('label',text);n.append(input);return n;};
 const button=(text,fn)=>{const b=el('button',text);b.type='button';b.addEventListener('click',fn);return b;};
 const heading=el('h2','FilmMaker AI'),help=el('p','Velg et klipp eller hele scenen. Analyser replikkene, foreslå endringer, godkjenn og spill scenen.');help.className='muted';
 const target=el('p');target.className='muted';
 const specialist=el('select');for(const [id,name] of [['team','Filmteamet'],['director','Regi'],['camera','Kamera'],['lighting','Lys']]){const o=el('option',name);o.value=id;specialist.append(o);}
 const input=el('textarea');input.rows=4;input.maxLength=1200;input.placeholder='Spill mer tilbakeholdent; kjør forsiktig inn; gjør lyset mykere';input.style.width='100%';
 const status=el('p');status.setAttribute('role','status');status.setAttribute('aria-live','polite');const changes=el('ul');changes.style.paddingLeft='20px';const interpretation=el('div');interpretation.className='muted';
 let pending=null,receipt=null,selectedIndex=null;
 function clear(){if(pending){try{pilot.discard(pending);}catch{}pending=null;}changes.replaceChildren();interpretation.replaceChildren();apply.disabled=true;discard.disabled=true;}
 function report(e){status.textContent='Ingen endring: '+(e?.message||'Ukjent feil');}
 const preview=button('Foreslå endring',()=>{
  clear();try{const index=getIndex(),role=getScene().lines[index]?.role;
   const p=pilot.propose({specialist:specialist.value,text:input.value,index,role});
   if(p.status==='review'){
    for(const o of p.observations||[])changes.append(el('li',(o.evidence?.quote||'')+' — '+o.question));
    for(const [role,data] of Object.entries(p.roles||{})){
     changes.append(el('li','Rolle '+role+': '+(data.declarations.map(d=>d.evidence.quote).join(' / ')||'Ingen eksplisitte mål registrert.')));
     for(const question of data.questions)changes.append(el('li',question));
    }
    for(const x of p.tensions||[])changes.append(el('li',x.evidence.map(e=>e.quote).join(' / ')+' — '+x.question));
    for(const x of p.exchanges||[])changes.append(el('li',x.evidence.map(e=>e.quote).join(' / ')+' — '+x.question));
    for(const l of p.limitations||[])interpretation.append(el('p',l));
    status.textContent='Analyse ferdig. Originalen er ikke endret.';return;
   }
   if(p.status!=='preview'){status.textContent=p.status==='no-change'?'Innstillingen er allerede valgt.':(p.message||'Prøv en mer konkret instruksjon.')+(p.unresolved?' Uavklart: '+p.unresolved:'');return;}
   pending=p.id;
   for(const o of p.review?.observations||[])interpretation.append(el('p',(o.evidence?.quote||'')+' — '+o.question));
   if(p.interpretation)interpretation.append(el('p',p.interpretation));
   if(p.deferredDirections?.length)interpretation.append(el('p','Regi ikke foreslått i klipp '+p.deferredDirections.join(', ')+'.'));
   if(p.preservedDirections?.length)interpretation.append(el('p','Manuell regi bevart i klipp '+p.preservedDirections.join(', ')+'.'));
   const departments={director:'Regi',camera:'Kamera',lighting:'Lys'};
   for(const item of p.interpretations||[])interpretation.append(el('p',(departments[item.specialist]||item.specialist)+': '+item.command+(item.status==='no-change'?' (allerede valgt)':'')+(item.note?' – '+item.note:'')));
   if(p.constraints?.length)interpretation.append(el('p','Bevaringsregler: '+p.constraints.map(k=>({dialogue:'dialog',camera:'kamera',lighting:'lys',director:'regi',sound:'lyd',editing:'klipp',script:'manus'})[k]||k).join(', ')));
   const labels={direction:'Spillestil',motion:'Bevegelse',gestureA:'Kroppsspråk A',gestureB:'Kroppsspråk B',blocking:'Sceneplassering',camera:'Motiv',mode:'Kamerabevegelse',lens:'Objektiv',distance:'Avstand',amount:'Bevegelsesstyrke',exposure:'Eksponering',fillPower:'Utfyllingslys',keyPower:'Hovedlys',softness:'Lysmykhet',look:'Filmprofil'};
   for(const c of p.changes){const key=c.path.at(-1),prefix=c.path[1]==='lines'?'Klipp '+(Number(c.path[2])+1)+': ':'Hele scenen: ';changes.append(el('li',prefix+(labels[key]||key)+': '+String(c.before)+' → '+String(c.after)));}
   status.textContent='Forslag klart. Originalen er ikke endret.';apply.disabled=false;discard.disabled=false;
  }catch(e){report(e);}
 });
 const apply=button('Gjennomfør',()=>{if(!pending)return;try{const id=pending;pilot.apply(id);receipt=id;clear();undo.disabled=false;status.textContent='Endring gjennomført i scenen. Spill av for å vurdere. Lagre scene hvis du vil beholde den.';}catch(e){clear();report(e);}});
 const discard=button('Avvis',()=>{clear();status.textContent='Forslaget er avvist.';});
 const undo=button('Angre AI-endring',()=>{if(!receipt)return;try{pilot.undo(receipt);receipt=null;undo.disabled=true;clear();status.textContent='Originalen er gjenopprettet.';}catch(e){receipt=null;undo.disabled=true;report(e);}});
 apply.disabled=true;discard.disabled=true;undo.disabled=true;
 const examples=el('div');examples.className='toolbar';
 const recipes=[['team','Analyser dramaturgien i scenen'],['team','Analyser karaktermål og undertekst'],['team','Foreslå regi ut fra replikkene'],['team','Bygg opp spenningen med regi, kamera og lys'],['team','Gjør scenen roligere'],['team','Spill mer tilbakeholdent; kjør forsiktig inn; gjør lyset mykere'],['team','Gjør scenen mer intens, men ikke overdriv'],['director','Spill mer tilbakeholdent'],['camera','Kjør forsiktig inn'],['lighting','Gjør bildet mørkere']];
 for(const [k,t] of recipes)examples.append(button(t,()=>{clear();specialist.value=k;input.maxLength=k==='team'?1200:250;input.value=t;status.textContent='Instruksjon valgt. Trykk Foreslå endring.';}));
 const controls=el('div');controls.className='toolbar';controls.append(preview,apply,discard,undo);
 input.addEventListener('input',clear);specialist.addEventListener('change',()=>{clear();input.maxLength=specialist.value==='team'?1200:250;});
 host.append(heading,help,target,label('Fagassistent',specialist),label('Instruksjon',input),examples,controls,status,interpretation,changes);
 return {highlight(index){if(selectedIndex!==null&&selectedIndex!==index&&pending){clear();status.textContent='Klippet er endret. Lag et nytt forslag.';}selectedIndex=index;target.textContent='Valgt klipp: '+(index+1);}};
}
