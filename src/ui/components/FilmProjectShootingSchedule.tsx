import {useState} from "react";
import type {FilmWorkLanguage} from "../../core/filmWorkLanguage";
import type {FilmProject} from "../../core/filmPersonalProjects";
import {MAX_SHOOTING_DAYS,SHOOT_LOCATION_LIMIT,SHOOT_CAST_LIMIT,SHOOT_EQUIPMENT_LIMIT,addShootingDay,updateShootingDay,shootingCoverage,shootingDaysForExport,type ShootingDay} from "../../core/filmProjectShootingSchedule";
export const shootingCopy={
  "nb": {
    "title": "Opptaksplan",
    "intro": "Planlegg produksjonsdager og knytt manusets scener til dem. En scene kan fordeles over flere dager.",
    "day": "Produksjonsdag",
    "add": "Legg til dag",
    "date": "Dato (valgfri)",
    "location": "Lokasjon",
    "cast": "Skuespillere og medvirkende",
    "equipment": "Utstyr og praktiske behov",
    "scenes": "Scener på denne dagen",
    "scene": "Scene",
    "coverage": "Scener med planlagt produksjonsdag",
    "empty": "Ingen produksjonsdager ennå.",
    "noScenes": "Legg til scener i manusverkstedet først.",
    "delete": "Slett dag",
    "confirm": "Bekreft sletting",
    "cancel": "Avbryt",
    "include": "Inkluder privat opptaksplan i eksporten",
    "local": "Planen lagres lokalt. Bruk gjerne rollenavn fremfor kontaktopplysninger. Planlagte scener er ikke det samme som ferdige opptak."
  },
  "en": {
    "title": "Shooting schedule",
    "intro": "Plan production days and assign script scenes. A scene may span several days.",
    "day": "Production day",
    "add": "Add day",
    "date": "Date (optional)",
    "location": "Location",
    "cast": "Cast and participants",
    "equipment": "Equipment and practical needs",
    "scenes": "Scenes on this day",
    "scene": "Scene",
    "coverage": "Scenes with a planned production day",
    "empty": "No production days yet.",
    "noScenes": "Add scenes in the screenplay workshop first.",
    "delete": "Delete day",
    "confirm": "Confirm deletion",
    "cancel": "Cancel",
    "include": "Include private shooting schedule in export",
    "local": "The plan is stored locally. Prefer role names to contact details. Scheduled scenes are not completed footage."
  },
  "fr": {
    "title": "Plan de tournage",
    "intro": "Planifiez les journées et attribuez les scènes du scénario. Une scène peut couvrir plusieurs jours.",
    "day": "Journée de production",
    "add": "Ajouter une journée",
    "date": "Date (facultative)",
    "location": "Lieu",
    "cast": "Interprètes et participants",
    "equipment": "Matériel et besoins pratiques",
    "scenes": "Scènes de cette journée",
    "scene": "Scène",
    "coverage": "Scènes avec une journée prévue",
    "empty": "Aucune journée prévue.",
    "noScenes": "Ajoutez d’abord des scènes dans l’atelier de scénario.",
    "delete": "Supprimer la journée",
    "confirm": "Confirmer la suppression",
    "cancel": "Annuler",
    "include": "Inclure le plan de tournage privé dans l’export",
    "local": "Le plan est stocké localement. Préférez les noms de rôles aux coordonnées personnelles. Les scènes planifiées ne sont pas des prises terminées."
  },
  "pt": {
    "title": "Plano de rodagem",
    "intro": "Planeie os dias de produção e atribua cenas do argumento. Uma cena pode ocupar vários dias.",
    "day": "Dia de produção",
    "add": "Adicionar dia",
    "date": "Data (opcional)",
    "location": "Local",
    "cast": "Elenco e participantes",
    "equipment": "Equipamento e necessidades práticas",
    "scenes": "Cenas deste dia",
    "scene": "Cena",
    "coverage": "Cenas com dia de produção planeado",
    "empty": "Ainda não há dias de produção.",
    "noScenes": "Adicione primeiro cenas na oficina de argumento.",
    "delete": "Eliminar dia",
    "confirm": "Confirmar eliminação",
    "cancel": "Cancelar",
    "include": "Incluir plano de rodagem privado na exportação",
    "local": "O plano fica guardado localmente. Prefira nomes de papéis a contactos pessoais. Cenas planeadas não são imagens concluídas."
  }
} as const;
export function shootingExportLines(project:FilmProject,language:FilmWorkLanguage,include:boolean,includeSceneTitles:boolean):string[]{
 const scenes=project.scenes??[],days=shootingDaysForExport(project.shootingDays,scenes,include),t=shootingCopy[language];
 if(!days?.length)return [];
 return ["",t.title,...days.flatMap((d,i)=>["",t.day+" "+(i+1)+(d.date?" · "+d.date:""),t.location+": "+d.location,t.cast+": "+d.cast,t.equipment+": "+d.equipment,t.scenes+": "+d.sceneIds.map(id=>{const index=scenes.findIndex(s=>s.id===id),name=scenes[index]?.title.trim();return t.scene+" "+(index+1)+(includeSceneTitles&&name?" — "+name:"");}).join(", ")])];
}
export function FilmProjectShootingSchedule({project,language,onChange}:{readonly project:FilmProject;readonly language:FilmWorkLanguage;readonly onChange:(days:readonly ShootingDay[])=>void}){
 const t=shootingCopy[language],days=project.shootingDays??[],scenes=project.scenes??[],coverage=shootingCoverage(days,scenes);
 const [expanded,setExpanded]=useState(""),[confirm,setConfirm]=useState("");
 return <section className="film-capstone film-project-shooting-schedule"><h4>{t.title}</h4><p>{t.intro}</p>
 <p data-shooting-coverage="true">{coverage.scheduled}/{coverage.total} · {t.coverage}</p>
 <button type="button" className="filmverket-secondary-action" data-add-shooting-day="true" disabled={days.length>=MAX_SHOOTING_DAYS} onClick={()=>{const id="day_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,10);const next=addShootingDay(days,id);if(next!==days){onChange(next);setExpanded(id);setConfirm("");}}}>{t.add} ({days.length}/{MAX_SHOOTING_DAYS})</button>
 {!days.length&&<p>{t.empty}</p>}
 {days.map((d,i)=><article key={d.id} data-shooting-day={d.id} style={{minWidth:0,overflowWrap:"anywhere"}}>
 <button type="button" className="filmverket-secondary-action" data-open-shooting-day="true" aria-expanded={expanded===d.id} onClick={()=>{setExpanded(expanded===d.id?"":d.id);setConfirm("");}}>{t.day} {i+1}{d.date?" · "+d.date:""}{d.location?" · "+d.location:""}</button>
 {expanded===d.id&&<>
 <label>{t.date}<input type="date" data-shooting-date="true" min="1900-01-01" max="9999-12-31" value={d.date} onChange={e=>onChange(updateShootingDay(days,d.id,{date:e.target.value},scenes))}/></label>
 <label>{t.location}<input type="text" data-shooting-location="true" maxLength={SHOOT_LOCATION_LIMIT} value={d.location} onChange={e=>onChange(updateShootingDay(days,d.id,{location:e.target.value},scenes))}/></label>
 <label>{t.cast}<textarea data-shooting-cast="true" maxLength={SHOOT_CAST_LIMIT} value={d.cast} onChange={e=>onChange(updateShootingDay(days,d.id,{cast:e.target.value},scenes))}/></label>
 <label>{t.equipment}<textarea data-shooting-equipment="true" maxLength={SHOOT_EQUIPMENT_LIMIT} value={d.equipment} onChange={e=>onChange(updateShootingDay(days,d.id,{equipment:e.target.value},scenes))}/></label>
 <h5>{t.scenes}</h5>{!scenes.length&&<p>{t.noScenes}</p>}
 {scenes.map((s,j)=><label key={s.id} className="capstone-check"><input type="checkbox" data-scheduled-scene={s.id} checked={d.sceneIds.includes(s.id)} onChange={e=>onChange(updateShootingDay(days,d.id,{sceneIds:e.target.checked?[...d.sceneIds,s.id]:d.sceneIds.filter(id=>id!==s.id)},scenes))}/>{t.scene} {j+1}{s.title.trim()?" — "+s.title:""}</label>)}
 <div className="film-guide-filters">{confirm===d.id?<><button type="button" data-confirm-shooting-delete="true" onClick={()=>{onChange(days.filter(x=>x.id!==d.id));setExpanded("");setConfirm("");}}>{t.confirm}</button><button type="button" onClick={()=>setConfirm("")}>{t.cancel}</button></>:<button type="button" data-delete-shooting-day="true" onClick={()=>setConfirm(d.id)}>{t.delete}</button>}</div>
 </>}</article>)}
 <p className="film-workshop-notice">{t.local}</p></section>;
}
