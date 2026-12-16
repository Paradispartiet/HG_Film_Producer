import {buildProductionWorkflow,prepareProductionVariant,createProductionVariant} from "./filmwork-ai-production-workflow.mjs";
import {buildPostproductionPlan,readPostproductionInputs} from "./filmwork-ai-postproduction-plan.mjs";
import {buildShootingPlan} from "./filmwork-ai-shooting-plan.mjs";
// A local authoring surface; opening a scene never changes the director's current scene.
import {createPreproduction,newPlannedScene,inspectPreproduction,MAX_PLANNED_SCENES,PREPRODUCTION_LOCK,readPlannedSceneRequest,resolvePlannedScene,reviewPreproductionPlan} from "./filmwork-ai-preproduction.mjs";
export function mountPreproduction({host,context,models,locks,link,directoryStorage,makeId=()=>crypto.randomUUID()}){
 if(!context.id)return null;
 const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const section=el("section");section.setAttribute("aria-label","AI-manusplan");
 const status=el("p");status.setAttribute("aria-live","polite");
 const editor=el("div"),report=el("div"),store=createPreproduction({storage:context.storage,readTakes:()=>models.takes.read(context.storage)});
 let draft=null,number=0,dirty=false,busy=false;
 const writable=typeof locks?.request==="function";
 function button(text,fn,write=false){const b=el("button",text);b.type="button";b.disabled=write&&!writable;b.onclick=async()=>{if(busy)return;try{await fn();}catch(e){status.textContent=e.message;}};return b;}
 const change=()=>{dirty=true;status.textContent="Ulagrede manusendringer.";};
 function field(parent,label,value,onChange,{max=100,rows=0,type="text"}={}){
  const wrap=el("label",label),input=el(rows?"textarea":"input");
  input.setAttribute("aria-label",label);input.maxLength=max;if(rows)input.rows=rows;else input.type=type;
  input.value=value;input.style.cssText="display:block;width:100%;max-width:100%;box-sizing:border-box";
  input.addEventListener("input",()=>{onChange(input.value);change();});wrap.append(input);parent.append(wrap);return input;
 }
 function select(parent,label,items,value,onChange){
  const wrap=el("label",label),input=el("select");input.setAttribute("aria-label",label);for(const [id,title] of items){const o=el("option",title);o.value=id;input.append(o);}
  input.value=String(value);input.addEventListener("change",()=>{onChange(input.value);change();});wrap.append(input);parent.append(wrap);return input;
 }
 function renderEditor(){
  editor.replaceChildren(el("h3","Manus og sceneplan · revisjon "+number));
  field(editor,"Filmens arbeidstittel",draft.title,v=>draft.title=v);
  field(editor,"Filmens premiss",draft.logline,v=>draft.logline=v,{max:600,rows:3});
  for(const [i,s] of draft.scenes.entries()){
   const card=el("section");card.style.cssText="margin:16px 0;padding:12px;border:1px solid #3c4a56;border-radius:8px;overflow-wrap:anywhere";
   const prefix="Scene "+(i+1);
   card.append(el("h4",prefix),button("Flytt scene "+(i+1)+" opp",()=>{if(i>0){[draft.scenes[i-1],draft.scenes[i]]=[s,draft.scenes[i-1]];change();renderEditor();}}),button("Fjern scene "+(i+1),()=>{if(draft.scenes.length>1){draft.scenes.splice(i,1);change();renderEditor();}}));
   field(card,prefix+" – tittel",s.title,v=>s.title=v);
   field(card,prefix+" – dramaturgisk hensikt",s.purpose,v=>s.purpose=v,{max:500,rows:2});
   for(const r of ["A","B"])field(card,prefix+" – karakter-ID "+r,s.roles[r],v=>s.roles[r]=v,{max:40});
   select(card,prefix+" – miljø",[["0","Fabrikk"],["1","Leilighet"],["2","Korridor"]],s.environment,v=>s.environment=Number(v));
   card.append(el("p","Bruk samme karakter-ID i andre scener for samme karakter. Replikkfeltet kan være tomt for et stille segment."));
   for(const [j,l] of s.lines.entries()){
    const row=el("div"),name=prefix+" · segment "+(j+1);
    select(row,name+" – rolle",[["A","A"],["B","B"]],l.role,v=>l.role=v);
    const duration=field(row,name+" – sekunder",l.duration,v=>l.duration=Number(v),{type:"number"});duration.min=2;duration.max=10;duration.step=.5;
    field(row,name+" – replikk",l.text,v=>l.text=v,{max:240,rows:2});
    row.append(button("Fjern segment "+(j+1),()=>{if(s.lines.length>1){s.lines.splice(j,1);change();renderEditor();}}));card.append(row);
   }
   card.append(button("Legg til segment i "+prefix,()=>{if(s.lines.length<8){s.lines.push({role:s.lines.at(-1).role,text:"",duration:4});change();renderEditor();}}));
   const notes=el("details");notes.append(el("summary","Regi, kamera, lys, kulisser, klipp og lyd"));
   for(const [k,title] of [["director","Regi"],["camera","Kamera"],["lighting","Lys"],["scenery","Kulisser"],["editing","Klipp"],["sound","Lyd"]])field(notes,prefix+" – "+title,s.notes[k],v=>s.notes[k]=v,{max:500,rows:2});
   card.append(notes);editor.append(card);
  }
  editor.append(button("Legg til scene",()=>{if(draft.scenes.length<MAX_PLANNED_SCENES){draft.scenes.push(newPlannedScene(makeId()));change();renderEditor();}}),button("Lagre manusrevisjon",()=>write(()=>store.save({expectedRevision:number,plan:draft})),true),button("Last siste lagrede manus",()=>{if(dirty){status.textContent="Ulagret utkast. Lagre eller velg forkast før du laster på nytt.";return;}reload();}),button("Forkast ulagerte endringer",()=>{reload();status.textContent="Siste lagrede manus er lastet.";}));
 }
 function readMedia(){
  let takes=[],clips=[],takeStatus="available",timelineStatus="missing";
  try{takes=models.takes.read(context.storage);}catch{takeStatus="unavailable";}
  try{
   const raw=context.storage.getItem("filmwork-editing-pilot-v1");
   if(raw!==null){timelineStatus="invalid";if(takeStatus==="available"){clips=models.editing.validate(JSON.parse(raw),takes);timelineStatus="available";}}
  }catch{timelineStatus="invalid";}
  return {takes,clips,takeStatus,timelineStatus,takeLimit:models.takes.LIMIT,clipLimit:models.editing.LIMIT};
 }
 function renderReport(revision){
  report.replaceChildren(el("h3","Lagret produksjonsplan"));
  try{
   const workflow=buildProductionWorkflow(context.storage,models);
   report.append(renderProductionWorkflow({workflow,link}));
  }catch(e){report.append(el("p","Samlet produksjonsstatus kan ikke kontrolleres: "+e.message));}
  if(!revision){report.append(el("p","Lagre første manusrevisjon før overføring til regiverkstedet."));return;}
  const media=readMedia();
  if(media.takeStatus==="unavailable"||media.timelineStatus==="invalid")report.append(el("p","Opptak eller tidslinje kan ikke kontrolleres. Ingen data er endret."));
  const result=inspectPreproduction(revision,media.takes,media.clips);
  const shooting=buildShootingPlan(revision,media);
  report.append(el("p","Revisjon "+revision.number+" · "+result.scenes.length+" scener · "+result.scenes.reduce((n,s)=>n+s.duration,0)+" planlagte sekunder"));
  for(const s of result.scenes){
   const box=el("section");box.append(el("h4",s.title),el("p",s.duration+" s planlagt · "+(media.takeStatus==="unavailable"?"Opptaksstatus ukjent":s.binding?s.binding.status==="exact-match"?"Koblet opptak: "+s.binding.takeId:"Koblet opptak mangler eller er endret":"Ingen bekreftet opptakskobling")+" · "+(media.timelineStatus==="available"?s.editedSeconds+" s fra koblet opptak i tidslinjen":"Klippedekning ukjent")));
   const a=el("a","Åpne lagret sceneutkast i regi: "+s.title);a.className="action";a.href=link("./director-studio.html?"+new URLSearchParams({planScene:s.sceneId,planRevision:String(revision.number)}).toString());a.onclick=e=>{if(dirty){e.preventDefault();status.textContent="Lagre eller forkast manusendringene før du åpner en scene.";}};box.append(a);
   const chooser=el("select");chooser.setAttribute("aria-label","Velg opptak for "+s.title);
   const none=el("option","Ingen kobling");none.value="";chooser.append(none);
   for(const t of s.candidates){const o=el("option",t.label+" · "+t.takeId+(t.alreadyBound?" (koblet til annen scene)":""));o.value=t.takeId;o.disabled=t.alreadyBound;chooser.append(o);}
   if(s.binding&&!s.candidates.some(c=>c.takeId===s.binding.takeId)){const o=el("option","Tidligere kobling: "+s.binding.takeId);o.value=s.binding.takeId;o.disabled=true;chooser.append(o);}
   chooser.value=s.binding?.takeId||"";chooser.disabled=media.takeStatus==="unavailable";
   const bind=button("Bekreft opptakskobling: "+s.title,()=>{if(dirty){status.textContent="Lagre manusendringene før du kobler opptak.";return;}return write(()=>store.bindTake({expectedRevision:revision.number,sceneId:s.sceneId,takeId:chooser.value||null}));},true);bind.disabled=bind.disabled||media.takeStatus==="unavailable";box.append(chooser,bind);
   report.append(box);
  }
  const review=reviewPreproductionPlan(revision.plan);
  const analysis=el("section");analysis.append(el("h3","Dramaturgi før opptak"),el("p",review.plannedDuration+" planlagte sekunder · "+review.scenes.length+" scener analysert ut fra lagret manus"));
  for(const s of review.scenes){
   const details=el("details");details.append(el("summary",s.title+" · "+s.goals.length+" uttalte mål · "+s.markers.length+" replikkmarkører"));
   for(const g of s.goals)details.append(el("p",g.characterId+" · "+g.plannedStart+" s: "+g.quote+" · "+(g.polarity==="for"?"For: ":"Mot: ")+g.target));
   for(const m of s.markers)details.append(el("p",m.evidence.quote+" – "+m.question));
   for(const event of s.connections){details.append(el("p",event.question));for(const e of event.evidence)details.append(el("p",e.characterId+": "+e.quote));}
   for(const q of s.questions)details.append(el("p",q));
   analysis.append(details);
  }
  for(const event of review.events){
   const box=el("div");box.append(el("h4","Mulig karakterutvikling · "+event.characterId),el("p",event.question));
   for(const e of event.evidence)box.append(el("p","Scene "+e.sceneIndex+" · "+e.plannedStart+" s · "+e.quote));
   analysis.append(box);
  }
  for(const line of review.limitations)analysis.append(el("p",line));
  report.append(analysis);
  report.append(renderShootingPlan({plan:shooting,link,canOpen:()=>{if(!dirty)return true;status.textContent="Lagre eller forkast manusendringene før du åpner en scene.";return false;}}));
  try{
   const post=buildPostproductionPlan(revision,readPostproductionInputs(context.storage,models),models);
   report.append(renderPostproductionPlan({plan:post,link,canOpen:()=>{if(!dirty)return true;status.textContent="Lagre eller forkast manusendringene før prøvevisning.";return false;}}));
   if(post.status==="ready"&&directoryStorage)report.append(renderProductionVariant({plan:post,context,models,locks,directoryStorage,canOpen:()=>{if(!dirty)return true;status.textContent="Lagre eller forkast manusendringene før du oppretter en arbeidsvariant.";return false;}}));
  }catch(e){report.append(el("p","Etterarbeidsplanen kan ikke beregnes: "+e.message));}
  for(const line of result.limitations)report.append(el("p",line));
 }
 function reload(){
  const revision=store.current();number=revision?.number??0;draft=revision?.plan??{title:context.title,logline:"",scenes:[newPlannedScene(makeId())]};dirty=false;
  renderEditor();renderReport(revision);
 }
 async function write(fn){
  if(!writable){status.textContent="Sikker lokal manuslagring støttes ikke.";return;}
  busy=true;section.inert=true;section.setAttribute("aria-busy","true");
  try{const result=await locks.request(PREPRODUCTION_LOCK,{mode:"exclusive"},fn);reload();status.textContent=result.status==="no-change"?"Ingen endring i lagret manusplan.":"Manusrevisjon "+result.revision.number+" lagret.";}
  catch(e){status.textContent=e.message;}
  finally{busy=false;section.inert=false;section.removeAttribute("aria-busy");}
 }
 section.append(el("h2","FilmMaker AI · Fra manus til opptak"),el("p","Planlegg filmen før første opptak. Overføring til regiverkstedet krever eget valg; manusplanen endrer ikke tidligere opptak eller tidslinjer."),status,editor,report);
 host.append(section);try{reload();}catch(e){status.textContent=e.message;}return {refresh:reload};
}

