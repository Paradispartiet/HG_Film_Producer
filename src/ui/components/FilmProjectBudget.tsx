import {useState} from "react";
import type {FilmWorkLanguage} from "../../core/filmWorkLanguage";
import type {FilmProject} from "../../core/filmPersonalProjects";
import {BUDGET_CATEGORIES,BUDGET_CURRENCIES,MAX_BUDGET_ITEMS,BUDGET_LABEL_LIMIT,MAX_BUDGET_AMOUNT,parseBudgetAmount,addBudgetItem,updateBudgetItem,budgetSummary,budgetForExport,type ProjectBudget} from "../../core/filmProjectBudget";
export const budgetCopy={
  "nb": {
    "title": "Produksjonsbudsjett",
    "intro": "Planlegg ressursbruk og registrer faktiske utgifter. Beløpene er dine egne estimater og registreringer.",
    "currency": "Valuta",
    "locked": "Valuta kan bare endres før første kostnadspost. Ingen automatisk valutaomregning.",
    "add": "Ny kostnadspost",
    "item": "Kostnadspost",
    "label": "Beskrivelse",
    "category": "Kategori",
    "planned": "Planlagt",
    "actual": "Registrert utgift",
    "remaining": "Ubrukt budsjett (registrert)",
    "over": "Registrert over budsjett",
    "recorded": "Poster med registrert utgift",
    "unknown": "Ikke registrert",
    "remove": "Slett post",
    "confirm": "Bekreft sletting",
    "cancel": "Avbryt",
    "invalid": "Skriv et beløp fra 0 til 1 000 000 med inntil to desimaler.",
    "save": "Lagre beløp",
    "include": "Inkluder privat produksjonsbudsjett i eksporten",
    "local": "Lagres lokalt. Dette er en plan, ikke regnskap; ukjente utgifter er ikke nullutgifter.",
    "categories": [
      "Utvikling",
      "Medvirkende",
      "Filmteam",
      "Utstyr",
      "Lokasjoner",
      "Reise og opphold",
      "Etterarbeid",
      "Rettigheter",
      "Reserve"
    ]
  },
  "en": {
    "title": "Production budget",
    "intro": "Plan resources and record actual expenses. Amounts are your own estimates and records.",
    "currency": "Currency",
    "locked": "Currency can only change before the first cost item. No automatic currency conversion.",
    "add": "New cost item",
    "item": "Cost item",
    "label": "Description",
    "category": "Category",
    "planned": "Planned",
    "actual": "Recorded expense",
    "remaining": "Unspent budget (recorded)",
    "over": "Recorded over budget",
    "recorded": "Items with a recorded expense",
    "unknown": "Not recorded",
    "remove": "Delete item",
    "confirm": "Confirm deletion",
    "cancel": "Cancel",
    "invalid": "Enter an amount from 0 to 1,000,000 with up to two decimal places.",
    "save": "Save amount",
    "include": "Include private production budget in export",
    "local": "Stored locally. This is a plan, not accounting; unknown expenses are not zero expenses.",
    "categories": [
      "Development",
      "Cast",
      "Crew",
      "Equipment",
      "Locations",
      "Travel and accommodation",
      "Post-production",
      "Rights",
      "Contingency"
    ]
  },
  "fr": {
    "title": "Budget de production",
    "intro": "Planifiez les ressources et enregistrez les dépenses réelles. Les montants sont vos estimations et saisies.",
    "currency": "Devise",
    "locked": "La devise ne change qu’avant le premier poste. Aucune conversion automatique.",
    "add": "Nouveau poste",
    "item": "Poste",
    "label": "Description",
    "category": "Catégorie",
    "planned": "Prévu",
    "actual": "Dépense enregistrée",
    "remaining": "Budget non dépensé (enregistré)",
    "over": "Dépassement enregistré",
    "recorded": "Postes avec dépense enregistrée",
    "unknown": "Non enregistré",
    "remove": "Supprimer le poste",
    "confirm": "Confirmer la suppression",
    "cancel": "Annuler",
    "invalid": "Saisissez un montant de 0 à 1 000 000 avec deux décimales au maximum.",
    "save": "Enregistrer le montant",
    "include": "Inclure le budget privé dans l’export",
    "local": "Stocké localement. Ce plan n’est pas une comptabilité ; les dépenses inconnues ne sont pas nulles.",
    "categories": [
      "Développement",
      "Interprètes",
      "Équipe",
      "Matériel",
      "Lieux",
      "Voyage et hébergement",
      "Postproduction",
      "Droits",
      "Réserve"
    ]
  },
  "pt": {
    "title": "Orçamento de produção",
    "intro": "Planeie recursos e registe despesas reais. Os valores são estimativas e registos seus.",
    "currency": "Moeda",
    "locked": "A moeda só pode mudar antes da primeira rubrica. Sem conversão automática.",
    "add": "Nova rubrica",
    "item": "Rubrica",
    "label": "Descrição",
    "category": "Categoria",
    "planned": "Planeado",
    "actual": "Despesa registada",
    "remaining": "Orçamento não gasto (registado)",
    "over": "Excesso registado",
    "recorded": "Rubricas com despesa registada",
    "unknown": "Não registado",
    "remove": "Eliminar rubrica",
    "confirm": "Confirmar eliminação",
    "cancel": "Cancelar",
    "invalid": "Introduza um valor de 0 a 1 000 000 com até duas casas decimais.",
    "save": "Guardar valor",
    "include": "Incluir orçamento privado na exportação",
    "local": "Guardado localmente. É um plano, não contabilidade; despesas desconhecidas não são despesas nulas.",
    "categories": [
      "Desenvolvimento",
      "Elenco",
      "Equipa",
      "Equipamento",
      "Locais",
      "Viagem e alojamento",
      "Pós-produção",
      "Direitos",
      "Reserva"
    ]
  }
} as const;
const locales={nb:"nb-NO",en:"en-GB",fr:"fr-FR",pt:"pt-PT"};
const defaults={nb:"NOK",en:"GBP",fr:"EUR",pt:"EUR"} as const;
function money(value:number,currency:ProjectBudget["currency"],language:FilmWorkLanguage){return new Intl.NumberFormat(locales[language],{style:"currency",currency,currencyDisplay:"code"}).format(value/100);}
function MoneyField({value,label,kind,language,onSave}:{readonly value:number|null;readonly label:string;readonly kind:"planned"|"actual";readonly language:FilmWorkLanguage;readonly onSave:(value:number|null)=>void}){
 const t=budgetCopy[language],initial=value===null?"":String(value/100);
 const [draft,setDraft]=useState(initial),[invalid,setInvalid]=useState(false);
 function save(){
  if(kind==="actual"&&!draft.trim()){onSave(null);setInvalid(false);return;}
  const parsed=parseBudgetAmount(draft);
  if(parsed===null){setInvalid(true);return;}
  onSave(parsed);setInvalid(false);
 }
 return <div><label>{label}<input type="number" data-budget-amount={kind} min="0" max={MAX_BUDGET_AMOUNT/100} step="0.01" value={draft} onChange={e=>{setDraft(e.target.value);setInvalid(false);}}/></label>
 <button type="button" data-save-budget-amount={kind} className="filmverket-secondary-action" onClick={save}>{t.save}</button>{invalid&&<p role="alert">{t.invalid}</p>}</div>;
}
export function budgetExportLines(project:FilmProject,language:FilmWorkLanguage,include:boolean):string[]{
 const b=budgetForExport(project.budget,include),t=budgetCopy[language];if(!b)return [];
 const s=budgetSummary(b),fmt=(v:number)=>money(v,b.currency,language);
 return ["",t.title+" ("+b.currency+")",t.planned+": "+fmt(s.planned),t.actual+": "+fmt(s.actual),(s.remaining<0?t.over:t.remaining)+": "+fmt(Math.abs(s.remaining)),t.recorded+": "+s.recorded+"/"+s.total,...b.items.map((r,i)=>(i+1)+". "+t.categories[BUDGET_CATEGORIES.indexOf(r.category)]+" — "+r.label+" | "+t.planned+": "+fmt(r.planned)+" | "+t.actual+": "+(r.actual===null?t.unknown:fmt(r.actual))),t.local];
}
export function FilmProjectBudget({project,language,onChange}:{readonly project:FilmProject;readonly language:FilmWorkLanguage;readonly onChange:(budget:ProjectBudget)=>void}){
 const t=budgetCopy[language],budget=project.budget??{currency:defaults[language],items:[]},s=budgetSummary(budget),fmt=(v:number)=>money(v,budget.currency,language);
 const [expanded,setExpanded]=useState(""),[confirm,setConfirm]=useState("");
 return <section className="film-capstone film-project-budget"><h4>{t.title}</h4><p>{t.intro}</p>
 <label>{t.currency}<select data-budget-currency="true" value={budget.currency} disabled={budget.items.length>0} onChange={e=>{const currency=BUDGET_CURRENCIES.find(c=>c===e.target.value);if(currency&&!budget.items.length)onChange({...budget,currency});}}>{BUDGET_CURRENCIES.map(c=><option key={c} value={c}>{c}</option>)}</select></label><p>{t.locked}</p>
 <div className="film-academy-journey-grid"><article><strong>{t.planned}</strong><span data-budget-planned={s.planned}>{fmt(s.planned)}</span></article><article><strong>{t.actual}</strong><span data-budget-actual={s.actual}>{fmt(s.actual)}</span></article><article><strong>{s.remaining<0?t.over:t.remaining}</strong><span data-budget-remaining={s.remaining}>{fmt(Math.abs(s.remaining))}</span></article></div>
 <p data-budget-recorded={s.recorded}>{s.recorded}/{s.total} · {t.recorded}</p>
 <div className="film-academy-journey-grid">{s.categories.filter(c=>c.count>0).map(c=><article key={c.category}><strong>{t.categories[BUDGET_CATEGORIES.indexOf(c.category)]}</strong><span>{t.planned}: {fmt(c.planned)}</span><span>{t.actual}: {fmt(c.actual)}</span></article>)}</div>
 <button type="button" className="filmverket-secondary-action" data-add-budget-item="true" disabled={budget.items.length>=MAX_BUDGET_ITEMS} onClick={()=>{const id="cost_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,10);const next=addBudgetItem(budget,id);if(next!==budget){onChange(next);setExpanded(id);setConfirm("");}}}>{t.add} ({budget.items.length}/{MAX_BUDGET_ITEMS})</button>
 {budget.items.map((r,i)=><article key={r.id} data-budget-item={r.id} style={{minWidth:0,overflowWrap:"anywhere"}}>
 <button type="button" data-open-budget-item="true" className="filmverket-secondary-action" aria-expanded={expanded===r.id} onClick={()=>{setExpanded(expanded===r.id?"":r.id);setConfirm("");}}>{t.item} {i+1} · {r.label||t.categories[BUDGET_CATEGORIES.indexOf(r.category)]}</button>
 <p>{fmt(r.planned)} / {r.actual===null?t.unknown:fmt(r.actual)}</p>
 {expanded===r.id&&<>
 <label>{t.label}<input type="text" data-budget-label="true" maxLength={BUDGET_LABEL_LIMIT} value={r.label} onChange={e=>onChange(updateBudgetItem(budget,r.id,{label:e.target.value}))}/></label>
 <label>{t.category}<select data-budget-category="true" value={r.category} onChange={e=>{const category=BUDGET_CATEGORIES.find(c=>c===e.target.value);if(category)onChange(updateBudgetItem(budget,r.id,{category}));}}>{BUDGET_CATEGORIES.map((c,j)=><option key={c} value={c}>{t.categories[j]}</option>)}</select></label>
 <MoneyField key={r.id+":planned:"+r.planned} value={r.planned} kind="planned" label={t.planned} language={language} onSave={v=>{if(v!==null)onChange(updateBudgetItem(budget,r.id,{planned:v}));}}/>
 <MoneyField key={r.id+":actual:"+r.actual} value={r.actual} kind="actual" label={t.actual} language={language} onSave={v=>onChange(updateBudgetItem(budget,r.id,{actual:v}))}/>
 <div className="film-guide-filters">{confirm===r.id?<><button type="button" data-confirm-budget-delete="true" onClick={()=>{onChange({...budget,items:budget.items.filter(x=>x.id!==r.id)});setExpanded("");setConfirm("");}}>{t.confirm}</button><button type="button" onClick={()=>setConfirm("")}>{t.cancel}</button></>:<button type="button" data-delete-budget-item="true" onClick={()=>setConfirm(r.id)}>{t.remove}</button>}</div>
 </>}</article>)}
 <p className="film-workshop-notice">{t.local}</p></section>;
}
