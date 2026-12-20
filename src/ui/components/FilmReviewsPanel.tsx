import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import { reviewsForFilm, reviewSources, reviewDiscoveryUrl, type FilmReview } from "../../core/filmReviews";
import "./filmReviewsPanel.css";

const copy = {
  en:{translated:"Publisher English editions",englishEdition:"Read publisher’s English edition",edition:"Reviewed edition",heading:"Reviews & articles",regional:"English-language press",english:"English-language press",empty:"No individually verified reviews registered yet.",summary:"English editorial summary",original:"Read original",discovery:"Search newspaper archives (not verified review links)",note:"Links open the publisher. Access and subscriptions are controlled by the publisher."},
  nb:{translated:"Utgiverens engelske utgaver",englishEdition:"Les på engelsk hos utgiveren",edition:"Omtalt filmversjon",heading:"Anmeldelser og artikler",regional:"Norsk presse",english:"Engelskspråklig presse",empty:"Ingen individuelt verifiserte anmeldelser registrert ennå.",summary:"Redaksjonelt sammendrag på engelsk",original:"Les originalen",discovery:"Søk i avisarkivene (ikke verifiserte anmeldelseslenker)",note:"Lenkene åpner utgiverens side. Tilgang og abonnement styres av utgiveren."},
  fr:{translated:"Versions anglaises des éditeurs",englishEdition:"Lire en anglais chez l’éditeur",edition:"Version du film commentée",heading:"Critiques et articles",regional:"Presse francophone",english:"Presse anglophone",empty:"Aucune critique vérifiée individuellement pour le moment.",summary:"Résumé éditorial en anglais",original:"Lire l’original",discovery:"Rechercher dans les archives (liens non vérifiés)",note:"Les liens ouvrent le site de l’éditeur, qui gère les accès et abonnements."},
  pt:{translated:"Versões inglesas dos editores",englishEdition:"Ler a versão inglesa do editor",edition:"Versão do filme comentada",heading:"Críticas e artigos",regional:"Imprensa lusófona",english:"Imprensa anglófona",empty:"Ainda não há críticas verificadas individualmente.",summary:"Resumo editorial em inglês",original:"Ler o original",discovery:"Pesquisar nos arquivos (não são ligações verificadas)",note:"As ligações abrem o site do editor, que gere o acesso e as assinaturas."},
} satisfies Record<FilmWorkLanguage, Record<string,string>>;

export function FilmReviewsPanel({title,year,language}: {readonly title:string;readonly year:number;readonly language:FilmWorkLanguage}) {
  const ui = copy[language];
  const groups = reviewsForFilm(title,year,language);
  function reviewGroup(label: string, items: readonly FilmReview[]) {
    return <div className="film-reviews-group"><h4>{label} ({items.length})</h4>
      {items.length === 0 ? <p>{ui.empty}</p> : <ul className="film-reviews-list">{items.map(item => <li key={item.url}>
        <small>{item.publisher} · {item.author} · <time dateTime={item.published}>{item.published}</time></small>
        <a href={item.url} target="_blank" rel="noopener noreferrer" lang={item.language}>{item.headline} ↗</a>
        {item.englishUrl && <a href={item.englishUrl} target="_blank" rel="noopener noreferrer" aria-label={`${ui.englishEdition}: ${item.headline}`}>{ui.englishEdition} ↗</a>}
        {item.reviewedEdition && <small>{ui.edition}: <span lang="en">{item.reviewedEdition}</span></small>}
        <details><summary>{ui.summary}</summary><p lang="en">{item.englishSummary}</p></details>
      </li>)}</ul>}
    </div>;
  }
  return <section className="film-reviews-panel" aria-label={ui.heading}>
    <h3>{ui.heading}</h3>
    {reviewGroup(ui.regional,groups.regional)}
    {language !== "en" && reviewGroup(ui.english,groups.english)}
    {groups.translated.length > 0 && reviewGroup(ui.translated,groups.translated)}
    <details><summary>{ui.discovery}</summary>
      {[language,...(language === "en" ? [] : ["en" as const])].map(lang => <div key={lang} className="film-reviews-discovery"><h4>{lang === "en" ? ui.english : ui.regional}</h4>
        {reviewSources[lang].map(source => <a key={source.domain} href={reviewDiscoveryUrl(source,title,year,lang)} target="_blank" rel="noopener noreferrer">{source.name} ↗</a>)}
      </div>)}
    </details><small>{ui.note}</small>
  </section>;
}
