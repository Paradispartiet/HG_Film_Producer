import type {WorkshopStatus} from "./filmWorkshopProgress.js";
export const FILM_LIBRARY_KEY="hg_filmwork_academy_library_v1";
export const FILM_LIBRARY_LIMIT=2000;
export const FILM_LIBRARY_TAGS=["want","seen","study","inspiration"] as const;
export type FilmLibraryTag=typeof FILM_LIBRARY_TAGS[number];
export type FilmLibraryEntry={readonly filmId:string;readonly tags:readonly FilmLibraryTag[]};
export type FilmLibraryRow={readonly id:string;readonly title:string;readonly original:string;readonly year:number;readonly directors:readonly string[];readonly workshopId?:string;readonly workshopStatus?:WorkshopStatus};
export type FilmLibraryFilter="collection"|"catalogue"|FilmLibraryTag;
function safeId(value:unknown):value is string{return typeof value==="string"&&/^[a-zA-Z0-9_-]{1,160}$/.test(value)&&!["__proto__","constructor","prototype"].includes(value);}
function readEntry(value:unknown):FilmLibraryEntry|null{
 if(!value||typeof value!=="object"||Array.isArray(value))return null;
 const r=value as Record<string,unknown>;
 if(!safeId(r.filmId)||!Array.isArray(r.tags))return null;
 const tags=FILM_LIBRARY_TAGS.filter(tag=>(r.tags as unknown[]).includes(tag));
 return tags.length?{filmId:r.filmId,tags}:null;
}
export function parseFilmLibrary(raw:string|null):FilmLibraryEntry[]{
 try{
  const values:unknown=JSON.parse(raw??"[]");if(!Array.isArray(values))return [];
  const map=new Map<string,Set<FilmLibraryTag>>();
  for(const value of values){const e=readEntry(value);if(!e)continue;
   if(!map.has(e.filmId)&&map.size>=FILM_LIBRARY_LIMIT)continue;
   const tags=map.get(e.filmId)??new Set<FilmLibraryTag>();e.tags.forEach(t=>tags.add(t));map.set(e.filmId,tags);
  }
  return [...map].map(([filmId,tags])=>({filmId,tags:FILM_LIBRARY_TAGS.filter(t=>tags.has(t))}));
 }catch{return [];}
}
export function toggleFilmLibraryTag(entries:readonly FilmLibraryEntry[],filmId:string,tag:FilmLibraryTag):readonly FilmLibraryEntry[]{
 if(!safeId(filmId)||!FILM_LIBRARY_TAGS.includes(tag))return entries;
 const old=entries.find(e=>e.filmId===filmId);
 if(!old&&entries.length>=FILM_LIBRARY_LIMIT)return entries;
 const next=FILM_LIBRARY_TAGS.filter(t=>t===tag?!old?.tags.includes(t):old?.tags.includes(t));
 if(!next.length)return entries.filter(e=>e.filmId!==filmId);
 return old?entries.map(e=>e.filmId===filmId?{filmId,tags:next}:e):[{filmId,tags:next},...entries];
}
export function buildFilmLibrary(rows:readonly FilmLibraryRow[],entries:readonly FilmLibraryEntry[],projectReferences:readonly string[]){
 const byId=new Map(entries.map(e=>[e.filmId,e.tags]));
 const references=new Set(projectReferences);
 const unique=[...new Map(rows.map(r=>[r.id,r])).values()];
 const films=unique.map(row=>{
  const tags=byId.get(row.id)??[];
  const projectLinked=Boolean(row.workshopId&&references.has(row.workshopId));
  return {...row,tags,projectLinked};
 });
 const known=new Set(films.map(f=>f.id));
 const knownWorkshops=new Set(films.flatMap(f=>f.workshopId?[f.workshopId]:[]));
 const unavailable=entries.filter(e=>!known.has(e.filmId));
 const unavailableProjectReferences=[...references].filter(id=>!knownWorkshops.has(id));
 return {films,unavailable,unavailableProjectReferences,counts:{collection:films.filter(f=>f.tags.length||f.projectLinked).length,want:films.filter(f=>f.tags.includes("want")).length,seen:films.filter(f=>f.tags.includes("seen")).length,study:films.filter(f=>f.tags.includes("study")).length,inspiration:films.filter(f=>f.tags.includes("inspiration")||f.projectLinked).length}};
}
export type FilmLibrary=ReturnType<typeof buildFilmLibrary>;
function normalize(s:string){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/ø/g,"o").replace(/æ/g,"ae").replace(/œ/g,"oe");}
export function filterFilmLibrary(library:FilmLibrary,filter:FilmLibraryFilter,query:string){
 const words=normalize(query.trim()).split(/\s+/).filter(Boolean);
 return library.films.filter(f=>{
  const selected=filter==="catalogue"||(filter==="collection"?(f.tags.length>0||f.projectLinked):f.tags.includes(filter)||(filter==="inspiration"&&f.projectLinked));
  return selected&&words.every(w=>normalize([f.title,f.original,f.year,...f.directors].join(" ")).includes(w));
 }).sort((a,b)=>a.title.localeCompare(b.title)||a.year-b.year||a.id.localeCompare(b.id));
}
export function exportFilmLibrary(entries:readonly FilmLibraryEntry[]){return JSON.stringify({version:1,entries},null,2);}