export function mountPlannedSceneHandoff({host,context,search,adopt}){
 const request=readPlannedSceneRequest(search);if(!request)return null;
 const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const panel=el("section");panel.setAttribute("aria-label","Manusoverføring");panel.style.cssText="padding:12px;max-width:100%;overflow-wrap:anywhere";
 const status=el("p");status.setAttribute("aria-live","polite");panel.append(el("h2","Planlagt scene"),status);host.prepend(panel);
 let preview;try{preview=resolvePlannedScene({context,request});}catch(e){status.textContent=e.message;return panel;}
 panel.append(el("h3",preview.scene.title+" · manusrevisjon "+preview.revision),el("p","Karakter-ID-er: A = "+(preview.roles.A||"ukjent")+" · B = "+(preview.roles.B||"ukjent")),el("p",preview.purpose));
 for(const line of preview.scene.lines)panel.append(el("p",line.role+" · "+line.duration+" s: "+(line.text||"(stille segment)")));
 for(const [key,label] of [["director","Regi"],["camera","Kamera"],["lighting","Lys"],["scenery","Kulisser"],["editing","Klipp"],["sound","Lyd"]])if(preview.notes[key])panel.append(el("p",label+": "+preview.notes[key]));
 panel.append(el("p","Valget erstatter bare scenen som er åpen i regiverkstedet. Det lagrer ikke scenen, lager ikke et opptak og endrer ikke manusplanen. Fagnotater er veiledning, ikke automatisk utførte instrukser."));
 const apply=el("button","Bruk manusutkast i regiverkstedet");apply.type="button";
 apply.onclick=()=>{try{
  const current=resolvePlannedScene({context,request});
  if(JSON.stringify(current)!==JSON.stringify(preview))throw Error("Manusgrunnlaget er endret. Åpne scenen på nytt.");
  adopt(current.scene);apply.disabled=true;status.textContent="Manusutkast åpnet. Lagre eller ta opp scenen selv når den er klar.";
 }catch(e){status.textContent=e.message;}};
 panel.append(apply);return panel;
}

