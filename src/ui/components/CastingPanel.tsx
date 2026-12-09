import {AMBITION_COPY} from "../../core/studioCareerAmbitions";
import {RELATIONSHIP_COPY} from "../../core/studioCareerRelationships";
import { getFilmWorkIntlLocale } from "../../core/filmWorkLanguage";
import { STUDIO_CAREER_PRE_PRODUCTION_COPY } from "../../core/studioCareerPreProductionCopy";
import { STUDIO_CAREER_CASTING_PREVIEW_COPY } from "../../core/studioCareerCastingPreviewCopy";
import type { CastingChemistryResult } from "../../domain/crew.js";
import type { ActorCandidateOption } from "../demo/createPreProductionStepRun.js";
import { useFilmWorkLanguage } from "../filmWorkLanguage";

interface CastingPanelProps {
  readonly candidates: readonly ActorCandidateOption[];
  readonly chemistryPreview: CastingChemistryResult;
  readonly selectedActorIds: readonly string[];
  readonly onChange: (actorIds: readonly string[]) => void;
}

export function CastingPanel({ candidates, selectedActorIds, chemistryPreview, onChange }: CastingPanelProps) {
  const [language] = useFilmWorkLanguage();
  const copy = STUDIO_CAREER_PRE_PRODUCTION_COPY[language];
  const locale = getFilmWorkIntlLocale(language);
  const relationship=RELATIONSHIP_COPY[language];
  const ambition=AMBITION_COPY[language];
  const previewCopy = STUDIO_CAREER_CASTING_PREVIEW_COPY[language];
  const previewSummary = chemistryPreview.chemistryScore >= 75
    ? previewCopy.strong
    : chemistryPreview.chemistryScore >= 55 ? previewCopy.developing : previewCopy.challenging;

  function toggleActor(actorId: string) {
    onChange(selectedActorIds.includes(actorId)
      ? selectedActorIds.filter((id) => id !== actorId)
      : [...selectedActorIds, actorId]);
  }

  return (
    <section className="production-office-section" aria-labelledby="casting-heading">
      <div className="production-office-heading">
        <div><span className="office-step">{copy.casting.step}</span><h3 id="casting-heading">{copy.casting.heading}</h3></div>
        <p>{copy.casting.intro}</p>
      </div>
      <div className="casting-grid">
        {candidates.map((candidate) => (
          <label className={selectedActorIds.includes(candidate.id) ? "candidate-card candidate-card--selected" : "candidate-card"} key={candidate.id}>
            <input checked={selectedActorIds.includes(candidate.id)} onChange={() => toggleActor(candidate.id)} type="checkbox" />
            <div className="candidate-card-title"><strong>{candidate.name}</strong><span>{candidate.score.totalScore}</span></div>
            {candidate.previousFilmsTogether > 0 && (
              <span className="candidate-returning-badge">
                {copy.returning.workedTogether(candidate.previousFilmsTogether)}
                {candidate.chemistryTags.includes("studio_regular") && ` · ${copy.returning.studioRegular}`}
              </span>
            )}
            {candidate.ambition&&<p className="candidate-ambition" data-ambition={candidate.ambition}><strong>{ambition.label}:</strong> {ambition[candidate.ambition]}</p>}
                  {candidate.previousFilmsTogether>0&&<div className="candidate-trust" data-person-trust={candidate.studioTrust??50}><span>{relationship.trust}</span><strong>{candidate.studioTrust??50}/100</strong><progress value={candidate.studioTrust??50} max={100} aria-label={relationship.trust}/>{Boolean(candidate.lastTrustDelta)&&<small>{relationship.lastChange}: {(candidate.lastTrustDelta??0)>0?"+":""}{candidate.lastTrustDelta}</small>}</div>}
                  <p>{candidate.actingStyle} · {candidate.chemistryTags.slice(0, 2).join(" · ")}</p>
            <dl className="candidate-stats">
              <div><dt>{copy.casting.starPower}</dt><dd>{candidate.starPower}</dd></div>
              <div><dt>{relationship.reliability}</dt><dd>{candidate.reliability}</dd></div>
              <div><dt>{copy.casting.fee}</dt><dd>{formatMoney(candidate.fee, locale)}</dd></div>
            </dl>
          </label>
        ))}
      </div>
      <div className="casting-chemistry-preview" role="status" aria-live="polite">
        <span className="section-label">{previewCopy.heading}</span>
        {chemistryPreview.actorIds.length < 2 ? (
          <p>{previewCopy.pending}</p>
        ) : (
          <>
            <strong>{previewCopy.score(chemistryPreview.chemistryScore)}</strong>
            <p>{previewSummary}</p>
            <small>{previewCopy.common(chemistryPreview.sharedTags.length)} · {previewCopy.tension(chemistryPreview.tensionTags.length)}</small>
            <p className="casting-chemistry-context">{previewCopy.context}</p>
          </>
        )}
      </div>
    </section>
  );
}

function formatMoney(value: number, locale: string): string {
  return value.toLocaleString(locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}
