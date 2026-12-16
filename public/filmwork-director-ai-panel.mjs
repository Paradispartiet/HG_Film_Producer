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
 const comparisonArea=el('div');comparisonArea.setAttribute('aria-label','Alternative regigrep');
 let pending=null,receipt=null,selectedIndex=null;
 function clear(){if(pending){try{pilot.discard(pending);}catch{}pending=null;}changes.replaceChildren();interpretation.replaceChildren();comparisonArea.replaceChildren();apply.disabled=true;discard.disabled=true;}
 function report(e){status.textContent='Ingen endring: '+(e?.message||'Ukjent feil');}
 function renderPreview(p){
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
 }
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
   renderPreview(p);
  }catch(e){report(e);}
 });
 const apply=button('Gjennomfør',()=>{if(!pending)return;try{const id=pending;pilot.apply(id);receipt=id;clear();undo.disabled=false;status.textContent='Endring gjennomført i scenen. Spill av for å vurdere. Lagre scene hvis du vil beholde den.';}catch(e){clear();report(e);}});
 const discard=button('Avvis',()=>{clear();status.textContent='Forslaget er avvist.';});
 const undo=button('Angre AI-endring',()=>{if(!receipt)return;try{pilot.undo(receipt);receipt=null;undo.disabled=true;clear();status.textContent='Originalen er gjenopprettet.';}catch(e){receipt=null;undo.disabled=true;report(e);}});
 apply.disabled=true;discard.disabled=true;undo.disabled=true;
 const examples=el('div');examples.className='toolbar';
 const recipes=[['team','Analyser dramaturgien i scenen'],['team','Analyser karaktermål og undertekst'],['team','Foreslå regi ut fra replikkene'],['team','Bygg opp spenningen med regi, kamera og lys'],['team','Gjør scenen roligere'],['team','Spill mer tilbakeholdent; kjør forsiktig inn; gjør lyset mykere'],['team','Gjør scenen mer intens, men ikke overdriv'],['director','Spill mer tilbakeholdent'],['camera','Kjør forsiktig inn'],['lighting','Gjør bildet mørkere']];
 for(const [k,t] of recipes)examples.append(button(t,()=>{clear();specialist.value=k;input.maxLength=k==='team'?1200:250;input.value=t;status.textContent='Instruksjon valgt. Trykk Foreslå endring.';}));
 const lockFields=[['director','Behold manuell regi og øvrig spillestil'],['camera','Behold kamera'],['lighting','Behold lys']].map(([key,title])=>{const input=el('input');input.type='checkbox';input.addEventListener('change',clear);return {key,input,label:label(title+' ',input)};});
 const compare=button('Sammenlign regigrep',()=>{
  clear();try{
   const result=pilot.compareAlternatives({preserve:lockFields.filter(f=>f.input.checked).map(f=>f.key)});
   comparisonArea.append(el('h3','Originalen og tre alternative regigrep'),el('p','Originalen er uendret. Velg et alternativ for å klargjøre et forslag, eller behold originalen.'));
   comparisonArea.append(button('Behold originalen',()=>{clear();status.textContent='Originalen er beholdt.';}));
   const fields={direction:'Spillestil',camera:'Motiv',lens:'Objektiv',amount:'Bevegelsesstyrke',fillPower:'Utfyllingslys',softness:'Lysmykhet'};
   for(const option of result.options){
    const article=el('section');article.append(el('h4',option.title),el('p',option.aim),el('p',option.tradeoff));
    if(option.status==='available'){
     const details=el('details'),summary=el('summary',option.changes.length+' foreslåtte innstillingsendringer'),list=el('ul');
     for(const c of option.changes)list.append(el('li','Klipp '+(Number(c.path[2])+1)+': '+(fields[c.path.at(-1)]||c.path.at(-1))+': '+String(c.before)+' → '+String(c.after)));
     details.append(summary,list);article.append(details);
     if(option.preservedDirections.length)article.append(el('p','Manuelle regivalg beholdt i klipp '+option.preservedDirections.join(', ')+'.'));
     if(option.deferredDirections.length)article.append(el('p','Regi ikke foreslått i klipp '+option.deferredDirections.join(', ')+'.'));
     if(option.protectedCameraShots.length)article.append(el('p','Kamera beskyttet i klipp '+option.protectedCameraShots.join(', ')+'.'));
     article.append(button('Velg: '+option.title,()=>{clear();try{renderPreview(pilot.chooseAlternative({token:result.token,id:option.id}));}catch(e){report(e);}}));
    }else article.append(el('p',option.status==='no-change'?'Ingen endringer innenfor valgte bevaringsregler.':option.message||'Ingen validert løsning tilgjengelig.'));
    comparisonArea.append(article);
   }
   for(const line of result.limitations)comparisonArea.append(el('p',line));
   status.textContent='Sammenligning klar. Originalen er ikke endret.';
  }catch(e){report(e);}
 });
 const keepSelected=el('input');keepSelected.type='checkbox';keepSelected.addEventListener('change',clear);
 const cameraCompare=button('Sammenlign kamerasekvenser',()=>{
  clear();try{
   const scene=getScene(),locked=lockFields.find(f=>f.key==='camera').input.checked;
   const protectedShots=locked?scene.lines.map((_,i)=>i+1):keepSelected.checked?[getIndex()+1]:[];
   const result=pilot.compareCameraSequences({protectedShots});
   comparisonArea.append(el('h3','Kamerasekvenser for hele scenen'),el('p','Tre alternativer for eksisterende segmenter. Originalen er uendret.'));
   comparisonArea.append(button('Behold originalen',()=>{clear();status.textContent='Originalen er beholdt.';}));
   const frameLabel=s=>(s.camera==='wide'?'Begge':'Rolle '+s.camera)+' · '+s.lens+' mm · '+s.distance+' m';
   for(const option of result.options){
    const article=el('section');article.append(el('h4',option.title),el('p',option.aim),el('p',option.tradeoff),el('p',option.framingChanges+' endringer i utsnitt mellom segmenter · '+option.geometrySamples+' kontrollerte kameraposisjoner'));
    const list=el('ol');
    for(const shot of option.shots)list.append(el('li',shot.start+'–'+shot.end+' s · '+frameLabel(shot.before)+' → '+frameLabel(shot.after)+' · '+shot.reason));
    article.append(list);
    if(option.status==='available')article.append(button('Velg: '+option.title,()=>{clear();try{renderPreview(pilot.chooseAlternative({token:result.token,id:option.id}));}catch(e){report(e);}}));
    else article.append(el('p',option.status==='no-change'?'Ingen endringer i dette alternativet.':option.message||'Ingen validert løsning tilgjengelig.'));
    comparisonArea.append(article);
   }
   for(const line of result.limitations)comparisonArea.append(el('p',line));
   status.textContent='Kamerasammenligning klar. Originalen er ikke endret.';
  }catch(e){report(e);}
 });
 const comparisonControls=el('div');comparisonControls.className='toolbar';comparisonControls.append(...lockFields.map(f=>f.label),compare,label('Beskytt valgt klipp i kamerasammenligningen ',keepSelected),cameraCompare);
 const controls=el('div');controls.className='toolbar';controls.append(preview,apply,discard,undo);
 input.addEventListener('input',clear);specialist.addEventListener('change',()=>{clear();input.maxLength=specialist.value==='team'?1200:250;});
 host.append(heading,help,target,label('Fagassistent',specialist),label('Instruksjon',input),examples,comparisonControls,controls,status,comparisonArea,interpretation,changes);
 return {highlight(index){if(selectedIndex!==null&&selectedIndex!==index&&pending){clear();status.textContent='Klippet er endret. Lag et nytt forslag.';}selectedIndex=index;target.textContent='Valgt klipp: '+(index+1);}};
}
