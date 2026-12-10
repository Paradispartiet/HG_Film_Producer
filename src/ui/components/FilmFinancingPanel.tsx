import {FINANCING_COPY,quoteFinancing,type FinancingChoice,type FinancingSettlement} from "../../core/studioCareerFinancing";
import type {ProductionFinance} from "../../core/studioCareerProductionFinance";
import {getFilmWorkIntlLocale} from "../../core/filmWorkLanguage";
import {useFilmWorkLanguage} from "../filmWorkLanguage";
export function FilmFinancingPanel({finance,choice,onChange,settlement}:{readonly finance:ProductionFinance;readonly choice:FinancingChoice;readonly onChange:(choice:FinancingChoice)=>void;readonly settlement?:FinancingSettlement|undefined}){
 const [language]=useFilmWorkLanguage();const copy=FINANCING_COPY[language];const money=(n:number)=>n.toLocaleString(getFilmWorkIntlLocale(language),{style:"currency",currency:"USD",maximumFractionDigits:0});
 if(!finance.fundingGap)return null;
 return <section className="film-financing-panel" data-financing-mode={settlement?"settled":"offer"}><h3>{settlement?copy.settled:copy.heading}</h3>
 {settlement?<dl>{[[copy.advance,settlement.advance],[copy.projectNet,settlement.projectNet],[copy.repayment,settlement.repayment],[copy.fee,settlement.loanFee],[copy.share,settlement.profitShare],[copy.studioNet,settlement.studioNet],[copy.cash,settlement.cashAfterRelease]].map(([label,n])=><div key={String(label)}><dt>{label}</dt><dd>{money(Number(n))}</dd></div>)}</dl>:<><p>{copy.intro}</p><div role="radiogroup" aria-label={copy.heading}>{(["bridge","investor"] as const).map(id=>{const q=quoteFinancing(finance,id);return <label key={id} className="film-financing-option" data-financing-choice={id}><input type="radio" name="film-financing-choice" checked={choice===id} onChange={()=>onChange(id)}/><span><strong>{copy[id]}</strong><small>{copy[id==="bridge"?"bridgeDesc":"investorDesc"]}</small><small>{copy.advance}: {money(q.advance)}{id==="bridge"?" · "+copy.fee+": "+money(q.loanFee):""}</small></span></label>})}</div></>}
 </section>;
}
