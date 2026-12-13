export function mountDirectorAiPanel({host,pilot,getScene,getIndex}){
 if(!host)return null;
 const el=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n;};
 const label=(text,input)=>{const n=el('label',text);n.append(input);return n;};
 const button=(text,fn)=>{const b=el('button',text);b.type='button';b.addEventListener('click',fn);return b;};
 const heading=el('h2','FilmMaker AI'),help=el('p','Velg et klipp på tidslinjen. Beskriv en endring, se innstillingene før du gjennomfører, og spill scenen.');help.className='muted';
 const target=el('p');target.className='muted';
 const specialist=el('select');for(const [id,name] of [['team','Filmteamet'],['director','Regi'],['camera','Kamera'],['lighting','Lys']]){const o=el('option',name);o.value=id;specialist.append(o);}
 const input=el('textarea');input.rows=3;input.maxLength=250;input.placeholder='Gjør scenen roligere';input.style.width='100%';
 const status=el('p');status.setAttribute('role','status');status.setAttribute('aria-live','polite');const changes=el('ul');changes.style.paddingLeft='20px';
 let pending=null,receipt=null,selectedIndex=null;
 function clear(){if(pending){try{pilot.discard(pending);}catch{}pending=null;}changes.replaceChildren();apply.disabled=true;discard.disabled=true;}
 function report(e){status.textContent='Ingen endring: '+(e?.message||'Ukjent feil');}
 const preview=button('Foreslå endring',()=>{
  clear();try{const index=getIndex(),role=getScene().lines[index]?.role;
   const p=pilot.propose({specialist:specialist.value,text:input.value,index,role});
   if(p.status!=='preview'){status.textContent=p.status==='no-change'?'Innstillingen er allerede valgt.':p.message||'Prøv en mer konkret instruksjon.';return;}
   pending=p.id;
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
 const recipes=[['team','Gjør scenen roligere'],['team','Gjør scenen mer intens, men ikke overdriv'],['director','Spill mer tilbakeholdent'],['camera','Kjør forsiktig inn'],['lighting','Gjør bildet mørkere']];
 for(const [k,t] of recipes)examples.append(button(t,()=>{clear();specialist.value=k;input.value=t;status.textContent='Instruksjon valgt. Trykk Foreslå endring.';}));
 const controls=el('div');controls.className='toolbar';controls.append(preview,apply,discard,undo);
 input.addEventListener('input',clear);specialist.addEventListener('change',clear);
 host.append(heading,help,target,label('Fagassistent',specialist),label('Instruksjon',input),examples,controls,status,changes);
 return {highlight(index){if(selectedIndex!==null&&selectedIndex!==index&&pending){clear();status.textContent='Klippet er endret. Lag et nytt forslag.';}selectedIndex=index;target.textContent='Valgt klipp: '+(index+1);}};
}
