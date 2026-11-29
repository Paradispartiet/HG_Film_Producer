import { useState } from "react";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import "./filmInfoPanel.css";
import { FilmArchivePanel } from "./FilmArchivePanel";
import { FilmMediaPanel } from "./FilmMediaPanel";
import { resolveFilmAffiliateLink, type FilmAffiliatePartner } from "../../core/filmInfoAffiliate";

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
  en: { heading: "Where to watch or buy", market: "Country / market", watch: "Search JustWatch", disc: "Search DVD / Blu-ray on Amazon", note: "Check availability, edition, language, shipping and price with the provider.", offers: "Direct film links", ad: "Advertisement · affiliate link. FilmWork may earn a commission." },
  nb: { heading: "Se, lei eller kjøp filmen", market: "Land / marked", watch: "Søk på JustWatch", disc: "Søk etter DVD / Blu-ray på Amazon", note: "Sjekk tilgjengelighet, utgave, språk, frakt og pris hos leverandøren.", offers: "Direkte filmlenker", ad: "Annonse · annonselenke. FilmWork kan motta provisjon." },
  fr: { heading: "Voir, louer ou acheter le film", market: "Pays / marché", watch: "Rechercher sur JustWatch", disc: "Rechercher un DVD / Blu-ray sur Amazon", note: "Vérifiez la disponibilité, l’édition, la langue, la livraison et le prix auprès du fournisseur.", offers: "Liens directs vers le film", ad: "Publicité · lien affilié. FilmWork peut percevoir une commission." },
  pt: { heading: "Ver, alugar ou comprar o filme", market: "País / mercado", watch: "Pesquisar no JustWatch", disc: "Pesquisar DVD / Blu-ray na Amazon", note: "Confirme a disponibilidade, edição, idioma, envio e preço junto do fornecedor.", offers: "Ligações diretas para o filme", ad: "Publicidade · ligação de afiliado. FilmWork pode receber uma comissão." },
} satisfies Record<FilmWorkLanguage, Record<string, string>>;

type VerifiedFilmOffer = {
  readonly filmId: string;
  readonly market: Market;
  readonly provider: string;
  readonly url: string;
  readonly verifiedOn: string;
  readonly partner: FilmAffiliatePartner;
  readonly edition?: string;
};
// Provider pages checked via indexed Norwegian listings on 2026-11-29. No affiliate tags are active.
const verifiedOffers: readonly VerifiedFilmOffer[] = [
  {
    "filmId": "scenario_back_to_the_future_1985",
    "market": "no",
    "provider": "SF Anytime",
    "url": "https://www.sfanytime.com/no/movie/back-to-the-future",
    "verifiedOn": "2026-11-29",
    "partner": "sf-anytime"
  },
  {
    "filmId": "scenario_blade_runner_1982",
    "market": "no",
    "provider": "SF Anytime",
    "url": "https://www.sfanytime.com/no/movie/blade-runner",
    "verifiedOn": "2026-11-29",
    "partner": "sf-anytime"
  },
  {
    "filmId": "scenario_pulp_fiction_1994",
    "market": "no",
    "provider": "SF Anytime",
    "url": "https://www.sfanytime.com/no/movie/pulp-fiction",
    "verifiedOn": "2026-11-29",
    "partner": "sf-anytime"
  },
  {
    "filmId": "scenario_titanic_1997",
    "market": "no",
    "provider": "SF Anytime",
    "url": "https://www.sfanytime.com/no/movie/titanic",
    "verifiedOn": "2026-11-29",
    "partner": "sf-anytime"
  },
  {
    "filmId": "scenario_the_matrix_1999",
    "market": "no",
    "provider": "SF Anytime",
    "url": "https://www.sfanytime.com/no/movie/the-matrix",
    "verifiedOn": "2026-11-29",
    "partner": "sf-anytime"
  },
  {"filmId":"scenario_forrest_gump_1994","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/forrest-gump","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_truman_show_1998","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/truman-show","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_terminator_1984","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-terminator","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_aliens_1986","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/aliens-special-edition","verifiedOn":"2026-11-29","partner":"sf-anytime","edition":"Special Edition"},
  {"filmId":"scenario_et_the_extra_terrestrial_1982","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/et-extra-terrestrial","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_toy_story_1995","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/toy-story","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_piano_1993","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-piano","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_moonlight_2016","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/moonlight","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_social_network_2010","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-social-network","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_dunkirk_2017","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/dunkirk","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_brokeback_mountain_2005","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/brokeback-mountain","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_oppenheimer_2023","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/oppenheimer","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_collateral_2004","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/collateral","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_zodiac_2007","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/zodiac","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_avatar_2009","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/avatar","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_barbie_2023","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/barbie","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_dune_2021","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/dune-","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_dune_part_two_2024","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/dune-part-2","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_get_out_2017","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/get-out","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_there_will_be_blood_2007","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/there-will-be-blood","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_nope_2022","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/nope","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_revenant_2015","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-revenant-2015","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_1917_2019","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/1917-","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_substance_2024","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-substance","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_anora_2024","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/anora","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_poor_things_2023","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/poor-things","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_perfect_days_2023","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/perfect-days","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_goodfellas_1990","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/goodfellas","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_parasite_2019","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/parasite","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_decision_to_leave_2022","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/decision-to-leave","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_brutalist_2024","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-brutalist","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_drive_my_car_2021","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/drive-my-car","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_flow_2024","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/flow","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_zone_of_interest_2023","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-zone-of-interest","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_gravity_2013","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/gravity","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_fallen_leaves_2023","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/fallen-leaves","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_flee_2021","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/flee","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_tenet_2020","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/tenet","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_top_gun_maverick_2022","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/top-gun-maverick","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_nomadland_2020","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/nomadland","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_sinners_2025","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/sinners","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_children_of_men_2006","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/children-of-men","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_slumdog_millionaire_2008","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/slumdog-millionaire","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_robocop_1987","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/robocop","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_raging_bull_1980","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/raging-bull","verifiedOn":"2026-11-29","partner":"sf-anytime"}
];

export function initialMarket(language: FilmWorkLanguage): Market {
  return language === "nb" ? "no" : language === "fr" ? "fr" : language === "pt" ? "pt" : "uk";
}

export function getFilmInfoOffers(filmId: string, market: Market) {
  return verifiedOffers.filter(offer => offer.filmId === filmId && offer.market === market && offer.url.startsWith("https://")).map(offer => ({ ...offer, ...resolveFilmAffiliateLink(filmId, offer.partner, market, offer.url) }));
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
          <small>{offer.verifiedOn}{offer.affiliate ? " · " + ui.ad : ""}</small>
        </div>)}
      </div>}
      <div className="film-info-links">
        <a href={watchUrl} target="_blank" rel="noopener noreferrer">{ui.watch} ↗</a>
        <a href={discUrl} target="_blank" rel="noopener noreferrer">{ui.disc} ↗</a>
      </div>
      <p className="film-info-note">{ui.note}</p>
      <FilmMediaPanel filmId={filmId} title={title} language={language} />
    </section>
  );
}
