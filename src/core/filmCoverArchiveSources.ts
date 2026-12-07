/** Archive/distributor source links only; no image URL, embedding or rights grant. */
export type FilmCoverArchiveSource = {
  readonly filmId: string;
  readonly provider: string;
  readonly url: string;
  readonly edition: string;
  readonly credit: string;
  readonly rights: "unverified" | "restricted";
  readonly evidence: string;
};
export const filmCoverArchiveSources: readonly FilmCoverArchiveSource[] = [
  {
    "filmId": "scenario_rome_open_city_1945",
    "provider": "People’s Graphic Design Archive",
    "url": "https://peoplesgdarchive.org/item/9640/roma-citta-aperta-posters",
    "edition": "1945 Italian poster designs",
    "credit": "Anselmo Ballester",
    "rights": "unverified",
    "evidence": "Archive identifies 1945 poster designs, 100 × 140 cm, credited to painter Anselmo Ballester. No reuse permission established."
  },
  {
    "filmId": "scenario_brief_encounter_1945",
    "provider": "Wisconsin Center for Film and Theater Research",
    "url": "https://www.wisconsinhistory.org/record/image/W0145XU",
    "edition": "1956 German rerelease, Begegnung",
    "credit": "Kressel",
    "rights": "unverified",
    "evidence": "WCFTR 7.5.0013; archive identifies a 60 × 84 cm poster and labels copyright undetermined."
  },
  {
    "filmId": "scenario_m_1931",
    "provider": "filmportal.de / Deutsches Filminstitut",
    "url": "https://www.filmportal.de/node/20141/material/740346",
    "edition": "German film poster, 1931 film",
    "credit": "DIF",
    "rights": "restricted",
    "evidence": "Archive marks the poster Urheberrechtsschutz (copyright protected). Exact print date and design attribution not established."
  },
  {
    "filmId": "scenario_los_olvidados_1950",
    "provider": "Morelia International Film Festival",
    "url": "https://moreliafilmfest.com/en/luis-bunuel-los-olvidados-posters",
    "edition": "International poster gallery; multiple designs",
    "credit": "Various artists",
    "rights": "unverified",
    "evidence": "Festival documents different national release poster designs. Individual rights and original scan provenance require review."
  },
  {
    "filmId": "scenario_black_girl_1966",
    "provider": "Janus Films",
    "url": "https://prod.janusfilms.com/films/1811",
    "edition": "Distributor poster download; edition not verified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Official distributor provides a poster download alongside press material. No permanent online reuse permission verified; do not assume 1966 first-release artwork."
  },
  {
    "filmId": "scenario_the_firemens_ball_1967",
    "provider": "Národní filmový archiv",
    "url": "https://nfa.cz/en/25846-firemen-s-ball",
    "edition": "Archive poster; edition not verified",
    "credit": "Národní filmový archiv (provider)",
    "rights": "restricted",
    "evidence": "Archive lists one movie poster and explicitly requires permission to use copyrighted visual assets."
  },
  {
    "filmId": "scenario_de_dodes_tjern_1958",
    "provider": "Nasjonalbiblioteket",
    "url": "https://www.nb.no/nettbutikk/produkt/de-dodes-tjern-1958/",
    "edition": "Postcard reproduction of the 1958 film poster",
    "credit": "Knut Yran / BONO",
    "rights": "restricted",
    "evidence": "The National Library identifies Yran as the poster artist and includes a 2017 copyright credit. No web reproduction grant."
  },
  {
    "filmId": "scenario_gategutter_1949",
    "provider": "Store norske leksikon",
    "url": "https://snl.no/Gategutter",
    "edition": "Film poster; print edition not established",
    "credit": "Norsk Film",
    "rights": "restricted",
    "evidence": "The encyclopedia identifies the poster and credits Norsk Film; reuse is expressly limited."
  },
  {
    "filmId": "scenario_fjols_til_fjells_1957",
    "provider": "Filmweb",
    "url": "https://www.filmweb.no/film/UAV20202225",
    "edition": "Poster for the 1957 film; edition unverified",
    "credit": "Filmweb (provider)",
    "rights": "unverified",
    "evidence": "Filmweb displays a poster for Edith Carlmar's 1957 film and lists Norsk Filmdistribusjon as distributor. No artwork reuse permission established."
  },
  {
    "filmId": "scenario_sous_les_toits_de_paris_1930",
    "provider": "Tamasa Distribution",
    "url": "https://www.tamasa-cinema.com/film/sous-les-toits-de-paris/",
    "edition": "2022 theatrical rerelease poster",
    "credit": "Tamasa Distribution (provider)",
    "rights": "unverified",
    "evidence": "Distributor lists a poster among professional materials for the December 2022 rerelease. No permanent online reproduction grant verified."
  },
  {
    "filmId": "scenario_l_atalante_1934",
    "provider": "Bridgeman Images",
    "url": "https://www.bridgemanimages.com/fr/noartistknown/l-atalante-the-passing-barge-1934-poster/poster/asset/1739466",
    "edition": "1934 poster; asset XRD1739466",
    "credit": "Artist unidentified / Bridgeman Images",
    "rights": "restricted",
    "evidence": "Commercial catalogue identifies a 1934 poster and conditions digital access on editorial use; third-party rights require checking."
  },
  {
    "filmId": "scenario_bicycle_thieves_1948",
    "provider": "Sotheby's",
    "url": "https://www.sothebys.com/en/buy/pdp/luxury/collectibles/vintage-poster/film/_vintage-ercole-brini-italian-ladri-di-biciclette-bicycle-thieves-movie-poster",
    "edition": "1948 Italian two-sheet billboard poster",
    "credit": "Ercole Brini (1913–1989)",
    "rights": "unverified",
    "evidence": "Sale listing documents the two-sheet poster from the artist's collection, approximately 201 × 140 cm. Sale of the physical item does not establish image reuse permission."
  },
  {
    "filmId": "scenario_the_seventh_seal_1957",
    "provider": "Eye Filmmuseum",
    "url": "https://www.eyefilm.nl/en/collection/collections/posters/gallery",
    "edition": "1968 Swedish rerelease; A05860",
    "credit": "Ragnar Sandgren",
    "rights": "unverified",
    "evidence": "Eye's rotating poster gallery identifies archive object A05860, 100 × 70 cm, designed by Sandgren. Gallery URL may change content; no reuse permission verified."
  },
  {
    "filmId": "scenario_in_the_mood_for_love_2000",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/1021",
    "edition": "Distributor poster; print edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Distributor lists Poster among downloadable promotional materials. Also lists a Retro Poster; keep variants distinct. No permanent online reuse permission verified."
  },
  {
    "filmId": "scenario_yi_yi_2000",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/1845",
    "edition": "Distributor poster; print edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Distributor lists Poster among downloadable promotional materials. No permanent online reuse permission verified."
  },
  {
    "filmId": "scenario_happy_together_1997",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/1743",
    "edition": "Distributor poster; print edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Distributor lists Poster among downloadable promotional materials. No permanent online reuse permission verified."
  },
  {
    "filmId": "scenario_days_of_being_wild_1990",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/1974",
    "edition": "Distributor poster; print edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Distributor lists Poster among downloadable promotional materials. Also lists a Retro Poster. No permanent online reuse permission verified."
  },
  {
    "filmId": "scenario_cleo_from_5_to_7_1962",
    "provider": "Wisconsin Center for Film and Theater Research",
    "url": "https://www.wisconsinhistory.org/record/image/W013ZB3",
    "edition": "1963 Czechoslovak release poster; WCFTR 7.6.0001",
    "credit": "Jaroslav Fišer",
    "rights": "unverified",
    "evidence": "Catalogue gives dimensions 59 × 82 cm and copyright status undetermined. Not the 1962 French first-release design."
  },
  {
    "filmId": "scenario_pather_panchali_1955",
    "provider": "Science Museum Group",
    "url": "https://collection.sciencemuseumgroup.org.uk/objects/co8101816/poster-for-film-pather-panchali",
    "edition": "Museum poster object 2008-5066; print date unverified",
    "credit": "Science Museum Group (provider)",
    "rights": "unverified",
    "evidence": "Indexed museum catalogue identifies a physical ink-and-paper film poster. Catalogue data licences do not establish artwork reuse. Direct retrieval of full object page failed; scan and edition require further review."
  },
  {
    "filmId": "scenario_still_life_2006",
    "provider": "Big World Pictures",
    "url": "https://bigworldpictures.vhx.tv/products/still-life-vod",
    "edition": "Distributor poster; print edition unverified",
    "credit": "Big World Pictures (provider)",
    "rights": "unverified",
    "evidence": "Distributor identifies Jia Zhang-ke's 2006 film and lists StillLifePoster_B_F1_.jpg (15.3 MB). No permission for permanent catalogue display verified."
  },
  {
    "filmId": "scenario_chungking_express_1994",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/1030",
    "edition": "Distributor poster; print edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Distributor lists Poster among downloadable promotional materials. Also lists a Retro Poster. No permanent online reuse permission verified."
  },
  {
    "filmId": "scenario_cure_1997",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/1420",
    "edition": "Distributor poster; print edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Distributor lists Poster among downloadable promotional materials. No permanent online reuse permission verified."
  },
  {
    "filmId": "scenario_daisies_1966",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/1482",
    "edition": "Distributor poster; print edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Distributor lists Poster among downloadable promotional materials. No permanent online reuse permission verified."
  },
  {
    "filmId": "scenario_the_umbrellas_of_cherbourg_1964",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/1493",
    "edition": "Distributor poster; print edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Distributor lists Poster among downloadable promotional materials. No permanent online reuse permission verified."
  },
  {
    "filmId": "scenario_the_400_blows_1959",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/1013",
    "edition": "Distributor poster; print edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Distributor lists Poster among downloadable promotional materials. No permanent online reuse permission verified."
  },
  {
    "filmId": "scenario_jeanne_dielman_23_quai_du_commerce_1080_bruxelles_1975",
    "provider": "Miracle Film Distribution",
    "url": "https://www.miraclefilm.dk/Movies/Details/229",
    "edition": "Contemporary distributor poster; edition unverified",
    "credit": "Miracle Film Distribution / NonStop (file label)",
    "rights": "unverified",
    "evidence": "Distributor identifies Akerman's 1975 film and lists two poster files at 3000 × 4286 pixels. No reuse licence established."
  },
  {
    "filmId": "scenario_breathless_1960",
    "provider": "Cinémathèque québécoise",
    "url": "https://www.cinematheque.qc.ca/en/exhibitions/just-an-image/",
    "edition": "Roger Frappier collection poster; print date unverified",
    "credit": "Clément Hurel",
    "rights": "unverified",
    "evidence": "Museum exhibition explicitly credits Hurel with the Breathless design from its Godard poster collection. No online reuse permission established; exhibition page is not an individual object record."
  },
  {
    "filmId": "scenario_man_with_a_movie_camera_1929",
    "provider": "Museum of Modern Art",
    "url": "https://www.moma.org/collection/works/217943",
    "edition": "1929 lithograph; object 693.2018",
    "credit": "Vladimir Stenberg and Georgii Stenberg",
    "rights": "unverified",
    "evidence": "MoMA identifies a 110.5 × 71.1 cm lithograph issued by VUFKU and printed by SOVKINO. Public reuse of artwork and digitization is not established."
  },
  {
    "filmId": "scenario_nosferatu_1922",
    "provider": "Filmposter-Archiv",
    "url": "https://www.filmposter-archiv.de/filmplakat.php?id=10369",
    "edition": "German long-format poster; printing date unverified",
    "credit": "Albin Grau",
    "rights": "unverified",
    "evidence": "Catalogue credits Grau and identifies a long-format poster for the 1922 original. Listed scan is 206 × 700 pixels; not suitable as a high-resolution cover. No reproduction permission established."
  },
  {
    "filmId": "scenario_a_page_of_madness_1926",
    "provider": "Eye Filmmuseum",
    "url": "https://www.eyefilm.nl/en/whats-on/a-page-of-madness/267896",
    "edition": "Screening-page poster; design date unverified",
    "credit": "Eye Filmmuseum (provider)",
    "rights": "unverified",
    "evidence": "The film programme identifies the 1926 Kinugasa film and explicitly labels a separate image as a poster. Not evidence of an original 1926 print or reuse permission."
  },
  {
    "filmId": "scenario_persona_1966",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/1611",
    "edition": "Distributor poster; print edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "The distributor's page for the 1966 Bergman film lists a poster download. No permanent online reuse grant verified."
  },
  {
    "filmId": "scenario_8_1_2_1963",
    "provider": "Janus Films",
    "url": "https://prod.janusfilms.com/films/1012",
    "edition": "Distributor poster; print edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "The distributor's page for Fellini's 1963 film lists a poster download. No permanent online reuse grant verified."
  },
  {
    "filmId": "scenario_hiroshima_mon_amour_1959",
    "provider": "Bibliothèque nationale de France",
    "url": "https://catalogue.bnf.fr/ark:/12148/cb395402612",
    "edition": "1959 French lithograph; FRBNF39540261",
    "credit": "Boris Grinsson (1907–1999)",
    "rights": "restricted",
    "evidence": "BnF records a 159 × 120 cm colour lithograph printed by Affiches Gaillard, accessible digitally on-site; no online reuse grant."
  },
  {
    "filmId": "scenario_jules_and_jim_1962",
    "provider": "Tuli Research Centre",
    "url": "https://www.tuliresearchcentre.org/objects/jules-et-jim-1962-cinema-poster-253",
    "edition": "1962 poster; object 00789716",
    "credit": "Christian Broutin",
    "rights": "restricted",
    "evidence": "Object catalogue identifies designer and film and credits image copyright to producer. Sotheby's separately confirms the French Grande edition."
  },
  {
    "filmId": "scenario_contempt_1963",
    "provider": "Hershenson-Allen Archive",
    "url": "https://haarchive.com/archive/film/mepris-1963/",
    "edition": "Five national poster and lobby-card formats; dates vary",
    "credit": "Various artists; archive provider",
    "rights": "unverified",
    "evidence": "Film-specific gallery indexes five images across Belgian, Danish, French, Italian and US formats. No reuse permission established."
  },
  {
    "filmId": "scenario_band_of_outsiders_1964",
    "provider": "Posteritati",
    "url": "https://posteritati.com/poster/2399/band-of-outsiders-1964-french-grande-poster",
    "edition": "1964 French Grande; item 2399",
    "credit": "Georges Kerfyser",
    "rights": "unverified",
    "evidence": "Catalogue identifies a 47 × 63 inch original French poster and designer. No digital reproduction permission established."
  },
  {
    "filmId": "scenario_dr_strangelove_1964",
    "provider": "Sotheby's",
    "url": "https://www.sothebys.com/en/buy/auction/2026/original-film-posters-l26101/dr-strangelove-1964",
    "edition": "1964 one-sheet; 104 × 69 cm",
    "credit": "Tomi Ungerer",
    "rights": "unverified",
    "evidence": "Auction catalogue identifies artist and dimensions. Commons similarly named PNG is a trailer screenshot, not this physical poster."
  },
  {
    "filmId": "scenario_2001_a_space_odyssey_1968",
    "provider": "Science Museum Group",
    "url": "https://collection.sciencemuseumgroup.org.uk/objects/co423977/2001-a-space-odyssey-poster",
    "edition": "1968 lenticular Cinerama display posters; 1997-549",
    "credit": "Robert McCall / MGM; Science Museum Group image credit",
    "rights": "restricted",
    "evidence": "Museum licenses its photographs CC BY-NC-SA 4.0 and offers commercial licensing separately. Underlying poster rights and potential commercial atlas use not cleared."
  },
  {
    "filmId": "scenario_killer_of_sheep_1977",
    "provider": "Kino Lorber",
    "url": "https://kinolorber.com/film/killer-of-sheep",
    "edition": "4K restoration promotional poster; edition unverified",
    "credit": "Kino Lorber / Milestone (providers)",
    "rights": "unverified",
    "evidence": "Film page explicitly supplies high-resolution poster for exhibitors and press. No permanent web-catalogue licence established."
  },
  {
    "filmId": "scenario_a_man_escaped_1956",
    "provider": "Posteritati",
    "url": "https://posteritati.com/poster/57013/a-man-escaped-1956-us-one-sheet-poster",
    "edition": "1956 US one-sheet; item 57013",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue documents original 27 × 41 inch US poster. No artwork or scan reuse grant verified."
  },
  {
    "filmId": "scenario_touki_bouki_1973",
    "provider": "African Design Archive",
    "url": "https://www.africandesignarchive.com/item/touki-bouki-film-poster",
    "edition": "Senegalese film poster; print date unknown",
    "credit": "Designer unknown",
    "rights": "unverified",
    "evidence": "Archive describes a specific poster with red and yellow graphic treatment and explicitly records unknown year and designer. No reuse grant."
  },
  {
    "filmId": "scenario_haxan_1922",
    "provider": "Hershenson-Allen Archive",
    "url": "https://haarchive.com/archive/format/danish/",
    "edition": "Danish-format poster; print edition unverified",
    "credit": "Janus (listed studio); artist unknown",
    "rights": "unverified",
    "evidence": "Archive's Danish-format index explicitly lists one Haxan poster. Individual object page not confirmed; source link is a collection index, not a reusable scan."
  },
  {
    "filmId": "scenario_three_colours_red_1994",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/1439",
    "edition": "Distributor poster; artwork edition unverified",
    "credit": "Janus Films (provider; designer not identified)",
    "rights": "unverified",
    "evidence": "Separate film and trilogy posters listed; use film-specific poster only. Permanent web catalogue image reuse permission not established."
  },
  {
    "filmId": "scenario_come_and_see_1985",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/1968",
    "edition": "Distributor poster; artwork edition unverified",
    "credit": "Janus Films (provider; designer not identified)",
    "rights": "unverified",
    "evidence": "Distributor lists a poster separately from stills and press book. Permanent web catalogue image reuse permission not established."
  },
  {
    "filmId": "scenario_police_story_1985",
    "provider": "Janus Films",
    "url": "https://prod.janusfilms.com/films/1901",
    "edition": "Distributor poster; artwork edition unverified",
    "credit": "Janus Films (provider; designer not identified)",
    "rights": "unverified",
    "evidence": "Distributor lists a poster for the 1985 original; sequel has a distinct page. Permanent web catalogue image reuse permission not established."
  },
  {
    "filmId": "scenario_all_we_imagine_as_light_2024",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/2236",
    "edition": "Distributor poster; artwork edition unverified",
    "credit": "Janus Films (provider; designer not identified)",
    "rights": "unverified",
    "evidence": "Distributor lists a poster alongside stills and trailer. Permanent web catalogue image reuse permission not established."
  },
  {
    "filmId": "scenario_eo_2022",
    "provider": "Janus Films",
    "url": "https://prod.janusfilms.com/films/2098",
    "edition": "Distributor poster; artwork edition unverified",
    "credit": "Janus Films (provider; designer not identified)",
    "rights": "unverified",
    "evidence": "Distributor lists a poster alongside press book and trailer. Permanent web catalogue image reuse permission not established."
  },
  {
    "filmId": "scenario_the_eight_mountains_2022",
    "provider": "Janus Films",
    "url": "https://prod.janusfilms.com/films/2119",
    "edition": "Distributor poster; artwork edition unverified",
    "credit": "Janus Films (provider; designer not identified)",
    "rights": "unverified",
    "evidence": "Distributor lists a poster separately from trailer. Permanent web catalogue image reuse permission not established."
  },
  {
    "filmId": "scenario_evil_does_not_exist_2023",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/2183",
    "edition": "Distributor poster; artwork edition unverified",
    "credit": "Janus Films (provider; designer not identified)",
    "rights": "unverified",
    "evidence": "Distributor lists a poster separately from trailer. Permanent web catalogue image reuse permission not established."
  },
  {
    "filmId": "scenario_wings_of_desire_1987",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/1022",
    "edition": "Distributor poster; artwork edition unverified",
    "credit": "Janus Films (provider; designer not identified)",
    "rights": "unverified",
    "evidence": "Distributor lists a poster on its film page describing the 4K restoration; exact artwork edition unconfirmed. Permanent web catalogue image reuse permission not established."
  },
  {
    "filmId": "scenario_drive_my_car_2021",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/2040",
    "edition": "Distributor promotional poster; artwork edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Film page explicitly lists a separate poster download alongside press notes and stills. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_piano_1993",
    "provider": "ACMI",
    "url": "https://www.acmi.net.au/works/107452--poster-from-the-film-the-piano-1993/",
    "edition": "2018 reproduction of film poster; P174208",
    "credit": "ACMI (provider); artist not specified",
    "rights": "unverified",
    "evidence": "Museum records a 1010 × 700 mm exhibition reproduction; original loan object LN174195 returned to lender. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_matrix_1999",
    "provider": "Sotheby's",
    "url": "https://www.sothebys.com/en/buy/auction/2025/original-film-posters-l25511/the-matrix-1999",
    "edition": "1999 US international Lightning Strike one-sheet; lot 21",
    "credit": "Creative Domain / Warner Bros.",
    "rights": "unverified",
    "evidence": "Catalogue records a limited-run design measuring 101.6 × 69 cm. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_pulp_fiction_1994",
    "provider": "Film on Paper",
    "url": "https://www.filmonpaper.com/posters/pulp-fiction-one-sheet-final-usa/",
    "edition": "1994 US final one-sheet",
    "credit": "Tarhan Creative (catalogued designer)",
    "rights": "unverified",
    "evidence": "Collector documents final US design; not the withdrawn Lucky Strike advance variant. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_blade_runner_1982",
    "provider": "Sotheby's",
    "url": "https://www.sothebys.com/en/buy/auction/2022/original-film-posters/blade-runner-1982-poster-us",
    "edition": "1982 US large-format poster; lot 47",
    "credit": "John Alvin",
    "rights": "unverified",
    "evidence": "Catalogue identifies 152.5 × 101.5 cm print for special displays. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_star_wars_1977",
    "provider": "Sotheby's",
    "url": "https://www.sothebys.com/en/buy/auction/2026/original-film-posters-l26102/star-wars-1977",
    "edition": "1977 US Style A first printing 77/21-0; lot 138",
    "credit": "Tom Jung",
    "rights": "unverified",
    "evidence": "Catalogue records first-printing one-sheet, 104 × 69 cm. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_et_the_extra_terrestrial_1982",
    "provider": "Sotheby's",
    "url": "https://www.sothebys.com/en/buy/auction/2019/original-film-posters-online-2/e-t-the-extra-terrestrial-1982-poster-us",
    "edition": "1982 US bicycle-style one-sheet; lot 123",
    "credit": "John Alvin",
    "rights": "unverified",
    "evidence": "Catalogue identifies design and dimensions 104 × 69 cm. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_back_to_the_future_1985",
    "provider": "Sotheby's",
    "url": "https://www.sothebys.com/en/buy/auction/2026/original-film-posters-l26102/back-to-the-future-1985",
    "edition": "1985 US studio-style one-sheet; lot 38",
    "credit": "Drew Struzan",
    "rights": "unverified",
    "evidence": "Catalogue identifies artist and dimensions 104 × 69 cm. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_godfather_1972",
    "provider": "Sotheby's",
    "url": "https://www.sothebys.com/en/buy/auction/2019/gentlemens-accessories-online/the-godfather-1972-poster-british",
    "edition": "1972 British poster, Commonwealth display format",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue identifies original British poster, 104 × 69 cm, distinct from the US design. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_gleaners_and_i_2000",
    "provider": "Posteritati",
    "url": "https://posteritati.com/film/3223/the-gleaners-and-i",
    "edition": "Multiple national releases; French Grande 2000, US one-sheet 2001",
    "credit": "Designers not identified",
    "rights": "unverified",
    "evidence": "Film-specific poster catalogue distinguishes original French and US posters from handbills and still photographs. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_memories_of_underdevelopment_1968",
    "provider": "University of Delaware Library",
    "url": "https://exhibitions.lib.udel.edu/black-with-a-drop-of-red/home/memories-of-the-underdevelopment/",
    "edition": "1999 Cuban silkscreen for the 1968 film",
    "credit": "Ingrid Behety / Collection Morrina-Menendez",
    "rights": "unverified",
    "evidence": "University exhibition identifies designer, medium, poster date and original film year; not the 1968 first-release artwork. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_perfect_days_2023",
    "provider": "CineImage / DCM Film Distribution",
    "url": "https://www.cineimage.ch/film/perfectdays/",
    "edition": "2023 German and French distributor artwork",
    "credit": "DCM Film Distribution (provider)",
    "rights": "unverified",
    "evidence": "Press archive lists German and French artwork files, each 2827 x 4000 pixels, separately from stills. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_white_balloon_1995",
    "provider": "Abbas Kiarostami design archive",
    "url": "https://kiarostami.org/posters",
    "edition": "1995 poster listed in artist portfolio",
    "credit": "Abbas Kiarostami",
    "rights": "unverified",
    "evidence": "Artist portfolio explicitly lists The White Baloon (catalogue spelling) in 1995 among designs by Kiarostami; not a separate object page. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_double_life_of_veronique_1991",
    "provider": "Original Film Art",
    "url": "https://www.originalfilmart.co.uk/collections/romance/products/double-life-of-veronique-1991",
    "edition": "1991 US one-sheet",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Seller documents an original 27 x 41 inch US theatrical poster, not a reproduction. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_taste_of_cherry_1997",
    "provider": "Cinema Iranica",
    "url": "https://cinema.iranicaonline.org/article/ta%CA%BBm-i-gilas-taste-of-cherry-1997/",
    "edition": "Poster reproduced as figure 1; print edition unverified",
    "credit": "Cinema Iranica (publication provider); figure artist unverified",
    "rights": "unverified",
    "evidence": "Research article identifies a poster in figure 1. Kiarostami's design portfolio independently lists his 1997 poster, but the figure is not assumed to be that same edition. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_ida_2013",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/poland/2013/ida_ver2.html",
    "edition": "Poster variant 2; catalogue added 2014",
    "credit": "Frost Foundry",
    "rights": "unverified",
    "evidence": "Design gallery identifies Frost Foundry and lists 2024 x 3000 pixel artwork. No original-print provenance or licence inferred. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_amour_2012",
    "provider": "Les Films du Losange",
    "url": "https://filmsdulosange.com/film/amour/",
    "edition": "Distributor HD poster; artwork edition unverified",
    "credit": "Les Films du Losange (provider)",
    "rights": "unverified",
    "evidence": "Official film page explicitly offers Affiche HD separately from press kit and trailer. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_a_separation_2011",
    "provider": "Film Europe",
    "url": "https://filmeurope.cz/en/movies/a-separation/",
    "edition": "Distributor poster package; artwork edition unverified",
    "credit": "Film Europe (provider)",
    "rights": "unverified",
    "evidence": "Distributor lists a Poster and photos download package alongside trailer and marketing materials. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_oldboy_2003",
    "provider": "MoviePosterDB",
    "url": "https://movieposterdb.com/oldeuboi/p/0104JRG9SRS176J7MM8VSG4KC7",
    "edition": "South Korean poster variant; upload approved 2004",
    "credit": "Designer not identified; user-uploaded scan",
    "rights": "unverified",
    "evidence": "Specific catalogue record identifies Park Chan-wook's 2003 film and Korean poster edition, 600 x 861 pixels. Low resolution and secondary provenance. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_paris_texas_1984",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/1301",
    "edition": "Distributor promotional poster; artwork edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Distributor lists Poster separately from stills, press notes and trailer; film is presented in a 4K UHD format. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_beau_travail_1999",
    "provider": "Janus Films",
    "url": "https://prod.janusfilms.com/films/2002",
    "edition": "Distributor promotional poster; artwork edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Distributor explicitly lists Poster alongside trailer and stills. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_inland_empire_2006",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/2039",
    "edition": "2022 remaster promotional poster; exact file edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Distributor lists Poster and remastering note; Posteritati separately documents the 2022 Janus one-sheet. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_mississippi_masala_1991",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/2041",
    "edition": "Distributor promotional poster; artwork edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Distributor lists Poster separately from press book, stills and trailer. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_infernal_affairs_2002",
    "provider": "Janus Films",
    "url": "https://prod.janusfilms.com/films/2085",
    "edition": "Distributor promotional poster; artwork edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Film-specific distributor page lists Poster and press book separately; no trilogy poster substituted. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_about_dry_grasses_2023",
    "provider": "Janus Films",
    "url": "https://www.janusfilms.com/films/2161",
    "edition": "Distributor promotional poster; artwork edition unverified",
    "credit": "Janus Films (provider)",
    "rights": "unverified",
    "evidence": "Distributor explicitly lists Poster among downloads; Posteritati independently lists a 2023 US one-sheet. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_fallen_leaves_2023",
    "provider": "CineImage",
    "url": "https://www.cineimage.ch/film/kuolleetlehdet/",
    "edition": "German-speaking Swiss promotional artwork dated 2023-06-16",
    "credit": "CineImage (provider; designer not identified)",
    "rights": "unverified",
    "evidence": "Artwork listing identifies FallenLeaves_DCH_Plakat.jpg, 2828 x 4000 pixels, distinct from film stills. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_zone_of_interest_2023",
    "provider": "CineImage",
    "url": "https://cineimage.ch/film/zoneofinterest/",
    "edition": "German-language awards artwork dated 2025-03-06",
    "credit": "CineImage (provider); A24 referenced in filename",
    "rights": "unverified",
    "evidence": "Artwork listing identifies OSCARS_ZoneOF_D_A3-artwork_V3_A24a.jpg, 2828 x 4000 pixels; later awards artwork, not assumed to be the 2023 original. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_spirit_of_the_beehive_1973",
    "provider": "Posteritati",
    "url": "https://posteritati.com/poster/59104/the-spirit-of-the-beehive-original-1973-spanish-b1-movie-poster",
    "edition": "1973 Spanish B1, item 59104",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Dealer documents a Spanish original, 27 x 39 inches; distinct from the 2004 reissue and 1973 screening program. Online reproduction permission not established."
  },
  {
    "filmId": "scenario_tampopo_1985",
    "provider": "Posteritati",
    "url": "https://posteritati.com/poster/55537/tampopo-original-r2016-us-one-sheet-movie-poster",
    "edition": "2016 US re-release one-sheet, item 55537",
    "credit": "Ping Zhu",
    "rights": "unverified",
    "evidence": "Dealer identifies the Janus restoration poster by Ping Zhu, 27 x 40 inches; not the 1985 first release. Online reproduction permission not established."
  },
  {
    "filmId": "scenario_reservoir_dogs_1992",
    "provider": "Posteritati",
    "url": "https://posteritati.com/poster/55888/reservoir-dogs-original-1992-us-one-sheet-movie-poster",
    "edition": "1992 Cannes one-sheet, item 55888",
    "credit": "Marc Zaref",
    "rights": "unverified",
    "evidence": "Dealer identifies the Cannes design, 27 x 40 inches; corroborated by Original Film Art's 1992 Cannes catalogue record. Online reproduction permission not established."
  },
  {
    "filmId": "scenario_entr_acte_1924",
    "provider": "Pathé Films",
    "url": "https://www.pathefilms.com/en/movies/entracte/",
    "edition": "Distributor artwork; print date unverified",
    "credit": "Pathé Films (provider); artist unknown",
    "rights": "unverified",
    "evidence": "Official film page explicitly labels a movie poster and describes the 2018 restoration. The original artwork date and separate poster reuse permission are not established."
  },
  {
    "filmId": "scenario_tree_of_life_2011",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2011/tree_of_life_ver5.html",
    "edition": "2011 promotional design, variant 5 of 7",
    "credit": "Proof",
    "rights": "unverified",
    "evidence": "Poster catalogue credits Proof, dates the listing June 12, 2011 and offers a 1448 x 2048 pixel version. No reproduction permission established."
  },
  {
    "filmId": "scenario_the_power_of_the_dog_2021",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2021/power_of_the_dog.html",
    "edition": "2021 promotional design, variant 1 of 6",
    "credit": "Empire Design",
    "rights": "unverified",
    "evidence": "Poster catalogue credits Empire Design, dates the listing August 26, 2021 and offers a 1500 x 2222 pixel version. No reproduction permission established."
  },
  {
    "filmId": "scenario_the_seed_of_the_sacred_fig_2024",
    "provider": "Filmposter-Archiv",
    "url": "https://www.filmposter-archiv.de/filmplakat.php?id=39374",
    "edition": "2024 German poster, first of two catalogue variants",
    "credit": "Isaraufwärts",
    "rights": "unverified",
    "evidence": "Catalogue identifies the German design and credits Isaraufwärts; the available scan is 495 x 700 pixels, too small for high-quality cover display. No reproduction permission established."
  },
  {
    "filmId": "scenario_the_white_ribbon_2009",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2009/white_ribbon.html",
    "edition": "2009 promotional design, variant 1 of 3",
    "credit": "Designer not identified; IMP Awards (provider)",
    "rights": "unverified",
    "evidence": "Film-specific poster catalogue identifies Haneke's 2009 film, listing dated August 19, 2009, and a 1000 x 1414 pixel version. No reproduction permission established."
  },
  {
    "filmId": "scenario_the_match_factory_girl_1990",
    "provider": "Posteritati",
    "url": "https://posteritati.com/film/1078/the-match-factory-girl",
    "edition": "1990 Italian locandina",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Film-specific catalogue distinguishes Italian poster from Japanese chirashi handbill. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_irishman_2019",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2019/irishman.html",
    "edition": "2019 promotional artwork",
    "credit": "Concept Arts",
    "rights": "unverified",
    "evidence": "Catalogue identifies design credit and a 2000 x 2929 pixel version. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_my_own_private_idaho_1991",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1991/my_own_private_idaho_ver1.html",
    "edition": "1991 promotional artwork; variant 1 of 3",
    "credit": "Pulse Advertising",
    "rights": "unverified",
    "evidence": "Catalogue identifies design credit and a 1919 x 2915 pixel version. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_living_end_1992",
    "provider": "Posteritati",
    "url": "https://posteritati.com/poster/16912/the-living-end-original-1992-us-one-sheet-movie-poster",
    "edition": "1992 US one-sheet; item 16912",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Dealer identifies original 27 x 41 inch US poster. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_hoop_dreams_1994",
    "provider": "Posteritati",
    "url": "https://posteritati.com/poster/13541/hoop-dreams-1994-us-one-sheet-poster",
    "edition": "1994 US one-sheet; item 13541",
    "credit": "James Verdesoto",
    "rights": "unverified",
    "evidence": "Dealer identifies artist and original 27 x 41 inch poster. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_sugar_cane_alley_1983",
    "provider": "Posteritati",
    "url": "https://posteritati.com/poster/27570/sugar-cane-alley-original-1984-us-one-sheet-movie-poster",
    "edition": "1984 US one-sheet; item 27570",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Dealer identifies original 27 x 41 inch US poster for Euzhan Palcy's 1983 film. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_unknown_pleasures_2002",
    "provider": "Eye Filmmuseum",
    "url": "https://www.eyefilm.nl/en/whats-on/unknown-pleasures/91853",
    "edition": "Screening-page poster; print date unverified",
    "credit": "Eye Filmmuseum (provider)",
    "rights": "unverified",
    "evidence": "Museum explicitly labels poster separately from stills and identifies Jia Zhang-ke's 2002 film. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_raging_bull_1980",
    "provider": "Posteritati",
    "url": "https://posteritati.com/poster/41876/raging-bull-original-1980-us-one-sheet-movie-poster",
    "edition": "1980 US advance one-sheet; item 41876",
    "credit": "Kunio Hagio",
    "rights": "unverified",
    "evidence": "Dealer identifies rare advance design titled RAGING, 27 x 41 inches; not final release variant. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_do_the_right_thing_1989",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1989/do_the_right_thing.html",
    "edition": "1989 promotional artwork",
    "credit": "11:24 Design Advertising / Tom Martin",
    "rights": "unverified",
    "evidence": "Catalogue identifies design credits and a 2030 x 3000 pixel version. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_terminator_1984",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1984/terminator.html",
    "edition": "1984 promotional artwork; variant 1 of 8",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue identifies film and a 1997 x 2960 pixel version. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_parasite_2019",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/south_korea/2019/parasite.html",
    "edition": "2019 Korean poster; variant 1 of 8",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 2105 x 3000 pixel artwork, added April 8, 2019. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_moonlight_2016",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2016/moonlight_ver2.html",
    "edition": "2016 portrait poster; variant 2 of 4",
    "credit": "InSync Plus",
    "rights": "unverified",
    "evidence": "Catalogue identifies 2072 x 3000 pixel portrait artwork and design credit; distinct from the landscape variant 1. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_children_of_men_2006",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2006/children_of_men_ver3.html",
    "edition": "2006 film poster; variant 3 of 8, catalogue entry 2009",
    "credit": "Petrol",
    "rights": "unverified",
    "evidence": "Catalogue lists 1014 x 1500 pixels and design credit. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_pans_labyrinth_2006",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2006/pans_labyrinth_ver12.html",
    "edition": "Poster variant 12; catalogue added 2008",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 2115 x 3000 pixel artwork; first-release print provenance not established. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_spirited_away_2001",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2002/spirited_away.html",
    "edition": "2002 release poster; variant 1 of 9",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue dates entry July 26, 2002 and lists 1956 x 2900 pixels; film's Japanese release was 2001. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_get_out_2017",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2017/get_out.html",
    "edition": "2017 film promotional poster; variant 1 of 5, listed 2016",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1293 x 2048 pixels and entry dated October 5, 2016. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_social_network_2010",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2010/social_network.html",
    "edition": "2010 promotional poster; variant 1 of 2",
    "credit": "Kellerhouse, Inc.; photography Frank Ockenfels",
    "rights": "unverified",
    "evidence": "Catalogue lists 1905 x 3000 pixels and both design and photography credits. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_there_will_be_blood_2007",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2007/there_will_be_blood.html",
    "edition": "2007 promotional poster; variant 1 of 5",
    "credit": "Concept Arts",
    "rights": "unverified",
    "evidence": "Catalogue lists 1011 x 1500 pixels and design credit; entry dated September 7, 2007. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_oppenheimer_2023",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2023/oppenheimer.html",
    "edition": "Teaser variant 1 of 5; listed July 2022",
    "credit": "B O N D",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1895 x 3000 pixels; 2023 IMP teaser award. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_dune_part_two_2024",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2024/dune_part_two_ver14.html",
    "edition": "Variant 14 of 31; January 2024",
    "credit": "B O N D; photography Jason Bell",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2057 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_anora_2024",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2024/anora.html",
    "edition": "Variant 1 of 11; July 2024",
    "credit": "GrandSon",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2025 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_brutalist_2024",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2024/brutalist_ver3.html",
    "edition": "Variant 3 of 6; December 2024",
    "credit": "AllCity",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2025 x 3000 pixels; higher resolution than variant 1. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_dune_2021",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2021/dune.html",
    "edition": "Variant 1 of 23; July 2021",
    "credit": "Concept Arts; photography Jason Bell",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2024 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_poor_things_2023",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2023/poor_things.html",
    "edition": "Variant 1 of 3; May 2023",
    "credit": "Vasilis Marmatakis",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2100 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_everything_everywhere_all_at_once_2022",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2022/everything_everywhere_all_at_once_ver2.html",
    "edition": "Illustrated variant 2 of 8; February 2022",
    "credit": "AV Print; design and illustration James Jean",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2026 x 3000 pixels; 2022 IMP overall poster award. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_barbie_2023",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2023/barbie.html",
    "edition": "Variant 1 of 34; listed December 2022",
    "credit": "BLT Communications, LLC",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1382 x 2048 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_flow_2024",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/misc/2024/straume.html",
    "edition": "Variant 1 of 2; August 2024",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1944 x 2880 pixels. Also identified on the catalogue's 2024 animation poster award page. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_anatomy_of_a_fall_2023",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/france/2023/anatomie_dune_chute_ver3.html",
    "edition": "Variant 3 of 7; August 2023",
    "credit": "Bianca Moran Parkes",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2045 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_decision_to_leave_2022",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/south_korea/2022/decision_to_leave.html",
    "edition": "Variant 1 of 5; April 2022",
    "credit": "Empire Design",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1047 x 1500 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_killers_of_the_flower_moon_2023",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2023/killers_of_the_flower_moon.html",
    "edition": "Variant 1 of 7; August 2023",
    "credit": "LA",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2000 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_boy_and_the_heron_2023",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/japan/2023/kimitachi_wa_do_ikiru_ka.html",
    "edition": "Variant 1 of 9; September 2023",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2120 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_furiosa_a_mad_max_saga_2024",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2024/furiosa.html",
    "edition": "Variant 1 of 17; listed December 2023",
    "credit": "B O N D; illustration Billelis",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2024 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_godzilla_minus_one_2023",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2023/winner_action.html",
    "edition": "2023 action poster award winner; variant number unconfirmed",
    "credit": "B O N D",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2025 x 3000 pixels. Award page specifically identifies this film's winning poster. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_flee_2021",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2021/flee.html",
    "edition": "Variant 1 of 3; July 2021",
    "credit": "Yellow1",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1433 x 2048 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_guillermo_del_toros_pinocchio_2022",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2022/guillermo_del_toros_pinocchio.html",
    "edition": "Variant 1 of 3; July 2022",
    "credit": "AV Print",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1500 x 2223 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_all_quiet_on_the_western_front_2022",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2022/all_quiet_on_the_western_front.html",
    "edition": "Promotional poster; September 2022",
    "credit": "Empire Design",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1000 x 1500 pixels. 2022 adaptation, not the 1930 or 1979 film. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_substance_2024",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2024/substance.html",
    "edition": "Variant 1 of 6; July 2024",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1382 x 2048 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_aftersun_2022",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2022/aftersun.html",
    "edition": "Variant 1 of 2; September 2022",
    "credit": "P+A",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2025 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_avatar_the_way_of_water_2022",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2022/avatar_the_way_of_water.html",
    "edition": "Variant 1 of 26; May 2022",
    "credit": "LA",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1688 x 2500 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_top_gun_maverick_2022",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2022/top_gun_maverick.html",
    "edition": "Variant 1 of 21; listed July 2019",
    "credit": "Concept Arts",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2037 x 3000 pixels. Early promotional artwork preceding the film's 2022 release. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_spider_man_across_the_spider_verse_2023",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2023/spiderman_across_the_spiderverse.html",
    "edition": "Variant 1 of 38; listed December 2022",
    "credit": "BLT Communications, LLC",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2085 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_zodiac_2007",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2007/zodiac_ver2.html",
    "edition": "Variant 2 of 3; April 2007",
    "credit": "BLT Communications, LLC",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2089 x 3000 pixels. Fincher's 2007 film, not the 2006 film The Zodiac. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_gravity_2013",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2013/gravity.html",
    "edition": "Variant 1 of 8; May 2013",
    "credit": "The Refinery",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2032 x 3000 pixels. Portrait variant, unlike landscape variants 2–6. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_roma_2018",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/mexico/2018/roma_ver2.html",
    "edition": "Variant 2 of 3; October 2018",
    "credit": "Concept Arts",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1500 x 2222 pixels. Replaces 778 x 1080 portrait variant 1. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_avatar_2009",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2009/avatar.html",
    "edition": "Variant 1 of 11; August 2009",
    "credit": "BLT Communications, LLC",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2031 x 3000 pixels. Original film, not 2022 sequel or rerelease. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_brokeback_mountain_2005",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2005/brokeback_mountain.html",
    "edition": "Variant 1 of 4; September 2005",
    "credit": "BLT Communications, LLC",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2000 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_revenant_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2015/revenant.html",
    "edition": "Variant 1 of 8; October 2015",
    "credit": "Kellerhouse, Inc.; photography Jason Bell",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1320 x 2048 pixels. Iñárritu's film, not the unrelated 2012 film. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_dunkirk_2017",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2017/dunkirk.html",
    "edition": "Variant 1 of 12; listed December 2016",
    "credit": "Concept Arts",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2024 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_1917_2019",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2019/nineteen_seventeen.html",
    "edition": "Variant 1 of 6; August 2019",
    "credit": "Concept Arts",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 800 x 1267 pixels. Catalogue reports a modest resolution; higher quality source still needed. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_nope_2022",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2022/nope_ver2.html",
    "edition": "Variant 2 of 16; March 2022",
    "credit": "LA; photography Kwaku Alston",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1895 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_nomadland_2020",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2021/nomadland.html",
    "edition": "Variant 1 of 9; listed August 2020",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1342 x 2000 pixels. Catalogue uses 2021 release year; retain canonical 2020 film ID. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_cold_war_2018",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/poland/2018/zimna_wojna_ver2.html",
    "edition": "Variant 2 of 2; November 2018",
    "credit": "Time Tomorrow",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1000 x 1450 pixels. Portrait design selected over landscape variant 1. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_son_of_saul_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/hungary/2015/saul_fia.html",
    "edition": "Variant 1 of 4; October 2015",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1125 x 1500 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_new_world_2005",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2005/new_world_ver2.html",
    "edition": "Variant 2 of 10; October 2005",
    "credit": "The Ant Farm",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1013 x 1500 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_crouching_tiger_hidden_dragon_2000",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2000/crouching_tiger_hidden_dragon_ver1.html",
    "edition": "Variant 1 of 5; catalogue entry January 2010",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2018 x 3000 pixels. Original print date not independently established. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_28_days_later_2002",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2003/twenty_eight_days_later.html",
    "edition": "Variant 1 of 3; listed February 2003",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1961 x 2912 pixels. Catalogue uses 2003 release year; retain canonical 2002 film ID. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_slumdog_millionaire_2008",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2008/slumdog_millionaire.html",
    "edition": "Variant 1 of 9; October 2008",
    "credit": "InSync Plus",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1404 x 2048 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_blair_witch_project_1999",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1999/blair_witch_project_ver1.html",
    "edition": "Variant 1 of 3; catalogue entry October 2005",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1996 x 2967 pixels. Original print date not independently established. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_goodfellas_1990",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1990/goodfellas.html",
    "edition": "Variant 1 of 3; catalogue entry March 2011",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1610 x 2404 pixels. Portrait design selected over landscape variants 2 and 3. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_city_of_god_2002",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2003/city_of_god.html",
    "edition": "Variant 1 of 8; catalogue added January 2003",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2001 x 2970 pixels. Catalogue uses 2003 release; canonical Brazilian film year 2002. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_amelie_2001",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2001/amelie_ver1.html",
    "edition": "Variant 1 of 4; catalogue added November 2005",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1944 x 2895 pixels. Original print date not independently established. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_lost_in_translation_2003",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2003/lost_in_translation_ver2.html",
    "edition": "Variant 2 of 5; August 2003",
    "credit": "Crew Creative Advertising",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2037 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_lives_of_others_2006",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2007/lives_of_others.html",
    "edition": "Variant 1 of 5; listed November 2006",
    "credit": "Cardinal Communications USA",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 968 x 1452 pixels. Catalogue uses 2007 release; canonical German film year 2006. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_princess_mononoke_1997",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/japan/1997/mononokehime.html",
    "edition": "Variant 1 of 4; catalogue added August 2023",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1997 x 2975 pixels. Original print date not independently established. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_toy_story_1995",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1995/toy_story_ver2.html",
    "edition": "Variant 2 of 9; catalogue added June 2002",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2004 x 2969 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_titanic_1997",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1997/titanic_ver2.html",
    "edition": "Variant 2 of 10; catalogue added June 2008",
    "credit": "BLT Communications, LLC",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2015 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_aliens_1986",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1986/aliens_ver1.html",
    "edition": "Variant 1 of 4; catalogue added May 2008",
    "credit": "Illustration: Terry Lamb",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1921 x 2914 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_raiders_of_the_lost_ark_1981",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1981/raiders_of_the_lost_ark_ver2.html",
    "edition": "Variant 2 of 9; catalogue added November 2005",
    "credit": "Illustration: Richard Amsel",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1946 x 2961 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_robocop_1987",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1987/robocop.html",
    "edition": "Variant 1 of 3; catalogue added February 2007",
    "credit": "B.D. Fox & Friends Advertising; illustration Mike Bryan",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1969 x 2971 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_holy_motors_2012",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/misc/2012/holy_motors_ver2.html",
    "edition": "Variant 2 of 6; catalogue July 2012",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 2070 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_cache_2005",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2005/cache_ver3.html",
    "edition": "Variant 3 of 4; catalogue May 2008",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1061 x 1500 pixels and identifies Michael Haneke's film. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_russian_ark_2002",
    "provider": "filmportal.de / Deutsches Filminstitut",
    "url": "https://www.filmportal.de/en/node/4039/material/763031",
    "edition": "German film poster for 2001/02 production",
    "credit": "DIF (source); designer not identified",
    "rights": "restricted",
    "evidence": "Archive explicitly marks the poster Urheberrechtsschutz. Pixel dimensions not documented. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_uncle_boonmee_2010",
    "provider": "Strand Releasing",
    "url": "https://strandreleasing.com/films/uncle-boonmee-can-recall-past-lives/",
    "edition": "Distributor poster download; edition unverified",
    "credit": "Strand Releasing (provider)",
    "rights": "unverified",
    "evidence": "Official distributor lists Download Poster separately from press notes and photographs; dimensions not documented. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_pina_2011",
    "provider": "CineImage",
    "url": "https://cineimage.ch/film/pina/?lan=en",
    "edition": "OV artwork, archive upload dated October 2016",
    "credit": "CineImage (provider); designer not identified",
    "rights": "unverified",
    "evidence": "Artwork file 3970_21_0x29_7cm_300dpi.jpg is listed at 2120 x 3000 pixels; separate French artwork is 2208 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_i_am_not_your_negro_2016",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2017/i_am_not_your_negro.html",
    "edition": "Variant 1 of 5; listed November 2016",
    "credit": "GRAVILLIS",
    "rights": "unverified",
    "evidence": "Catalogue lists 1425 x 2111 pixels; catalogue release year 2017, canonical film year 2016. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_atlantics_2019",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/france/2019/atlantique.html",
    "edition": "2019 catalogue poster; October 2019",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1500 x 2222 pixels and alternate title Atlantique. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_collateral_2004",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2004/collateral.html",
    "edition": "Variant 1 of 4; May 2004",
    "credit": "The Cimarron Group",
    "rights": "unverified",
    "evidence": "Catalogue lists 1382 x 2048 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_apocalypto_2006",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2006/apocalypto.html",
    "edition": "Variant 1 of 2; May 2006",
    "credit": "BLT Communications, LLC",
    "rights": "unverified",
    "evidence": "Catalogue lists 1012 x 1500 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_atanarjuat_the_fast_runner_2001",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2002/atanarjuat_the_fast_runner.html",
    "edition": "Variant 1 of 3; catalogue January 2003",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue identifies Zacharias Kunuk's film and uses 2002 release year. Canonical film year is 2001; pixel dimensions not documented. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_boyz_n_the_hood_1991",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1991/boyz_n_the_hood.html",
    "edition": "1991 film poster; catalogue added September 2006",
    "credit": "Dan Chapman",
    "rights": "unverified",
    "evidence": "Catalogue lists 1013 x 1500 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_boys_dont_cry_1999",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1999/boys_dont_cry_ver1.html",
    "edition": "1999 film poster; catalogue added December 2005",
    "credit": "The Cimarron Group",
    "rights": "unverified",
    "evidence": "Catalogue confirms designer and Kimberly Peirce's film; dimensions not supplied in retrieved record. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_eves_bayou_1997",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1997/eves_bayou_ver1.html",
    "edition": "Variant 1 of 2; catalogue added September 2008",
    "credit": "Intralink Film Graphic Design",
    "rights": "unverified",
    "evidence": "Catalogue confirms designer and Kasi Lemmons's 1997 film; dimensions not supplied. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_ringu_1998",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/japan/1998/ringu.html",
    "edition": "Variant 1 of 4; catalogue added March 2022",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Japanese film catalogue identifies 1998 Ringu; dimensions not supplied; not the 2002 remake. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_bandit_queen_1994",
    "provider": "Tuli Research Centre for India Studies",
    "url": "https://www.tuliresearchcentre.org/generic/seema-biswas/research-centre/all/bandit-queen-1994-cinema-poster-580",
    "edition": "1994 Indian full-sheet poster; archive object 00767961",
    "credit": "S. S. Bedi (producer); designer not identified",
    "rights": "restricted",
    "evidence": "Archive explicitly identifies copyright as held by producer; full-sheet poster distinguished from lobby cards. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_my_beautiful_laundrette_1985",
    "provider": "Posteritati",
    "url": "https://posteritati.com/poster/39594/my-beautiful-laundrette-1985-japanese-due-fogli-poster",
    "edition": "1985 Italian Due Foglio; item 39594",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue title and country metadata identify Italian 39 x 55 inch poster despite Japanese wording in URL slug; no pixel dimensions supplied. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_shes_gotta_have_it_1986",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1986/shes_gotta_have_it.html",
    "edition": "1986 film poster; catalogue added December 2005",
    "credit": "Concept Arts",
    "rights": "unverified",
    "evidence": "Catalogue lists 1968 x 2972 pixels; not 2017 television adaptation. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_salaam_bombay_1988",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1988/salaam_bombay.html",
    "edition": "Variant 1 of 2; catalogue added March 2003",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue identifies Mira Nair's 1988 film; dimensions not supplied. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_missing_1982",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1982/missing_ver2.html",
    "edition": "Variant 2 of 2; catalogue added November 2005",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1980 x 3000 pixels; identifies Costa-Gavras film. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_official_story_1985",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1985/official_story_ver3.html",
    "edition": "Variant 3 of 3; catalogue added August 2017",
    "credit": "The Boland Design Company",
    "rights": "unverified",
    "evidence": "Catalogue lists 1980 x 2880 pixels; confirms Luis Puenzo's film. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_a_better_tomorrow_1986",
    "provider": "Korean Film Archive / Google Arts & Culture",
    "url": "https://artsandculture.google.com/asset/a-better-tomorrow-poster/ZQEWCod6oaUU_A",
    "edition": "1986 Korean poster",
    "credit": "Korean Film Archive (collection); designer not identified",
    "rights": "unverified",
    "evidence": "Museum metadata identifies John Woo film and paper poster measuring 49 x 72 cm; digital pixel dimensions not supplied. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_star_wars_episode_ii_attack_of_the_clones_2002",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2002/star_wars_episode_two_attack_of_the_clones_ver1.html",
    "edition": "Variant 1 of 3; catalogue added June 2003",
    "credit": "New Wave Creative",
    "rights": "unverified",
    "evidence": "Catalogue lists 1959 x 2906 pixels; distinct from 1977 Star Wars. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_mephisto_1981",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1982/mephisto.html",
    "edition": "Catalogue release 1982; added September 2003",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue identifies Istvan Szabo's film and 994 x 1500 pixels. Retain canonical 1981 film identity. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_yellow_earth_1984",
    "provider": "Posteritati",
    "url": "https://posteritati.com/poster/39379/yellow-earth-original-1986-polish-b1-movie-poster",
    "edition": "1986 Polish B1; item 39379",
    "credit": "Wiesław Wałkuski",
    "rights": "unverified",
    "evidence": "Dealer identifies original Polish poster, approximately 27 x 39 inches, for the 1984 film. Digital dimensions unknown. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_yeelen_1987",
    "provider": "Belgian Movie Poster Store",
    "url": "https://www.belgianmovieposter.com/drama/14972-yeelen.html",
    "edition": "Belgian portrait poster; 1980–1989, exact print date unknown; reference Zak 370",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Dealer identifies original Belgian poster, 34 x 50 cm, for Souleymane Cisse's film. Digital dimensions unknown. Previous British landscape quad source retained here: https://posteritati.com/poster/61069/yeelen-original-1987-british-quad-movie-poster. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_fire_1996",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1996/fire.html",
    "edition": "Variant 1 of 2; catalogue added February 2012",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1976 x 3000 pixels. Variant 2 has separate design credit and must not be conflated. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_sankofa_1993",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1993/sankofa.html",
    "edition": "Catalogue poster; added November 2023",
    "credit": "Eileen Steinbach",
    "rights": "unverified",
    "evidence": "Catalogue identifies designer and 1011 x 1500 pixels. Original print date unverified. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_shiri_1999",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2002/shiri_ver2.html",
    "edition": "Variant 2 of 2; catalogue release 2002, added June 2006",
    "credit": "cold open",
    "rights": "unverified",
    "evidence": "Catalogue identifies 809 x 1200 pixels and design credit. Retain canonical 1999 Korean film year. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_idiots_1998",
    "provider": "Posteritati",
    "url": "https://posteritati.com/poster/14140/the-idiots-original-1999-polish-b1-movie-poster",
    "edition": "1999 Polish B1; item 14140",
    "credit": "Wiesław Wałkuski",
    "rights": "unverified",
    "evidence": "Dealer identifies artist and original Polish poster, approximately 27 x 38 inches, for Lars von Trier's 1998 film. Digital dimensions unknown. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_hyenas_1992",
    "provider": "Kino Lorber",
    "url": "https://kinolorber.com/film/hyenas_1",
    "edition": "Distributor press poster; exact edition unverified",
    "credit": "Kino Lorber (provider)",
    "rights": "unverified",
    "evidence": "Official theatrical distributor explicitly lists Hi-Res Poster in Press & Promotion for the 1992 film and its 2018 restoration. Pixel dimensions not supplied; not a general reuse licence. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_taxi_driver_1976",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1976/taxi_driver_ver1.html",
    "edition": "Variant 1 of 6; original print date not independently established",
    "credit": "Illustration: Guy Peellaert",
    "rights": "unverified",
    "evidence": "1950 x 2952 pixels. Commons logo and promotional photograph are not equivalent poster assets. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_one_flew_over_the_cuckoo_s_nest_1975",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1975/one_flew_over_the_cuckoos_nest_ver12.html",
    "edition": "Variant 12 of 13; catalogue added November 2024",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "1962 x 2979 pixels. No designer attribution borrowed from variant 1. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_shining_1980",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1980/shining_ver1.html",
    "edition": "Variant 1 of 4; catalogue added October 2007",
    "credit": "Illustration: Saul Bass",
    "rights": "unverified",
    "evidence": "1931 x 2913 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_dog_day_afternoon_1975",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1975/dog_day_afternoon_ver2.html",
    "edition": "Variant 2 of 3; catalogue added April 2011",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "1960 x 2942 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_a_clockwork_orange_1971",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1971/clockwork_orange.html",
    "edition": "Variant 1 of 3; catalogue added October 2005",
    "credit": "Design: Bill Gold; illustration: Philip Castle",
    "rights": "unverified",
    "evidence": "1621 x 2457 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_mean_streets_1973",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1973/mean_streets.html",
    "edition": "Catalogue added June 2004",
    "credit": "Tony Seiniger",
    "rights": "unverified",
    "evidence": "1927 x 2911 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_brazil_1985",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1985/brazil.html",
    "edition": "Variant 1 of 3; catalogue added March 2011",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "1917 x 2916 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_fargo_1996",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1996/fargo.html",
    "edition": "Variant 1 of 2; catalogue added March 2003",
    "credit": "Armageddon Design + Advertising",
    "rights": "unverified",
    "evidence": "2002 x 2960 pixels; portrait rather than landscape variant 2. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_big_lebowski_1998",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1998/big_lebowski_ver2.html",
    "edition": "Variant 2 of 5; catalogue added September 2002",
    "credit": "Design: Cassie Anderson; photography: Nels Israelson",
    "rights": "unverified",
    "evidence": "1992 x 2938 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_manhattan_1979",
    "provider": "Posteritati",
    "url": "https://posteritati.com/poster/18126/manhattan-original-1979-us-one-sheet-movie-poster",
    "edition": "1979 US one-sheet, style B; item 18126",
    "credit": "Joe Caroff, Burt Kleeger, Brian Hamill (catalogue credits)",
    "rights": "unverified",
    "evidence": "Physical dimensions 27 x 41 inches; digital pixel dimensions not supplied. Dealer identifies original poster. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_no_country_for_old_men_2007",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2007/no_country_for_old_men.html",
    "edition": "Variant 1 of 7; July 2007",
    "credit": "BLT Communications, LLC",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 986 x 1452 pixels. Higher-resolution source needed. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_truman_show_1998",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1998/truman_show_ver1.html",
    "edition": "Variant 1 of 3; catalogue added November 2005",
    "credit": "Faction Creative",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1994 x 2955 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_trainspotting_1996",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1996/trainspotting_ver3.html",
    "edition": "Variant 3 of 10; catalogue added May 2002",
    "credit": "Tarhan Creative",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2025 x 3000 pixels. Portrait rather than landscape variant 2. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_her_2013",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2013/her.html",
    "edition": "Variant 1 of 6; August 2013",
    "credit": "aSquared Design Group",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1384 x 2048 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_ex_machina_2014",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2015/ex_machina.html",
    "edition": "Variant 1 of 8; listed October 2014",
    "credit": "Empire Design",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2025 x 3000 pixels. Catalogue release year 2015; preserve Atlas film identity 2014. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_moonrise_kingdom_2012",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2012/moonrise_kingdom.html",
    "edition": "Variant 1 of 2; March 2012",
    "credit": "P+A / Mojo; illustration Michael Gaskell",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2026 x 2987 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_pianist_2002",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2002/pianist.html",
    "edition": "Variant 1 of 5; catalogue added September 2003",
    "credit": "BLT Communications, LLC; photography Guy Ferrandis",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 787 x 1087 pixels. Higher-resolution source needed. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_before_sunrise_1995",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1995/before_sunrise.html",
    "edition": "Variant 1 of 2; catalogue added September 2003",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2016 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_before_sunset_2004",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2004/before_sunset.html",
    "edition": "Catalogue poster; April 2004",
    "credit": "Crew Creative Advertising",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1959 x 2896 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_florida_project_2017",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2017/florida_project.html",
    "edition": "Variant 1 of 3; August 2017",
    "credit": "InSync Plus",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2025 x 3000 pixels. Portrait rather than landscape variant 2. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_lobster_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/misc/2015/lobster.html",
    "edition": "Variant 1 of 5; May 2015",
    "credit": "Vasilis Marmatakis",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2118 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_paterson_2016",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2016/paterson_ver2.html",
    "edition": "Variant 2 of 4; October 2016",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2121 x 3000 pixels. Credit from other variants not transferred. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_favourite_2018",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2018/favourite.html",
    "edition": "Variant 1 of 3; August 2018",
    "credit": "Vasilis Marmatakis",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2071 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_shoplifters_2018",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/japan/2018/manbiki_kazoku.html",
    "edition": "Variant 1 of 5; July 2018",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1600 x 2173 pixels. Hirokazu Kore-eda film, not Shoplifters of the World. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_another_round_2020",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/denmark/2020/druk_ver4.html",
    "edition": "Variant 4 of 6; November 2020",
    "credit": "Troïka",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 2250 x 3000 pixels. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_hunt_2012",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/denmark/2012/jagten.html",
    "edition": "Catalogue poster; April 2013",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue metadata: 1379 x 2048 pixels. Thomas Vinterberg film, not the 2020 film or television series. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_machinist_2004",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2004/machinist_ver2.html",
    "edition": "Variant 2 of 5; catalogue added January 2006",
    "credit": "Art Machine",
    "rights": "unverified",
    "evidence": "Catalogue lists 1013 x 1500 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_a_prophet_2009",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/france/2009/un_prophete.html",
    "edition": "Variant 1 of 6; September 2009",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1158 x 1500 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_district_9_2009",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2009/district_nine.html",
    "edition": "Variant 1 of 20; listed July 2008",
    "credit": "Ignition; LA",
    "rights": "unverified",
    "evidence": "Catalogue lists 1000 x 1500 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_moon_2009",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2009/moon.html",
    "edition": "Variant 1 of 5; listed November 2008",
    "credit": "AllCity",
    "rights": "unverified",
    "evidence": "Catalogue lists 1350 x 2000 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_waltz_with_bashir_2008",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/misc/2008/waltz_with_bashir.html",
    "edition": "Variant 1 of 2; November 2008",
    "credit": "AllCity",
    "rights": "unverified",
    "evidence": "Catalogue lists 1031 x 1500 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_into_the_wild_2007",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2007/into_the_wild.html",
    "edition": "Catalogue poster; July 2007",
    "credit": "InSync Plus",
    "rights": "unverified",
    "evidence": "Catalogue lists 1017 x 1500 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_winter_s_bone_2010",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2010/winters_bone.html",
    "edition": "Variant 1 of 9; April 2010",
    "credit": "Proof",
    "rights": "unverified",
    "evidence": "Catalogue identifies the poster variant and designer; pixel dimensions not supplied in retrieved result. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_midnight_in_paris_2011",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2011/midnight_in_paris.html",
    "edition": "Variant 1 of 4; September 2011",
    "credit": "Cardinal Communications USA",
    "rights": "unverified",
    "evidence": "Catalogue lists 1741 x 2500 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_forrest_gump_1994",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1994/forrest_gump.html",
    "edition": "Catalogue poster; added May 2008",
    "credit": "InSync Plus",
    "rights": "unverified",
    "evidence": "Catalogue lists 1125 x 1500 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_groundhog_day_1993",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1993/groundhog_day.html",
    "edition": "Variant 1 of 3; added May 2008",
    "credit": "InSync Plus",
    "rights": "unverified",
    "evidence": "Catalogue lists 1700 x 2530 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_requiem_for_a_dream_2000",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2000/requiem_for_a_dream.html",
    "edition": "Variant 1 of 3; added August 2002",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 960 x 1405 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_being_john_malkovich_1999",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1999/being_john_malkovich_ver1.html",
    "edition": "Variant 1 of 5; added February 2009",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1067 x 1500 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_boyhood_2014",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2014/boyhood.html",
    "edition": "Variant 1 of 2; April 2014",
    "credit": "BLT Communications, LLC",
    "rights": "unverified",
    "evidence": "Catalogue lists 2077 x 3000 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_mad_max_fury_road_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/australia/2015/mad_max_fury_road.html",
    "edition": "Variant 1 of 17; listed July 2014",
    "credit": "Art Machine",
    "rights": "unverified",
    "evidence": "Catalogue lists 1382 x 2048 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_anomalisa_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2015/anomalisa.html",
    "edition": "Variant 1 of 4; October 2015",
    "credit": "BLT Communications, LLC",
    "rights": "unverified",
    "evidence": "Catalogue identifies the poster variant and designer; pixel dimensions not supplied in retrieved result. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_lighthouse_2019",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2019/lighthouse.html",
    "edition": "Variant 1 of 4; July 2019",
    "credit": "P+A",
    "rights": "unverified",
    "evidence": "Catalogue lists 2025 x 3000 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_3_iron_2004",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2005/three_iron_ver4.html",
    "edition": "Variant 4 of 4; April 2008",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1064 x 1500 pixels; dimensions not independently measured. Catalogue lists 2005; director Kim Ki-duk matches canonical 2004 film. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_true_romance_1993",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1993/true_romance_ver1.html",
    "edition": "Variant 1 of 2; April 2008",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Pixel dimensions not supplied in retrieved result. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_beasts_of_the_southern_wild_2012",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2012/beasts_of_the_southern_wild.html",
    "edition": "Variant 1 of 5; April 2012",
    "credit": "Palaceworks",
    "rights": "unverified",
    "evidence": "Catalogue lists 1012 x 1500 / 2000 x 2964 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_leaving_las_vegas_1995",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1995/leaving_las_vegas_ver3.html",
    "edition": "Variant 3 of 6; June 2002",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1054 x 1500 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_gran_torino_2008",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2008/gran_torino.html",
    "edition": "Variant 1 of 3; November 2008",
    "credit": "The Cimarron Group",
    "rights": "unverified",
    "evidence": "Catalogue lists 1015 x 1500 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_bothersome_man_2006",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/norway/2006/bothersome_man.html",
    "edition": "Norwegian film catalogue; October 2006",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 902 x 1304 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_buffalo_66_1998",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1998/buffalo_sixty_six_ver1.html",
    "edition": "Variant 1 of 4; April 2002",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Pixel dimensions not supplied in retrieved result. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_dogville_2003",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2004/dogville.html",
    "edition": "Variant 1 of 4; October 2006",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 992 x 1417 pixels; dimensions not independently measured. Catalogue lists 2004; director Lars von Trier matches canonical 2003 film. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_down_by_law_1986",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1986/down_by_law.html",
    "edition": "Variant 1 of 2; June 2008",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Pixel dimensions not supplied in retrieved result. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_american_splendor_2003",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2003/american_splendor.html",
    "edition": "Variant 1 of 3; June 2003",
    "credit": "Crew Creative Advertising",
    "rights": "unverified",
    "evidence": "Pixel dimensions not supplied in retrieved result. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_mystery_train_1989",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1989/mystery_train_ver1.html",
    "edition": "Variant 1 of 2; November 2002",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 989 x 1500 / 1918 x 2909 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_dheepan_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/france/2015/dheepan.html",
    "edition": "Variant 1 of 5; July 2015",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Pixel dimensions not supplied in retrieved result. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_crash_2004",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2005/crash_ver2.html",
    "edition": "Variant 2 of 8; March 2005",
    "credit": "Art Machine",
    "rights": "unverified",
    "evidence": "Catalogue lists 1013 x 1500 / 1418 x 2100 pixels; dimensions not independently measured. Catalogue lists 2005; director Paul Haggis matches canonical 2004 film, not the 1996 film. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_stranger_than_paradise_1984",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1984/stranger_than_paradise.html",
    "edition": "Variant 1 of 2; June 2003",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Pixel dimensions not supplied in retrieved result. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_man_who_wasn_t_there_2001",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2001/man_who_wasnt_there.html",
    "edition": "Variant 1 of 5; January 2002",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Pixel dimensions not supplied in retrieved result. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_searching_for_sugar_man_2012",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/misc/2012/searching_for_sugar_man.html",
    "edition": "Variant 1 of 4; June 2012",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1014 x 1500 / 1385 x 2048 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_smoke_1995",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1995/smoke.html",
    "edition": "Variant 1 of 3; added June 2002",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Pixel dimensions not supplied in retrieved result. Wayne Wang / Paul Auster. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_celebration_1998",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1998/celebration.html",
    "edition": "Catalogue poster; added December 2008",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Pixel dimensions not supplied in retrieved result. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_return_2003",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2003/return_ver1.html",
    "edition": "Catalogue poster; added December 2003",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1000 x 1429 pixels; dimensions not independently measured. Andrey Zvyagintsev. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_straight_story_1999",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1999/straight_story_ver4.html",
    "edition": "Variant 4 of 4; added September 2002",
    "credit": "Le Cercle Noir",
    "rights": "unverified",
    "evidence": "Pixel dimensions not supplied in retrieved result. David Lynch. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_troll_hunter_2010",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/norway/2010/trolljegeren.html",
    "edition": "Variant 1 of 2; added February 2011",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1012 x 1500 / 1382 x 2048 pixels; dimensions not independently measured. Also titled Trolljegeren. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_hugo_2011",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2011/hugo_ver4.html",
    "edition": "Variant 4 of 10; added November 2011",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1125 x 1500 / 2250 x 3000 pixels; dimensions not independently measured. Martin Scorsese. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_motorcycle_diaries_2004",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2004/motorcycle_diaries.html",
    "edition": "Variant 1 of 6; added November 2005",
    "credit": "BLT Communications, LLC",
    "rights": "unverified",
    "evidence": "Catalogue lists 992 x 1500 / 1355 x 2048 pixels; dimensions not independently measured. Walter Salles. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_clockers_1995",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1995/clockers.html",
    "edition": "Variant 1 of 2; added February 2010",
    "credit": "11:24 Design Advertising",
    "rights": "unverified",
    "evidence": "Catalogue lists 1006 x 1500 / 1931 x 2878 pixels; dimensions not independently measured. Spike Lee. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_rumble_fish_1983",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1983/rumble_fish.html",
    "edition": "Variant 1 of 2",
    "credit": "John Solie (illustration)",
    "rights": "unverified",
    "evidence": "Catalogue lists 980 x 1500 / 1941 x 2970 pixels; dimensions not independently measured. Francis Ford Coppola. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_in_the_house_2012",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/france/2012/dans_la_maison_ver4.html",
    "edition": "Variant 4 of 5; added March 2013",
    "credit": "Blood & Chocolate",
    "rights": "unverified",
    "evidence": "Catalogue lists 1012 x 1500 / 1382 x 2048 pixels; dimensions not independently measured. François Ozon; Dans la maison. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_alamar_2009",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/mexico/2009/alamar_ver3.html",
    "edition": "Variant 3 of 3; added May 2011",
    "credit": "Showbeast",
    "rights": "unverified",
    "evidence": "Catalogue lists 1051 x 1500 / 1401 x 2000 pixels; dimensions not independently measured. Also titled To the Sea. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_impossible_2012",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2012/impossible_ver4.html",
    "edition": "Variant 4 of 13; added August 2012",
    "credit": "Villuti Creative Studio; Jose Haro (photography)",
    "rights": "unverified",
    "evidence": "Catalogue lists 1061 x 1500 / 2121 x 3000 pixels; dimensions not independently measured. Juan Antonio Bayona. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_rush_2013",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2013/rush_ver6.html",
    "edition": "Variant 6 of 14; added July 2013",
    "credit": "Creative Partnership",
    "rights": "unverified",
    "evidence": "Catalogue lists 1013 x 1500 / 2025 x 3000 pixels; dimensions not independently measured. Ron Howard. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_blue_jasmine_2013",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2013/blue_jasmine.html",
    "edition": "Variant 1 of 2; added May 2013",
    "credit": "Cardinal Communications USA",
    "rights": "unverified",
    "evidence": "Catalogue lists 1013 x 1500 / 2025 x 3000 pixels; dimensions not independently measured. Woody Allen. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_walle_2008",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2008/wall_e_ver10.html",
    "edition": "Variant 10 of 18; added June 2008",
    "credit": "The Arterie",
    "rights": "unverified",
    "evidence": "Catalogue lists 820 x 1200 pixels; dimensions not independently measured. Andrew Stanton. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_land_of_mine_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/misc/2015/under_sandet.html",
    "edition": "Variant 1 of 5; added October 2015",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1013 x 1500 / 2025 x 3000 pixels; dimensions not independently measured. Also titled Under sandet. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_45_years_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/uk/2015/fourfive_years.html",
    "edition": "Variant 1 of 5; added June 2015",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1024 x 1450 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_nightcrawler_2014",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2014/nightcrawler.html",
    "edition": "1 of 5; July 2014",
    "credit": "BLT Communications, LLC",
    "rights": "unverified",
    "evidence": "Catalogue lists 962 x 1500 / 1923 x 3000 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_nebraska_2013",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2013/nebraska.html",
    "edition": "1 of 4; September 2013",
    "credit": "BLT Communications, LLC",
    "rights": "unverified",
    "evidence": "Catalogue lists 961 x 1500 / 1923 x 3000 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_detachment_2011",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2012/detachment_ver4.html",
    "edition": "4 of 5; March 2012",
    "credit": "Showbeast",
    "rights": "unverified",
    "evidence": "Catalogue lists 1048 x 1500 / 2096 x 3000 pixels; dimensions not independently measured. Catalogue lists 2012; Tony Kaye film matches canonical 2011 title. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_it_follows_2014",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2015/it_follows.html",
    "edition": "1 of 12; July 2014",
    "credit": "Andrew Bannister",
    "rights": "unverified",
    "evidence": "Catalogue lists 1013 x 1500 pixels; dimensions not independently measured. Catalogue lists 2015; David Robert Mitchell film matches canonical 2014 title. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_birdman_or_the_unexpected_virtue_of_ignorance_2014",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2014/birdman.html",
    "edition": "1 of 26; June 2014",
    "credit": "BLT Communications, LLC (design and illustration)",
    "rights": "unverified",
    "evidence": "Catalogue lists 959 x 1500 / 1278 x 2000 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_inside_out_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2015/inside_out.html",
    "edition": "1 of 27; October 2014",
    "credit": "BLT Communications, LLC",
    "rights": "unverified",
    "evidence": "Catalogue lists 1013 x 1500 / 2025 x 3000 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_game_1997",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1997/game.html",
    "edition": "Catalogue poster; May 2008",
    "credit": "Intralink Film Graphic Design",
    "rights": "unverified",
    "evidence": "Catalogue lists 1000 x 1347 pixels; dimensions not independently measured. David Fincher film. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_mommy_2014",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/misc/2014/mommy.html",
    "edition": "1 of 2; May 2014",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1125 x 1500 pixels; dimensions not independently measured. Xavier Dolan film. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_leviathan_2014",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/russia/2014/leviafan.html",
    "edition": "1 of 6; August 2014",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1125 x 1500 pixels; dimensions not independently measured. Andrey Zvyagintsev; Leviafan, not the 2013 documentary. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_hateful_eight_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2015/hateful_eight_ver2.html",
    "edition": "2 of 15; July 2015",
    "credit": "BLT Communications, LLC",
    "rights": "unverified",
    "evidence": "Catalogue lists 1013 x 1500 / 2025 x 3000 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_dogtooth_2009",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/greece/2009/dogtooth.html",
    "edition": "1 of 10; April 2010",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1125 x 1500 pixels; dimensions not independently measured. Also titled Kynodontas. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_amy_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/uk/2015/amy.html",
    "edition": "1 of 4; March 2015",
    "credit": "Territory Studio",
    "rights": "unverified",
    "evidence": "Catalogue lists 797 x 1181 pixels; dimensions not independently measured. Asif Kapadia documentary. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_nerve_2016",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2016/nerve_ver16.html",
    "edition": "16 of 18; July 2016",
    "credit": "LA",
    "rights": "unverified",
    "evidence": "Catalogue lists 1013 x 1500 / 2025 x 3000 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_cafe_society_2016",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2016/cafe_society.html",
    "edition": "1 of 4; April 2016",
    "credit": "Cardinal Communications USA",
    "rights": "unverified",
    "evidence": "Catalogue lists 1013 x 1500 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_i_daniel_blake_2016",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/uk/2016/i_daniel_blake_ver3.html",
    "edition": "3 of 3; December 2016",
    "credit": "P+A; Akiko Stehrenberger (illustration)",
    "rights": "unverified",
    "evidence": "Catalogue lists 1012 x 1500 / 1382 x 2048 pixels; dimensions not independently measured. Portrait variant. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_class_2008",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/france/2008/entre_les_murs.html",
    "edition": "1 of 2; July 2008",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1135 x 1500 pixels; dimensions not independently measured. Laurent Cantet; Entre les murs. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_victoria_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/germany/2015/victoria.html",
    "edition": "1 of 8; February 2015",
    "credit": "The Dream Factory; The Posterhouse",
    "rights": "unverified",
    "evidence": "Catalogue lists 1062 x 1500 / 2124 x 3000 pixels; dimensions not independently measured. German film. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_room_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/ireland/2015/room.html",
    "edition": "1 of 4; July 2015",
    "credit": "InSync Plus",
    "rights": "unverified",
    "evidence": "Catalogue lists 1013 x 1500 / 2025 x 3000 pixels; dimensions not independently measured. Lenny Abrahamson. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_manchester_by_the_sea_2016",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2016/manchester_by_the_sea.html",
    "edition": "1 of 4; September 2016",
    "credit": "InSync Plus",
    "rights": "unverified",
    "evidence": "Catalogue lists 1012 x 1500 / 1382 x 2048 pixels; dimensions not independently measured. Kenneth Lonergan. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_big_sick_2017",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2017/big_sick.html",
    "edition": "1 of 3; May 2017",
    "credit": "LA; Mark Seliger (photography)",
    "rights": "unverified",
    "evidence": "Catalogue lists 1012 x 1500 / 1382 x 2048 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_good_time_2017",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2017/good_time_ver2.html",
    "edition": "2 of 5; June 2017",
    "credit": "B O N D",
    "rights": "unverified",
    "evidence": "Catalogue lists 1012 x 1500 / 1382 x 2048 pixels; dimensions not independently measured. Ben and Joshua Safdie. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_clerks_1994",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1994/clerks.html",
    "edition": "1 of 4; June 2002",
    "credit": "Tarhan Creative",
    "rights": "unverified",
    "evidence": "Catalogue lists 1011 x 1500 / 1966 x 2916 pixels; dimensions not independently measured. Kevin Smith. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_a_monster_calls_2016",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2016/monster_calls.html",
    "edition": "1 of 4; June 2016",
    "credit": "P+A; Jose Haro (photography)",
    "rights": "unverified",
    "evidence": "Catalogue lists 1012 x 1500 / 1382 x 2048 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_square_2017",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/sweden/2017/square.html",
    "edition": "1 of 3; September 2017",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1038 x 1457 pixels; dimensions not independently measured. Swedish film. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_savages_2007",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2007/savages_ver2.html",
    "edition": "2 of 3; October 2007",
    "credit": "Chris Ware (illustration)",
    "rights": "unverified",
    "evidence": "Catalogue lists 1013 x 1500 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_eyes_wide_shut_1999",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1999/eyes_wide_shut.html",
    "edition": "1 of 2; October 2005",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1000 x 1500 / 1937 x 2905 pixels; dimensions not independently measured. Stanley Kubrick. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_call_me_by_your_name_2017",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2017/call_me_by_your_name.html",
    "edition": "Catalogue poster; July 2017",
    "credit": "Cardinal Communications USA",
    "rights": "unverified",
    "evidence": "Pixel dimensions not supplied in retrieved result. Luca Guadagnino. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_capernaum_2018",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/lebanon/2018/capharnaum.html",
    "edition": "1 of 5; November 2018",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1125 x 1500 / 2250 x 3000 pixels; dimensions not independently measured. Alternate title Capharnaüm. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_elephant_2003",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2003/elephant.html",
    "edition": "1 of 5; September 2003",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Pixel dimensions not supplied in retrieved result. Gus Van Sant. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_halloween_1978",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1978/halloween.html",
    "edition": "1 of 11; August 2010",
    "credit": "B.D. Fox & Friends Advertising; Bob Gleason (illustration)",
    "rights": "unverified",
    "evidence": "Catalogue lists 962 x 1500 pixels; dimensions not independently measured. John Carpenter original film. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_guilty_2018",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/denmark/2018/den_skyldige.html",
    "edition": "1 of 2; August 2018",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 793 x 1080 pixels; dimensions not independently measured. Danish original, Den skyldige. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_birds_of_passage_2018",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/colombia/2018/pajaros_de_verano.html",
    "edition": "1 of 7; May 2018",
    "credit": "Dan Petris",
    "rights": "unverified",
    "evidence": "Catalogue lists 1040 x 1500 / 1800 x 2597 pixels; dimensions not independently measured. Alternate title Pájaros de verano. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_tangerine_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2015/tangerine.html",
    "edition": "1 of 4; April 2015",
    "credit": "P+A",
    "rights": "unverified",
    "evidence": "Catalogue lists 1013 x 1500 / 1350 x 2000 pixels; dimensions not independently measured. Sean Baker; not Tangerines (2013). Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_killing_of_a_sacred_deer_2017",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2017/killing_of_a_sacred_deer_ver2.html",
    "edition": "2 of 2; October 2017",
    "credit": "Vasilis Marmatakis",
    "rights": "unverified",
    "evidence": "Catalogue lists 1012 x 1500 / 2025 x 3000 pixels; dimensions not independently measured. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_4_months_3_weeks_and_2_days_2007",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2007/four_months_three_weeks_and_two_days_ver2.html",
    "edition": "2 of 7; September 2007",
    "credit": "Le Cercle Noir",
    "rights": "unverified",
    "evidence": "Catalogue lists 1117 x 1500 / 1861 x 2500 pixels; dimensions not independently measured. Cristian Mungiu. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_once_upon_a_time_in_hollywood_2019",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2019/once_upon_a_time_in_hollywood.html",
    "edition": "1 of 31; March 2019",
    "credit": "WORKS ADV",
    "rights": "unverified",
    "evidence": "Catalogue lists 1012 x 1500 / 2024 x 3000 pixels; dimensions not independently measured. Quentin Tarantino. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_revanche_2008",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/austria/2008/revanche.html",
    "edition": "1 of 3; September 2008",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue lists 1060 x 1500 pixels; dimensions not independently measured. Austrian film. Catalogue addition date is not proof of original print date. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_a_pigeon_sat_on_a_branch_reflecting_on_existence_2014",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/misc/2014/en_duva_satt_pa_en_gren_och_funderade_pa_tillvaron.html",
    "edition": "Variant 1 of 4; January 2015",
    "credit": "Mert Güner",
    "rights": "unverified",
    "evidence": "1050 x 1500 / 2100 x 3000 pixels. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_tangerines_2013",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/misc/2013/mandariinid.html",
    "edition": "Variant 1 of 4",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "1013 x 1500 / 2026 x 3000 pixels. Mandariinid, not Tangerine (2015). Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_rams_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/iceland/2015/hrutar.html",
    "edition": "Variant 1 of 3",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "1050 x 1500 / 1985 x 2835 pixels. Hrútar. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_psychobitch_2019",
    "provider": "Festival Scope Pro",
    "url": "https://pro.festivalscope.com/film/psychobitch-1-1",
    "edition": "Festival catalogue poster",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Poster identified; Martin Lund, Norway, 2019; pixel dimensions not supplied. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_blindness_2008",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2008/blindness.html",
    "edition": "Variant 1 of 10",
    "credit": "Concept Arts",
    "rights": "unverified",
    "evidence": "1009 x 1500 pixels. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_house_that_jack_built_2018",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/denmark/2018/house_that_jack_built.html",
    "edition": "Variant 1 of 12",
    "credit": "The Einstein Couple",
    "rights": "unverified",
    "evidence": "1014 x 1500 / 1970 x 2914 pixels. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_don_t_look_up_2021",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2021/dont_look_up.html",
    "edition": "Variant 1 of 14",
    "credit": "BLT Communications, LLC",
    "rights": "unverified",
    "evidence": "Pixel dimensions not supplied. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_happy_as_lazzaro_2018",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/italy/2018/lazzaro_felice.html",
    "edition": "Variant 1 of 3",
    "credit": "Alter Adv",
    "rights": "unverified",
    "evidence": "1050 x 1500 / 1400 x 2000 pixels. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_taxi_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/iran/2015/taxi.html",
    "edition": "Variant 1 of 2; May 2015",
    "credit": "Le Cercle Noir",
    "rights": "unverified",
    "evidence": "1104 x 1500 / 1772 x 2407 pixels. Taxi Teheran, Jafar Panahi. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_on_body_and_soul_2017",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/hungary/2017/testrol_es_lelekrol_ver4.html",
    "edition": "Variant 4 of 4; February 2018",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "1013 x 1500 / 1500 x 2222 pixels. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_filmworker_2017",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2018/filmworker.html",
    "edition": "Catalogue poster; April 2018",
    "credit": "Adrian Curry",
    "rights": "unverified",
    "evidence": "1013 x 1500 / 1382 x 2047 pixels. Catalogue year 2018 differs from canonical festival year 2017. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_man_without_a_past_2002",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2002/man_without_a_past.html",
    "edition": "Catalogue poster; February 2006",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "834 x 1188 pixels; Aki Kaurismäki. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_road_warrior_1981",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1981/mad_max_two_the_road_warrior_ver4.html",
    "edition": "Variant 4 of 8; November 2005",
    "credit": "Rudy Obrero (illustration)",
    "rights": "unverified",
    "evidence": "989 x 1500 / 1944 x 2947 pixels; Mad Max 2, George Miller. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_mesrine_killer_instinct_2008",
    "provider": "Original Film Poster",
    "url": "https://www.originalposter.co.uk/products/mesrine-part-1-killer-instinct",
    "edition": "UK quad, part 1",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Seller describes original 30 x 40 inch landscape poster; pixel dimensions not supplied; distinct from part 2. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_mesrine_public_enemy_no_1_2008",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/france/2008/mesrine.html",
    "edition": "Variant 1 of 4; November 2008",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "1101 x 1500 pixels; L’ennemi public n° 1, Jean-François Richet. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_antonia_s_line_1995",
    "provider": "Posteritati",
    "url": "https://posteritati.com/poster/1715/antonias-line-original-1995-us-one-sheet-movie-poster",
    "edition": "1995 US one sheet, item 1715",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "27 x 41 inches; pixel dimensions not supplied. Marleen Gorris. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_kitchen_stories_2003",
    "provider": "GoldPoster",
    "url": "https://www.goldposter.com/movie/902126/",
    "edition": "Film poster gallery, four variants",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Gallery lists portrait variants at 1000 x 1500 / 1012 x 1500 pixels; no single edition selected. Bent Hamer. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_last_life_in_the_universe_2003",
    "provider": "OutNow",
    "url": "https://outnow.ch/en/Movies/2003/LastLifeInTheUniverse/Images/027",
    "edition": "Poster, gallery image 27",
    "credit": "Designer not identified",
    "rights": "restricted",
    "evidence": "Artwork explicitly marked copyright studio/producer; pixel dimensions not supplied. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_bombon_el_perro_2004",
    "provider": "Rendezvous Cinema",
    "url": "https://www.rendezvouscinema.com/en-us/products/bombon-el-perro-b-italian-fotobusta-poster-juan-villegas-walter-donado-2004",
    "edition": "Italian fotobusta, 2004",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "14 x 20 inch release material; pixel dimensions not supplied. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_noi_the_albino_2003",
    "provider": "Rendezvous Cinema",
    "url": "https://www.rendezvouscinema.com/products/noi-the-albino-italian-locandina-poster-tomas-lemarquis-2003",
    "edition": "Italian locandina, 2003",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Print size ranges 25 x 12 to 28 x 13.5 inches; pixel dimensions not supplied. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_a_somewhat_gentle_man_2010",
    "provider": "Film Europe",
    "url": "https://filmeurope.cz/en/movies/a-somewhat-gentle-man",
    "edition": "Distributor marketing material",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "2010 film page offers poster and photos in downloads; pixel dimensions not supplied. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_my_skinny_sister_2015",
    "provider": "CineImage",
    "url": "https://cineimage.ch/film/myskinnysister/",
    "edition": "Distributor artwork, Poster SKINNY_low res 1.jpg",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "500 x 707 pixels; First Hand Films. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_adam_s_apples_2005",
    "provider": "CineImage",
    "url": "https://www.cineimage.ch/film/adamsapples/",
    "edition": "German-language artwork, Adams_Plakat_dt.jpg",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "1061 x 1500 pixels; DCM Film Distribution. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_taxidermia_2006",
    "provider": "Movie Poster Shop",
    "url": "https://www.moviepostershop.com/taxidermia-movie-poster-2006",
    "edition": "Style A, item EB84100",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "11 x 17 inch poster; pixel dimensions not supplied. György Pálfi. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_drifters_2015",
    "provider": "Nordic Posters",
    "url": "https://www.nordicposters.com/movieposter/Peter-Gr%EF%BF%BDnlund-posters",
    "edition": "Swedish theatrical poster, Tjuvheder",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "70 x 100 cm, printed 2015; pixel dimensions not supplied. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_measure_of_a_man_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/france/2015/la_loi_du_marche.html",
    "edition": "Catalogue poster; April 2016",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "1052 x 1500 pixels; La loi du marché. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_virgin_mountain_2015",
    "provider": "Filmposter-Archiv",
    "url": "https://www.filmposter-archiv.de/filmplakat.php?id=23032",
    "edition": "German release poster, 2015",
    "credit": "Propaganda B (adaptation)",
    "rights": "unverified",
    "evidence": "493 x 700 pixels; Fúsi. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_scenes_from_a_marriage_1974",
    "provider": "Eye Filmmuseum",
    "url": "https://www.eyefilm.nl/en/whats-on/scenes-from-a-marriage/1729976",
    "edition": "Theatrical restoration re-release poster",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "1974, 163-minute theatrical version by Ingmar Bergman; pixel dimensions not supplied. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_terrified_2017",
    "provider": "ScreenAnarchy",
    "url": "https://screenanarchy.com/2018/04/terrified-aterrados-new-posters-for-demian-rugnas-horror.html",
    "edition": "2018 festival-era poster gallery",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Article reports posters supplied by director Demián Rugna; pixel dimensions not supplied; no single edition selected. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_brothers_2015",
    "provider": "Filmweb",
    "url": "https://www.filmweb.no/streamingguide/film/73356",
    "edition": "Film catalogue poster",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Page labels poster and identifies Aslaug Holm, Norwegian documentary Brødre, 2015; pixel dimensions not supplied. Catalogue or seller metadata only; image not measured. No online image reproduction permission established."
  },
  {
    "filmId": "scenario_homesick_2015",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/norway/2015/de_naermeste.html",
    "edition": "Catalogue poster; November 2018",
    "credit": "HANDVERK",
    "rights": "unverified",
    "evidence": "1000 x 1429 pixels; De nærmeste, Anne Sewitsky. Source metadata only; image not independently measured. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_tradgardsgatan_2017",
    "provider": "Nordic Posters",
    "url": "https://nordicposters.com/movieposter/Olof-Spaak-posters",
    "edition": "2017 Swedish theatrical print",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "70 x 100 cm physical print; digital dimensions not supplied; Olof Spaak. Source metadata only; image not independently measured. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_million_dollar_hotel_2000",
    "provider": "filmportal.de",
    "url": "https://www.filmportal.de/en/node/42433/material/709523",
    "edition": "Archive poster; German/US production 1999/2000",
    "credit": "DIF (source)",
    "rights": "restricted",
    "evidence": "Explicitly marked copyright protected; digital dimensions not supplied. Source metadata only; image not independently measured. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_loveless_2017",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/russia/2017/nelyubov_ver3.html",
    "edition": "Variant 3 of 3; May 2018",
    "credit": "Time Tomorrow",
    "rights": "unverified",
    "evidence": "1000 x 1450 pixels; portrait variant of Nelyubov. Source metadata only; image not independently measured. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_leaving_neverland_2019",
    "provider": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Leaving_Neverland_Poster.png",
    "edition": "2019 text poster; Commons file",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "1944 x 2880 pixels; Commons marks text as PD-ineligible and flags possible trademark rights; full artwork and territorial review pending. Source metadata only; image not independently measured. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_where_is_the_friend_s_house_1987",
    "provider": "Eye Filmmuseum",
    "url": "https://www.eyefilm.nl/en/whats-on/where-is-the-friends-house/971450",
    "edition": "Restored cinema screening poster",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Museum identifies Abbas Kiarostami, Iran, 1987, 83 minutes; digital dimensions not supplied. Source metadata only; image not independently measured. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_sex_lies_and_videotape_1989",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1989/sex_lies_and_videotape_ver2.html",
    "edition": "Variant 2 of 5; April 2008",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "1019 x 1500 / 1970 x 2899 pixels; Steven Soderbergh. Source metadata only; image not independently measured. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_slacker_1990",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1991/slacker.html",
    "edition": "Catalogue poster; September 2002",
    "credit": "Designer not identified",
    "rights": "unverified",
    "evidence": "Catalogue year 1991 differs from canonical 1990; Richard Linklater confirms identity. Digital dimensions not supplied. Source metadata only; image not independently measured. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_barton_fink_1991",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1991/barton_fink_ver2.html",
    "edition": "Variant 2 of 3; June 2003",
    "credit": "Concept Arts",
    "rights": "unverified",
    "evidence": "1011 x 1500 / 1997 x 2962 pixels. Source metadata only; image not independently measured. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_dancer_in_the_dark_2000",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2000/dancer_in_the_dark.html",
    "edition": "Variant 1 of 5; February 2002",
    "credit": "POV",
    "rights": "unverified",
    "evidence": "Lars von Trier film; digital dimensions not supplied. Source metadata only; image not independently measured. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_triangle_of_sadness_2022",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/misc/2022/triangle_of_sadness.html",
    "edition": "Variant 1 of 8; August 2022",
    "credit": "The Einstein Couple; riddertoft",
    "rights": "unverified",
    "evidence": "1050 x 1500 / 1984 x 2835 pixels. Source metadata only; image not independently measured. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_toni_erdmann_2016",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/misc/2016/toni_erdmann.html",
    "edition": "Variant 1 of 2; May 2016",
    "credit": "Cardinal Communications USA",
    "rights": "unverified",
    "evidence": "886 x 1202 pixels. Source metadata only; image not independently measured. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_the_worst_person_in_the_world_2021",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/norway/2021/verdens_verste_menneske_ver3.html",
    "edition": "Variant 3 of 4; September 2021",
    "credit": "Bianca Moran Parkes",
    "rights": "unverified",
    "evidence": "1019 x 1500 / 1698 x 2500 pixels; Verdens verste menneske. Source metadata only; image not independently measured. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_force_majeure_2014",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/intl/misc/2014/turist_ver2.html",
    "edition": "Variant 2 of 3; April 2015",
    "credit": "Federico Mauro",
    "rights": "unverified",
    "evidence": "1050 x 1500 / 2100 x 3000 pixels; Turist. Source metadata only; image not independently measured. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_paris_is_burning_1990",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/1991/paris_is_burning.html",
    "edition": "Catalogue poster; September 2002",
    "credit": "Indika Entertainment Advertising",
    "rights": "unverified",
    "evidence": "999 x 1500 pixels; catalogue year 1991 differs from canonical 1990; Jennie Livingston confirms identity. Source metadata only; image not independently measured. No permanent online image reproduction permission established."
  },
  {
    "filmId": "scenario_somewhere_2010",
    "provider": "IMP Awards",
    "url": "https://www.impawards.com/2010/somewhere.html",
    "edition": "Variant 1 of 3; June 2010",
    "credit": "P+A; P+A / Mojo",
    "rights": "unverified",
    "evidence": "973 x 1500 pixels; Sofia Coppola. Source metadata only; image not independently measured. No permanent online image reproduction permission established."
  }
];
export function getFilmCoverArchiveSource(filmId: string): FilmCoverArchiveSource | undefined {
  return filmCoverArchiveSources.find(source => source.filmId === filmId);
}
