// Read-only production progress. No writes or automatic completion.
export function productionStatus(storage,{takes,editing,sound,portfolio}){
 const result={scene:null,takes:[],directorTakes:0,clips:[],duration:0,ownClips:0,hasMix:false,screened:false,films:0,issues:[]};
 const read=(key,fn)=>{try{const raw=storage.getItem(key);return raw===null?null:fn(JSON.parse(raw));}catch{result.issues.push(key);return null;}};
 result.scene=read("filmwork-director-v1",s=>{if(s?.version!==1||!Array.isArray(s.lines)||!s.lines.length||typeof s.title!=="string")throw Error("Scene");return {title:s.title,lines:s.lines.length};});
 try{result.takes=takes.read(storage);result.directorTakes=result.takes.filter(t=>t.director).length;}catch{result.issues.push(takes.KEY);}
 if(!result.issues.includes(takes.KEY)){const c=read("filmwork-editing-pilot-v1",s=>editing.validate(s,result.takes));if(c){result.clips=c;result.duration=editing.duration(c);result.ownClips=c.filter(v=>result.takes.some(t=>t.id===v.source)).length;}}
 const mix=read("filmwork-sound-pilot-v1",s=>{if(!s||typeof s!=="object"||Array.isArray(s))throw Error("Mix");return sound.normalize(s);});
 result.hasMix=!!mix;
 try{result.screened=!!result.clips.length&&storage.getItem("filmwork-screening-v1")===portfolio.signature(result.clips,result.takes,mix||sound.defaults());}catch{result.issues.push("filmwork-screening-v1");}
 try{result.films=portfolio.read(storage).length;}catch{result.issues.push(portfolio.KEY);}
 result.next=result.issues.length?"review":!result.scene?"director":!result.directorTakes?"director":!result.ownClips?"editing":!result.hasMix&&!result.screened?"sound":"cinema";
 return result;
}
