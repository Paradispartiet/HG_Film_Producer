import { useState } from "react";
import { FilmReviewsPanel } from "./FilmReviewsPanel";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import "./filmInfoPanel.css";
import { FilmArchivePanel } from "./FilmArchivePanel";
import { FilmMediaPanel } from "./FilmMediaPanel";
import { resolveFilmAffiliateLink } from "../../core/filmInfoAffiliate";
import { FILM_AVAILABILITY_SNAPSHOT, readFilmAvailability, isCurrentFilmAvailability, isCurrentlyUnavailable } from "../../core/filmAvailability";
import { getOfferCatalogueLanguages } from "../../core/filmGuideSubtitles";
import { canonicalFilmInfoId, registeredOffers } from "../../core/filmInfoRegistry";
export { isCurrentFilmAvailability } from "../../core/filmAvailability";

export const FILM_INFO_MARKETS = [
  { id: "no", label: "Norge", amazon: "www.amazon.de" },
  { id: "uk", label: "United Kingdom", amazon: "www.amazon.co.uk" },
  { id: "us", label: "United States", amazon: "www.amazon.com" },
  { id: "fr", label: "France", amazon: "www.amazon.fr" },
  { id: "pt", label: "Portugal", amazon: "www.amazon.es" },
  { id: "br", label: "Brasil", amazon: "www.amazon.com.br" },
] as const;
type Market = typeof FILM_INFO_MARKETS[number]["id"];
const copy = {
  en: { catalogAudio: "Audio languages (earlier catalogue)", heading: "Where to watch or buy", market: "Country / market", watch: "Search JustWatch", disc: "Search DVD / Blu-ray on Amazon", note: "Check availability, edition, language, shipping and price with the provider.", offers: "Provider pages", unverified: "Availability not confirmed — check with provider", confirmed: "Availability checked", rent: "Rent", buy: "Buy", subtitles: "Norwegian subtitles", catalogSubtitles: "Norwegian subtitles listed in earlier catalogue (unconfirmed)", yes: "Yes", no: "No", ad: "Advertisement · affiliate link. FilmWork may earn a commission." },
  nb: { catalogAudio: "Lydspråk (tidligere katalog)", heading: "Se, lei eller kjøp filmen", market: "Land / marked", watch: "Søk på JustWatch", disc: "Søk etter DVD / Blu-ray på Amazon", note: "Sjekk tilgjengelighet, utgave, språk, frakt og pris hos leverandøren.", offers: "Filmer hos leverandører", unverified: "Tilgjengelighet ikke bekreftet – sjekk hos leverandøren", confirmed: "Tilgjengelighet kontrollert", rent: "Leie", buy: "Kjøp", subtitles: "Norske undertekster", catalogSubtitles: "Norsk tekst oppgitt i tidligere katalog (ubekreftet)", yes: "Ja", no: "Nei", ad: "Annonse · annonselenke. FilmWork kan motta provisjon." },
  fr: { catalogAudio: "Langues audio (ancien catalogue)", heading: "Voir, louer ou acheter le film", market: "Pays / marché", watch: "Rechercher sur JustWatch", disc: "Rechercher un DVD / Blu-ray sur Amazon", note: "Vérifiez la disponibilité, l’édition, la langue, la livraison et le prix auprès du fournisseur.", offers: "Pages des fournisseurs", unverified: "Disponibilité non confirmée — vérifier auprès du fournisseur", confirmed: "Disponibilité vérifiée", rent: "Location", buy: "Achat", subtitles: "Sous-titres norvégiens", catalogSubtitles: "Sous-titres norvégiens indiqués dans un ancien catalogue (non confirmés)", yes: "Oui", no: "Non", ad: "Publicité · lien affilié. FilmWork peut percevoir une commission." },
  pt: { catalogAudio: "Idiomas de áudio (catálogo anterior)", heading: "Ver, alugar ou comprar o filme", market: "País / mercado", watch: "Pesquisar no JustWatch", disc: "Pesquisar DVD / Blu-ray na Amazon", note: "Confirme a disponibilidade, edição, idioma, envio e preço junto do fornecedor.", offers: "Páginas dos fornecedores", unverified: "Disponibilidade não confirmada — consulte o fornecedor", confirmed: "Disponibilidade verificada", rent: "Aluguer", buy: "Compra", subtitles: "Legendas em norueguês", catalogSubtitles: "Legendas em norueguês indicadas em catálogo anterior (não confirmadas)", yes: "Sim", no: "Não", ad: "Publicidade · ligação de afiliado. FilmWork pode receber uma comissão." },
} satisfies Record<FilmWorkLanguage, Record<string, string>>;


export function initialMarket(language: FilmWorkLanguage): Market {
  return language === "nb" ? "no" : language === "fr" ? "fr" : language === "pt" ? "pt" : "uk";
}

