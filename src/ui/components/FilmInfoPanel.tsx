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
  en: { heading: "Where to watch or buy", market: "Country / market", watch: "Search JustWatch", disc: "Search DVD / Blu-ray on Amazon", note: "Check availability, edition, language, shipping and price with the provider.", offers: "Provider pages", unverified: "Availability not confirmed — check with provider", confirmed: "Availability checked", rent: "Rent", buy: "Buy", subtitles: "Norwegian subtitles", yes: "Yes", no: "No", ad: "Advertisement · affiliate link. FilmWork may earn a commission." },
  nb: { heading: "Se, lei eller kjøp filmen", market: "Land / marked", watch: "Søk på JustWatch", disc: "Søk etter DVD / Blu-ray på Amazon", note: "Sjekk tilgjengelighet, utgave, språk, frakt og pris hos leverandøren.", offers: "Filmer hos leverandører", unverified: "Tilgjengelighet ikke bekreftet – sjekk hos leverandøren", confirmed: "Tilgjengelighet kontrollert", rent: "Leie", buy: "Kjøp", subtitles: "Norske undertekster", yes: "Ja", no: "Nei", ad: "Annonse · annonselenke. FilmWork kan motta provisjon." },
  fr: { heading: "Voir, louer ou acheter le film", market: "Pays / marché", watch: "Rechercher sur JustWatch", disc: "Rechercher un DVD / Blu-ray sur Amazon", note: "Vérifiez la disponibilité, l’édition, la langue, la livraison et le prix auprès du fournisseur.", offers: "Pages des fournisseurs", unverified: "Disponibilité non confirmée — vérifier auprès du fournisseur", confirmed: "Disponibilité vérifiée", rent: "Location", buy: "Achat", subtitles: "Sous-titres norvégiens", yes: "Oui", no: "Non", ad: "Publicité · lien affilié. FilmWork peut percevoir une commission." },
  pt: { heading: "Ver, alugar ou comprar o filme", market: "País / mercado", watch: "Pesquisar no JustWatch", disc: "Pesquisar DVD / Blu-ray na Amazon", note: "Confirme a disponibilidade, edição, idioma, envio e preço junto do fornecedor.", offers: "Páginas dos fornecedores", unverified: "Disponibilidade não confirmada — consulte o fornecedor", confirmed: "Disponibilidade verificada", rent: "Aluguer", buy: "Compra", subtitles: "Legendas em norueguês", yes: "Sim", no: "Não", ad: "Publicidade · ligação de afiliado. FilmWork pode receber uma comissão." },
} satisfies Record<FilmWorkLanguage, Record<string, string>>;

type FilmAvailability = {
  readonly status: "available" | "unavailable" | "unverified";
  readonly checkedOn: string;
  readonly evidenceUrl: string;
  readonly evidenceSource: "licensed-feed" | "live-provider";
  readonly evidenceMarket: Market;
  readonly rentAvailable?: boolean;
  readonly buyAvailable?: boolean;
  readonly rentPriceNok?: number;
  readonly buyPriceNok?: number;
  readonly norwegianSubtitles?: boolean;
};

