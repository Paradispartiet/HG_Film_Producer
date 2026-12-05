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
  }
];
export function getFilmCoverArchiveSource(filmId: string): FilmCoverArchiveSource | undefined {
  return filmCoverArchiveSources.find(source => source.filmId === filmId);
}
