// Source-reviewed pilot: rights status distinguishes ordinary expired term from US-only evidence.
// US-only images are preview candidates pending territorial review before public deployment.
// Origin-only entries with possible US copyright provide a source link, not an embedded image.
// Keep image files on their source host; do not redistribute binaries in this repository.
// Other research candidates remain unpublished until their relevant evidence is reviewed.
export type FilmCover = {
  readonly filmId: string;
  readonly file: string;
  readonly credit: string;
  readonly posterYear: number;
  readonly lastAuthorDeath: number | null;
  readonly width: number;
  readonly height: number;
  readonly evidence: string;
  readonly reviewedOn: string;
  readonly status: "source-reviewed-public-domain" | "public-domain-us" | "public-domain-origin-link-only" | "public-domain-us-link-only" | "cc-by-4.0" | "rights-unverified-link-only";
  readonly licenseUrl?: string;
  readonly originCountry?: string;
  readonly assetKind?: "promotional-flyer" | "withdrawn-poster";
};
export const filmCovers: readonly FilmCover[] = [
  {
    "filmId": "scenario_metropolis_1927",
    "file": "Boris_Bilinski_(1900-1948)_Plakat_für_den_Film_Metropolis_(1).jpg",
    "credit": "Boris Bilinski",
    "posterYear": 1927,
    "lastAuthorDeath": 1948,
    "width": 1008,
    "height": 1328,
    "evidence": "life+70 expired; US publication before 1931",
    "reviewedOn": "2026-12-04",
    "status": "source-reviewed-public-domain"
  },
  {
    "filmId": "scenario_the_last_laugh_1924",
    "file": "Matejko,_Der_letzte_Mann,_1924.jpg",
    "credit": "Theo Matejko",
    "posterYear": 1924,
    "lastAuthorDeath": 1946,
    "width": 472,
    "height": 700,
    "evidence": "life+70 expired; US publication before 1931",
    "reviewedOn": "2026-12-04",
    "status": "source-reviewed-public-domain"
  },
  {
    "filmId": "scenario_the_cabinet_of_dr_caligari_1920",
    "file": "1919_Erich_Ludwig_Stahl_und_Otto_Arpke_Lithographie_Filmplakat_Das_Cabinet_des_Dr._Caligari,_DECLA_Film_Gesellschaft,_Berlin.jpg",
    "credit": "Erich Ludwig Stahl & Otto Arpke",
    "posterYear": 1919,
    "lastAuthorDeath": 1943,
    "width": 2000,
    "height": 1487,
    "evidence": "both artists died 1943; US publication before 1931",
    "reviewedOn": "2026-12-04",
    "status": "source-reviewed-public-domain"
  },
  {
    "filmId": "scenario_frankenstein_1931",
    "file": "Frankenstein_poster_1931.jpg",
    "credit": "Karoly Grosz (attributed)",
    "posterYear": 1931,
    "lastAuthorDeath": 1952,
    "width": 1003,
    "height": 1500,
    "evidence": "life+70 expired on attribution; US publication without copyright notice reported by Commons",
    "reviewedOn": "2026-12-04",
    "status": "source-reviewed-public-domain"
  },
  {
    "filmId": "scenario_dracula_1931",
    "file": "Dracula_(1931_insert_poster).jpg",
    "credit": "Karoly Grosz",
    "posterYear": 1931,
    "lastAuthorDeath": 1952,
    "width": 786,
    "height": 2112,
    "evidence": "US notice absent; artist died 1952",
    "reviewedOn": "2026-12-04",
    "status": "source-reviewed-public-domain"
  },
  {
    "filmId": "scenario_the_general_1926",
    "file": "Buster_Keaton_in_The_General;_poster.jpg",
    "credit": "United Artists / Wisconsin Center for Film and Theater Research",
    "posterYear": 1926,
    "lastAuthorDeath": null,
    "width": 855,
    "height": 1465,
    "evidence": "US publication before 1931",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_the_passion_of_joan_of_arc_1928",
    "file": "The_Passion_of_Joan_of_Arc_(1928)_English_Poster.png",
    "credit": "Eloquent Press / Library of Congress",
    "posterYear": 1929,
    "lastAuthorDeath": null,
    "width": 2392,
    "height": 3737,
    "evidence": "1929 US release poster, Commons PD-US",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_city_lights_1931",
    "file": "City_Lights_(1931_theatrical_poster).jpg",
    "credit": "United Artists / Hap Hadley (attribution)",
    "posterYear": 1931,
    "lastAuthorDeath": 1976,
    "width": 2301,
    "height": 3452,
    "evidence": "Commons documents US nonrenewal",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_modern_times_1936",
    "file": "Modern_Times_poster.jpg",
    "credit": "United Artists; artist unconfirmed",
    "posterYear": 1936,
    "lastAuthorDeath": null,
    "width": 736,
    "height": 1120,
    "evidence": "Commons documents US nonrenewal",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_stagecoach_1939",
    "file": "Stagecoach_(1939_poster).jpg",
    "credit": "United Artists",
    "posterYear": 1939,
    "lastAuthorDeath": null,
    "width": 1970,
    "height": 2937,
    "evidence": "Commons documents US nonrenewal",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_the_maltese_falcon_1941",
    "file": "The_Maltese_Falcon_(1941_film_poster).jpg",
    "credit": "Vitagraph / Warner Bros.",
    "posterYear": 1941,
    "lastAuthorDeath": null,
    "width": 1937,
    "height": 2934,
    "evidence": "Commons documents defective US notice and nonrenewal",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_double_indemnity_1944",
    "file": "Double_Indemnity_(1944_poster).jpg",
    "credit": "Paramount Pictures",
    "posterYear": 1944,
    "lastAuthorDeath": null,
    "width": 1948,
    "height": 2937,
    "evidence": "Commons documents US nonrenewal",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_the_third_man_1949",
    "file": "The_Third_Man_(1949_American_theatrical_poster).jpg",
    "credit": "Selznick Releasing Organization",
    "posterYear": 1949,
    "lastAuthorDeath": null,
    "width": 1936,
    "height": 2938,
    "evidence": "US first-release artwork, Commons documents nonrenewal; not UK design",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_tokyo_story_1953",
    "file": "Tokyo_monogatari_poster.jpg",
    "credit": "Shochiku",
    "posterYear": 1953,
    "lastAuthorDeath": null,
    "width": 1308,
    "height": 1872,
    "evidence": "Commons PD-Japan organization; possible restored US copyright explicitly flagged",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-origin-link-only"
  },
  {
    "filmId": "scenario_the_public_enemy_1931",
    "file": "The_Public_Enemy_1931_Poster.jpg",
    "credit": "Warner Bros. Pictures",
    "posterYear": 1931,
    "lastAuthorDeath": null,
    "width": 1992,
    "height": 3000,
    "evidence": "Commons reports no renewal in 1958–1959",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_42nd_street_1933",
    "file": "42nd_Street_(1933_film_poster).jpg",
    "credit": "Warner Bros.",
    "posterYear": 1933,
    "lastAuthorDeath": null,
    "width": 750,
    "height": 1125,
    "evidence": "Commons reports no renewal in 1960–1961; secondary scan",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_scarface_1932",
    "file": "Scarface_(1932_film_poster).jpg",
    "credit": "United Artists; illustrator unknown",
    "posterYear": 1932,
    "lastAuthorDeath": null,
    "width": 2065,
    "height": 3177,
    "evidence": "Commons reports absent notice and nonrenewal",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_it_happened_one_night_1934",
    "file": "It_Happened_One_Night_(1934)_Style_A_Poster.jpg",
    "credit": "Columbia Pictures",
    "posterYear": 1934,
    "lastAuthorDeath": null,
    "width": 1949,
    "height": 2932,
    "evidence": "Commons PD-US-not renewed; scan via Heritage",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_gone_with_the_wind_1939",
    "file": "Gone_With_the_Wind_Poster_1939.jpg",
    "credit": "Tooker Litho Co. (printer)",
    "posterYear": 1939,
    "lastAuthorDeath": null,
    "width": 1315,
    "height": 1944,
    "evidence": "Commons documents absence of US copyright marking",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_sunset_boulevard_1950",
    "file": "Sunset_Boulevard_(1950_poster).jpg",
    "credit": "Paramount Pictures",
    "posterYear": 1950,
    "lastAuthorDeath": null,
    "width": 1955,
    "height": 2937,
    "evidence": "Commons reports US nonrenewal",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_the_gold_rush_1925",
    "file": "Gold_rush_poster.jpg",
    "credit": "Charles Chaplin Productions / United Artists",
    "posterYear": 1925,
    "lastAuthorDeath": null,
    "width": 3112,
    "height": 4096,
    "evidence": "US publication before 1931; file history records light correction",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_fantomas_1913",
    "file": "Fantomas_early_film_poster.jpg",
    "credit": "Gaumont; individual artist unconfirmed",
    "posterYear": 1913,
    "lastAuthorDeath": null,
    "width": 1654,
    "height": 2508,
    "evidence": "Commons US PD and anonymous-work EU tag; attribution requires follow-up",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_vertigo_1958",
    "file": "Vertigomovie_restoration.png",
    "credit": "Saul Bass; restoration Adam Cuerden",
    "posterYear": 1958,
    "lastAuthorDeath": 1996,
    "width": 2703,
    "height": 4189,
    "evidence": "Commons reports US nonrenewal; restored scan",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_citizen_kane_1941",
    "file": "Citizen_Kane_poster,_1941_(Style_B,_unrestored).jpg",
    "credit": "William Rose / RKO",
    "posterYear": 1941,
    "lastAuthorDeath": 1972,
    "width": 2117,
    "height": 3181,
    "evidence": "Commons reports US nonrenewal; unrestored Style B",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_the_wizard_of_oz_1939",
    "file": "WIZARD_OF_OZ_ORIGINAL_POSTER_1939.jpg",
    "credit": "MGM; illustrator unconfirmed",
    "posterYear": 1939,
    "lastAuthorDeath": null,
    "width": 2094,
    "height": 3179,
    "evidence": "Commons US nonrenewal; underlying artwork and territories require review",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_psycho_1960",
    "file": "Psycho_(1960)_theatrical_poster.jpg",
    "credit": "Macario Gómez Quibus / Shamley Productions",
    "posterYear": 1960,
    "lastAuthorDeath": 2018,
    "width": 1957,
    "height": 2899,
    "evidence": "Commons US nonrenewal; explicitly flags Norway as protected until 2089",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us-link-only"
  },
  {
    "filmId": "scenario_king_kong_1933",
    "file": "King-Kong-1933-RKO.jpg",
    "credit": "RKO Radio Pictures / Morgan Litho Co.",
    "posterYear": 1933,
    "lastAuthorDeath": null,
    "width": 1517,
    "height": 3000,
    "evidence": "Commons PD-US missing notice; Style B three-sheet",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_casablanca_1942",
    "file": "CasablancaPoster-Gold.jpg",
    "credit": "Bill Gold / Warner Bros.",
    "posterYear": 1942,
    "lastAuthorDeath": 2018,
    "width": 580,
    "height": 859,
    "evidence": "Commons PD-US missing notice; Norway term review pending",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_rashomon_1950",
    "file": "Rashomon_(US_poster).jpg",
    "credit": "RKO Pictures",
    "posterYear": 1951,
    "lastAuthorDeath": null,
    "width": 1918,
    "height": 2903,
    "evidence": "Commons PD-US nonrenewal; American release",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_seven_samurai_1954",
    "file": "Seven_Samurai_US_Release_Poster.png",
    "credit": "Kingsley International / Columbia International",
    "posterYear": 1956,
    "lastAuthorDeath": null,
    "width": 548,
    "height": 836,
    "evidence": "Commons PD-US nonrenewal; 1956 American release under title The Magnificent Seven",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_the_rules_of_the_game_1939",
    "file": "Rules_of_the_Game_(1939)_-_US_rerelease_poster.jpg",
    "credit": "Janus Films",
    "posterYear": 1961,
    "lastAuthorDeath": null,
    "width": 1968,
    "height": 2916,
    "evidence": "Commons PD-US missing notice; 1961 rerelease, not 1939 original; embedded review quote requires review",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_the_lost_weekend_1945",
    "file": "The_Lost_Weekend_(1945_film).jpg",
    "credit": "Paramount Pictures; illustrator unknown",
    "posterYear": 1945,
    "lastAuthorDeath": null,
    "width": 1943,
    "height": 2915,
    "evidence": "Commons PD-US nonrenewal; Heritage scan",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_out_of_the_past_1947",
    "file": "Out_of_the_Past_(1947_poster).jpg",
    "credit": "William Rose / RKO",
    "posterYear": 1947,
    "lastAuthorDeath": 1972,
    "width": 1956,
    "height": 2937,
    "evidence": "Commons PD-US nonrenewal; Heritage scan",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_the_night_of_the_hunter_1955",
    "file": "The_Night_of_the_Hunter_(1955_poster).jpg",
    "credit": "United Artists",
    "posterYear": 1955,
    "lastAuthorDeath": null,
    "width": 1908,
    "height": 2937,
    "evidence": "Commons PD-US nonrenewal; Heritage scan",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_touch_of_evil_1958",
    "file": "Touch_of_Evil_(1958_poster).jpg",
    "credit": "Universal Pictures",
    "posterYear": 1958,
    "lastAuthorDeath": null,
    "width": 1904,
    "height": 2931,
    "evidence": "Commons PD-US nonrenewal; Heritage scan",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_cabiria_1914",
    "file": "Cabiria_poster.jpg",
    "credit": "Pier Luigi Caldanzano",
    "posterYear": 1914,
    "lastAuthorDeath": 1928,
    "width": 1056,
    "height": 2284,
    "evidence": "Commons PD-US; credited illustrator died 1928; source scan provenance still to review",
    "reviewedOn": "2026-12-04",
    "status": "source-reviewed-public-domain"
  },
  {
    "filmId": "scenario_the_cheat_1915",
    "file": "The_Cheat_FilmPoster.jpeg",
    "credit": "Paramount Pictures",
    "posterYear": 1915,
    "lastAuthorDeath": null,
    "width": 811,
    "height": 1200,
    "evidence": "Commons PD-US, publication before 1931; secondary scan",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_it_1927",
    "file": "It_(1927_film_poster).jpg",
    "credit": "Paramount Pictures; illustrator unknown",
    "posterYear": 1927,
    "lastAuthorDeath": null,
    "width": 1020,
    "height": 1304,
    "evidence": "Commons PD-US, published circa 1926–1927; Doctor Macro scan",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_wings_1927",
    "file": "Wings_(1927)_poster.jpg",
    "credit": "Paramount Famous Lasky Corp.",
    "posterYear": 1927,
    "lastAuthorDeath": null,
    "width": 1887,
    "height": 2354,
    "evidence": "Commons PD-US, published 1927; Heritage source",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_the_jazz_singer_1927",
    "file": "The_Jazz_Singer_1927_Poster.jpg",
    "credit": "Warner Bros.; illustrator unknown",
    "posterYear": 1927,
    "lastAuthorDeath": null,
    "width": 873,
    "height": 1326,
    "evidence": "Commons PD-US publication before 1931; Heritage scan metadata warrants follow-up",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_the_crowd_1928",
    "file": "Crowd_1928_film_poster.jpg",
    "credit": "Metro-Goldwyn-Mayer",
    "posterYear": 1928,
    "lastAuthorDeath": null,
    "width": 735,
    "height": 1109,
    "evidence": "Commons PD scan of 1928 theatrical poster",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_the_broadway_melody_1929",
    "file": "Broadway_Melody_poster.jpg",
    "credit": "Metro-Goldwyn-Mayer",
    "posterYear": 1929,
    "lastAuthorDeath": null,
    "width": 1704,
    "height": 2563,
    "evidence": "Commons PD-US publication before 1931; Doctor Macro source",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_top_hat_1935",
    "file": "Top_Hat_(1935).jpg",
    "credit": "RKO Radio Pictures",
    "posterYear": 1935,
    "lastAuthorDeath": null,
    "width": 1768,
    "height": 2679,
    "evidence": "Commons PD-US publication without copyright notice; Heritage scan",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_a_trip_to_the_moon_1902",
    "file": "Trip-to-moon-1902.jpg",
    "credit": "Georges Méliès (attributed)",
    "posterYear": 1902,
    "lastAuthorDeath": 1938,
    "width": 260,
    "height": 273,
    "evidence": "Commons identifies as 1902 poster and PD-old faithful reproduction; low-resolution image, attribution to verify",
    "reviewedOn": "2026-12-04",
    "status": "source-reviewed-public-domain"
  },
  {
    "filmId": "scenario_battleship_potemkin_1925",
    "file": "Vintage_Potemkin.jpg",
    "credit": "Unknown poster artist; Russian State Library record 01008520003",
    "posterYear": 1925,
    "lastAuthorDeath": null,
    "width": 3541,
    "height": 5000,
    "evidence": "Commons marks PD in Russia and US; publication before 1931; confirm source scan",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_napoleon_1927",
    "file": "Napoleon_(1927)_-_US_poster.jpg",
    "credit": "Metro-Goldwyn-Mayer",
    "posterYear": 1929,
    "lastAuthorDeath": null,
    "width": 1000,
    "height": 757,
    "evidence": "Commons US term expired; 1929 US release, secondary Amazon scan",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_pandoras_box_1929",
    "file": "LB_Pandora's_Box_Belgium,_1929.jpg",
    "credit": "Unknown artist; Belgian release",
    "posterYear": 1929,
    "lastAuthorDeath": null,
    "width": 1163,
    "height": 1600,
    "evidence": "Commons PD-anon-expired; source blog, verify anonymity and provenance",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_breakfast_at_tiffany_s_1961",
    "file": "Breakfast_at_Tiffany's_(1961_poster).jpg",
    "credit": "Robert McGinnis / Paramount Pictures",
    "posterYear": 1961,
    "lastAuthorDeath": null,
    "width": 1904,
    "height": 2938,
    "evidence": "Commons US nonrenewal claim for this specific poster; artist and territory review pending; Commons imageinfo audit 2026-12-04 confirmed original file dimensions 1904 × 2938.",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_lawrence_of_arabia_1962",
    "file": "Lawrence_of_Arabia.jpg",
    "credit": "Unknown artist",
    "posterYear": 1962,
    "lastAuthorDeath": null,
    "width": 519,
    "height": 755,
    "evidence": "Commons US nonrenewal and simultaneous publication claims; non-US work, UK and Norwegian review pending",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_bonnie_and_clyde_1967",
    "file": "Bonnie_and_Clyde_(1967_campus_poster).jpg",
    "credit": "Warner Bros.-Seven Arts",
    "posterYear": 1967,
    "lastAuthorDeath": null,
    "width": 1882,
    "height": 2906,
    "evidence": "Commons US no notice; campus promotional window card, not standard one-sheet",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_night_of_the_living_dead_1968",
    "file": "Night_Of_The_Living_Dead_(1968)_-_Poster.jpg",
    "credit": "Unknown artist",
    "posterYear": 1968,
    "lastAuthorDeath": null,
    "width": 917,
    "height": 1319,
    "evidence": "Commons US no notice for this variant only; likely Pittsburgh-area advertisement; common poster bears notice",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_blackmail_1929",
    "file": "BlackmailUSWindowCardOndra.jpg",
    "credit": "Sono Art-World Wide",
    "posterYear": 1929,
    "lastAuthorDeath": null,
    "width": 434,
    "height": 582,
    "evidence": "Commons identifies a 1929 US theatrical window card; US publication before 1931. Commons no-notice template date range is inconsistent with the stated date; verify original scan before deployment.",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_applause_1929",
    "file": "Applause_(1929_film_poster).jpg",
    "credit": "Paramount Pictures; illustrator unknown",
    "posterYear": 1929,
    "lastAuthorDeath": null,
    "width": 969,
    "height": 1246,
    "evidence": "Commons PD-US expired; 1929 theatrical poster, secondary Blogspot scan.",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_the_blue_angel_1930",
    "file": "Den_blaa_Engel_(The_Blue_Angel)_(film)_Danish_poster,_Marlene_Dietrich,_Emil_Jannings.jpg",
    "credit": "UFA / Paramount Pictures; poster artist unverified",
    "posterYear": 1930,
    "lastAuthorDeath": null,
    "width": 550,
    "height": 800,
    "evidence": "Commons labels Danish poster US public domain on no-notice basis, but US publication and Danish rights are not demonstrated; source link only.",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us-link-only"
  },
  {
    "filmId": "scenario_the_great_train_robbery_1903",
    "file": "The_Great_Train_Robbery,_Edwin_S._Porter,_Edison_Films,_1903_Poster.jpg",
    "credit": "Edison Films; artist unknown",
    "posterYear": 1903,
    "lastAuthorDeath": null,
    "width": 325,
    "height": 522,
    "evidence": "Commons PD-US expired. Cover of a 1903 distributor leaflet (Rutgers University reference), not the unrelated 1896 theatre poster. Low-resolution secondary scan; seek archive master.",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_snow_white_and_the_seven_dwarfs_1937",
    "file": "Snow_White_and_the_Seven_Dwarfs_(Style_B)_poster.jpg",
    "credit": "Gustaf Tenggren / RKO Radio Pictures / Walt Disney Productions",
    "posterYear": 1937,
    "lastAuthorDeath": 1970,
    "width": 1926,
    "height": 2938,
    "evidence": "Commons states US artwork copyright not renewed; scan via Heritage Auctions. Commons also flags German copyright; Swedish-American artist and underlying characters require territorial review. Source link only.",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us-link-only"
  },
  {
    "filmId": "scenario_ugetsu_1953",
    "file": "Ugetsu_monogatari_poster.jpg",
    "credit": "Daiei Motion Picture Company",
    "posterYear": 1953,
    "lastAuthorDeath": null,
    "width": 660,
    "height": 920,
    "evidence": "Commons PD-Japan-organization, explicit US copyright warning; inconsistent author year in metadata. Source link only.",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-origin-link-only"
  },
  {
    "filmId": "scenario_atlantis_1913",
    "file": "Atlantis.png",
    "credit": "Åge Lund; photo: Pernille Klemp / Danish Film Institute",
    "posterYear": 1913,
    "lastAuthorDeath": null,
    "width": 840,
    "height": 1206,
    "evidence": "Commons identifies the 1913 poster, Danish Film Institute source, CC BY 4.0 license, and photographer in metadata. Retain credit and license link; no modifications. Confirm licensor authority before public release.",
    "reviewedOn": "2026-12-04",
    "status": "cc-by-4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    "filmId": "scenario_the_story_of_the_kelly_gang_1906",
    "file": "The_Story_of_the_Kelly_Gang_-_Poster.jpg",
    "credit": "Unknown artist; source: Film Ab Initio via Wikimedia Commons",
    "posterYear": 1906,
    "lastAuthorDeath": null,
    "width": 480,
    "height": 1180,
    "evidence": "Commons identifies the Australian film poster and labels it PD-US. Secondary blog source, cropped scan, creator and original publication date not independently established; Australian origin status needs confirmation. Source link only.",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us-link-only"
  },
  {
    "filmId": "scenario_the_red_shoes_1948",
    "file": "Original_flyer_for_the_film_\"The_Red_Shoes.\"_From_The_Red_Shoes_(1948)_Collection_at_Ailina_Dance_Archives.jpg",
    "credit": "Ailina Dance Archives / Wikimedia contributor Ballerinailina",
    "posterYear": 1948,
    "lastAuthorDeath": null,
    "width": 3083,
    "height": 2444,
    "evidence": "Commons describes an original promotional flyer from the 1948 collection; upload dated 2015. Contributor declares CC BY-SA 4.0 for their own work, but authority to license the underlying historical flyer has not been established. Source link only; not a theatrical poster.",
    "reviewedOn": "2026-12-04",
    "status": "rights-unverified-link-only",
    "assetKind": "promotional-flyer"
  },
  {
    "filmId": "scenario_jaws_1975",
    "file": "Jaws_movie_poster.jpg",
    "credit": "Roger Kastel / Everett Collection via New York Post",
    "posterYear": 1975,
    "lastAuthorDeath": 2023,
    "width": 2395,
    "height": 3600,
    "evidence": "Commons cites the 2014 US Copyright Office refusal to register Jaws Illustration and defective copyright notice. JPEG lists Norway as public domain; PNG variant lists Norway as protected until 2094. Contradictory territory tables require independent review; trademark noted. Preview candidate only, no worldwide clearance.",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_traffic_in_souls_1913",
    "file": "Traffic_in_Souls_Poster.jpg",
    "credit": "Unknown illustrator / Universal Pictures; Česko-Slovenská filmová databáze",
    "posterYear": 1913,
    "lastAuthorDeath": null,
    "width": 663,
    "height": 973,
    "evidence": "Commons identifies 1913 theatrical release poster and marks US copyright expired (publication before 1931). Secondary database scan; origin and other territories require review.",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_the_battle_of_algiers_1966",
    "file": "La_bataille_d'Alger_film.jpg",
    "credit": "Unknown artist; secondary scan via Okbob",
    "posterYear": 1966,
    "lastAuthorDeath": null,
    "width": 754,
    "height": 1024,
    "evidence": "Commons uses Algerian public-domain tag under Article 64 of Ordinance 73-14 for qualifying applied art/photographs published before 1987. Exact classification and original publication evidence require review; no US conclusion inferred.",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-origin-link-only",
    "originCountry": "Algeria"
  },
  {
    "filmId": "scenario_la_strada_1954",
    "file": "La_Strada_(1956_American_theatrical_poster).jpg",
    "credit": "Trans Lux / Heritage Auctions, lot 26188",
    "posterYear": 1956,
    "lastAuthorDeath": null,
    "width": 2146,
    "height": 2867,
    "evidence": "Commons file revision 1058433805 identifies American theatrical release of the 1954 film; US public domain due to missing notice. Other territorial rights remain unreviewed.",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_12_angry_men_1957",
    "file": "12_Angry_Men_(1957_film_poster).jpg",
    "credit": "United Artists Corp.; illustrator unknown / Heritage Auctions",
    "posterYear": 1957,
    "lastAuthorDeath": null,
    "width": 1902,
    "height": 2907,
    "evidence": "Commons file revision 1051300450 describes the original US theatrical poster and nonrenewal of copyright. Other territories remain unreviewed.",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_orochi_1925",
    "file": "Orochi_(1925)_poster.jpg",
    "credit": "Bantsuma Production Nara (as credited by Commons)",
    "posterYear": 1925,
    "lastAuthorDeath": null,
    "width": 499,
    "height": 701,
    "evidence": "Commons marks PD-Japan-organization and PD-1996; prior deletion nomination identified but outcome not verified. Secondary social-media source; original attribution and provenance require review. Source only.",
    "reviewedOn": "2026-12-04",
    "status": "rights-unverified-link-only",
    "originCountry": "Japan"
  },
  {
    "filmId": "scenario_it_s_a_wonderful_life_1946",
    "file": "It's_a_Wonderful_Life_(1946_poster).jpeg",
    "credit": "RKO Radio Pictures Inc. / Heritage Auctions",
    "posterYear": 1946,
    "lastAuthorDeath": null,
    "width": 1993,
    "height": 3000,
    "evidence": "Wikimedia Commons file page identifies 1946 US theatrical poster, scanned by Heritage Auctions (lot 83042). Copyright notice present; artwork renewal not found in 1974–1975 according to Commons. Territorial rights review pending. This evidence concerns poster art, not film rights.",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_aguirre_the_wrath_of_god_1972",
    "file": "Aguirre,_The_Wrath_of_God_(New_Yorker_Films,_1977).jpg",
    "credit": "Sawyer Studios / Michael J. Deas / New Yorker Films; Heritage Auctions lot 26008",
    "posterYear": 1977,
    "lastAuthorDeath": null,
    "width": 1832,
    "height": 2702,
    "evidence": "Commons revision 967262980 identifies the 1977 US theatrical release poster of the 1972 film, with US public-domain no-notice marking. Designer and illustrator credited. Other territories not independently cleared; pilot candidate only.",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_mother_1926",
    "file": "Плакат_к_фильму_«Мать»_(неизвестный_художник).jpg",
    "credit": "Unidentified artist / Mezhrabpom-Rus; Russian State Library",
    "posterYear": 1926,
    "lastAuthorDeath": null,
    "width": 3210,
    "height": 4000,
    "evidence": "Commons revision 1045612339: Russian State Library catalogue identifies a 1926 Moscow print, with no artist named or signed. US term expired; Commons also marks public domain in origin. Verify anonymous-work term and scan provenance before public deployment.",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-us"
  },
  {
    "filmId": "scenario_october_1928",
    "file": "October_(1928)_-_withdrawn_poster.jpg",
    "credit": "Leonid Voronov and Mikhail Evstafiev / Sovkino; Heritage Auctions lot 123010",
    "posterYear": 1927,
    "lastAuthorDeath": 1939,
    "width": 1668,
    "height": 1268,
    "evidence": "Commons revision 1139350322 identifies 1927 Soviet promotional poster withdrawn from circulation; credits artists who died 1938 and 1939, marks US term expired and origin public domain. Cropped auction scan. Special Soviet copyright extensions and provenance remain subject to territorial review.",
    "reviewedOn": "2026-12-04",
    "status": "source-reviewed-public-domain",
    "assetKind": "withdrawn-poster"
  },
  {
    "filmId": "scenario_enthusiasm_1930",
    "file": "Плакат_к_фильму_«Энтузиазм_(Симфония_Донбасса)».jpg",
    "credit": "Unidentified artist / Kyiv, DVU lithography; Russian State Library",
    "posterYear": 1931,
    "lastAuthorDeath": null,
    "width": 3867,
    "height": 2742,
    "evidence": "Commons revision 1159128758 identifies original Ukrainian-language 1931 lithograph, printed in Kyiv. PD-Ukraine label; US status conditional on URAA history, not independently established. Source-only pending territorial review.",
    "reviewedOn": "2026-12-04",
    "status": "public-domain-origin-link-only",
    "originCountry": "Ukraine"
  },
  {
    "filmId": "scenario_ashes_and_diamonds_1958",
    "file": "Duński_plakat_do_filmu_Popiół_i_diament_(1960).jpg",
    "credit": "Unidentified artist / Danish release; secondary source Wirtualna Polska",
    "posterYear": 1960,
    "lastAuthorDeath": null,
    "width": 544,
    "height": 726,
    "evidence": "Commons revision 1269690401 identifies Danish release poster with Polish still photographs. PD-Poland and URAA tags apply to photographs, not necessarily entire Danish design; source-only pending artwork rights evidence.",
    "reviewedOn": "2026-12-04",
    "status": "rights-unverified-link-only"
  },
  {
    "filmId": "scenario_viridiana_1961",
    "file": "Poster_movie_-_viridiana_-_di_luis_bunuel_(54472855214).jpg",
    "credit": "Unidentified original poster artist; Flickr photographer paolo from tv, preganziol",
    "posterYear": 1961,
    "lastAuthorDeath": null,
    "width": 663,
    "height": 960,
    "evidence": "Commons file describes movie poster; photograph dated 24 April 2025, not original publication. US no-notice tag lacks established original US publication date and underlying artwork attribution in available metadata. Film release year used provisionally, not verified poster year. Source-only.",
    "reviewedOn": "2026-12-04",
    "status": "rights-unverified-link-only"
  },
  {
    "filmId": "scenario_coeur_fidele_1923",
    "file": "Cœur_fidèle_(1923),_affiche.jpg",
    "credit": "Attributed to Jean Epstein (film producer) by Commons; poster artist not independently identified; FilmAffinity scan",
    "posterYear": 1923,
    "lastAuthorDeath": null,
    "width": 590,
    "height": 801,
    "evidence": "Commons revision 1157855241 identifies 1923 poster; PD-Art and pre-1931 US publication tags. Jean Epstein (d. 1953) is credited as producer, not established as designer. Origin-country artwork attribution and primary scan provenance remain pending; US preview candidate only.",
    "reviewedOn": "2026-12-05",
    "status": "public-domain-us"
  }
];
export function getFilmCover(filmId: string): FilmCover | undefined {
  return filmCovers.find(cover => cover.filmId === filmId);
}
export function coverSource(cover: FilmCover): string {
  return "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(cover.file);
}
export function coverImage(cover: FilmCover): string {
  return "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(cover.file);
}

export function canEmbedCover(cover: FilmCover): boolean {
  return cover.status === "source-reviewed-public-domain" || cover.status === "public-domain-us" || (cover.status === "cc-by-4.0" && cover.licenseUrl === "https://creativecommons.org/licenses/by/4.0/");
}

/** Display eligibility is not publication clearance. The pilot requires an explicit build flag. */
export function canDisplayFilmCover(cover: FilmCover, previewEnabled = false): boolean {
  return previewEnabled && canEmbedCover(cover);
}
