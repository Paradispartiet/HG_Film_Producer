/* Studio portfolio: immutable virtual film deliveries. Never writes the existing career save. */
(function(root){
"use strict";
const KEY="filmwork-portfolio-v1",LIMIT=30;
const briefs=Object.freeze([
 {id:"suspense",title:"Utenfor bildet",description:"Skap forventning om noe utenfor bildet.",environment:0,minTakes:2},
 {id:"intimacy",title:"Et stille øyeblikk",description:"Fortell om nærhet eller avstand uten dialog.",environment:1,minTakes:2},
 {id:"anticipation",title:"Bak døren",description:"Bygg spenning gjennom utsnitt, rytme og lyd.",environment:2,minTakes:2}
]);
const freeBrief=Object.freeze({id:"free-film",title:"Fri filmproduksjon",description:"Lever en selvstendig regissert film. Lagret dialog kan arkiveres lokalt sammen med sceneoppsettet. Videofilen lastes ned separat.",environment:null,minTakes:1});
const allBriefs=Object.freeze([...briefs,freeBrief]);
function evidence(clips,takes,mix,screened,briefId){
 const model=root.FilmWorkEditing,source=root.FilmWorkTakes;
 const clean=source.normalize(takes),ids=new Set(clips.map(c=>c.source)),used=clean.filter(t=>ids.has(t.id));
 const brief=allBriefs.find(b=>b.id===briefId),duration=model.duration(clips);
 if(briefId===freeBrief.id){const directed=used.filter(t=>t.director);return {own:used.length,duration,shots:0,matching:directed.length,checks:{capture:directed.length>=1,edit:duration>=2&&duration<=480&&clips.length>=1,sound:!!mix,screened:screened===true}};}
 const matching=used.filter(t=>!t.director&&t.recipe.environment===brief?.environment);
 const own=used.length,shots=new Set(matching.map(t=>t.recipe.shot)).size;
 return {own,duration,shots,matching:matching.length,checks:{capture:!!brief&&matching.length>=brief.minTakes,edit:!!brief&&shots>=2&&duration>=4&&duration<=24,sound:!!mix,screened:screened===true}};
}
function cleanMix(mix,duration){const m=root.FilmWorkSound.normalize(mix);m.cue=Math.min(m.cue,duration);return m;}
function signature(clips,takes,mix){
 const used=root.FilmWorkTakes.normalize(takes).filter(t=>clips.some(c=>c.source===t.id));
 return JSON.stringify({clips,takes:used,mix:cleanMix(mix,root.FilmWorkEditing.duration(clips))});
}
function snapshot({id,title,briefId,clips,takes,mix,screened,createdAt,careerProjectId}){
 if(typeof id!=="string"||!/^film-[a-z0-9-]{1,70}$/.test(id))throw Error("Ugyldig film-ID");
 if(typeof title!=="string"||!title.trim()||title.trim().length>60)throw Error("Gi filmen en tittel på 1–60 tegn.");
 const b=allBriefs.find(b=>b.id===briefId);if(!b)throw Error("Velg et regioppdrag.");
 const model=root.FilmWorkEditing;
 const valid=model.validate(clips,takes);
 const used=root.FilmWorkTakes.normalize(takes).filter(t=>valid.some(c=>c.source===t.id));
 const ev=evidence(valid,used,mix,screened,briefId);
 if(!Object.values(ev.checks).every(Boolean))throw Error("Fullfør oppdraget før du leverer.");
 return {version:1,id,title:title.trim(),briefId,createdAt:typeof createdAt==="string"?createdAt:"",careerProjectId:typeof careerProjectId==="string"?careerProjectId.slice(0,160):null,clips:valid.map(c=>({...c})),takes:used,mix:cleanMix(mix,ev.duration),duration:ev.duration};
}
function read(storage){
 const raw=storage.getItem(KEY);if(raw===null)return [];
 const list=JSON.parse(raw);if(!Array.isArray(list))throw Error("Ugyldig portefølje");
 if(list.length>LIMIT)throw Error("Porteføljen overstiger lagringsgrensen.");
 const ids=new Set();
 return list.map(f=>{
  if(!f||f.version!==1||!Array.isArray(f.takes)||!f.mix||typeof f.mix!=="object"||ids.has(f.id))throw Error("En arkivert film er ugyldig. Porteføljen er beholdt.");
  const result=snapshot({...f,screened:true});
  if(f.duration!==result.duration)throw Error("Arkivert spilletid stemmer ikke. Porteføljen er beholdt.");
  ids.add(result.id);return result;
 });
}
function deliver(storage,film){
 film=snapshot({...film,screened:true});const list=read(storage);if(list.length>=LIMIT)throw Error("Porteføljen er full.");
 const sig=signature(film.clips,film.takes,film.mix);
 if(list.some(f=>f.id===film.id||(f.briefId===film.briefId&&signature(f.clips,f.takes,f.mix)===sig)))throw Error("Denne versjonen er allerede levert.");
 storage.setItem(KEY,JSON.stringify([...list,film]));return film;
}
function progress(films){const completed=briefs.filter(b=>films.some(f=>f.briefId===b.id)).map(b=>b.id);return {completed,total:briefs.length,films:films.length};}
root.FilmWorkPortfolio={KEY,LIMIT,briefs,allBriefs,freeBrief,evidence,signature,snapshot,read,deliver,progress};
})(typeof window!=="undefined"?window:globalThis);
