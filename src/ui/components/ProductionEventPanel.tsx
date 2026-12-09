import { getFilmWorkIntlLocale } from "../../core/filmWorkLanguage";
import { STUDIO_CAREER_SHOOT_COPY } from "../../core/studioCareerShootCopy";
import type { ProjectShootLabel } from "../types.js";
import type { ProductionEventOption } from "../demo/createShootStepRun.js";
import { useFilmWorkLanguage } from "../filmWorkLanguage";
import "./ProductionEventPanel.css";

interface ProductionEventPanelProps {
  readonly options: readonly ProductionEventOption[];
  readonly assigned?:boolean;
  readonly selectedProductionEventId: string;
  readonly inputName?: string;
  readonly projectLabel?: ProjectShootLabel;
  readonly onSelect: (eventId: string) => void;
}

export function ProductionEventPanel({ options, selectedProductionEventId, inputName = "production-event", projectLabel = "first film", onSelect, assigned=false }: ProductionEventPanelProps) {
  const [language] = useFilmWorkLanguage();
  const copy = STUDIO_CAREER_SHOOT_COPY[language].event;
  const locale = getFilmWorkIntlLocale(language);
  return (
    <section className="shoot-desk-section">
      <div className="shoot-section-heading">
        <div><span className="eyebrow">{copy.eyebrow}</span><h3>{copy.heading}</h3></div>
        {!assigned&&<p>{copy.intro(projectLabel)}</p>}
      </div>
      <div className={assigned?"production-event-grid production-event-grid--assigned":"production-event-grid"}>
        {options.map(({ event }) => {const Card=assigned?"div":"label";return (
          <Card className={event.id === selectedProductionEventId ? "production-event-card production-event-card--selected" : "production-event-card"} key={event.id} data-event-id={event.id} data-assigned-event={assigned?"true":undefined}>
            {!assigned&&<input checked={event.id === selectedProductionEventId} name={inputName} onChange={()=>onSelect(event.id)} type="radio"/>}
            <span className="event-kicker">{copy.types[event.type]} · {copy.severities[event.severity]}</span>
            <strong>{event.title}</strong>
            <p>{event.description}</p>
            <dl className="event-consequences">
              <div><dt>{copy.costImpact}</dt><dd>{formatMoney(event.costImpact, locale)}</dd></div>
              <div><dt>{copy.delay}</dt><dd>{copy.delayDays(event.delayDays)}</dd></div>
              <div><dt>{copy.upside}</dt><dd>{event.possibleUpside ? copy.possible : copy.no}</dd></div>
            </dl>
          </Card>
        );})}
      </div>
    </section>
  );
}

function formatMoney(value: number, locale: string): string {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toLocaleString(locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 })}`;
}