export function renderShootingPlan({plan,link,canOpen}){
 const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const root=el("section");root.setAttribute("aria-label","Intelligent opptaksplan");
 root.append(el("h3","Intelligent opptaksplan · revisjon "+plan.revision),el("p",plan.summary.capture+" scener trenger nye opptak · "+plan.summary.confirm+" avventer opptaksvalg · "+plan.summary.review+" krever kontroll · "+plan.summary.captured+" har bekreftet opptak uten registrert miljøavvik"));
 root.append(el("p","Planlagt skjermtid: "+plan.plannedDuration+" s. Ledige opptaksplasser: "+(plan.capacity.takeSlots??"ukjent")+". Ledige klipp: "+(plan.capacity.clipSlots??"ukjent")+".")); 
 for(const w of plan.warnings)root.append(el("p",w.text));
 const select=el("select");select.setAttribute("aria-label","Opptaksrekkefølge");
 for(const s of plan.schedules){const o=el("option",s.title+" · "+s.setTransitions+" miljøbytter");o.value=s.id;select.append(o);}
 select.value="grouped-sets";
 const blocks=el("div");
 function renderOrder(){
  const s=plan.schedules.find(x=>x.id===select.value);
  blocks.replaceChildren(el("h4",s.title),el("p",s.sceneIds.length+" scener · "+s.setTransitions+" miljøbytter · "+s.plannedSeconds+" s planlagt skjermtid."));
  if(!s.blocks.length)blocks.append(el("p","Ingen nye opptak foreslått før eksisterende opptak og kontroller er avklart."));
  for(const [i,b] of s.blocks.entries()){
   const group=el("section");group.append(el("h5","Opptaksblokk "+(i+1)+" · "+b.set),el("p",b.plannedSeconds+" s planlagt · Karakterer: "+b.characters.join(", ")));
   for(const id of b.sceneIds){
    const scene=plan.scenes.find(x=>x.sceneId===id);
    const a=el("a","Opptaksutkast: "+scene.title);a.href=link("./director-studio.html?"+new URLSearchParams({planScene:id,planRevision:String(plan.revision)}).toString());
    a.onclick=e=>{if(!canOpen())e.preventDefault();};group.append(el("p","Manusscene "+scene.scriptOrder+" · "+scene.duration+" s"),a);
   }blocks.append(group);
  }
 }
 select.onchange=renderOrder;
 root.append(el("p","Gruppering kan unngå "+plan.possibleSetTransitionsAvoided+" bytter mellom virtuelle filmsett sammenlignet med manusrekkefølgen."),select,blocks);
 renderOrder();
 const actions={capture:"Planlegg nytt opptak","confirm-take":"Velg eksisterende opptak","review-binding":"Kontroller tidligere opptakskobling","review-environment":"Kontroller miljøavvik",captured:"Bekreftet opptak","check-register":"Opptaksregister må kontrolleres"};
 const areas={director:"Regi",camera:"Kamera",lighting:"Lys",scenery:"Kulisser",editing:"Klipp",sound:"Lyd"};
 const coverage={complete:"Hele segmentet brukt i kildedekning",partial:"Delvis brukt",absent:"Ikke brukt"};
 for(const s of plan.scenes){
  const d=el("details");d.append(el("summary","Scene "+s.scriptOrder+" · "+s.title+" · "+actions[s.action]),el("p",s.set+" · "+s.duration+" s · Karakterer: "+s.characters.join(", ")),el("p",s.purpose||"Dramaturgisk hensikt må avklares."));
  for(const x of s.continuity)if(x.previousSceneId){const previous=plan.scenes.find(p=>p.sceneId===x.previousSceneId);d.append(el("p","Kontinuitet: "+x.characterId+" · forrige manusscene "+previous.scriptOrder+" ("+previous.title+"). Vurder endringer i karakter og uttrykk."));}
  if(s.environmentMismatch)d.append(el("p","Opptaket har miljø "+(["Fabrikk","Leilighet","Korridor"][s.actualEnvironment]||"ukjent")+". Manusplanen angir "+s.set+"."));
  if(s.candidates.some(x=>x.eligibleSceneCount>1))d.append(el("p","Minst ett mulig opptak passer flere scener. Sceneidentitet må velges eksplisitt."));
  if(s.coverage)d.append(el("p",s.coverage.uniqueSourceSeconds+" s unik kildedekning · "+s.coverage.editedSeconds+" s i tidslinjen · "+s.coverage.completeSegments+"/"+s.coverage.totalSegments+" hele kildesegmenter dekket."));
  else d.append(el("p","Kildedekning ikke bekreftet."));
  for(const x of s.segments)d.append(el("p","Segment "+x.segment+" · "+x.sourceStart+"–"+x.sourceEnd+" s · "+x.characterId+": "+(x.text||"(stille segment)")+(x.coverage?" · "+coverage[x.coverage]:"")));
  for(const x of s.checks)d.append(el("p",areas[x.area]+": "+(x.note.trim()?x.note:"Må vurderes.")));
  const camera=el("details");camera.append(el("summary","Kamerasekvenser fra manus"),el("p","Forslagene tar utgangspunkt i manusutkastet, ikke i et ferdig eller eksisterende opptak."));
  for(const option of s.cameraSequences.options){
   const o=el("details");o.append(el("summary",option.title),el("p",option.aim),el("p",option.tradeoff));
   for(const shot of option.shots)o.append(el("p","Segment "+shot.shot+" · "+shot.start+"–"+shot.end+" s · "+(shot.after.camera==="wide"?"Begge":"Rolle "+shot.after.camera)+" · "+shot.after.lens+" mm. "+shot.reason));
   camera.append(o);
  }
  for(const l of s.cameraSequences.limitations)camera.append(el("p",l));
  d.append(camera);
  for(const q of s.questions)d.append(el("p",q));
  root.append(d);
 }
 for(const l of plan.limitations)root.append(el("p",l));return root;
}

