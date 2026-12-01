import { useMemo, useState } from "react";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import type { SourceBackedCaseWorkshop } from "../data/scenarioProductionSourceWorkshops";
import { compareFilmCrafts, searchStudyFilms, MAX_FILM_NOTE_LENGTH, type FilmNotes } from "../../core/filmWorkshopStudy";

const copy = {
  nb: { notebook:"Min filmnotatbok", note:"Mine filmnotater", hint:"Hva la du merke til? Hvilke grep vil du prøve i egen film?", save:"Lagre notat", clear:"Slett notat", unsaved:"Ulagrede endringer", saved:"Lagret på denne enheten", failed:"Kunne ikke lagre permanent. Notatet beholdes i denne økten.", local:"Private, lokale notater. De er ikke med i sikkerhetskopien av verkstedsvar og synkroniseres ikke.", empty:"Ingen filmnotater ennå.", open:"Åpne verksted", compare:"Sammenlign filmer", intro:"Se kildebaserte produksjonsgrep side om side. Manglende dekning betyr ikke at filmen mangler dette fagområdet.", first:"Film A", second:"Film B", search:"Søk etter film, år eller regissør", pick:"Velg film", shared:"Felles fagområde", different:"Ulik dekning", missing:"Ingen oppgave om dette fagområdet i verkstedet.", sources:"Kilder", sourceNote:"Verkstedforklaringer under redaksjonell gjennomgang.", camera:"Foto", editing:"Klipping", sound:"Lyd", animation:"Animasjon", research:"Research og produksjon", export:"Eksporter notater (tekst)", downloadError:"Kunne ikke eksportere notatene." },
  en: { notebook:"My film notebook", note:"My film notes", hint:"What did you notice? Which techniques would you try in your own film?", save:"Save note", clear:"Delete note", unsaved:"Unsaved changes", saved:"Saved on this device", failed:"Permanent storage unavailable. The note remains in this session.", local:"Private, local notes. They are not included in workshop-answer backups or synchronized.", empty:"No film notes yet.", open:"Open workshop", compare:"Compare films", intro:"Compare source-backed production techniques side by side. Missing coverage does not mean the film lacks that craft.", first:"Film A", second:"Film B", search:"Search title, year or director", pick:"Choose film", shared:"Shared craft", different:"Different coverage", missing:"No exercise about this craft in the workshop.", sources:"Sources", sourceNote:"Workshop explanations under editorial review.", camera:"Cinematography", editing:"Editing", sound:"Sound", animation:"Animation", research:"Research and production", export:"Export notes (text)", downloadError:"Could not export notes." },
  fr: { notebook:"Mon carnet de cinéma", note:"Mes notes sur le film", hint:"Qu’avez-vous remarqué ? Quelles techniques essayer dans votre propre film ?", save:"Enregistrer la note", clear:"Supprimer la note", unsaved:"Modifications non enregistrées", saved:"Enregistré sur cet appareil", failed:"Stockage permanent indisponible. Note conservée pendant cette session.", local:"Notes privées et locales, non incluses dans la sauvegarde des réponses et non synchronisées.", empty:"Pas encore de notes.", open:"Ouvrir l’atelier", compare:"Comparer les films", intro:"Comparez les techniques documentées. Une couverture absente ne signifie pas que le film ignore ce domaine.", first:"Film A", second:"Film B", search:"Titre, année ou réalisation", pick:"Choisir un film", shared:"Domaine commun", different:"Couverture différente", missing:"Aucun exercice sur ce domaine dans cet atelier.", sources:"Sources", sourceNote:"Explications en révision éditoriale.", camera:"Image", editing:"Montage", sound:"Son", animation:"Animation", research:"Recherche et production", export:"Exporter les notes (texte)", downloadError:"Impossible d’exporter les notes." },
  pt: { notebook:"O meu caderno de cinema", note:"As minhas notas sobre o filme", hint:"O que reparou? Que técnicas experimentaria no seu próprio filme?", save:"Guardar nota", clear:"Eliminar nota", unsaved:"Alterações não guardadas", saved:"Guardado neste dispositivo", failed:"Armazenamento permanente indisponível. Nota mantida nesta sessão.", local:"Notas privadas e locais, não incluídas na cópia das respostas nem sincronizadas.", empty:"Ainda não há notas.", open:"Abrir oficina", compare:"Comparar filmes", intro:"Compare técnicas de produção documentadas. A ausência de cobertura não significa que o filme não use essa área.", first:"Filme A", second:"Filme B", search:"Título, ano ou realização", pick:"Escolher filme", shared:"Área comum", different:"Cobertura diferente", missing:"Nenhum exercício sobre esta área na oficina.", sources:"Fontes", sourceNote:"Explicações em revisão editorial.", camera:"Fotografia", editing:"Montagem", sound:"Som", animation:"Animação", research:"Investigação e produção", export:"Exportar notas (texto)", downloadError:"Não foi possível exportar as notas." },
} satisfies Record<FilmWorkLanguage,Record<string,string>>;

type StudyFilm = { readonly id:string; readonly workshopId:string; readonly title:string; readonly year:number; readonly directors:readonly string[]; readonly workshop:SourceBackedCaseWorkshop };