export function getFilmInfoOffers(filmId: string, market: Market, now = Date.now(), snapshot = FILM_AVAILABILITY_SNAPSHOT) {
  return registeredOffers
    .filter(offer => offer.filmId === canonicalFilmInfoId(filmId) && offer.market === market && offer.url.startsWith("https://"))
    .flatMap(offer => {
      const availability = readFilmAvailability(snapshot, offer, now);
      if (isCurrentlyUnavailable(availability, market, now)) return [];
      const confirmed = isCurrentFilmAvailability(availability, market, now);
      return [{
        ...offer,
        availability,
        confirmed,
        ...(confirmed ? resolveFilmAffiliateLink(offer.filmId, offer.partner, market, offer.url) : { url: offer.url, affiliate: false }),
      }];
    });
}

export function FilmInfoPanel({ filmId, title, year, language }: {
  readonly filmId: string;
  readonly title: string;
  readonly year: number;
  readonly language: FilmWorkLanguage;
}) {
  const [selectedMarket, setSelectedMarket] = useState<Market | undefined>();
  const market = FILM_INFO_MARKETS.find(item => item.id === (selectedMarket ?? initialMarket(language))) ?? FILM_INFO_MARKETS[0];
  const ui = copy[language];
  const watchUrl = "https://www.justwatch.com/" + market.id + "/search?q=" + encodeURIComponent(title);
  const discUrl = "https://" + market.amazon + "/s?k=" + encodeURIComponent(title + " " + year + " DVD Blu-ray");
  const offers = getFilmInfoOffers(filmId, market.id);
  return (
    <section className="film-info-panel" aria-label={ui.heading}>
      <h3>{ui.heading}</h3>
      <p className="film-info-title">{title} ({year})</p>
      <label><span>{ui.market}</span><select value={market.id} onChange={event => {
        const next = FILM_INFO_MARKETS.find(item => item.id === event.target.value);
        if (next) setSelectedMarket(next.id);
      }}>{FILM_INFO_MARKETS.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
      <FilmArchivePanel filmId={filmId} title={title} year={year} language={language} market={market.id} />
      {offers.length > 0 && <div className="film-info-offers"><h4>{ui.offers}</h4>
        {offers.some(offer => offer.affiliate) && <p className="film-info-ad">{ui.ad}</p>}
        {offers.map(offer => <div key={offer.url}>
          <a href={offer.url} target="_blank" rel={offer.affiliate ? "sponsored noopener noreferrer" : "noopener noreferrer"}>{offer.affiliate ? ui.ad.split(" · ")[0] + " · " : ""}{offer.provider}{offer.edition ? " · " + offer.edition : ""}</a>
          <small>{offer.confirmed && offer.availability ? ui.confirmed + " · " + offer.availability.checkedOn : ui.unverified}{offer.affiliate ? " · " + ui.ad : ""}</small>
          {getOfferCatalogueLanguages(offer).length > 0 && <small>{ui.catalogAudio}: {getOfferCatalogueLanguages(offer).map(code => { try { return new Intl.DisplayNames([language], { type: "language" }).of(code) ?? code; } catch { return code; } }).join(", ")}</small>}
          {offer.norwegianSubtitlesCatalogRetrievedOn && !(offer.confirmed && offer.availability?.norwegianSubtitles !== undefined) && <small>{ui.catalogSubtitles}</small>}
          {offer.confirmed && offer.availability && <>
            {offer.availability.rentAvailable === true && typeof offer.availability.rentPriceNok === "number" && Number.isFinite(offer.availability.rentPriceNok) && offer.availability.rentPriceNok >= 0 && market.id === "no" && <small>{ui.rent}: {offer.availability.rentPriceNok} NOK</small>}
            {offer.availability.buyAvailable === true && typeof offer.availability.buyPriceNok === "number" && Number.isFinite(offer.availability.buyPriceNok) && offer.availability.buyPriceNok >= 0 && market.id === "no" && <small>{ui.buy}: {offer.availability.buyPriceNok} NOK</small>}
            {offer.availability.norwegianSubtitles !== undefined && <small>{ui.subtitles}: {offer.availability.norwegianSubtitles ? ui.yes : ui.no}</small>}
          </>}
        </div>)}
      </div>}
      <div className="film-info-links">
        <a href={watchUrl} target="_blank" rel="noopener noreferrer">{ui.watch} ↗</a>
        <a href={discUrl} target="_blank" rel="noopener noreferrer">{ui.disc} ↗</a>
      </div>
      <p className="film-info-note">{ui.note}</p>
      <FilmMediaPanel filmId={filmId} title={title} language={language} />
      <FilmReviewsPanel title={title} year={year} language={language} />
    </section>
  );
}