type RegisteredFilmOffer = {
  readonly filmId: string;
  readonly market: Market;
  readonly provider: string;
  readonly url: string;
  // Legacy field: date the provider page was registered, not proof of current availability.
  readonly verifiedOn: string;
  readonly availability?: FilmAvailability;
  readonly partner: FilmAffiliatePartner;
  readonly edition?: string;
};
// Indexed provider pages only. Availability stays unverified until separately evidenced.
const registeredOffers: readonly RegisteredFilmOffer[] = [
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
  {"filmId":"scenario_raging_bull_1980","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/raging-bull","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_ex_machina_2014","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/ex-machina","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_eyes_wide_shut_1999","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/eyes-wide-shut","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_shining_1980","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-shining","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_gran_torino_2008","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/gran-torino","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_fargo_1996","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/fargo","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_big_lebowski_1998","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-big-lebowski","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_no_country_for_old_men_2007","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/no-country-for-old-men","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_her_2013","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/her","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_lost_in_translation_2003","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/lost-in-translation-","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_taxi_driver_1976","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/taxi-driver","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_district_9_2009","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/district-9","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_into_the_wild_2007","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/into-the-wild","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_midnight_in_paris_2011","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/midnight-in-paris","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_groundhog_day_1993","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/groundhog-day","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_pianist_2002","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-pianist","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_mad_max_fury_road_2015","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/mad-max-fury-road","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_nightcrawler_2014","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/nightcrawler","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_boyhood_2014","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/boyhood","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_hateful_eight_2015","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-hateful-eight","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_room_2015","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/room","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_before_sunrise_1995","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/before-sunrise","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_before_sunset_2004","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/before-sunset","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_vertigo_1958","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/vertigo","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_blue_jasmine_2013","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/blue-jasmine","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_favourite_2018","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-favourite","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_lighthouse_2019","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-lighthouse","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_once_upon_a_time_in_hollywood_2019","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/once-upon-a-time-in-hollywood","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_requiem_for_a_dream_2000","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/requiem-for-a-dream","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_game_1997","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-game","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_anomalisa_2015","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/anomalisa","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_big_sick_2017","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-big-sick","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_good_time_2017","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/good-time","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_capernaum_2018","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/capernaum","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_trainspotting_1996","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/trainspotting","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_rush_2013","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/rush","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_impossible_2012","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-impossible","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_square_2017","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-square","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_moonrise_kingdom_2012","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/moonrise-kingdom","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_a_clockwork_orange_1971","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/a-clockwork-orange","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_florida_project_2017","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-florida-project","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_halloween_1978","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/halloween","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_hugo_2011","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/hugo-cabret","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_manchester_by_the_sea_2016","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/manchester-by-the-sea","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_shoplifters_2018","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/shoplifters","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_guilty_2018","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/den-skyldige","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_it_follows_2014","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/it-follows","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_searching_for_sugar_man_2012","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/searching-for-sugar-man","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_troll_hunter_2010","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/trolljegeren","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_call_me_by_your_name_2017","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/call-me-by-your-name","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_inside_out_2015","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/inside-out","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_walle_2008","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/wall-e___-2008","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_amelie_2001","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/amelie-fran-montmartre","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_birdman_or_the_unexpected_virtue_of_ignorance_2014","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/birdman","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_nebraska_2013","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/nebraska","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_killing_of_a_sacred_deer_2017","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-killing-of-a-sacred-deer","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_amy_2015","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/amy","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_a_monster_calls_2016","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/a-monster-calls","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_one_flew_over_the_cuckoo_s_nest_1975","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/one-flew-over-the-cuckoos-nest","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_detachment_2011","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/detachment","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_mommy_2014","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/mommy","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_tangerine_2015","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/tangerine","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_loveless_2017","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/loveless","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_45_years_2015","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/45-years","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_sunset_boulevard_1950","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/sunset-boulevard","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_raiders_of_the_lost_ark_1981","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/raiders-of-the-lost-ark","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_tree_of_life_2011","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-tree-of-life","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_amour_2012","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/amour","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_crouching_tiger_hidden_dragon_2000","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/crouching-tiger-hidden-dragon","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_kinds_of_kindness_2024","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/kinds-of-kindness","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_28_days_later_2002","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/28-days-later","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_paris_texas_1984","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/paris-texas","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_a_prophet_2009","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/a-prophet","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_clockers_1995","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/clockers","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_leaving_las_vegas_1995","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/leaving-las-vegas","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_happy_as_lazzaro_2018","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/happy-as-lazzaro","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_eo_2022","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/eo","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_annette_2021","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/annette","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_a_hero_2021","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/a-hero","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_cold_war_2018","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/cold-war","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_son_of_saul_2015","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/son-of-saul","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_pina_2011","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/pina","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_cafe_society_2016","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/cafe-society","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_lobster_2015","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-lobster","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_anatomy_of_a_fall_2023","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/anatomie-dun-chute","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_eight_mountains_2022","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/le-otto-montagne","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_dogtooth_2009","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/dogtooth-","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_paterson_2016","market":"no","provider":"Viaplay Store","url":"https://viaplay.no/store/paterson-2016","verifiedOn":"2026-11-29","partner":"viaplay"},
  {"filmId":"scenario_being_john_malkovich_1999","market":"no","provider":"Viaplay Store","url":"https://viaplay.no/store/being-john-malkovich-1999","verifiedOn":"2026-11-29","partner":"viaplay"},
  {"filmId":"scenario_land_of_mine_2015","market":"no","provider":"Viaplay Store","url":"https://viaplay.no/store/under-sanden-2015","verifiedOn":"2026-11-29","partner":"viaplay"},
  {"filmId":"scenario_the_house_that_jack_built_2018","market":"no","provider":"Viaplay Store","url":"https://viaplay.no/store/the-house-that-jack-built-2018","verifiedOn":"2026-11-29","partner":"viaplay"},
  {"filmId":"scenario_crash_2004","market":"no","provider":"Viaplay Store","url":"https://viaplay.no/store/crash-2004","verifiedOn":"2026-11-29","partner":"viaplay"},
  {"filmId":"scenario_the_road_warrior_1981","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/mad-max-2-the-road-warrior","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_gone_with_the_wind_1939","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/gone-with-the-wind","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_princess_mononoke_1997","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/princess-mononoke","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_spider_man_across_the_spider_verse_2023","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/spider-man-across-the-spider-verse","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_furiosa_a_mad_max_saga_2024","market":"no","provider":"Viaplay Store","url":"https://viaplay.no/store/furiosa-a-mad-max-saga-2024","verifiedOn":"2026-11-29","partner":"viaplay"},
  {"filmId":"scenario_killers_of_the_flower_moon_2023","market":"no","provider":"Viaplay Store","url":"https://viaplay.no/store/killers-of-the-flower-moon-2023","verifiedOn":"2026-11-29","partner":"viaplay"},
  {"filmId":"scenario_boyz_n_the_hood_1991","market":"no","provider":"Viaplay Store","url":"https://viaplay.no/store/boyz-n-the-hood-1991","verifiedOn":"2026-11-29","partner":"viaplay"},
  {"filmId":"scenario_scarface_1932","market":"no","provider":"Viaplay Store","url":"https://viaplay.no/store/scarface-1932","verifiedOn":"2026-11-29","partner":"viaplay"},
  {"filmId":"scenario_boys_dont_cry_1999","market":"no","provider":"Viaplay Store","url":"https://viaplay.no/store/boys-dont-cry-1999","verifiedOn":"2026-11-29","partner":"viaplay"},
  {"filmId":"scenario_adam_s_apples_2005","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/adams-abler","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_leviathan_2014","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/leviatan","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_winter_s_bone_2010","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/winters-bone","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_hunt_2012","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/jagten","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_celebration_1998","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/festen","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_rams_2015","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/rams","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_a_somewhat_gentle_man_2010","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/en-ganske-snill-mann","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_bothersome_man_2006","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/den-brysomme-mannen","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_i_daniel_blake_2016","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/i-daniel-blake","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_motorcycle_diaries_2004","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-motorcycle-diaries","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_taxi_2015","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/taxi-teheran","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_psychobitch_2019","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/psychobitch","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_it_s_a_wonderful_life_1946","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/its-a-wonderful-life","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_dheepan_2015","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/dheepan","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_in_the_mood_for_love_2000","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/in-the-mood-for-love","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_avatar_the_way_of_water_2022","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/avatar-the-way-of-water","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_new_world_2005","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-new-world","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_one_battle_after_another_2025","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/one-battle-after-another","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_seed_of_the_sacred_fig_2024","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-seed-of-the-sacred-fig","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_city_of_god_2002","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/city-of-god","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_spirited_away_2001","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/spirited-away","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_sentimental_value_2025","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/affeksjonsverdi","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_secret_agent_2025","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/o-agente-secreto","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_sirat_2025","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/sirat","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_sound_of_falling_2025","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/in-die-sonne-schauen","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_all_we_imagine_as_light_2024","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/all-we-imagine-as-light","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_another_round_2020","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/druk","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_f1_2025","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/f1-the-movie","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_titane_2021","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/titane","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_boy_from_heaven_2022","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/boy-from-heaven","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_it_was_just_an_accident_2025","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/it-was-just-an-accident","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_manhattan_1979","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/manhattan","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_emilia_perez_2024","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/emilia-perez","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_clerks_1994","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/clerks","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_dog_day_afternoon_1975","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/dog-day-afternoon","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_the_blair_witch_project_1999","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/the-blair-witch-project","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_chungking_express_1994","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/chungking-express","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_close_2022","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/close","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_aftersun_2022","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/aftersun","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_toni_erdmann_2016","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/toni-erdmann","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_woman_at_war_2018","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/woman-at-war","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_triangle_of_sadness_2022","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/triangle-of-sadness","verifiedOn":"2026-11-29","partner":"sf-anytime"},
  {"filmId":"scenario_cinema_paradiso_1988","market":"no","provider":"SF Anytime","url":"https://www.sfanytime.com/no/movie/cinema-paradiso","verifiedOn":"2026-11-29","partner":"sf-anytime"}
];