export function renderPostproductionPlan({plan,link,canOpen}){
 const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const root=el("section");root.setAttribute("aria-label","Samordnet klipp og lyd");
 root.append(el("h3","Samordnet klipp og lyd · manusrevisjon "+plan.revision),el("p",plan.confirmedScenes+"/"+plan.sceneCount+" scener har bekreftet, uendret opptak i planlagt miljø."));
 if(plan.status==="blocked"){
  for(const b of plan.blockers)root.append(el("p",b.text));
  root.append(el("p","Ingen prøvemontasje er opprettet. Rett kontrollgrunnlaget først."));
 }else{
  root.append(el("p","Tre alternative prøvemontasjer. De lagres ikke over eksisterende film. Prøvevisningen beregnes på nytt fra gjeldende data når du åpner den."));
  for(const o of plan.options){
   const card=el("section");card.append(el("h4",o.title),el("p",o.description),el("p",o.clips.length+" klipp · "+o.duration+" s · "+o.trimmedSeconds+" s trimmet i planlagte stille yttersegmenter."));
   const a=el("a","Prøvevis: "+o.title);a.className="action";a.href=link("./editing-room.html?"+new URLSearchParams({postPlan:o.id,postRevision:String(plan.revision)}).toString());a.onclick=e=>{if(!canOpen())e.preventDefault();};card.append(a);
   const details=el("details");details.append(el("summary","Klippetidslinje og lydforslag"),el("p","Romlyd "+Math.round(o.mix.room.level*100)+" %"+(o.mix.room.mute?" (dempet)":"")+" · Pulstone "+Math.round(o.mix.pulse.level*100)+" %"+(o.mix.pulse.mute?" (dempet)":"")+" · Effekt "+Math.round(o.mix.effect.level*100)+" %"+(o.mix.effect.mute?" (dempet)":"")),el("p",o.cue.reason+(o.cue.proposed!==null?" "+o.cue.proposed+" s.":"")));
   for(const m of o.moments)details.append(el("p",m.filmStart+"–"+m.filmEnd+" s · "+m.sceneTitle+" · "+m.characterId+": "+(m.text||"(planlagt stille segment)")));
   for(const t of o.transitions)details.append(el("p","Sceneskift "+t.time+" s"+(t.environmentChange?" · nytt miljø":"")+" · "+t.question));
   card.append(details);root.append(card);
  }
 }
 for(const l of plan.limitations)root.append(el("p",l));return root;
}

