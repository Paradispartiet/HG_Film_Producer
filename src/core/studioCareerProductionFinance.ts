export interface ProductionFinanceInput {
 readonly startingCash:number;
 readonly baseBudget:number;
 readonly shootCost:number;
 readonly preparationCost?:number;
 readonly contractPremium?:number;
 readonly marketingCost?:number;
}
export interface ProductionFinance {
 readonly startingCash:number;
 readonly baseBudget:number;
 readonly shootCost:number;
 readonly shootOverrun:number;
 readonly preparationCost:number;
 readonly contractPremium:number;
 readonly marketingCost:number;
 readonly additionalProductionSpend:number;
 readonly fundingRequired:number;
 readonly cashAfterFunding:number;
 readonly fundingGap:number;
}
/** The existing release model reserves the full base budget, including the
 * shooting contingency. Charge only the part of actual shoot spending above
 * that allocation; never charge the whole shooting spend a second time.
 * Cash exposure is a funding estimate, not an extra studio ledger entry.
 */
export function calculateProductionFinance(input:ProductionFinanceInput):ProductionFinance{
 const {startingCash,baseBudget,shootCost,preparationCost=0,contractPremium=0,marketingCost=0}=input;
 if(!Number.isFinite(startingCash)||[baseBudget,shootCost,preparationCost,contractPremium,marketingCost].some(value=>!Number.isFinite(value)||value<0))throw Error("Invalid production finance values");
 const shootOverrun=Math.max(0,Math.round(shootCost)-Math.round(baseBudget));
 const additionalProductionSpend=shootOverrun+Math.round(preparationCost)+Math.round(contractPremium);
 const fundingRequired=Math.round(baseBudget)+additionalProductionSpend+Math.round(marketingCost);
 const cashAfterFunding=Math.round(startingCash)-fundingRequired;
 return {startingCash:Math.round(startingCash),baseBudget:Math.round(baseBudget),shootCost:Math.round(shootCost),shootOverrun,preparationCost:Math.round(preparationCost),contractPremium:Math.round(contractPremium),marketingCost:Math.round(marketingCost),additionalProductionSpend,fundingRequired,cashAfterFunding,fundingGap:Math.max(0,-cashAfterFunding)};
}
export const PRODUCTION_FINANCE_COPY={
 nb:{title:"Kapitalbehov",cash:"Tilgjengelig kapital ved filmstart",budget:"Grunnbudsjett inkl. reserve",shoot:"Opptakskostnad",overrun:"Overskridelse utover reserve",prep:"Ekstra forberedelser",contracts:"Kontraktstillegg",marketing:"Markedsføring",required:"Samlet kapitalbehov",remaining:"Kapital etter finansiering",gap:"Finansieringsunderskudd",warning:"Produksjonen krever mer kapital enn studioet har tilgjengelig. Inntekter er ennå ikke mottatt.",estimate:"Anslag: resterende opptaksdager følger planen, markedsføring er ikke med før strategi er valgt.",final:"Kapitalbehov før inntekter, ikke en ekstra bokføring. Overskridelsen inngår i filmens sluttregnskap."},
 en:{title:"Funding requirement",cash:"Cash available at project start",budget:"Base budget including reserve",shoot:"Shoot cost",overrun:"Overrun beyond reserve",prep:"Additional preparation",contracts:"Contract premiums",marketing:"Marketing",required:"Total funding required",remaining:"Cash after funding",gap:"Funding shortfall",warning:"The production requires more cash than the studio has available. Revenue has not yet been received.",estimate:"Estimate: remaining shoot days follow the plan; marketing is excluded until a strategy is chosen.",final:"Funding before revenue, not a second ledger charge. The overrun is included in the film P&L."},
 fr:{title:"Besoin de financement",cash:"Trésorerie au début du film",budget:"Budget de base avec réserve",shoot:"Coût du tournage",overrun:"Dépassement au-delà de la réserve",prep:"Préparation supplémentaire",contracts:"Suppléments contractuels",marketing:"Promotion",required:"Financement total nécessaire",remaining:"Trésorerie après financement",gap:"Manque de financement",warning:"La production nécessite plus de trésorerie que le studio ne possède. Les recettes ne sont pas encore encaissées.",estimate:"Estimation : les journées restantes suivent le plan ; la promotion est exclue avant le choix de la stratégie.",final:"Financement avant recettes, sans double comptabilisation. Le dépassement figure dans le résultat du film."},
 pt:{title:"Necessidade de financiamento",cash:"Capital disponível no início do filme",budget:"Orçamento base com reserva",shoot:"Custo da rodagem",overrun:"Derrapagem além da reserva",prep:"Preparação adicional",contracts:"Suplementos contratuais",marketing:"Promoção",required:"Financiamento total necessário",remaining:"Capital após financiamento",gap:"Défice de financiamento",warning:"A produção exige mais capital do que o estúdio tem disponível. As receitas ainda não foram recebidas.",estimate:"Estimativa: os restantes dias seguem o plano; a promoção é excluída até escolher a estratégia.",final:"Financiamento antes das receitas, sem duplicar despesas. A derrapagem integra o resultado financeiro do filme."}
} as const;
