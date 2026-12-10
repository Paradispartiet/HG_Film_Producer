import type {ProductionFinance} from "./studioCareerProductionFinance.js";
import type {RevenueResult} from "../domain/release.js";
export type FinancingChoice="bridge"|"investor";
export interface FinancingTerms{readonly choice:FinancingChoice;readonly advance:number;readonly loanFee:number;readonly profitShareRate:number;}
export interface FinancingSettlement extends FinancingTerms{readonly projectNet:number;readonly repayment:number;readonly principalRecovered:number;readonly profitShare:number;readonly studioNet:number;readonly cashAfterRelease:number;}
export function quoteFinancing(finance:ProductionFinance,choice:FinancingChoice):FinancingTerms{
 if(choice!=="bridge"&&choice!=="investor")throw Error("Unknown financing choice");
 const advance=finance.fundingGap;
 if(!Number.isFinite(advance)||advance<0)throw Error("Invalid funding requirement");
 return {choice,advance,loanFee:choice==="bridge"?Math.round(advance*.12):0,profitShareRate:choice==="investor"&&advance>0?.25:0};
}
/** At release, the advance finances part of the original budget, not additional
 * profit. The bridge is repaid in full even if receipts fall short. A nonrecourse
 * investor recoups only from receipts after distribution, then shares profit.
 * The net adjustment is advance minus actual repayment; no double principal cost.
 */
export function settleFinancing(finance:ProductionFinance,revenue:RevenueResult,choice:FinancingChoice):FinancingSettlement{
 const terms=quoteFinancing(finance,choice);
 const receipts=Math.max(0,revenue.grossRevenue-revenue.distributionCost);
 const principalRecovered=choice==="bridge"?terms.advance:Math.min(terms.advance,receipts);
 const profitShare=choice==="investor"?Math.min(Math.max(0,receipts-principalRecovered),Math.round(Math.max(0,revenue.netRevenue)*terms.profitShareRate)):0;
 const repayment=principalRecovered+terms.loanFee+profitShare;
 const studioNet=revenue.netRevenue+terms.advance-repayment;
 return {...terms,projectNet:revenue.netRevenue,repayment,principalRecovered,profitShare,studioNet,cashAfterRelease:finance.startingCash+studioNet};
}
export function applyFinancingSettlement(revenue:RevenueResult,settlement:FinancingSettlement):RevenueResult{
 const investment=revenue.grossRevenue-revenue.netRevenue;
 return {...revenue,netRevenue:settlement.studioNet,breakEven:settlement.studioNet>=0,roi:investment>0?Math.round(settlement.studioNet/investment*100)/100:0,notes:[...revenue.notes,`Financing advance ${settlement.advance}; repayment and financing return ${settlement.repayment}. Net result is after financing; ROI uses original project investment.`]};
}
export const FINANCING_COPY={
 nb:{heading:"Finansier filmen",intro:"Velg hvordan kapitalunderskuddet dekkes. Vilkårene gjelder denne filmen, med oppgjør ved lansering.",bridge:"Kortsiktig lån",bridgeDesc:"Tilbakebetales fullt ut, med 12 % fast tillegg, også dersom filmen går med tap.",investor:"Risikodelende investor",investorDesc:"Får tilbake innskuddet så langt inntektene rekker, deretter 25 % av positivt filmoverskudd.",advance:"Finansiering",fee:"Lånetillegg",share:"Investorandel av overskudd",repayment:"Samlet tilbakebetaling",projectNet:"Filmresultat før finansiering",studioNet:"Studioets resultat etter finansiering",cash:"Kapital etter filmoppgjør, før studioets øvrige utgifter",risk:"Studioet har negativ kapital etter periodeoppgjøret. En ny produksjon krever finansiering; karrieren er ikke automatisk avsluttet.",settled:"Finansieringsoppgjør"},
 en:{heading:"Finance the film",intro:"Choose how to cover the funding gap. Terms apply to this film and settle at release.",bridge:"Bridge loan",bridgeDesc:"Repaid in full with a fixed 12% fee, even if the film loses money.",investor:"Risk-sharing investor",investorDesc:"Recoups the advance as far as receipts allow, then receives 25% of positive film profit.",advance:"Financing advance",fee:"Loan fee",share:"Investor profit share",repayment:"Total repayment",projectNet:"Film result before financing",studioNet:"Studio result after financing",cash:"Cash after film settlement, before other studio expenses",risk:"The studio has negative cash after closing the period. A new production needs funding; the career is not automatically ended.",settled:"Financing settlement"},
 fr:{heading:"Financer le film",intro:"Choisissez comment couvrir le manque de financement. Les conditions concernent ce film, avec règlement à la sortie.",bridge:"Prêt relais",bridgeDesc:"Remboursement intégral avec un supplément fixe de 12 %, même en cas de perte.",investor:"Investisseur partageant le risque",investorDesc:"Récupère son apport dans la limite des recettes, puis 25 % du bénéfice positif du film.",advance:"Apport",fee:"Coût du prêt",share:"Part du bénéfice",repayment:"Remboursement total",projectNet:"Résultat avant financement",studioNet:"Résultat du studio après financement",cash:"Trésorerie après règlement du film, avant les autres dépenses",risk:"La trésorerie du studio est négative après clôture. Une nouvelle production nécessite un financement ; la carrière ne prend pas fin automatiquement.",settled:"Règlement du financement"},
 pt:{heading:"Financiar o filme",intro:"Escolha como cobrir o défice. As condições aplicam-se a este filme e são liquidadas no lançamento.",bridge:"Empréstimo de curto prazo",bridgeDesc:"Reembolso integral com suplemento fixo de 12%, mesmo se o filme der prejuízo.",investor:"Investidor que partilha o risco",investorDesc:"Recupera o investimento até ao limite das receitas, depois recebe 25% do lucro positivo.",advance:"Financiamento",fee:"Custo do empréstimo",share:"Parcela do lucro",repayment:"Reembolso total",projectNet:"Resultado antes do financiamento",studioNet:"Resultado do estúdio após financiamento",cash:"Capital após liquidação do filme, antes das restantes despesas",risk:"O estúdio tem capital negativo após o fecho. Uma nova produção precisa de financiamento; a carreira não termina automaticamente.",settled:"Liquidação do financiamento"}
} as const;
