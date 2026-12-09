import {quoteContract,CONTRACT_COPY,type ContractOffer} from "../../core/studioCareerContracts";
import { useState } from "react";
import { STUDIO_CAREER_PRE_PRODUCTION_COPY } from "../../core/studioCareerPreProductionCopy";
import { STUDIO_CAREER_BUDGET_PRIORITY_IDS, previewBudgetPriority, type StudioCareerBudgetPriorityId } from "../../core/studioCareerBudgetPriority.js";
import { formatStudioCareerPostProductionMoney } from "../../core/studioCareerPostProductionCopy.js";
import type { DevelopmentStepResult } from "../demo/createDevelopmentStepRun.js";
import type { ProjectRunContext } from "../demo/createProjectRunContext.js";
import {
  createPreProductionResult,
  getActorCandidates,
  previewCastingChemistry,
  getCrewCandidatesByDiscipline,
  getPreProductionLocationOptions,
  type PreProductionStepResult
} from "../demo/createPreProductionStepRun.js";
import { useFilmWorkLanguage } from "../filmWorkLanguage";
import { CastingPanel } from "./CastingPanel.js";
import { CrewHiringPanel } from "./CrewHiringPanel.js";
import { PreProductionLocationPanel } from "./PreProductionLocationPanel.js";

interface PreProductionPanelProps {
  readonly projectContext: ProjectRunContext;
  readonly developmentResult: DevelopmentStepResult;
  readonly selectedLocationId: string;
  readonly contractOffers?:Readonly<Record<string,ContractOffer>>;
  readonly onChangeContracts?:(offers:Readonly<Record<string,ContractOffer>>)=>void;
  readonly selectedCrewIds: readonly string[];
  readonly selectedActorIds: readonly string[];
  readonly selectedBudgetPriorityId?: StudioCareerBudgetPriorityId;
  readonly onSelectBudgetPriority: (id: StudioCareerBudgetPriorityId) => void;
  readonly onSelectLocation: (locationId: string) => void;
  readonly onSelectCrew: (crewIds: readonly string[]) => void;
  readonly onSelectActors: (actorIds: readonly string[]) => void;
  readonly onLock: (result: PreProductionStepResult) => void;
  readonly projectLabel?: string;
  readonly id?: string | undefined;
}

