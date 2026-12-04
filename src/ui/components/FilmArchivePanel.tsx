import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import type { FilmAffiliateMarket } from "../../core/filmInfoAffiliate";

type ArchiveFilm = { readonly id?: string; readonly title: string; readonly year: number; readonly provider: string; readonly url: string; readonly market?: FilmAffiliateMarket; readonly edition?: string; readonly kind?: "archive" | "library" | "excerpt" | "unconfirmed" | "official" | "ad-supported"; readonly reviewedOn?: string; readonly norwegianSubtitlesListed?: boolean; readonly catalogueOnly?: boolean };
const films: readonly ArchiveFilm[] = [
  {"id":"candidate_perfect_blue_1997","title":"Perfect Blue","year":1997,"provider":"Filmoteket","url":"https://filmoteket.no/film/195157","market":"no","kind":"library","reviewedOn":"2026-12-04","catalogueOnly":true},
  {"id":"candidate_persepolis_2007","title":"Persepolis","year":2007,"provider":"Filmoteket","url":"https://filmoteket.no/film/118195","market":"no","kind":"library","reviewedOn":"2026-12-04","catalogueOnly":true},
  {"id":"candidate_mother_2009","title":"Mother","year":2009,"provider":"Filmoteket","url":"https://filmoteket.no/film/193017","market":"no","kind":"library","reviewedOn":"2026-12-04","catalogueOnly":true},
  {"id":"candidate_tinker_tailor_soldier_spy_2011","title":"Tinker Tailor Soldier Spy","year":2011,"provider":"Filmoteket","url":"https://filmoteket.no/film/164114","market":"no","kind":"library","reviewedOn":"2026-12-04","catalogueOnly":true},
  { id: "scenario_blacksmith_scene_1893", title: "Blacksmith Scene", year: 1893, provider: "National Film Preservation Foundation", url: "https://www.m.filmpreservation.org/dvds-and-books/clips/blacksmithing-scene-1893", edition: "MoMA print · music by Martin Marks" },
  { id: "scenario_workers_leaving_lumiere_factory_1895", title: "Workers Leaving the Lumière Factory", year: 1895, provider: "Yanco / Film Fest Gent", url: "https://yanco.be/en/index/workers-leaving-lumiere-factory" },
  { title: "The Kiss", year: 1896, provider: "Library of Congress", url: "https://www.loc.gov/item/00694131/", edition: "May Irwin kiss" },
  { id: "scenario_the_great_train_robbery_1903", title: "The Great Train Robbery", year: 1903, provider: "Library of Congress", url: "https://www.loc.gov/item/00694220", kind: "unconfirmed", reviewedOn: "2026-12-03" },
  { title: "A Corner in Wheat", year: 1909, provider: "Library of Congress", url: "https://www.loc.gov/item/2012600307/" },
  {"id":"scenario_the_lonely_villa_1909","title":"The Lonely Villa","year":1909,"provider":"Library of Congress","url":"https://www.loc.gov/item/2015600152/","kind":"archive","reviewedOn":"2026-12-01"},
  {"id":"scenario_the_corbett_fitzsimmons_fight_1897","title":"The Corbett-Fitzsimmons Fight","year":1897,"provider":"Library of Congress","url":"https://www.loc.gov/item/2023602024/","kind":"excerpt","reviewedOn":"2026-12-01"},
  {"id":"scenario_close_2022","title":"Close","year":2022,"provider":"Filmoteket","url":"https://filmoteket.no/film/195291","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_the_worst_person_in_the_world_2021","title":"The Worst Person in the World","year":2021,"provider":"Filmoteket","url":"https://filmoteket.no/film/194471","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_perfect_days_2023","title":"Perfect Days","year":2023,"provider":"Filmoteket","url":"https://filmoteket.no/film/195642","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_drive_my_car_2021","title":"Drive My Car","year":2021,"provider":"Filmoteket","url":"https://filmoteket.no/film/194981","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_ali_fear_eats_the_soul_1974","title":"Ali: Fear Eats the Soul","year":1974,"provider":"Filmoteket","url":"https://filmoteket.no/film/195099","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_there_is_no_evil_2020","title":"There Is No Evil","year":2020,"provider":"Filmoteket","url":"https://filmoteket.no/film/193479","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_the_eight_mountains_2022","title":"The Eight Mountains","year":2022,"provider":"Filmoteket","url":"https://filmoteket.no/film/196026","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_infernal_affairs_2002","title":"Infernal Affairs","year":2002,"provider":"Filmoteket","url":"https://filmoteket.no/film/195294","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_the_seventh_seal_1957","title":"The Seventh Seal","year":1957,"provider":"Filmoteket","url":"https://filmoteket.no/film/55538","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_pans_labyrinth_2006","title":"Pan's Labyrinth","year":2006,"provider":"Filmoteket","url":"https://filmoteket.no/film/181378","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_beasts_of_the_southern_wild_2012","title":"Beasts of the Southern Wild","year":2012,"provider":"Filmoteket","url":"https://filmoteket.no/film/168262","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_citizen_kane_1941","title":"Citizen Kane","year":1941,"provider":"Filmoteket","url":"https://filmoteket.no/film/196065","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_in_the_mood_for_love_2000","title":"In the Mood for Love","year":2000,"provider":"Filmoteket","url":"https://filmoteket.no/film/191852","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_beau_travail_1999","title":"Beau Travail","year":1999,"provider":"Filmoteket","url":"https://filmoteket.no/film/194094","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_persona_1966","title":"Persona","year":1966,"provider":"Filmoteket","url":"https://filmoteket.no/film/60484","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_the_passion_of_joan_of_arc_1928","title":"The Passion of Joan of Arc","year":1928,"provider":"Filmoteket","url":"https://filmoteket.no/film/185023","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_playtime_1967","title":"Playtime","year":1967,"provider":"Filmoteket","url":"https://filmoteket.no/film/195751","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_portrait_of_a_lady_on_fire_2019","title":"Portrait of a Lady on Fire","year":2019,"provider":"Filmoteket","url":"https://filmoteket.no/film/190034","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_8_1_2_1963","title":"8½","year":1963,"provider":"Filmoteket","url":"https://filmoteket.no/film/63439","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_m_1931","title":"M","year":1931,"provider":"Filmoteket","url":"https://filmoteket.no/film/194183","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_moonlight_2016","title":"Moonlight","year":2016,"provider":"Filmoteket","url":"https://filmoteket.no/film/194039","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_daughters_of_the_dust_1991","title":"Daughters of the Dust","year":1991,"provider":"Filmoteket","url":"https://filmoteket.no/film/191397","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_casablanca_1942","title":"Casablanca","year":1942,"provider":"Filmoteket","url":"https://filmoteket.no/film/196047","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_the_red_shoes_1948","title":"The Red Shoes","year":1948,"provider":"Filmoteket","url":"https://filmoteket.no/film/191987","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_modern_times_1936","title":"Modern Times","year":1936,"provider":"Filmoteket","url":"https://filmoteket.no/film/183174","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_chungking_express_1994","title":"Chungking Express","year":1994,"provider":"Filmoteket","url":"https://filmoteket.no/film/191854","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_parasite_2019","title":"Parasite","year":2019,"provider":"Filmoteket","url":"https://filmoteket.no/film/190029","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_the_general_1926","title":"The General","year":1926,"provider":"Filmoteket","url":"https://filmoteket.no/film/189939","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_happy_together_1997","title":"Happy Together","year":1997,"provider":"Filmoteket","url":"https://filmoteket.no/film/193643","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_still_life_2006","title":"Still Life","year":2006,"provider":"Filmoteket","url":"https://filmoteket.no/film/122219","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_days_of_being_wild_1990","title":"Days of Being Wild","year":1990,"provider":"Filmoteket","url":"https://filmoteket.no/film/195370","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_the_umbrellas_of_cherbourg_1964","title":"The Umbrellas of Cherbourg","year":1964,"provider":"Filmoteket","url":"https://filmoteket.no/film/186953","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_oslo_august_31st_2011","title":"Oslo, August 31st","year":2011,"provider":"Filmoteket","url":"https://filmoteket.no/film/195893","market":"no","kind":"library","reviewedOn":"2026-12-01"},
  {"id":"scenario_ida_2013","title":"Ida","year":2013,"provider":"Filmoteket","url":"https://filmoteket.no/film/175105","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_aftersun_2022","title":"Aftersun","year":2022,"provider":"Filmoteket","url":"https://filmoteket.no/film/195524","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_cache_2005","title":"Caché","year":2005,"provider":"Filmoteket","url":"https://filmoteket.no/film/195181","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_everything_everywhere_all_at_once_2022","title":"Everything Everywhere All at Once","year":2022,"provider":"Filmoteket","url":"https://filmoteket.no/film/195221","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_sirat_2025","title":"Sirat","year":2025,"provider":"Filmoteket","url":"https://filmoteket.no/film/196365","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_pot_au_feu_2023","title":"The Taste of Things","year":2023,"provider":"Filmoteket","url":"https://filmoteket.no/film/195670","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_amelie_2001","title":"Amélie","year":2001,"provider":"Filmoteket","url":"https://filmoteket.no/film/10008","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_blue_is_the_warmest_colour_2013","title":"Blue Is the Warmest Colour","year":2013,"provider":"Filmoteket","url":"https://filmoteket.no/film/173129","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_titane_2021","title":"Titane","year":2021,"provider":"Filmoteket","url":"https://filmoteket.no/film/194803","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_three_colours_red_1994","title":"Three Colours: Red","year":1994,"provider":"Filmoteket","url":"https://filmoteket.no/film/183180","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_amour_2012","title":"Amour","year":2012,"provider":"Filmoteket","url":"https://filmoteket.no/film/169644","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_double_life_of_veronique_1991","title":"The Double Life of Véronique","year":1991,"provider":"Filmoteket","url":"https://filmoteket.no/film/181508","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_a_hero_2021","title":"A Hero","year":2021,"provider":"Filmoteket","url":"https://filmoteket.no/film/195113","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_quo_vadis_aida_2020","title":"Quo Vadis, Aida?","year":2020,"provider":"Filmoteket","url":"https://filmoteket.no/film/195021","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_shoplifters_2018","title":"Shoplifters","year":2018,"provider":"Filmoteket","url":"https://filmoteket.no/film/194517","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_zone_of_interest_2023","title":"The Zone of Interest","year":2023,"provider":"Filmoteket","url":"https://filmoteket.no/film/195632","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_fallen_leaves_2023","title":"Fallen Leaves","year":2023,"provider":"Filmoteket","url":"https://filmoteket.no/film/195671","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_happy_as_lazzaro_2018","title":"Happy as Lazzaro","year":2018,"provider":"Filmoteket","url":"https://filmoteket.no/film/190523","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_son_of_saul_2015","title":"Son of Saul","year":2015,"provider":"Filmoteket","url":"https://filmoteket.no/film/194347","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_rams_2015","title":"Rams","year":2015,"provider":"Filmoteket","url":"https://filmoteket.no/film/180717","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_spirited_away_2001","title":"Spirited Away","year":2001,"provider":"Filmoteket","url":"https://filmoteket.no/film/195237","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_triangle_of_sadness_2022","title":"Triangle of Sadness","year":2022,"provider":"Filmoteket","url":"https://filmoteket.no/film/195444","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_cinema_paradiso_1988","title":"Cinema Paradiso","year":1988,"provider":"Filmoteket","url":"https://filmoteket.no/film/187526","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_secrets_and_lies_1996","title":"Secrets & Lies","year":1996,"provider":"Filmoteket","url":"https://filmoteket.no/film/184451","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_a_pigeon_sat_on_a_branch_reflecting_on_existence_2014","title":"A Pigeon Sat on a Branch Reflecting on Existence","year":2014,"provider":"Filmoteket","url":"https://filmoteket.no/film/177544","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_decision_to_leave_2022","title":"Decision to Leave","year":2022,"provider":"Filmoteket","url":"https://filmoteket.no/film/195466","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_florida_project_2017","title":"The Florida Project","year":2017,"provider":"Filmoteket","url":"https://filmoteket.no/film/185680","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_lunchbox_2013","title":"The Lunchbox","year":2013,"provider":"Filmoteket","url":"https://filmoteket.no/film/195818","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_square_2017","title":"The Square","year":2017,"provider":"Filmoteket","url":"https://filmoteket.no/film/184756","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_burning_2018","title":"Burning","year":2018,"provider":"Filmoteket","url":"https://filmoteket.no/film/190594","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_toni_erdmann_2016","title":"Toni Erdmann","year":2016,"provider":"Filmoteket","url":"https://filmoteket.no/film/183346","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_boy_from_heaven_2022","title":"Boy from Heaven","year":2022,"provider":"Filmoteket","url":"https://filmoteket.no/film/195596","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_tree_of_life_2011","title":"The Tree of Life","year":2011,"provider":"Filmoteket","url":"https://filmoteket.no/film/162026","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_capernaum_2018","title":"Capernaum","year":2018,"provider":"Filmoteket","url":"https://filmoteket.no/film/187881","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_amy_2015","title":"Amy","year":2015,"provider":"Filmoteket","url":"https://filmoteket.no/film/179603","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_city_of_god_2002","title":"City of God","year":2002,"provider":"Filmoteket","url":"https://filmoteket.no/film/195155","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_million_dollar_hotel_2000","title":"The Million Dollar Hotel","year":2000,"provider":"Filmoteket","url":"https://filmoteket.no/film/195084","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_white_ribbon_2009","title":"The White Ribbon","year":2009,"provider":"Filmoteket","url":"https://filmoteket.no/film/195182","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_fjols_til_fjells_1957","title":"Fjols til fjells","year":1957,"provider":"Filmoteket","url":"https://filmoteket.no/film/195887","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_de_dodes_tjern_1958","title":"De dødes tjern","year":1958,"provider":"Filmoteket","url":"https://filmoteket.no/film/195006","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_gategutter_1949","title":"Gategutter","year":1949,"provider":"Filmoteket","url":"https://filmoteket.no/film/166838","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_flee_2021","title":"Flee","year":2021,"provider":"Filmoteket","url":"https://filmoteket.no/film/195139","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_monster_kore_eda_2023","title":"Monster","year":2023,"provider":"Filmoteket","url":"https://filmoteket.no/film/196242","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_impossible_2012","title":"The Impossible","year":2012,"provider":"Filmoteket","url":"https://filmoteket.no/film/194928","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_big_sick_2017","title":"The Big Sick","year":2017,"provider":"Filmoteket","url":"https://filmoteket.no/film/184487","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_rider_2017","title":"The Rider","year":2017,"provider":"Filmoteket","url":"https://filmoteket.no/film/189808","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_slumdog_millionaire_2008","title":"Slumdog Millionaire","year":2008,"provider":"Filmoteket","url":"https://filmoteket.no/film/137206","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_taxi_2015","title":"Taxi","year":2015,"provider":"Filmoteket","url":"https://filmoteket.no/film/180050","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_alcarras_2022","title":"Alcarràs","year":2022,"provider":"Filmoteket","url":"https://filmoteket.no/film/195399","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_woman_at_war_2018","title":"Woman at War","year":2018,"provider":"Filmoteket","url":"https://filmoteket.no/film/190593","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_great_beauty_2013","title":"The Great Beauty","year":2013,"provider":"Filmoteket","url":"https://filmoteket.no/film/174301","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_my_skinny_sister_2015","title":"My Skinny Sister","year":2015,"provider":"Filmoteket","url":"https://filmoteket.no/film/180049","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_phoenix_2014","title":"Phoenix","year":2014,"provider":"Filmoteket","url":"https://filmoteket.no/film/179581","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_gold_rush_1925","title":"The Gold Rush","year":1925,"provider":"Filmoteket","url":"https://filmoteket.no/film/185820","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_it_s_a_wonderful_life_1946","title":"It's a Wonderful Life","year":1946,"provider":"Filmoteket","url":"https://filmoteket.no/film/195745","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_night_of_the_living_dead_1968","title":"Night of the Living Dead","year":1968,"provider":"Filmoteket","url":"https://filmoteket.no/film/195028","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_victoria_2015","title":"Victoria","year":2015,"provider":"Filmoteket","url":"https://filmoteket.no/film/180046","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_come_and_see_1985","title":"Come and See","year":1985,"provider":"Mosfilm / YouTube","url":"https://www.youtube.com/watch?v=zjIiApN6cfg","kind":"official","reviewedOn":"2026-12-03"},
  {"id":"scenario_battleship_potemkin_1925","title":"Battleship Potemkin","year":1925,"provider":"Mosfilm / YouTube","url":"https://www.youtube.com/watch?v=a_bkBbrdyyw","kind":"official","reviewedOn":"2026-12-04"},
  {"id":"scenario_the_great_train_robbery_1903","title":"The Great Train Robbery","year":1903,"provider":"Smithsonian National Postal Museum","url":"https://www.si.edu/object/yt_DX320FynxXg","edition":"Parts 1–3 · 11:51","kind":"archive","reviewedOn":"2026-12-04"},
  {"id":"scenario_a_trip_to_the_moon_1902","title":"A Trip to the Moon","year":1902,"provider":"Wikimedia Commons","url":"https://commons.wikimedia.org/wiki/File:Le_Voyage_dans_la_Lune_(1902).webm","edition":"12:46","kind":"archive","reviewedOn":"2026-12-04"},
  {"id":"scenario_life_of_an_american_fireman_1903","title":"Life of an American Fireman","year":1903,"provider":"Wikimedia Commons","url":"https://commons.wikimedia.org/wiki/File:The_life_of_an_american_fireman.webm","edition":"6:03 · silent copy","kind":"archive","reviewedOn":"2026-12-04"},
  {"id":"scenario_fire_1901","title":"Fire!","year":1901,"provider":"Wikimedia Commons","url":"https://commons.wikimedia.org/wiki/File:Fire_(1901).webm","edition":"4:48","kind":"archive","reviewedOn":"2026-12-04"},
  {"id":"scenario_man_with_a_movie_camera_1929","title":"Man with a Movie Camera","year":1929,"provider":"Wikimedia Commons","url":"https://commons.wikimedia.org/wiki/File:Man_With_A_Movie_Camera_(Dziga_Vertov,_1929).webm","edition":"67 min","kind":"archive","reviewedOn":"2026-12-04"},
  {"id":"scenario_mother_1926","title":"Mother","year":1926,"provider":"Wikimedia Commons","url":"https://commons.wikimedia.org/wiki/File%3AMother_%281926%29.webm","edition":"87 min · English intertitles · silent copy","kind":"archive","reviewedOn":"2026-12-04"},
  {"id":"scenario_dahomey_2024","title":"Dahomey","year":2024,"provider":"Filmoteket","url":"https://filmoteket.no/film/195802","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_on_body_and_soul_2017","title":"On Body and Soul","year":2017,"provider":"Filmoteket","url":"https://filmoteket.no/film/184748","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_columbus_2017","title":"Columbus","year":2017,"provider":"Filmoteket","url":"https://filmoteket.no/film/195778","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_tradgardsgatan_2017","title":"Trädgårdsgatan","year":2017,"provider":"Filmoteket","url":"https://filmoteket.no/film/194367","market":"no","kind":"library","reviewedOn":"2026-12-03"},
  {"id":"scenario_nosferatu_1922","title":"Nosferatu","year":1922,"provider":"Plex","url":"https://watch.plex.tv/no/movie/nosferatu?supportsPublicPosts=1","edition":"85 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_cabinet_of_dr_caligari_1920","title":"The Cabinet of Dr. Caligari","year":1920,"provider":"Plex","url":"https://watch.plex.tv/no/movie/the-cabinet-of-dr-caligari-1920","edition":"66 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_night_of_the_living_dead_1968","title":"Night of the Living Dead","year":1968,"provider":"Plex","url":"https://watch.plex.tv/no/movie/night-of-the-living-dead","edition":"95 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_general_1926","title":"The General","year":1926,"provider":"Plex","url":"https://watch.plex.tv/no/movie/the-general-1926","edition":"74 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_third_man_1949","title":"The Third Man","year":1949,"provider":"Plex","url":"https://watch.plex.tv/no/movie/the-third-man","edition":"104 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_400_blows_1959","title":"The 400 Blows","year":1959,"provider":"Plex","url":"https://watch.plex.tv/no/movie/the-400-blows-1959","edition":"100 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_red_shoes_1948","title":"The Red Shoes","year":1948,"provider":"Plex","url":"https://watch.plex.tv/no/movie/the-red-shoes","edition":"129 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_m_1931","title":"M","year":1931,"provider":"Plex","url":"https://watch.plex.tv/no/movie/m-1931","edition":"109 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_passion_of_joan_of_arc_1928","title":"The Passion of Joan of Arc","year":1928,"provider":"Plex","url":"https://watch.plex.tv/no/movie/the-passion-of-joan-of-arc","edition":"79 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_tokyo_story_1953","title":"Tokyo Story","year":1953,"provider":"Plex","url":"https://watch.plex.tv/no/movie/tokyo-story-1953","edition":"135 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_rashomon_1950","title":"Rashomon","year":1950,"provider":"Plex","url":"https://watch.plex.tv/no/movie/rashomon","edition":"87 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_seventh_seal_1957","title":"The Seventh Seal","year":1957,"provider":"Plex","url":"https://watch.plex.tv/no/movie/the-seventh-seal-1957","edition":"97 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_seven_samurai_1954","title":"Seven Samurai","year":1954,"provider":"Plex","url":"https://watch.plex.tv/no/movie/seven-samurai","edition":"207 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_paris_texas_1984","title":"Paris, Texas","year":1984,"provider":"Plex","url":"https://watch.plex.tv/no/movie/paris-texas-1984","edition":"146 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_8_1_2_1963","title":"8½","year":1963,"provider":"Plex","url":"https://watch.plex.tv/no/movie/81-2","edition":"139 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_down_by_law_1986","title":"Down by Law","year":1986,"provider":"Plex","url":"https://watch.plex.tv/no/movie/down-by-law","edition":"107 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_leaving_las_vegas_1995","title":"Leaving Las Vegas","year":1995,"provider":"Plex","url":"https://watch.plex.tv/no/movie/leaving-las-vegas-1995?supportsMentions=1&supportsPublicPosts=1&supportsUdpDiscussionUgcCards=1","edition":"111 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_ex_machina_2014","title":"Ex Machina","year":2014,"provider":"Plex","url":"https://watch.plex.tv/no/movie/ex-machina?context.groupID=moreFromCredits&context.groupIndex=0&context.itemIndex=19&context.page=activityDetail&detailsSource=discover","edition":"108 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_another_round_2020","title":"Another Round","year":2020,"provider":"Plex","url":"https://watch.plex.tv/no/movie/another-round","edition":"116 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_requiem_for_a_dream_2000","title":"Requiem for a Dream","year":2000,"provider":"Plex","url":"https://watch.plex.tv/no/movie/requiem-for-a-dream","edition":"101 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_inland_empire_2006","title":"Inland Empire","year":2006,"provider":"Plex","url":"https://watch.plex.tv/no/movie/inland-empire-2006","edition":"180 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_the_broken_circle_breakdown_2012","title":"The Broken Circle Breakdown","year":2012,"provider":"Plex","url":"https://watch.plex.tv/no/movie/the-broken-circle-breakdown","edition":"111 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_buffalo_66_1998","title":"Buffalo '66","year":1998,"provider":"Plex","url":"https://watch.plex.tv/no/movie/buffalo-66","edition":"109 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_tangerines_2013","title":"Tangerines","year":2013,"provider":"Plex","url":"https://watch.plex.tv/no/movie/tangerines","edition":"86 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-03"},
  {"id":"scenario_hunger_2008","title":"Hunger","year":2008,"provider":"Plex","url":"https://watch.plex.tv/no/movie/hunger-2008?context.unit=HC","edition":"96 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-04"},
  {"id":"scenario_the_florida_project_2017","title":"The Florida Project","year":2017,"provider":"Plex","url":"https://watch.plex.tv/no/movie/the-florida-project","edition":"111 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-04"},
  {"id":"scenario_psychobitch_2019","title":"Psychobitch","year":2019,"provider":"Filmoteket","url":"https://filmoteket.no/film/196078","market":"no","kind":"library","reviewedOn":"2026-12-04"},
  {"id":"scenario_brief_encounter_1945","title":"Brief Encounter","year":1945,"url":"https://filmoteket.no/film/193079","provider":"Filmoteket","market":"no","kind":"library","reviewedOn":"2026-12-04"},
  {"id":"scenario_princess_mononoke_1997","title":"Princess Mononoke","year":1997,"url":"https://filmoteket.no/film/195234","provider":"Filmoteket","market":"no","kind":"library","reviewedOn":"2026-12-04"},
  {"id":"scenario_flow_2024","title":"Flow","year":2024,"url":"https://filmoteket.no/film/195979","provider":"Filmoteket","market":"no","kind":"library","reviewedOn":"2026-12-04"},
  {"id":"scenario_searching_for_sugar_man_2012","title":"Searching for Sugar Man","year":2012,"url":"https://filmoteket.no/film/170224","provider":"Filmoteket","market":"no","kind":"library","reviewedOn":"2026-12-04"},
  {"id":"scenario_halloween_1978","title":"Halloween","year":1978,"url":"https://filmoteket.no/film/196012","provider":"Filmoteket","market":"no","kind":"library","reviewedOn":"2026-12-04"},
  {"id":"scenario_a_monster_calls_2016","title":"A Monster Calls","year":2016,"url":"https://filmoteket.no/film/182333","provider":"Filmoteket","market":"no","kind":"library","reviewedOn":"2026-12-04"},
  {"id":"scenario_metropolis_1927","title":"Metropolis","year":1927,"provider":"Filmoteket","url":"https://filmoteket.no/film/181524","edition":"153 min","market":"no","kind":"library","reviewedOn":"2026-12-04"},
  {"id":"scenario_good_time_2017","title":"Good Time","year":2017,"url":"https://watch.plex.tv/no/movie/good-time","edition":"101 min","provider":"Plex","market":"no","kind":"ad-supported","reviewedOn":"2026-12-04"},
  {"id":"scenario_it_s_a_wonderful_life_1946","title":"It's a Wonderful Life","year":1946,"url":"https://watch.plex.tv/no/movie/its-a-wonderful-life-1946?context.unit=HC","edition":"106 min","provider":"Plex","market":"no","kind":"ad-supported","reviewedOn":"2026-12-04"},
  {"id":"scenario_detachment_2011","title":"Detachment","year":2011,"url":"https://watch.plex.tv/no/movie/detachment-2011?context.unit=HC","edition":"97 min","provider":"Plex","market":"no","kind":"ad-supported","reviewedOn":"2026-12-04"},
  {"id":"scenario_the_battle_of_algiers_1966","title":"The Battle of Algiers","year":1966,"url":"https://watch.plex.tv/no/movie/the-battle-of-algiers","edition":"121 min","provider":"Plex","market":"no","kind":"ad-supported","reviewedOn":"2026-12-04"},
  {"id":"scenario_the_brand_new_testament_2015","title":"The Brand New Testament","year":2015,"url":"https://watch.plex.tv/no/movie/the-brand-new-testament-2015","edition":"114 min","provider":"Plex","market":"no","kind":"ad-supported","reviewedOn":"2026-12-04"},
  {"id":"scenario_brief_encounter_1945","title":"Brief Encounter","year":1945,"url":"https://watch.plex.tv/no/movie/brief-encounter","edition":"82 min","provider":"Plex","market":"no","kind":"ad-supported","reviewedOn":"2026-12-04"},
  {"id":"scenario_blue_is_the_warmest_colour_2013","title":"Blue Is the Warmest Colour","year":2013,"url":"https://watch.plex.tv/no/movie/blue-is-the-warmest-colour","edition":"179 min","provider":"Plex","market":"no","kind":"ad-supported","reviewedOn":"2026-12-04"},
  {"id":"scenario_kitchen_stories_2003","title":"Kitchen Stories","year":2003,"provider":"Filmoteket","url":"https://filmoteket.no/film/32168","market":"no","kind":"library","reviewedOn":"2026-12-04"},
  {"id":"scenario_boyhood_2014","title":"Boyhood","year":2014,"provider":"Plex","url":"https://watch.plex.tv/no/movie/boyhood","edition":"165 min","market":"no","kind":"ad-supported","reviewedOn":"2026-12-04"},
  {"id":"scenario_nosferatu_1922","title":"Nosferatu","year":1922,"provider":"Filmoteket","url":"https://filmoteket.no/film/190896","edition":"94 min","market":"no","kind":"library","reviewedOn":"2026-12-04"},
  {"id":"scenario_the_seed_of_the_sacred_fig_2024","title":"The Seed of the Sacred Fig","year":2024,"url":"https://filmoteket.no/film/196158","provider":"Filmoteket","market":"no","kind":"library","reviewedOn":"2026-12-04","catalogueOnly":true},
  {"id":"scenario_four_daughters_2023","title":"Four Daughters","year":2023,"url":"https://filmoteket.no/film/195913","provider":"Filmoteket","market":"no","kind":"library","reviewedOn":"2026-12-04","catalogueOnly":true},
  {"id":"scenario_birds_of_passage_2018","title":"Birds of Passage","year":2018,"url":"https://filmoteket.no/film/193035","provider":"Filmoteket","market":"no","kind":"library","reviewedOn":"2026-12-04","catalogueOnly":true},
  {"id":"scenario_moonlight_2016","title":"Moonlight","year":2016,"provider":"Cineast","url":"https://www.cineast.no/no/library/388/title/2657","market":"no","kind":"library","reviewedOn":"2026-12-04","norwegianSubtitlesListed":true},
  {"id":"scenario_the_eight_mountains_2022","title":"The Eight Mountains","year":2022,"provider":"Cineast","url":"https://www.cineast.no/no/library/287/title/4865","market":"no","kind":"library","reviewedOn":"2026-12-04","norwegianSubtitlesListed":true}
];
const copy = {
  "nb": {
    "heading": "Se gratis eller lån filmen",
    "note": "Registrerte visningssider, ikke bekreftet avspilling. Biblioteklån krever lånekort hos et deltakende bibliotek og ledig lånekvote. Arkivets vilkår og geografiske begrensninger gjelder.",
    "library": "Gratis med lånekort",
    "catalogueOnly": "Oppført i katalogen – lån ikke bekreftet",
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
    "heading": "Watch free or borrow the film",
    "note": "Registered viewing pages, not confirmed playback. Library loans require a participating library card and remaining loan allowance. Archive terms and regional restrictions apply.",
    "library": "Free with library card",
    "catalogueOnly": "Listed in catalogue – borrowing unconfirmed",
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
    "heading": "Voir gratuitement ou emprunter le film",
    "note": "Pages de visionnage recensées, lecture non confirmée. Le prêt nécessite une carte de bibliothèque participante et un quota disponible. Conditions et restrictions géographiques des archives applicables.",
    "library": "Gratuit avec carte de bibliothèque",
    "catalogueOnly": "Au catalogue – prêt non confirmé",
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
    "heading": "Ver gratuitamente ou requisitar o filme",
    "note": "Páginas de visualização registadas, reprodução não confirmada. O empréstimo exige um cartão de biblioteca participante e quota disponível. Aplicam-se as condições e restrições geográficas do arquivo.",
    "library": "Grátis com cartão de biblioteca",
    "catalogueOnly": "No catálogo – empréstimo não confirmado",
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

function normalize(title: string) {
  return title.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function getViewingEntries(filmId: string, title: string, year: number, market: FilmAffiliateMarket) {
  return films.filter(film => film.year === year && (film.id ? film.id === filmId : normalize(film.title) === normalize(title)) && (!film.market || film.market === market));
}

export function getFilmArchiveEntries(filmId: string, title: string, year: number, market: FilmAffiliateMarket) {
  return getViewingEntries(filmId, title, year, market).filter(film => film.kind !== "library" && film.kind !== "official" && film.kind !== "ad-supported");
}

function isFullFilm(film: ArchiveFilm) {
  return !film.catalogueOnly && film.kind !== "excerpt" && film.kind !== "unconfirmed";
}

export function getFreeFilmEntries(filmId: string, title: string, year: number, market: FilmAffiliateMarket) {
  return getViewingEntries(filmId, title, year, market).filter(isFullFilm);
}

export function FilmArchivePanel({ filmId, title, year, language, market }: {
  readonly filmId: string; readonly title: string; readonly year: number; readonly language: FilmWorkLanguage; readonly market: FilmAffiliateMarket;
}) {
  const entries = getViewingEntries(filmId, title, year, market).sort((a, b) => Number(!isFullFilm(a)) - Number(!isFullFilm(b)) || Number(a.kind === "library") - Number(b.kind === "library"));
  if (!entries.length) return null;
  const ui = copy[language];
  return <div className="film-info-archive">
    <h4>{entries.some(isFullFilm) ? ui.heading : entries.some(film => film.catalogueOnly) ? ui.catalogueOnly : entries.some(film => film.kind === "unconfirmed") ? ui.unconfirmed : ui.excerpt}</h4>
    <div className="film-info-links">{entries.map(film => <a key={film.url} href={film.url} target="_blank" rel="noopener noreferrer">{film.catalogueOnly ? ui.catalogueOnly : ui[film.kind ?? "archive"]} · {film.provider}{film.edition ? " · " + film.edition : ""}{film.norwegianSubtitlesListed ? " · " + ui.norwegianSubtitlesListed : film.provider === "Filmoteket" && !film.catalogueOnly ? " · " + ui.norwegianSubtitlesProviderPolicy : ""} ↗</a>)}</div>
    <p className="film-info-note">{ui.note}{entries.some(film => film.provider === "Cineast") ? " " + ui.cineastNote : ""}</p>
  </div>;
}