export function renderProductionWorkflow({workflow,link}){
 const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const root=el("section");root.setAttribute("aria-label","Samlet AI-filmproduksjon");
 root.append(el("h3","Samlet AI-filmproduksjon"+(workflow.revision?" · manusrevisjon "+workflow.revision:"")));
 const labels={recorded:"Registrert",available:"Tilgjengelig",pending:"Gjenstår",blocked:"Må kontrolleres"};
 const list=el("ol");for(const s of workflow.stages)list.append(el("li",s.label+" · "+labels[s.status]+(s.detail?" · "+s.detail:"")));root.append(list);
 const next={script:"Opprett manusplanen nedenfor.",capture:"Avklar opptak og kontrollgrunnlag i sceneplanen.",preview:"Velg prøvemontasje nedenfor eller opprett en arbeidsvariant.",sound:"Kontroller lydinnstillingene i lydstudioet.",review:"Se gjennom den aktive filmen i kinoen.",archive:"Lever den gjennomgåtte filmoppskriften til lokal portefølje.",archived:"En samsvarende filmoppskrift er arkivert lokalt.","archive-review":"Kontroller porteføljeregisteret."};
 root.append(el("p","Neste steg: "+next[workflow.next]));
 if(workflow.matchingProfiles.length)root.append(el("p","Aktivt klipp og miks samsvarer med foreslått profil: "+workflow.matchingProfiles.join(", ")+"."));
 const hrefs={sound:["./editing-room.html?room=sound","Åpne lydstudio"],review:["./editing-room.html?room=cinema","Åpne aktiv film i kinoen"],archive:["./studio-portfolio.html?brief=free-film","Åpne lokal levering"],archived:["./studio-portfolio.html","Åpne porteføljen"]};
 if(hrefs[workflow.next]){const [href,title]=hrefs[workflow.next],a=el("a",title);a.href=link(href);root.append(a);}
 for(const l of workflow.limitations||[])root.append(el("p",l));return root;
}
export function renderProductionVariant({plan,context,models,locks,directoryStorage,canOpen}){
 const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const root=el("section");root.setAttribute("aria-label","Opprett selvstendig arbeidsvariant");
 const status=el("p");status.setAttribute("aria-live","polite");
 const chooser=el("select");chooser.setAttribute("aria-label","Velg klipp- og lydprofil for arbeidsvariant");
 for(const o of plan.options){const option=el("option",o.title+" · "+o.duration+" s");option.value=o.id;chooser.append(option);}
 const title=el("input");title.maxLength=100;title.setAttribute("aria-label","Navn på arbeidsvariant");
 const prepare=el("button","Forbered arbeidsvariant"),apply=el("button","Opprett ny arbeidsvariant");
 prepare.type=apply.type="button";apply.disabled=true;
 const detail=el("div");let approved=null,busy=false;
 const reset=()=>{approved=null;apply.disabled=true;detail.replaceChildren();};chooser.onchange=reset;
 prepare.disabled=typeof locks?.request!=="function";
 prepare.onclick=()=>{if(busy||!canOpen())return;reset();try{
  approved=prepareProductionVariant({context,profile:chooser.value,models});title.value=approved.title;
  detail.replaceChildren(el("p","Godkjenn separat arbeidsprosjekt · manusrevisjon "+approved.revision+" · "+approved.clipCount+" klipp · "+approved.duration+" s."));
  status.textContent="Kontroller valgt profil og navn før du oppretter varianten.";apply.disabled=false;
 }catch(e){status.textContent=e.message;}};
 apply.onclick=async()=>{if(!approved||busy||!canOpen())return;busy=true;root.inert=true;apply.disabled=true;try{
  const result=await createProductionVariant({context,approved,storage:directoryStorage,models,locks,makeId:()=>"fw-"+crypto.randomUUID(),title:title.value});
  approved=null;detail.replaceChildren();const a=el("a","Åpne ny arbeidsvariant i klipperommet");a.href="./editing-room.html?"+new URLSearchParams({workspace:result.row.id}).toString();
  const b=el("a","Åpne variantens produksjonsplan");b.href="./production-studio.html?"+new URLSearchParams({workspace:result.row.id}).toString();
  detail.append(el("p",result.row.title),a,el("p",""),b);status.textContent="Arbeidsvariant opprettet. Originalprosjektet er uendret.";
 }catch(e){approved=null;status.textContent=e.message+" Forbered varianten på nytt.";}
 finally{busy=false;root.inert=false;}};
 root.append(el("h3","Opprett selvstendig arbeidsvariant"),el("p","Kopierer manusrevisjoner og opptaksoppskrifter til et nytt isolert prosjekt med valgt tidslinje og lydmiks. Innspilt dialog, portefølje, godkjent prøvevisning og eksporterte filer kopieres ikke. Originalprosjektet beholdes."),chooser,prepare,title,apply,status,detail);
 return root;
}
