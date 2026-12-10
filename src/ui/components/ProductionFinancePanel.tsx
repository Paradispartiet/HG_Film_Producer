import {PRODUCTION_FINANCE_COPY,type ProductionFinance} from "../../core/studioCareerProductionFinance";
import {getFilmWorkIntlLocale} from "../../core/filmWorkLanguage";
import {useFilmWorkLanguage} from "../filmWorkLanguage";
export function ProductionFinancePanel({finance,estimate=false}:{readonly finance:ProductionFinance;readonly estimate?:boolean}){
 const [language]=useFilmWorkLanguage();const copy=PRODUCTION_FINANCE_COPY[language];const money=(value:number)=>value.toLocaleString(getFilmWorkIntlLocale(language),{style:"currency",currency:"USD",maximumFractionDigits:0});
 return <section className="production-finance-panel" data-funding-gap={finance.fundingGap} data-shoot-overrun={finance.shootOverrun}>
 <div className="production-finance-head"><h3>{copy.title}</h3><strong>{money(finance.fundingRequired)}</strong></div>
 <p>{estimate?copy.estimate:copy.final}</p>
 {finance.fundingGap>0&&<p className="production-funding-warning" role="status">{copy.warning} <strong>{copy.gap}: {money(finance.fundingGap)}</strong></p>}
 <details><summary>{copy.required}</summary><dl>{[[copy.cash,finance.startingCash],[copy.budget,finance.baseBudget],[copy.shoot,finance.shootCost],[copy.overrun,finance.shootOverrun],[copy.prep,finance.preparationCost],[copy.contracts,finance.contractPremium],[copy.marketing,finance.marketingCost],[copy.remaining,finance.cashAfterFunding]].map(([label,value])=><div key={String(label)}><dt>{label}</dt><dd>{money(Number(value))}</dd></div>)}</dl></details>
 </section>;
}
