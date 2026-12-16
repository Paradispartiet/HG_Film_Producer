// Explicit character identity links are revision-scoped metadata, never inferred from cast or role.
import {reviewDialogueDramaturgy} from "./aha-film-ai/film-dialogue-dramaturgy.mjs";
const roleKey=(takeId,role)=>JSON.stringify([takeId,role]);
const validId=v=>typeof v==="string"&&v.length>0&&v.length<=128;
const characterId=v=>typeof v==="string"&&/^[\p{L}\p{N}][\p{L}\p{N}_-]{0,39}$/u.test(v)&&v===v.normalize("NFC");
export function readDirectorEvidence(s){
 if(s?.kind!=="director"||typeof s.contentStamp!=="string"||s.contentStamp.length>50000)return null;
 try{
  const take=JSON.parse(s.contentStamp),d=take?.director,scene=d?.scene;
  if(take?.id!==s.takeId||d?.version!==1||scene?.version!==1||d.duration!==s.duration||!Number.isFinite(s.duration)||s.duration<2||s.duration>80)return null;
  const review=reviewDialogueDramaturgy(scene);
  return review.status==="review"&&Math.abs(review.duration-d.duration)<1e-8?{scene,review}:null;
 }catch{return null;}
}
export function eligibleCharacterRoles(snapshot){
 if(!Array.isArray(snapshot?.sources)||!Array.isArray(snapshot?.clips)||snapshot.sources.length>24||snapshot.clips.length>6)throw Error("Ugyldig produksjonsgrunnlag for karakterkoblinger.");
 const used=new Set(snapshot.clips.map(c=>c?.source)),counts=new Map(),rows=[];
 for(const s of snapshot.sources)counts.set(s?.takeId,(counts.get(s?.takeId)||0)+1);
 for(const s of snapshot.sources){
  if(!validId(s?.takeId)||counts.get(s.takeId)!==1||!used.has(s.takeId)||snapshot.stockIds?.includes(s.takeId))continue;
  const source=readDirectorEvidence(s);if(!source)continue;
  const roles=new Set(source.scene.lines.map(l=>l.role));
  for(const role of ["A","B"])if(roles.has(role))rows.push({takeId:s.takeId,role,title:typeof source.scene.title==="string"?source.scene.title.slice(0,100):"Regiscene"});
 }
 return rows;
}
export function validateCharacterLinks(snapshot,links=[]){
 if(!Array.isArray(links)||links.length>48)throw Error("Ugyldige karakterkoblinger.");
 const eligible=eligibleCharacterRoles(snapshot),allowed=new Set(eligible.map(r=>roleKey(r.takeId,r.role))),byRole=new Map(),perTake=new Set();
 for(const l of links){
  if(!l||typeof l!=="object"||Array.isArray(l)||Object.keys(l).length!==3||!validId(l.takeId)||!["A","B"].includes(l.role)||!characterId(l.characterId))throw Error("Ugyldig karakter-ID eller rolle.");
  const k=roleKey(l.takeId,l.role),t=JSON.stringify([l.takeId,l.characterId]);
  if(!allowed.has(k)||byRole.has(k)||perTake.has(t))throw Error("Karakterkoblingen er ukjent, duplisert eller tvetydig i opptaket.");
  byRole.set(k,{takeId:l.takeId,role:l.role,characterId:l.characterId});perTake.add(t);
 }
 return eligible.map(r=>byRole.get(roleKey(r.takeId,r.role))).filter(Boolean);
}
export function carryCharacterLinks(oldSnapshot,links,newSnapshot){
 const old=validateCharacterLinks(oldSnapshot,links),allowed=new Set(eligibleCharacterRoles(newSnapshot).map(r=>roleKey(r.takeId,r.role)));
 const stamps=new Map(oldSnapshot.sources.map(s=>[s.takeId,s.contentStamp])),next=new Map(newSnapshot.sources.map(s=>[s.takeId,s.contentStamp]));
 return validateCharacterLinks(newSnapshot,old.filter(l=>allowed.has(roleKey(l.takeId,l.role))&&typeof stamps.get(l.takeId)==="string"&&stamps.get(l.takeId)===next.get(l.takeId)));
}
export function buildCharacterArcs(snapshot,links,declarations){
 const canonical=validateCharacterLinks(snapshot,links),eligible=eligibleCharacterRoles(snapshot),map=new Map(canonical.map(l=>[roleKey(l.takeId,l.role),l.characterId]));
 const groups=new Map(),last=new Map(),events=[];
 let linkedDeclarations=0;
 for(const d of declarations){
  const id=map.get(roleKey(d.takeId,d.role));if(!id)continue;
  const evidence={...d,characterId:id};linkedDeclarations++;
  if(!groups.has(id))groups.set(id,{characterId:id,declarations:[]});groups.get(id).declarations.push(evidence);
  const key=JSON.stringify([id,d.target]),prior=last.get(key);
  if(prior&&prior.takeId!==evidence.takeId&&prior.polarity!==evidence.polarity)events.push({kind:"cross-take-changed-statement",characterId:id,target:d.target,certainty:"possible",evidence:[prior,evidence],question:"Hva forklarer forskjellen mellom de to uttalte standpunktene? Kontroller fortellingens kronologi, motivasjon og hva som skjer mellom opptakene.",requiresHumanReview:true});
  last.set(key,evidence);
 }
 const characters=[...groups.values()].map(g=>({...g,sourceCount:new Set(g.declarations.map(d=>d.takeId)).size}));
 return {readOnly:true,method:"explicit-character-links-in-edited-order",identityScope:"user-linked-roles",eligible,links:canonical,coverage:{linkedRoles:canonical.length,eligibleRoles:eligible.length,linkedDeclarations,totalDeclarations:declarations.length},characters,events,limitations:["Samme karakter-ID er en eksplisitt kobling valgt av brukeren, ikke identitetsgjenkjenning.","Ulike kildeopptak er ikke nødvendigvis ulike fortellingsscener; visningsrekkefølge er ikke bekreftet kronologi.","To uttalelser beviser ikke kontinuerlig karakterutvikling eller indre motivasjon. Utelatte og ukjente segmenter er ikke tolket.","Ingen vurdering av innspilt dialog eller ferdig film."]};
}
