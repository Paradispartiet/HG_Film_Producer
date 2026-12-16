// Serialize cooperating browser writers. Do not silently fall back to unsafe writes.
export const PRODUCTION_WRITE_LOCK="filmwork-ai-production-index-v1-write";
export function createProductionWriteGate(index,locks){
 const methods=["create","checkpoint","startFollowup","changeFollowup","setCharacterLinks"];
 const available=typeof locks?.request==="function";
 const gate={list:()=>index.list(),overview:id=>index.overview(id),resolveTask:request=>index.resolveTask(request),writeAvailable:available};
 for(const method of methods)gate[method]=async(...args)=>{
  if(!available)throw Error("Nettleseren støtter ikke sikker samtidig registerlagring. Historikken kan fortsatt leses.");
  return locks.request(PRODUCTION_WRITE_LOCK,{mode:"exclusive"},()=>index[method](...args));
 };
 return gate;
}
