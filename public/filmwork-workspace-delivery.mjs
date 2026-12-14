// Delivery validation for one isolated workspace. Only explicit, reviewed local film recipes are archived.
export function readDeliveryState(storage,{takes,editing,sound,portfolio}){
 const raw=["filmwork-takes-v1","filmwork-editing-pilot-v1","filmwork-sound-pilot-v1","filmwork-screening-v1"].map(k=>storage.getItem(k));
 const savedTakes=takes.read(storage),clips=raw[1]===null?[]:editing.validate(JSON.parse(raw[1]),savedTakes),mix=raw[2]===null?null:sound.normalize(JSON.parse(raw[2]));
 if(raw[2]!==null&&JSON.stringify(mix)!==raw[2]){const parsed=JSON.parse(raw[2]);if(!parsed||!Object.keys(mix).every(k=>JSON.stringify(mix[k])===JSON.stringify(parsed[k])))throw Error("Ugyldige lydinnstillinger.");}
 return {raw,takes:savedTakes,clips,mix,screened:!!mix&&raw[3]===portfolio.signature(clips,savedTakes,mix)};
}
export async function deliverWorkspaceFilm({storage,workspaceId,models,expected,details,archiveAudio,openLibrary,archiveDialogue,locks}){
 if(typeof workspaceId!=="string"||!/^fw-[a-z0-9-]{8,80}$/.test(workspaceId))throw Error("Ugyldig prosjektidentitet.");
 if(!locks?.request)throw Error("Sikker lokal levering støttes ikke.");
 return locks.request("filmwork-portfolio:"+workspaceId,{mode:"exclusive"},async()=>{
  const current=()=>readDeliveryState(storage,models);
  const check=()=>{const state=current();if(JSON.stringify(state.raw)!==JSON.stringify(expected.raw))throw Error("Arbeidsdata er endret. Åpne porteføljen på nytt og kontroller filmen.");if(!state.screened)throw Error("Gjennomgå filmen i kinoen først.");return state;};
  const state=check(),p=models.portfolio;
  const film=p.snapshot({...details,briefId:p.freeBrief.id,careerProjectId:null,clips:state.clips,takes:state.takes,mix:state.mix,screened:state.screened});
  let db=null,copied=null,committed=false;
  try{
   if(archiveAudio){db=await openLibrary();copied=await archiveDialogue(db,film.clips,film.id,workspaceId);}
   check();
   p.deliver(storage,film);committed=true;return film;
  }finally{
   if(!committed&&copied?.count)try{await db.remove(copied.key);}catch{}
   db?.close();
  }
 });
}
