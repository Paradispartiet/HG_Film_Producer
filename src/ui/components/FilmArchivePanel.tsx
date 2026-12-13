import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import type { FilmAffiliateMarket } from "../../core/filmInfoAffiliate";

import { getViewingEntries, isFullFilm } from "../../core/filmViewingSources";
import { getFreeSubtitleEvidence, FILMOTEKET_SUBTITLE_POLICY, getEditionLanguageEvidence, getViewingSourceLabelKey } from "../../core/filmGuideSubtitles";
export { getFilmArchiveEntries, getFreeFilmEntries } from "../../core/filmViewingSources";

const copy = {
  "nb": {
    "catalogueLanguage": "Oppgitt filmspråk",
    "dialogueFree": "Uten talt dialog",
    "intertitles": "Mellomtekster",
    "languageEvidence": "Språkkilde",
    "otherSources": "Andre visningskilder",
    "paid": "Leie eller kjøp (betalt)",
    "subscription": "Betalt strømmeabonnement",
    "institution": "Institusjonsabonnement",
    "screening": "Visningslisens (betalt)",
    "cinema": "Kinokatalog – ingen nettvisning bekreftet",
    "subtitlesUnchecked": "Norsk undertekst ikke kontrollert",
    "heading": "Se gratis eller lån filmen",
    "note": "Registrerte visningssider, ikke bekreftet avspilling. Biblioteklån krever lånekort hos et deltakende bibliotek og ledig lånekvote. Arkivets vilkår og geografiske begrensninger gjelder.",
    "library": "Gratis med lånekort",
    "catalogueOnly": "Oppført i katalogen – lån ikke bekreftet",
    "catalogueOffer": "Oppført i katalogen – tilgjengelighet ikke bekreftet",
    "norwegianSubtitlesListed": "Norske undertekster oppgitt",
    "norwegianSubtitlesProviderPolicy": "Norsk tekst ifølge leverandøren",
    "cineastNote": "Velg hjemmebiblioteket ditt hos Cineast. Tilgang avhenger av bibliotekets avtale og lånekvote.",
    "archive": "Gratis arkivvisning",
    "official": "Gratis offisiell fullfilm",
    "ad-supported": "Gratis med reklame",
    "excerpt": "Arkivutdrag (ikke hele filmen)",
    "unconfirmed": "Arkivkopi (fullstendighet ikke bekreftet)"
  },
  "en": {
    "catalogueLanguage": "Listed film language",
    "dialogueFree": "No spoken dialogue",
    "intertitles": "Intertitles",
    "languageEvidence": "Language source",
    "otherSources": "Other viewing sources",
    "paid": "Paid rental or purchase",
    "subscription": "Paid streaming subscription",
    "institution": "Institutional subscription",
    "screening": "Paid screening licence",
    "cinema": "Cinema catalogue – online viewing unconfirmed",
    "subtitlesUnchecked": "Norwegian subtitles not checked",
    "heading": "Watch free or borrow the film",
    "note": "Registered viewing pages, not confirmed playback. Library loans require a participating library card and remaining loan allowance. Archive terms and regional restrictions apply.",
    "library": "Free with library card",
    "catalogueOnly": "Listed in catalogue – borrowing unconfirmed",
    "catalogueOffer": "Listed in catalogue – availability unconfirmed",
    "norwegianSubtitlesListed": "Norwegian subtitles listed",
    "norwegianSubtitlesProviderPolicy": "Norwegian subtitles according to provider",
    "cineastNote": "Choose your home library in Cineast. Access depends on the library agreement and loan allowance.",
    "archive": "Free archive viewing",
    "official": "Free official full film",
    "ad-supported": "Free with ads",
    "excerpt": "Archive excerpt (not the full film)",
    "unconfirmed": "Archive copy (completeness unconfirmed)"
  },
  "fr": {
    "catalogueLanguage": "Langue du film indiquée",
    "dialogueFree": "Sans dialogue parlé",
    "intertitles": "Intertitres",
    "languageEvidence": "Source linguistique",
    "otherSources": "Autres sources de visionnage",
    "paid": "Location ou achat payant",
    "subscription": "Abonnement de streaming payant",
    "institution": "Abonnement institutionnel",
    "screening": "Licence de projection payante",
    "cinema": "Catalogue cinéma – visionnage en ligne non confirmé",
    "subtitlesUnchecked": "Sous-titres norvégiens non vérifiés",
    "heading": "Voir gratuitement ou emprunter le film",
    "note": "Pages de visionnage recensées, lecture non confirmée. Le prêt nécessite une carte de bibliothèque participante et un quota disponible. Conditions et restrictions géographiques des archives applicables.",
    "library": "Gratuit avec carte de bibliothèque",
    "catalogueOnly": "Au catalogue – prêt non confirmé",
    "catalogueOffer": "Au catalogue – disponibilité non confirmée",
    "norwegianSubtitlesListed": "Sous-titres norvégiens indiqués",
    "norwegianSubtitlesProviderPolicy": "Sous-titres norvégiens selon le fournisseur",
    "cineastNote": "Sélectionnez votre bibliothèque de rattachement dans Cineast. L’accès dépend de son abonnement et du quota de prêt.",
    "archive": "Visionnage gratuit aux archives",
    "official": "Film intégral officiel gratuit",
    "ad-supported": "Gratuit avec publicité",
    "excerpt": "Extrait d’archive (pas le film entier)",
    "unconfirmed": "Copie d’archive (intégralité non confirmée)"
  },
  "pt": {
    "catalogueLanguage": "Idioma do filme indicado",
    "dialogueFree": "Sem diálogo falado",
    "intertitles": "Intertítulos",
    "languageEvidence": "Fonte linguística",
    "otherSources": "Outras fontes de visualização",
    "paid": "Aluguer ou compra pagos",
    "subscription": "Subscrição de streaming paga",
    "institution": "Assinatura institucional",
    "screening": "Licença de exibição paga",
    "cinema": "Catálogo de cinema – visualização online não confirmada",
    "subtitlesUnchecked": "Legendas em norueguês não verificadas",
    "heading": "Ver gratuitamente ou requisitar o filme",
    "note": "Páginas de visualização registadas, reprodução não confirmada. O empréstimo exige um cartão de biblioteca participante e quota disponível. Aplicam-se as condições e restrições geográficas do arquivo.",
    "library": "Grátis com cartão de biblioteca",
    "catalogueOnly": "No catálogo – empréstimo não confirmado",
    "catalogueOffer": "No catálogo – disponibilidade não confirmada",
    "norwegianSubtitlesListed": "Legendas em norueguês indicadas",
    "norwegianSubtitlesProviderPolicy": "Legendas em norueguês segundo o fornecedor",
    "cineastNote": "Selecione a sua biblioteca de origem no Cineast. O acesso depende do acordo da biblioteca e da quota de empréstimos.",
    "archive": "Visualização gratuita no arquivo",
    "official": "Filme completo oficial gratuito",
    "ad-supported": "Grátis com publicidade",
    "excerpt": "Excerto de arquivo (não é o filme completo)",
    "unconfirmed": "Cópia de arquivo (integralidade não confirmada)"
  }
} satisfies Record<FilmWorkLanguage, Record<string, string>>;