export function FilmNoteEditor({id,notes,language,onSave}:{readonly id:string;readonly notes:FilmNotes;readonly language:FilmWorkLanguage;readonly onSave:(id:string,text:string)=>boolean}) {
  const ui=copy[language];
  const original=notes[id]??"";
  const [draft,setDraft]=useState(original);
  const [status,setStatus]=useState<"saved"|"failed"|null>(null);
  function save(text:string) { setStatus(onSave(id,text)?"saved":"failed"); setDraft(text); }
  return <section className="film-workshop-progress film-study-note">
    <h3>{ui.note}</h3><p>{ui.local}</p>
    <label>{ui.hint}<textarea rows={5} maxLength={MAX_FILM_NOTE_LENGTH} value={draft} onChange={e=>{setDraft(e.target.value);setStatus(null);}} /></label>
    <small>{draft.length}/{MAX_FILM_NOTE_LENGTH} {draft!==original?ui.unsaved:""}</small>
    <div className="film-guide-filters"><button type="button" disabled={draft===original} onClick={()=>save(draft.trim()?draft:"")}>{ui.save}</button><button type="button" disabled={!draft&&!original} onClick={()=>save("")}>{ui.clear}</button></div>
    {status&&<p role="status">{ui[status]}</p>}
  </section>;
}

function FilmPicker({rows,id,onSelect,label,language,excluded}:{readonly rows:readonly StudyFilm[];readonly id:string;readonly onSelect:(id:string)=>void;readonly label:string;readonly language:FilmWorkLanguage;readonly excluded:string}) {
  const ui=copy[language];
  const [query,setQuery]=useState("");
  const options=useMemo(()=>searchStudyFilms(rows,query).filter(row=>row.id!==excluded),[rows,query,excluded]);
  const selected=rows.find(row=>row.id===id);
  const visible=selected&&!options.some(row=>row.id===selected.id)?[selected,...options]:options;
  return <div className="film-study-picker"><strong>{label}</strong><label>{ui.search}<input type="search" value={query} onChange={e=>setQuery(e.target.value)}/></label><label>{ui.pick}<select value={id} onChange={e=>onSelect(e.target.value)}><option value="">{ui.pick}</option>{visible.map(row=><option key={row.id} value={row.id}>{row.title} ({row.year})</option>)}</select></label></div>;
}

export function FilmStudyWorkspace({rows,notes,language,onOpen}:{readonly rows:readonly StudyFilm[];readonly notes:FilmNotes;readonly language:FilmWorkLanguage;readonly onOpen:(id:string)=>void}) {
  const ui=copy[language];
  const [left,setLeft]=useState("");
  const [right,setRight]=useState("");
  const [limit,setLimit]=useState(24);
  const [exportFailed,setExportFailed]=useState(false);
  const noted=rows.filter(row=>Boolean(notes[row.workshopId]));
  const a=rows.find(row=>row.id===left), b=rows.find(row=>row.id===right);
  const comparison=a&&b?compareFilmCrafts({id:a.id,questions:a.workshop.questions},{id:b.id,questions:b.workshop.questions}):[];
  function exportNotes(){
    try {
      const content=noted.map(row=>row.title+" ("+row.year+")\n"+notes[row.workshopId]).join("\n\n---\n\n");
      const url=URL.createObjectURL(new Blob([content],{type:"text/plain;charset=utf-8"}));
      const link=document.createElement("a"); link.href=url;link.download="filmwork-notes.txt";document.body.appendChild(link);link.click();link.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);
      setExportFailed(false);
    }catch{setExportFailed(true);}
  }
  function evidence(row:StudyFilm, questions:typeof row.workshop.questions){
    return <div className="film-study-evidence"><strong>{row.title} ({row.year})</strong>{questions.length?questions.map(q=><article key={q.id}><h4>{q.prompt[language]}</h4><p>{q.explanation[language]}</p><details><summary>{ui.sources}</summary><ul>{row.workshop.sources.filter(s=>q.sourceIds.includes(s.id)).map(s=><li key={s.id}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a><small>{s.publisher}</small></li>)}</ul></details></article>):<p>{ui.missing}</p>}<button type="button" className="filmverket-secondary-action" onClick={()=>onOpen(row.id)}>{ui.open}</button></div>;
  }
  return <>
    <section className="film-workshop-progress"><h3>{ui.notebook}</h3><p>{ui.local}</p>
      {noted.length?<div className="film-workshop-portfolio-list">{noted.slice(0,limit).map(row=><button className="film-guide-card" type="button" key={row.id} onClick={()=>onOpen(row.id)}><strong>{row.title} ({row.year})</strong><span className="film-study-note-preview">{notes[row.workshopId]}</span></button>)}</div>:<p>{ui.empty}</p>}
      {noted.length>limit&&<button type="button" className="filmverket-secondary-action" onClick={()=>setLimit(n=>n+24)}>{ui.open} +24</button>}
      <button type="button" className="filmverket-secondary-action" disabled={!noted.length} onClick={exportNotes}>{ui.export}</button>{exportFailed&&<p role="alert">{ui.downloadError}</p>}
    </section>
    <section className="film-workshop-progress"><h3>{ui.compare}</h3><p>{ui.intro}</p>
      <div className="film-study-columns"><FilmPicker rows={rows} id={left} onSelect={setLeft} excluded={right} label={ui.first} language={language}/><FilmPicker rows={rows} id={right} onSelect={setRight} excluded={left} label={ui.second} language={language}/></div>
      {a&&b&&comparison.map(item=><section key={item.area} className="film-study-comparison"><h4>{ui[item.area]} · {item.shared?ui.shared:ui.different}</h4><div className="film-study-columns">{evidence(a,item.left)}{evidence(b,item.right)}</div></section>)}
      {a&&b&&<p className="film-workshop-notice">{ui.sourceNote}</p>}
    </section>
  </>;
}
