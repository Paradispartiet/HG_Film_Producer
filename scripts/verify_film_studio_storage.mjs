import fs from "node:fs";
import vm from "node:vm";
const w={};const context=vm.createContext({window:w});
for(const file of ["filmwork-takes.js","filmwork-editing.js","filmwork-sound.js","filmwork-portfolio.js"])vm.runInContext(fs.readFileSync(new URL("../public/"+file,import.meta.url),"utf8"),context,{filename:file});
function regression(w){
 const T=w.FilmWorkTakes,E=w.FilmWorkEditing,S=w.FilmWorkSound,P=w.FilmWorkPortfolio;let checks=0;
 function ck(x,msg){if(!x)throw Error(msg);checks++}
 function rejects(fn,msg){let rejected=false;try{fn()}catch{rejected=true}ck(rejected,msg)}
 const store=()=>({data:new Map(),getItem(k){return this.data.get(k)??null},setItem(k,v){this.data.set(k,v)}});
 for(let env=0;env<3;env++){
  const takes=T.append(T.append([],"take-a",{environment:env,shot:0},"silence"),"take-b",{environment:env,shot:1},"pulse");
  E.setTakes(takes);const clips=takes.map((t,i)=>({id:"c"+i,source:t.id,start:0,end:2}));
  const args={id:"film-"+env,title:"Test "+env,briefId:P.briefs[env].id,clips,takes,mix:S.defaults(),screened:true};
  const film=P.snapshot(args);const db=store();P.deliver(db,film);
  const original=db.getItem(P.KEY);E.setTakes([]);
  ck(P.read(db)[0].duration===4,"archive read independent of current takes");
  ck(P.snapshot(args).duration===4,"archive snapshot independent of current takes");
  ck(db.getItem(P.KEY)===original,"reading does not mutate archive");
  rejects(()=>P.deliver(db,film),"duplicate delivery rejected");
  for(const bad of [{...film,duration:undefined},{...film,duration:99},{...film,clips:[...film.clips,{id:"bad",source:"take-gone",start:0,end:2}]},{...film,takes:[]},{...film,title:""},{...film,mix:null}]){
   db.setItem(P.KEY,JSON.stringify([bad]));const before=db.getItem(P.KEY);
   rejects(()=>P.read(db),"malformed archive rejected");
   rejects(()=>P.deliver(db,film),"malformed archive cannot be overwritten");
   ck(db.getItem(P.KEY)===before,"corrupt archive remains byte-identical");
  }
  E.setTakes(takes);
  for(const delta of [NaN,Infinity,-Infinity])for(const edge of ["start","end"])ck(JSON.stringify(E.trim(clips,"c0",edge,delta))===JSON.stringify(clips),"invalid trim no-op");
  for(const malformed of [null,{},[...clips,{id:"c2",source:"take-gone",start:0,end:2}],[clips[0],clips[0]],[{...clips[0],start:-1}],[{...clips[0],end:7}],[{...clips[0],start:.2}],[{...clips[0],end:0}]]){
   rejects(()=>E.validate(malformed,takes),"invalid timeline rejected");
  }
  ck(JSON.stringify(E.validate(clips,takes))===JSON.stringify(clips),"valid edit unchanged");
  ck(E.validate([],takes).length===0,"empty edit valid");
  const ts=store();T.save(ts,"take-one",{},"silence");const saved=ts.getItem(T.KEY);ck(T.read(ts).length===1,"valid take read");ck(ts.getItem(T.KEY)===saved,"read is nonmutating");
  for(const bad of [{},[null],[{id:"bad"}],[...takes,takes[0]]]){
   ts.setItem(T.KEY,JSON.stringify(bad));const before=ts.getItem(T.KEY);rejects(()=>T.save(ts,"take-new",{},"silence"),"invalid take registry blocks save");ck(ts.getItem(T.KEY)===before,"take registry preserved");
  }
 }
 return checks;
}
console.log("PASS",regression(w),"studio storage regression assertions");