export function PreProductionPanel({
  projectContext,
  developmentResult,
  selectedLocationId,
  contractOffers={},
  onChangeContracts,
  selectedCrewIds,
  selectedActorIds,
  selectedBudgetPriorityId = "reserve",
  onSelectBudgetPriority,
  onSelectLocation,
  onSelectCrew,
  onSelectActors,
  onLock,
  projectLabel,
  id
}: PreProductionPanelProps) {
  const [language] = useFilmWorkLanguage();
  const copy = STUDIO_CAREER_PRE_PRODUCTION_COPY[language];
  const [message, setMessage] = useState("");
  const locationOptions = getPreProductionLocationOptions(projectContext, developmentResult);
  const crewGroups = getCrewCandidatesByDiscipline(developmentResult, projectContext.careerState);
  const actorCandidates = getActorCandidates(developmentResult, projectContext.careerState);
  const chemistryPreview = previewCastingChemistry(selectedActorIds, projectContext.careerState);
  const contractCopy=CONTRACT_COPY[language];
  const quotes=[...crewGroups.flatMap(group=>group.candidates).filter(person=>selectedCrewIds.includes(person.id)),...actorCandidates.filter(person=>selectedActorIds.includes(person.id))].map(person=>quoteContract(person,contractOffers[person.id]));
  const money=(value:number)=>formatStudioCareerPostProductionMoney(value,language);

  function lockPreProduction() {
    const missingDiscipline = crewGroups.find((group) =>
      !group.candidates.some((candidate) => selectedCrewIds.includes(candidate.id))
    );
    if (!selectedLocationId) {
      setMessage(copy.panel.missingLocation);
      return;
    }
    if (missingDiscipline) {
      setMessage(copy.panel.missingCrew[missingDiscipline.discipline]);
      return;
    }
    if (selectedActorIds.length < 2) {
      setMessage(copy.panel.missingCast);
      return;
    }

    if(onChangeContracts&&quotes.some(quote=>!quote.accepts)){setMessage(contractCopy.resolve);return;}
    try {
      onLock(createPreProductionResult(projectContext, developmentResult, {
        locationId: selectedLocationId,
        crewMemberIds: selectedCrewIds,
        actorIds: selectedActorIds,
        ...(onChangeContracts?{contractOffers}:{}),
        budgetPriorityId: selectedBudgetPriorityId
      }));
      setMessage("");
    } catch {
      setMessage(copy.panel.lockFailure);
    }
  }

  return (
    <section className="panel pre-production-panel" id={id}>
      <div className="pre-production-heading">
        <div><span className="eyebrow">{copy.panel.eyebrow(projectLabel)}</span><h2>{copy.panel.heading(projectContext.project.title)}</h2></div>
        <p>{copy.panel.intro}</p>
      </div>
      <PreProductionLocationPanel options={locationOptions} selectedLocationId={selectedLocationId} onSelect={(locationId) => { onSelectLocation(locationId); setMessage(""); }} />
      <CrewHiringPanel groups={crewGroups} selectedCrewIds={selectedCrewIds} onChange={(crewIds) => { onSelectCrew(crewIds); setMessage(""); }} />
      <CastingPanel candidates={actorCandidates} selectedActorIds={selectedActorIds} chemistryPreview={chemistryPreview} onChange={(actorIds) => { onSelectActors(actorIds); setMessage(""); }} />
      {onChangeContracts&&quotes.length>0&&<section className="pre-contract-section"><h3>{contractCopy.heading}</h3><p>{contractCopy.intro}</p><div className="pre-contract-list">{quotes.map(quote=><article key={quote.personId} data-contract-person={quote.personId} data-contract-accepted={quote.accepts}><strong>{quote.name}</strong><label>{contractCopy.fee}: {money(quote.totalFee)}<select aria-label={quote.name+" · "+contractCopy.heading} value={quote.offer} onChange={e=>{const offer=e.target.value==="enhanced"?"enhanced":"standard";onChangeContracts({...contractOffers,[quote.personId]:offer});setMessage("");}}><option value="standard">{contractCopy.standard}</option><option value="enhanced">{contractCopy.enhanced}</option></select></label><span>{quote.accepts?contractCopy.accepted:contractCopy.declined} · {contractCopy.premium}: {money(quote.premium)}</span></article>)}</div><strong data-contract-premium={quotes.reduce((s,q)=>s+q.premium,0)}>{contractCopy.total}: {money(quotes.reduce((s,q)=>s+q.premium,0))}</strong></section>}
      <section className="pre-budget-section">
        <div className="pre-budget-heading"><span className="section-label">{copy.budget.eyebrow}</span><h3>{copy.budget.heading}</h3><p>{copy.budget.intro}</p></div>
        <div className="pre-budget-grid" role="radiogroup" aria-label={copy.budget.heading}>
          {STUDIO_CAREER_BUDGET_PRIORITY_IDS.map((id) => (
            <label className={selectedBudgetPriorityId === id ? "pre-budget-card pre-budget-card--selected" : "pre-budget-card"} key={id}>
              <input type="radio" name="pre-production-budget-priority" value={id} checked={selectedBudgetPriorityId === id} onChange={() => { onSelectBudgetPriority(id); setMessage(""); }} />
              <span><strong>{copy.budget.options[id].title}</strong><small>{copy.budget.options[id].tradeoff}</small>
                <em>{copy.budget.expense(formatStudioCareerPostProductionMoney(previewBudgetPriority(projectContext.filmProjectState.budget, id), language))}</em>
              </span>
            </label>
          ))}
        </div>
      </section>
      <div className="pre-production-actions">
        <div>
          <span className={message ? "inline-message inline-message--error" : "inline-message"} role="status">
            {message || copy.panel.selectionSummary(selectedCrewIds.length, selectedActorIds.length)}
          </span>
          <small>{copy.panel.lockEnds(projectLabel)}</small>
        </div>
        <button className="primary-button" onClick={lockPreProduction} type="button">
          {projectLabel ? copy.panel.lockFor(projectLabel) : copy.panel.lock}
        </button>
      </div>
    </section>
  );
}
