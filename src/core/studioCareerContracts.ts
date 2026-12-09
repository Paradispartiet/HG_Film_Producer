export type ContractOffer="standard"|"enhanced";
export interface ContractQuote{readonly personId:string;readonly name:string;readonly offer:ContractOffer;readonly baseFee:number;readonly premium:number;readonly totalFee:number;readonly accepts:boolean;readonly trustAtOffer:number;}
export function quoteContract(person:{readonly id:string;readonly name:string;readonly fee:number;readonly studioTrust?:number|undefined},offer:ContractOffer="standard"):ContractQuote{
 if(!Number.isFinite(person.fee)||person.fee<0)throw Error("Invalid base fee");
 const trust=typeof person.studioTrust==="number"&&Number.isFinite(person.studioTrust)?Math.max(0,Math.min(100,person.studioTrust)):50;
 const enhanced=offer==="enhanced";
 const premium=enhanced?Math.round(person.fee*(trust<30?.15:trust>=70?.05:.10)):0;
 return {personId:person.id,name:person.name,offer:enhanced?"enhanced":"standard",baseFee:person.fee,premium,totalFee:person.fee+premium,accepts:enhanced||trust>=30,trustAtOffer:trust};
}
export function contractPremium(quotes:readonly ContractQuote[]):number{
 if(quotes.some(q=>!q.accepts))throw Error("A collaborator declined the contract");
 if(new Set(quotes.map(q=>q.personId)).size!==quotes.length)throw Error("Duplicate contract");
 return quotes.reduce((sum,q)=>sum+q.premium,0);
}
export const CONTRACT_COPY={
 nb:{heading:"Kontrakter",intro:"Avtal vilkårene for valgte medarbeidere. Grunnhonoraret inngår i budsjettmodellen; bare tillegg belastes ekstra ved lansering.",standard:"Standardvilkår",enhanced:"Forbedret honorar",accepted:"Aksepterer",declined:"Avslår standardvilkår",premium:"Tillegg",total:"Samlet kontraktstillegg",resolve:"En medarbeider avslår tilbudet. Forbedre vilkårene eller velg en annen.",fee:"Avtalt honorar"},
 en:{heading:"Contracts",intro:"Agree terms for selected collaborators. Base fees are included in the budget model; only premiums are charged extra at release.",standard:"Standard terms",enhanced:"Improved fee",accepted:"Accepts",declined:"Declines standard terms",premium:"Premium",total:"Total contract premium",resolve:"A collaborator declined. Improve terms or select someone else.",fee:"Agreed fee"},
 fr:{heading:"Contrats",intro:"Convenez des conditions avec les collaborateurs choisis. Les cachets de base sont inclus dans le modèle budgétaire ; seuls les suppléments sont imputés à la sortie.",standard:"Conditions standard",enhanced:"Cachet amélioré",accepted:"Accepte",declined:"Refuse les conditions standard",premium:"Supplément",total:"Suppléments contractuels",resolve:"Un collaborateur refuse. Améliorez les conditions ou choisissez une autre personne.",fee:"Cachet convenu"},
 pt:{heading:"Contratos",intro:"Acorde condições com os colaboradores escolhidos. Os honorários base estão incluídos no modelo orçamental; apenas os suplementos são cobrados no lançamento.",standard:"Condições padrão",enhanced:"Honorário melhorado",accepted:"Aceita",declined:"Recusa condições padrão",premium:"Suplemento",total:"Suplemento contratual total",resolve:"Um colaborador recusou. Melhore as condições ou escolha outra pessoa.",fee:"Honorário acordado"}
} as const;