export function FilmArchivePanel({ filmId, title, year, language, market }: {
  readonly filmId: string; readonly title: string; readonly year: number; readonly language: FilmWorkLanguage; readonly market: FilmAffiliateMarket;
}) {
  const entries = getViewingEntries(filmId, title, year, market).sort((a, b) => Number(!isFullFilm(a)) - Number(!isFullFilm(b)) || Number(a.kind === "library") - Number(b.kind === "library"));
  if (!entries.length) return null;
  const ui = copy[language];
  return <div className="film-info-archive">
    <h4>{entries.some(isFullFilm) ? ui.heading : entries.some(film => film.access) ? ui.otherSources : entries.some(film => film.catalogueOnly) ? (entries.some(film => film.catalogueOnly && film.kind !== "library") ? ui.catalogueOffer : ui.catalogueOnly) : entries.some(film => film.kind === "unconfirmed") ? ui.unconfirmed : ui.excerpt}</h4>
    <div className="film-info-links">{entries.map(film => {
      const evidence = getEditionLanguageEvidence(film);
      const names = (codes: readonly string[]) => codes.map(code => {
        try { return new Intl.DisplayNames([language], { type: "language" }).of(code) ?? code; }
        catch { return code; }
      }).join(", ");
      const languageLabels = [
        evidence.catalogueLanguages.length ? ui.catalogueLanguage + ": " + names(evidence.catalogueLanguages) : "",
        evidence.dialogueFree ? ui.dialogueFree : "",
        evidence.intertitleLanguages.length ? ui.intertitles + ": " + names(evidence.intertitleLanguages) : "",
      ].filter(Boolean);
      return <div key={film.url}>
        <a href={film.url} target="_blank" rel="noopener noreferrer">{ui[getViewingSourceLabelKey(film)]} · {film.provider}{film.edition ? " · " + film.edition : ""}{film.norwegianSubtitlesListed ? " · " + ui.norwegianSubtitlesListed : getFreeSubtitleEvidence(film) === "provider-policy" ? " · " + ui.norwegianSubtitlesProviderPolicy : film.provider === "Filmoteket" && !film.catalogueOnly ? " · " + ui.subtitlesUnchecked : ""} ↗</a>
        {languageLabels.length > 0 && <p className="film-info-note">{languageLabels.join(" · ")}{film.languageEvidenceUrl && <> · <a href={film.languageEvidenceUrl} target="_blank" rel="noopener noreferrer">{ui.languageEvidence} ↗</a></>}</p>}
      </div>;
    })}</div>
    {entries.some(film => getFreeSubtitleEvidence(film) === "provider-policy") && <p className="film-info-note"><a href={FILMOTEKET_SUBTITLE_POLICY.url} target="_blank" rel="noopener noreferrer">{ui.norwegianSubtitlesProviderPolicy} · Norgesfilm · {FILMOTEKET_SUBTITLE_POLICY.reviewedOn} ↗</a></p>}
    <p className="film-info-note">{ui.note}{entries.some(film => film.provider === "Cineast") ? " " + ui.cineastNote : ""}</p>
  </div>;
}