export function initialMarket(language: FilmWorkLanguage): Market {
  return language === "nb" ? "no" : language === "fr" ? "fr" : language === "pt" ? "pt" : "uk";
}

// Daily partner feeds may be delayed. Never promote old or undated observations.
export function isCurrentFilmAvailability(availability: FilmAvailability | undefined, market: Market, now = Date.now()): boolean {
  if (!availability || availability.status !== "available" || availability.evidenceMarket !== market) return false;
  if (availability.evidenceSource !== "licensed-feed" && availability.evidenceSource !== "live-provider") return false;
  if (availability.rentAvailable !== true && availability.buyAvailable !== true) return false;
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(availability.checkedOn)) return false;
  const checked = Date.parse(availability.checkedOn);
  if (!Number.isFinite(checked) || checked > now || now - checked > 48 * 60 * 60 * 1000) return false;
  try {
    const source = new URL(availability.evidenceUrl);
    return source.protocol === "https:" && !source.username && !source.password;
  } catch {
    return false;
  }
}

export function getFilmInfoOffers(filmId: string, market: Market) {
  return registeredOffers
    .filter(offer => offer.filmId === filmId && offer.market === market && offer.url.startsWith("https://") && offer.availability?.status !== "unavailable")
    .map(offer => {
      const confirmed = isCurrentFilmAvailability(offer.availability, market);
      return {
        ...offer,
        confirmed,
        ...(confirmed ? resolveFilmAffiliateLink(filmId, offer.partner, market, offer.url) : { url: offer.url, affiliate: false }),
      };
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
    </section>
  );
}
