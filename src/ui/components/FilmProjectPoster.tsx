import {useState,useRef} from "react";
import {downloadLocalBlob,renderPosterPng} from "./filmPosterDownload";
import type {FilmWorkLanguage} from "../../core/filmWorkLanguage";
import type {FilmProject,ProjectFormat} from "../../core/filmPersonalProjects";
import {DEFAULT_POSTER,POSTER_PALETTES,POSTER_TYPE,POSTER_LAYOUTS,POSTER_MOTIFS,MAX_POSTER_INPUT_BYTES,validPosterImage,type ProjectPoster} from "../../core/filmProjectPoster";
const copy={
  "nb": {
    "title": "Filmplakatverksted",
    "intro": "Utform prosjektets cover. Arbeidstittelen hentes fra prosjektet.",
    "palette": "Fargepalett",
    "type": "Typografi",
    "layout": "Tittelplassering",
    "motif": "Grafisk motiv",
    "image": "Velg eget bilde",
    "apply": "Bruk bildet",
    "remove": "Fjern bilde",
    "reset": "Nullstill plakat",
    "pending": "Bildet er klart. Velg Bruk bildet for å lagre.",
    "error": "Bildet kunne ikke brukes. Velg JPEG, PNG eller WebP under 8 MB.",
    "local": "Bilder komprimeres og lagres på denne enheten. Ingen opplasting til server eller automatisk deling.",
    "palettes": [
      "Filmformat",
      "Sort",
      "Papir",
      "Rust",
      "Hav"
    ],
    "types": [
      "Sans serif",
      "Serif",
      "Monospace"
    ],
    "layouts": [
      "Nederst",
      "Midtstilt",
      "Øverst"
    ],
    "motifs": [
      "Geometri",
      "Horisont",
      "Sirkler",
      "Uten motiv"
    ]
  },
  "en": {
    "title": "Film poster workshop",
    "intro": "Design the project cover. The working title comes from the project.",
    "palette": "Palette",
    "type": "Typography",
    "layout": "Title placement",
    "motif": "Graphic motif",
    "image": "Choose your own image",
    "apply": "Use image",
    "remove": "Remove image",
    "reset": "Reset poster",
    "pending": "Image ready. Select Use image to save.",
    "error": "Image could not be used. Choose JPEG, PNG or WebP under 8 MB.",
    "local": "Images are compressed and stored on this device. No server upload or automatic sharing.",
    "palettes": [
      "Film format",
      "Ink",
      "Paper",
      "Rust",
      "Ocean"
    ],
    "types": [
      "Sans serif",
      "Serif",
      "Monospace"
    ],
    "layouts": [
      "Bottom",
      "Center",
      "Top"
    ],
    "motifs": [
      "Geometry",
      "Horizon",
      "Rings",
      "No motif"
    ]
  },
  "fr": {
    "title": "Atelier d’affiche",
    "intro": "Créez la couverture du projet. Le titre vient du projet.",
    "palette": "Palette",
    "type": "Typographie",
    "layout": "Placement du titre",
    "motif": "Motif graphique",
    "image": "Choisir votre image",
    "apply": "Utiliser l’image",
    "remove": "Retirer l’image",
    "reset": "Réinitialiser l’affiche",
    "pending": "Image prête. Sélectionnez Utiliser l’image pour enregistrer.",
    "error": "Image inutilisable. Choisissez JPEG, PNG ou WebP de moins de 8 Mo.",
    "local": "Images compressées et stockées sur cet appareil, sans envoi au serveur ni partage automatique.",
    "palettes": [
      "Format du film",
      "Encre",
      "Papier",
      "Rouille",
      "Océan"
    ],
    "types": [
      "Sans sérif",
      "Sérif",
      "Monospace"
    ],
    "layouts": [
      "Bas",
      "Centre",
      "Haut"
    ],
    "motifs": [
      "Géométrie",
      "Horizon",
      "Cercles",
      "Sans motif"
    ]
  },
  "pt": {
    "title": "Oficina de cartaz",
    "intro": "Crie a capa do projeto. O título vem do projeto.",
    "palette": "Paleta",
    "type": "Tipografia",
    "layout": "Posição do título",
    "motif": "Motivo gráfico",
    "image": "Escolher imagem própria",
    "apply": "Usar imagem",
    "remove": "Retirar imagem",
    "reset": "Repor cartaz",
    "pending": "Imagem pronta. Selecione Usar imagem para guardar.",
    "error": "Imagem inválida. Escolha JPEG, PNG ou WebP com menos de 8 MB.",
    "local": "Imagens comprimidas e guardadas neste dispositivo. Sem envio ao servidor ou partilha automática.",
    "palettes": [
      "Formato do filme",
      "Tinta",
      "Papel",
      "Ferrugem",
      "Oceano"
    ],
    "types": [
      "Sem serifa",
      "Com serifa",
      "Monoespaçada"
    ],
    "layouts": [
      "Em baixo",
      "Centro",
      "Em cima"
    ],
    "motifs": [
      "Geometria",
      "Horizonte",
      "Círculos",
      "Sem motivo"
    ]
  }
} as const;
export function FilmPosterCover({title,format,formatLabel,poster=DEFAULT_POSTER}:{readonly title:string;readonly format:ProjectFormat;readonly formatLabel:string;readonly poster?:ProjectPoster}){
 return <div className="film-project-cover film-custom-poster" data-format={format} data-palette={poster.palette} data-typography={poster.typography} data-layout={poster.layout} data-motif={poster.motif} data-has-image={!!poster.image}>
 {poster.image&&<img src={poster.image} alt="" className="film-poster-photo"/>}
 <svg viewBox="0 0 120 180" aria-hidden="true" focusable="false">
 {poster.motif==="geometry"&&<><rect x="8" y="8" width="104" height="164" rx="2" fill="none" stroke="currentColor" strokeWidth=".7" opacity=".45"/><path d="M8 108L112 24M8 132L112 48" stroke="currentColor" strokeWidth="2" opacity=".15"/><circle cx="93" cy="36" r="21" fill="currentColor" opacity=".1"/></>}
 {poster.motif==="horizon"&&<><circle cx="84" cy="49" r="24" fill="currentColor" opacity=".18"/><path d="M0 125L36 82L76 128L120 96V180H0Z" fill="currentColor" opacity=".15"/></>}
 {poster.motif==="rings"&&[16,30,44,58].map(r=><circle key={r} cx="60" cy="85" r={r} fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".18"/>)}
 </svg><small>{formatLabel}</small><strong>{title}</strong></div>;
}
async function compressPoster(file:File):Promise<string>{
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>MAX_POSTER_INPUT_BYTES||file.size===0)throw Error("image");
 const url=URL.createObjectURL(file);
 try{
  const img=new Image();await new Promise<void>((resolve,reject)=>{img.onload=()=>resolve();img.onerror=()=>reject(Error("decode"));img.src=url;});
  if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth*img.naturalHeight>40000000)throw Error("dimensions");
  const canvas=document.createElement("canvas");const ctx=canvas.getContext("2d");if(!ctx)throw Error("canvas");
  for(const width of [480,360,240]){
   canvas.width=width;canvas.height=Math.round(width*1.5);
   const scale=Math.max(canvas.width/img.naturalWidth,canvas.height/img.naturalHeight),w=img.naturalWidth*scale,h=img.naturalHeight*scale;
   ctx.fillStyle="#20252d";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,(canvas.width-w)/2,(canvas.height-h)/2,w,h);
   for(const quality of [.8,.65,.45]){const data=canvas.toDataURL("image/jpeg",quality);if(validPosterImage(data))return data;}
  }
  throw Error("size");
 }finally{URL.revokeObjectURL(url);}
}
export function FilmProjectPoster({project,language,title,formatLabel,onChange}:{readonly project:FilmProject;readonly language:FilmWorkLanguage;readonly title:string;readonly formatLabel:string;readonly onChange:(poster:ProjectPoster)=>void}){
 const t=copy[language],poster=project.poster??DEFAULT_POSTER;
 const [pending,setPending]=useState(""),[error,setError]=useState(false),[busy,setBusy]=useState(false);
 const request=useRef(0);
 const [exporting,setExporting]=useState(false),[exportError,setExportError]=useState(false);
 const exportText={nb:["Last ned plakat som PNG","Kunne ikke eksportere plakaten."],en:["Download poster as PNG","Could not export poster."],fr:["Télécharger l’affiche PNG","Impossible d’exporter l’affiche."],pt:["Descarregar cartaz PNG","Não foi possível exportar o cartaz."]}[language];
 async function exportPoster(){setExporting(true);setExportError(false);try{downloadLocalBlob(await renderPosterPng(title,project.format,formatLabel,poster),"filmwork-poster-"+project.id+".png");}catch{setExportError(true);}finally{setExporting(false);}}
 async function choose(file:File){
  const current=++request.current;setPending("");setError(false);setBusy(true);
  try{const data=await compressPoster(file);if(current===request.current)setPending(data);}
  catch{if(current===request.current)setError(true);}
  finally{if(current===request.current)setBusy(false);}
 }
 function clear(){++request.current;setPending("");setError(false);setBusy(false);}
 return <section className="film-capstone film-poster-workshop"><h4>{t.title}</h4><p>{t.intro}</p>
 <div className="film-poster-editor-grid"><div className="film-poster-preview"><FilmPosterCover title={title} format={project.format} formatLabel={formatLabel} poster={pending?{...poster,image:pending}:poster}/></div>
 <div className="film-poster-controls">
 <label>{t.palette}<select data-poster-palette="true" value={poster.palette} onChange={e=>{const value=POSTER_PALETTES.find(v=>v===e.target.value);if(value)onChange({...poster,palette:value});}}>{POSTER_PALETTES.map((v,i)=><option key={v} value={v}>{t.palettes[i]}</option>)}</select></label>
 <label>{t.type}<select data-poster-type="true" value={poster.typography} onChange={e=>{const value=POSTER_TYPE.find(v=>v===e.target.value);if(value)onChange({...poster,typography:value});}}>{POSTER_TYPE.map((v,i)=><option key={v} value={v}>{t.types[i]}</option>)}</select></label>
 <label>{t.layout}<select data-poster-layout="true" value={poster.layout} onChange={e=>{const value=POSTER_LAYOUTS.find(v=>v===e.target.value);if(value)onChange({...poster,layout:value});}}>{POSTER_LAYOUTS.map((v,i)=><option key={v} value={v}>{t.layouts[i]}</option>)}</select></label>
 <label>{t.motif}<select data-poster-motif="true" value={poster.motif} onChange={e=>{const value=POSTER_MOTIFS.find(v=>v===e.target.value);if(value)onChange({...poster,motif:value});}}>{POSTER_MOTIFS.map((v,i)=><option key={v} value={v}>{t.motifs[i]}</option>)}</select></label>
 <label>{t.image}<input type="file" data-poster-file="true" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={e=>{const file=e.target.files?.[0];e.target.value="";if(file)void choose(file);}}/></label>
 {pending&&<><p role="status">{t.pending}</p><button type="button" data-apply-poster="true" onClick={()=>{onChange({...poster,image:pending});clear();}}>{t.apply}</button></>}
 {error&&<p role="alert">{t.error}</p>}
 {poster.image&&<button type="button" data-remove-poster-image="true" onClick={()=>{clear();onChange({...poster,image:""});}}>{t.remove}</button>}
 <button type="button" data-download-poster="true" disabled={exporting||!!pending||busy} onClick={()=>void exportPoster()}>{exportText[0]}</button>
 {exportError&&<p role="alert">{exportText[1]}</p>}
 <button type="button" data-reset-poster="true" onClick={()=>{clear();onChange(DEFAULT_POSTER);}}>{t.reset}</button>
 </div></div><p className="film-workshop-notice">{t.local}</p></section>;
}
