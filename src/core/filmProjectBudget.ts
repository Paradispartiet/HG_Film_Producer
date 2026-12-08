export const BUDGET_CATEGORIES=["development","cast","crew","equipment","locations","travel","post","rights","contingency"] as const;
export const BUDGET_CURRENCIES=["NOK","EUR","USD","GBP","BRL"] as const;
export const MAX_BUDGET_ITEMS=100;
export const BUDGET_LABEL_LIMIT=120;
export const MAX_BUDGET_AMOUNT=100000000;
export type BudgetCategory=typeof BUDGET_CATEGORIES[number];
export type BudgetCurrency=typeof BUDGET_CURRENCIES[number];
export type BudgetItem={readonly id:string;readonly category:BudgetCategory;readonly label:string;readonly planned:number;readonly actual:number|null};
export type ProjectBudget={readonly currency:BudgetCurrency;readonly items:readonly BudgetItem[]};
const safeId=(id:unknown):id is string=>typeof id==="string"&&/^[a-zA-Z0-9_-]{1,80}$/.test(id)&&!["__proto__","constructor","prototype"].includes(id);
function amount(value:unknown):number|null{return typeof value==="number"&&Number.isSafeInteger(value)&&value>=0&&value<=MAX_BUDGET_AMOUNT?value:null;}
/** Integer minor units, not floating-point currency arithmetic. */
export function parseBudgetAmount(value:string):number|null{
 const v=value.trim().replace(",",".");
 if(!/^\d{1,7}(\.\d{1,2})?$/.test(v))return null;
 const [whole,decimal=""]=v.split(".");
 return amount(Number(whole)*100+Number(decimal.padEnd(2,"0")));
}
export function parseProjectBudget(value:unknown):ProjectBudget|undefined{
 if(!value||typeof value!=="object"||Array.isArray(value))return undefined;
 const v=value as Record<string,unknown>;
 const currency=BUDGET_CURRENCIES.find(c=>c===v.currency);
 if(!currency||!Array.isArray(v.items))return undefined;
 const items:BudgetItem[]=[],ids=new Set<string>();
 for(const row of v.items){
  if(!row||typeof row!=="object"||!safeId(row.id)||ids.has(row.id))continue;
  const category=BUDGET_CATEGORIES.find(c=>c===row.category);
  if(!category)continue;
  ids.add(row.id);
  items.push({id:row.id,category,label:typeof row.label==="string"?row.label.slice(0,BUDGET_LABEL_LIMIT):"",planned:amount(row.planned)??0,actual:amount(row.actual)});
  if(items.length>=MAX_BUDGET_ITEMS)break;
 }
 return {currency,items};
}
export function addBudgetItem(budget:ProjectBudget,id:string):ProjectBudget{
 if(!safeId(id)||budget.items.length>=MAX_BUDGET_ITEMS||budget.items.some(r=>r.id===id))return budget;
 return {...budget,items:[...budget.items,{id,category:"equipment",label:"",planned:0,actual:null}]};
}
export function updateBudgetItem(budget:ProjectBudget,id:string,change:Partial<Omit<BudgetItem,"id">>):ProjectBudget{
 return parseProjectBudget({...budget,items:budget.items.map(r=>r.id===id?{...r,...change,id:r.id}:r)})??budget;
}
/** Remaining is the unspent part of the recorded plan, not a forecast. */
export function budgetSummary(budget:ProjectBudget){
 const planned=budget.items.reduce((s,r)=>s+r.planned,0),actual=budget.items.reduce((s,r)=>s+(r.actual??0),0);
 const recorded=budget.items.filter(r=>r.actual!==null).length;
 return {planned,actual,remaining:planned-actual,recorded,total:budget.items.length,categories:BUDGET_CATEGORIES.map(category=>{const rows=budget.items.filter(r=>r.category===category);return {category,planned:rows.reduce((s,r)=>s+r.planned,0),actual:rows.reduce((s,r)=>s+(r.actual??0),0),count:rows.length};})};
}
export function budgetForExport(budget:ProjectBudget|undefined,include:boolean){return include?parseProjectBudget(budget):undefined;}
