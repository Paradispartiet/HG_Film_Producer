import assert from "node:assert/strict";
import test from "node:test";
import { getFilmGuideSubtitleFlags, getFreeSubtitleEvidence, getFilmGuideLanguageFlags, getEditionLanguageEvidence, getViewingSourceLabelKey, getFilmGuideCatalogueLanguages, getOfferCatalogueLanguages } from "./filmGuideSubtitles.js";
import { getViewingEntries, type ArchiveFilm } from "./filmViewingSources.js";

import { registeredOffers } from "./filmInfoRegistry.js";

const source: ArchiveFilm = { title: "Example", year: 2000, url: "https://example.com/film", provider: "Example", kind: "library" };
test("a free source must itself list Norwegian subtitles", () => {
  assert.deepEqual(getFilmGuideSubtitleFlags([source], [{ confirmed: false, norwegianSubtitlesCatalogRetrievedOn: "2026-12-04" }]), { freeSubtitles: false, subtitles: true });
  assert.deepEqual(getFilmGuideSubtitleFlags([{ ...source, norwegianSubtitlesListed: true }], []), { freeSubtitles: true, subtitles: true });
});
test("catalogue-only, paid, excerpt and unconfirmed sources cannot qualify as free subtitled films", () => {
  for (const excluded of [{ catalogueOnly: true }, { access: "paid" as const }, { kind: "excerpt" as const }, { kind: "unconfirmed" as const }]) {
    assert.deepEqual(getFilmGuideSubtitleFlags([{ ...source, ...excluded, norwegianSubtitlesListed: true }], []), { freeSubtitles: false, subtitles: false });
  }
});
test("current explicit negative overrides historical positive; unknown is not positive", () => {
  assert.deepEqual(getFilmGuideSubtitleFlags([], [{ confirmed: true, availability: { norwegianSubtitles: false }, norwegianSubtitlesCatalogRetrievedOn: "2026-12-04" }]), { freeSubtitles: false, subtitles: false });
  assert.deepEqual(getFilmGuideSubtitleFlags([], [{ confirmed: true, availability: { norwegianSubtitles: true } }]), { freeSubtitles: false, subtitles: true });
  assert.deepEqual(getFilmGuideSubtitleFlags([source], [{ confirmed: false }]), { freeSubtitles: false, subtitles: false });
});

test("Filmoteket provider policy is separate from title-specific evidence", () => {
  const library: ArchiveFilm = { ...source, provider: "Filmoteket", market: "no", url: "https://filmoteket.no/film/123" };
  assert.equal(getFreeSubtitleEvidence(library), "provider-policy");
  assert.equal(getFreeSubtitleEvidence({ ...library, norwegianSubtitlesListed: true }), "title");
  assert.deepEqual(getFilmGuideSubtitleFlags([library], []), { freeSubtitles: true, subtitles: true });
  for (const excluded of [
    { norwegianSubtitlesListed: false }, { catalogueOnly: true }, { access: "paid" as const },
    { kind: "excerpt" as const }, { market: "uk" as const }, { url: "https://example.com/film/123" },
    { url: "https://filmoteket.no/" }, { url: "https://filmoteket.no.evil.example/film/123" },
  ]) assert.equal(getFreeSubtitleEvidence({ ...library, ...excluded }), undefined);
});

test("subscription subtitles are searchable but never satisfy the free subtitle filter", () => {
  const subscription: ArchiveFilm = { ...source, kind: "official", access: "subscription", norwegianSubtitlesListed: true };
  assert.deepEqual(getFilmGuideSubtitleFlags([subscription], []), { freeSubtitles: false, subtitles: true });
  assert.deepEqual(getFilmGuideSubtitleFlags([source, subscription], []), { freeSubtitles: false, subtitles: true });
  assert.deepEqual(getFilmGuideSubtitleFlags([{ ...subscription, catalogueOnly: true }], []), { freeSubtitles: false, subtitles: false });
});

test("dialogue-free library editions do not inherit subtitle policy, explicit tracks remain valid", () => {
  const film: ArchiveFilm = {...source, provider:"Filmoteket", market:"no", url:"https://filmoteket.no/film/123", dialogueFree:true, languageEvidenceUrl:"https://example.com/evidence"};
  assert.equal(getFreeSubtitleEvidence(film), undefined);
  assert.equal(getFreeSubtitleEvidence({...film,norwegianSubtitlesListed:true}), "title");
  assert.equal(getFilmGuideLanguageFlags([film]).freeDialogueFree,true);
});
test("intertitle language is not a subtitle track and cannot transfer across editions", () => {
  const silent: ArchiveFilm = {...source, dialogueFree:true, intertitleLanguages:["en"], languageEvidenceUrl:"https://example.com/evidence"};
  const screening: ArchiveFilm = {...silent, intertitleLanguages:["nb"], access:"screening", catalogueOnly:true};
  const flags = getFilmGuideLanguageFlags([silent,screening]);
  assert.equal(flags.norwegianIntertitles,true);
  assert.equal(flags.freeNorwegianIntertitles,false);
  assert.equal(flags.freeDialogueFree,true);
  assert.equal(getFilmGuideSubtitleFlags([silent,screening],[]).subtitles,false);
  assert.equal(getFilmGuideLanguageFlags([{...silent,intertitleLanguages:["nn"]}]).freeNorwegianIntertitles,true);
  assert.equal(getFilmGuideLanguageFlags([{...source, dialogueFree:true, intertitleLanguages:["en"]}]).dialogueFree,false);
});
test("real editions retain separate language evidence", () => {
  const flow = getViewingEntries("scenario_flow_2024","Flow",2024,"no");
  assert.equal(getFilmGuideLanguageFlags(flow).freeDialogueFree,true);
  assert.equal(getFilmGuideSubtitleFlags(flow,[]).freeSubtitles,false);
  const city = getViewingEntries("scenario_city_lights_1931","City Lights",1931,"no");
  assert.equal(getFilmGuideLanguageFlags(city).norwegianIntertitles,true);
  assert.equal(getFilmGuideLanguageFlags(city).freeNorwegianIntertitles,false);
  const modern = getViewingEntries("scenario_modern_times_1936","Modern Times",1936,"no");
  assert.equal(getFilmGuideLanguageFlags(modern).dialogueFree,false);
});

test("10.2 archive language metadata remains specific to the viewing edition", () => {
  const entries = getViewingEntries("scenario_man_with_a_movie_camera_1929","Man with a Movie Camera",1929,"no");
  const eye = entries.find(s => s.provider === "Eye Film Player");
  const russian = entries.find(s => s.intertitleLanguages?.includes("ru"));
  assert.deepEqual(eye?.intertitleLanguages,["en"]);
  assert.equal(russian?.kind,"unconfirmed");
  assert.equal(getFilmGuideLanguageFlags(entries).freeDialogueFree,true);
  assert.equal(getFilmGuideLanguageFlags(entries).freeNorwegianIntertitles,false);
  const growth = getViewingEntries("scenario_growth_of_the_soil_1921","Growth of the Soil",1921,"no");
  assert.equal(getFilmGuideLanguageFlags(growth).freeDialogueFree,false);
});

test("10.3 restoration evidence cannot make a closed rental or catalogue entry free", () => {
  const laila = getViewingEntries("scenario_laila_1929", "Laila", 1929, "no");
  const tcm = laila.find(s => s.provider === "TCM");
  const closed = laila.find(s => s.provider === "Flicker Alley / Vimeo");
  assert.deepEqual(tcm?.intertitleLanguages, ["no"]);
  assert.equal(tcm?.catalogueOnly, true);
  assert.equal(closed?.catalogueOnly, true);
  assert.equal(getFilmGuideLanguageFlags(laila).norwegianIntertitles, true);
  assert.equal(getFilmGuideLanguageFlags(laila).freeNorwegianIntertitles, false);
  const gold = getViewingEntries("scenario_the_gold_rush_1925", "The Gold Rush", 1925, "no");
  assert.equal(gold.find(s => s.provider === "Filmoteket")?.dialogueFree, undefined);
  const passion = getViewingEntries("scenario_the_passion_of_joan_of_arc_1928", "The Passion of Joan of Arc", 1928, "no");
  const loan = passion.find(s => s.provider === "Filmoteket");
  assert.ok(loan);
  assert.equal(getFilmGuideLanguageFlags([loan]).freeDialogueFree, true);
  assert.equal(getFreeSubtitleEvidence(loan), undefined);
});

test("10.4 first Lumiere edition is dialogue-free without invented intertitle language", () => {
  const entries = getViewingEntries("scenario_workers_leaving_lumiere_factory_1895", "Workers Leaving the Lumière Factory", 1895, "no");
  const first = entries.find(s => s.provider === "Wikimedia Commons / Institut Lumière");
  assert.ok(first);
  assert.equal(getFilmGuideLanguageFlags([first]).freeDialogueFree, true);
  assert.equal(getFilmGuideLanguageFlags([first]).intertitles, false);
  assert.equal(getFilmGuideLanguageFlags([first]).freeNorwegianIntertitles, false);
});

test("10.5 Atlantis archive screening does not establish online language availability", () => {
  const entries = getViewingEntries("scenario_atlantis_1913", "Atlantis", 1913, "no");
  const screening = entries.find(s => s.provider === "National Film Institute Hungary / Danish Film Institute");
  assert.ok(screening);
  assert.deepEqual(screening.intertitleLanguages, ["da", "en"]);
  const flags = getFilmGuideLanguageFlags([screening]);
  assert.equal(flags.intertitles, true);
  assert.equal(flags.norwegianIntertitles, false);
  assert.equal(flags.freeDialogueFree, false);
  assert.equal(flags.freeNorwegianIntertitles, false);
});

test("10.6 cinema translation and incomplete archive copies do not create free viewing claims", () => {
  const pandora = getViewingEntries("scenario_pandoras_box_1929", "Pandora's Box", 1929, "no");
  const cinema = pandora.find(s => s.provider === "Cinemateket");
  assert.ok(cinema);
  assert.deepEqual(cinema.intertitleLanguages, ["de"]);
  const flags = getFilmGuideLanguageFlags([cinema]);
  assert.equal(flags.intertitles, true);
  assert.equal(flags.norwegianIntertitles, false);
  assert.equal(flags.freeDialogueFree, false);
  const robbery = getViewingEntries("scenario_the_great_train_robbery_1903", "The Great Train Robbery", 1903, "no");
  const loc = robbery.find(s => s.provider === "Library of Congress");
  assert.ok(loc);
  assert.equal(loc.dialogueFree, true);
  assert.equal(getFilmGuideLanguageFlags([loc]).freeDialogueFree, false);
  const evil = getViewingEntries("scenario_evil_does_not_exist_2023", "Evil Does Not Exist", 2023, "no");
  const club = evil.find(s => s.provider === "Norsk filmklubbforbund");
  assert.ok(club);
  assert.equal(getFilmGuideSubtitleFlags([club], []).freeSubtitles, false);
});

test("10.8 institutional and foreign subscription references remain excluded from online coverage", () => {
  const measure = getViewingEntries("scenario_the_measure_of_a_man_2015", "The Measure of a Man", 2015, "no");
  const school = measure.find(s => s.provider === "Filmrommet");
  assert.ok(school);
  assert.equal(school.access, "institution");
  assert.equal(school.catalogueOnly, true);
  assert.equal(getFreeSubtitleEvidence(school), undefined);
  const oasis = getViewingEntries("scenario_oasis_2002", "Oasis", 2002, "no");
  const distributor = oasis.find(s => s.provider === "Film Movement Plus");
  assert.ok(distributor);
  assert.equal(distributor.catalogueOnly, true);
  assert.equal(getFilmGuideSubtitleFlags([distributor], []).subtitles, false);
  assert.equal(getFilmGuideLanguageFlags([distributor]).freeDialogueFree, false);
});

test("10.9 uncertain Plex territory remains reference-only without removing separate library access", () => {
  for (const [id, title, year] of [
    ["scenario_boyhood_2014", "Boyhood", 2014],
    ["scenario_ex_machina_2014", "Ex Machina", 2014],
    ["scenario_another_round_2020", "Another Round", 2020],
    ["scenario_good_time_2017", "Good Time", 2017],
    ["scenario_the_florida_project_2017", "The Florida Project", 2017],
  ] as const) {
    const plex = getViewingEntries(id, title, year, "no").find(s => s.provider === "Plex");
    assert.ok(plex, id);
    assert.equal(plex.catalogueOnly, true, id);
    assert.equal(getFreeSubtitleEvidence(plex), undefined, id);
  }
  const florida = getViewingEntries("scenario_the_florida_project_2017", "The Florida Project", 2017, "no");
  const library = florida.find(s => s.provider === "Filmoteket");
  assert.ok(library);
  assert.equal(getFreeSubtitleEvidence(library), "provider-policy");
  const tokyo = getViewingEntries("scenario_tokyo_story_1953", "Tokyo Story", 1953, "no").find(s => s.provider === "Plex");
  assert.ok(tokyo);
  assert.notEqual(tokyo.catalogueOnly, true);
});

test("11.0 regional audit preserves only independently corroborated Plex free routes", () => {
  const seven = getViewingEntries("scenario_seven_samurai_1954", "Seven Samurai", 1954, "no").find(s => s.provider === "Plex");
  assert.ok(seven);
  assert.equal(seven.catalogueOnly, true);
  assert.equal(getFreeSubtitleEvidence(seven), undefined);
  const nosferatu = getViewingEntries("scenario_nosferatu_1922", "Nosferatu", 1922, "no");
  assert.equal(nosferatu.find(s => s.provider === "Plex")?.catalogueOnly, true);
  assert.ok(nosferatu.some(s => s.provider === "Filmoteket" && !s.catalogueOnly));
  const rashomon = getViewingEntries("scenario_rashomon_1950", "Rashomon", 1950, "no").find(s => s.provider === "Plex");
  assert.ok(rashomon);
  assert.notEqual(rashomon.catalogueOnly, true);
});

test("11.1 corroborated Plex routes can return without promoting Swedish loan references", () => {
  const blackGirl = getViewingEntries("scenario_black_girl_1966", "Black Girl", 1966, "no");
  assert.equal(blackGirl.find(s => s.provider === "Plex")?.catalogueOnly, undefined);
  const swedish = blackGirl.find(s => s.provider === "Cineasterna (Sweden)");
  assert.ok(swedish);
  assert.equal(swedish.catalogueOnly, true);
  assert.equal(getFreeSubtitleEvidence(swedish), undefined);
  const blackmail = getViewingEntries("scenario_blackmail_1929", "Blackmail", 1929, "no").find(s => s.provider === "Plex");
  assert.ok(blackmail);
  assert.notEqual(blackmail.catalogueOnly, true);
  assert.equal(blackmail.dialogueFree, undefined);
});

test("11.2 uncertain full-length library edition and foreign catalogue references remain excluded", () => {
  const gospel = getViewingEntries("scenario_the_gospel_according_to_st_matthew_1964", "The Gospel According to St. Matthew", 1964, "no");
  const library = gospel.find(s => s.provider === "Filmoteket");
  assert.ok(library);
  assert.equal(library.catalogueOnly, true);
  assert.equal(getFreeSubtitleEvidence(library), undefined);
  const pina = getViewingEntries("scenario_pina_2011", "Pina", 2011, "no");
  const swedish = pina.find(s => s.provider === "Cineasterna (Sweden)");
  assert.ok(swedish);
  assert.equal(swedish.catalogueOnly, true);
  assert.equal(getFreeSubtitleEvidence(swedish), undefined);
});

test("11.3 direct Norwegian library route for EO does not promote ambiguous Gospel editions", () => {
  const eo = getViewingEntries("scenario_eo_2022", "EO", 2022, "no");
  const library = eo.find(s => s.provider === "Filmoteket");
  assert.ok(library);
  assert.equal(library.url, "https://filmoteket.no/film/195794");
  assert.notEqual(library.catalogueOnly, true);
  assert.equal(getFreeSubtitleEvidence(library), "provider-policy");
  assert.equal(library.norwegianSubtitlesListed, undefined);
  const gospel = getViewingEntries("scenario_the_gospel_according_to_st_matthew_1964", "The Gospel According to St. Matthew", 1964, "no");
  for (const source of gospel.filter(s => ["Filmrommet", "Apple TV", "Filmoteket"].includes(s.provider))) {
    assert.equal(source.catalogueOnly, true);
    assert.equal(getFreeSubtitleEvidence(source), undefined);
  }
});

test("11.5 silent archive variants do not establish complete free viewing or Norwegian intertitles", () => {
  const soil = getViewingEntries("scenario_growth_of_the_soil_1921", "Growth of the Soil", 1921, "no");
  const commons = soil.find(s => s.provider === "Wikimedia Commons");
  const club = soil.find(s => s.provider === "Norsk filmklubbforbund");
  assert.ok(commons);
  assert.ok(club);
  assert.equal(commons.dialogueFree, true);
  assert.equal(commons.kind, "unconfirmed");
  assert.equal(club.catalogueOnly, true);
  assert.equal(getFilmGuideLanguageFlags([commons, club]).freeDialogueFree, false);
  assert.equal(getFilmGuideLanguageFlags([commons, club]).freeNorwegianIntertitles, false);
  const museum = getViewingEntries("scenario_the_great_train_robbery_1903", "The Great Train Robbery", 1903, "no").find(s => s.provider === "Smithsonian National Postal Museum");
  assert.ok(museum);
  assert.equal(museum.kind, "unconfirmed");
});

test("11.6 catalogue language, intertitles and dialogue remain distinct from subtitles", () => {
  const spoken = getViewingEntries("scenario_pathfinder_1987", "Veiviseren", 1987, "no").find(s => s.provider === "Filmoteket");
  assert.ok(spoken);
  assert.deepEqual(getEditionLanguageEvidence(spoken).catalogueLanguages, ["se"]);
  assert.equal(spoken.norwegianSubtitlesListed, undefined);
  assert.equal(getEditionLanguageEvidence(spoken).dialogueFree, false);
  const mixed: ArchiveFilm = {...source, dialogueFree:true, intertitleLanguages:["en","en","nb"], catalogueLanguages:["no"], languageEvidenceUrl:"https://example.com/evidence"};
  assert.deepEqual(getEditionLanguageEvidence(mixed), {dialogueFree:true, catalogueLanguages:["no"], intertitleLanguages:["en","nb"]});
  assert.equal(getFreeSubtitleEvidence(mixed), undefined);
  assert.deepEqual(getEditionLanguageEvidence({...mixed,languageEvidenceUrl:"http://example.com"}).intertitleLanguages, []);
  assert.deepEqual(getEditionLanguageEvidence({...mixed,kind:"excerpt"}).catalogueLanguages, []);
});
test("11.6 unavailable rentals and subscriptions cannot be presented as active offers", () => {
  assert.equal(getViewingSourceLabelKey({...source,kind:"official",access:"paid",catalogueOnly:true}), "catalogueOffer");
  assert.equal(getViewingSourceLabelKey({...source,kind:"official",access:"subscription",catalogueOnly:true}), "catalogueOffer");
  assert.equal(getViewingSourceLabelKey({...source,catalogueOnly:true}), "catalogueOnly");
  assert.equal(getViewingSourceLabelKey({...source,access:"screening",catalogueOnly:true}), "screening");
  assert.equal(getViewingSourceLabelKey({...source,kind:"official",access:"paid"}), "paid");
  assert.equal(getViewingSourceLabelKey(source), "library");
});
 
test("11.7 language search never borrows a language from a different free edition", () => {
  const french = {...source, catalogueOnly:true, catalogueLanguages:["fr"], languageEvidenceUrl:"https://example.com/french"};
  const english = {...source, catalogueLanguages:["en"], languageEvidenceUrl:"https://example.com/english"};
  assert.deepEqual(getFilmGuideCatalogueLanguages([french, english]), {catalogueLanguages:["en","fr"], freeCatalogueLanguages:["en"]});
  assert.deepEqual(getFilmGuideCatalogueLanguages([{...english, catalogueLanguages:["nb","nn","no"]}]), {catalogueLanguages:["no"], freeCatalogueLanguages:["no"]});
  assert.deepEqual(getFilmGuideCatalogueLanguages([{...english, languageEvidenceUrl:"https://user@example.com"}]), {catalogueLanguages:[],freeCatalogueLanguages:[]});
});
test("11.7 multilingual and catalogue-only real editions remain distinct", () => {
  const flee = getViewingEntries("scenario_flee_2021", "Flee", 2021, "no");
  assert.deepEqual(getFilmGuideCatalogueLanguages(flee).freeCatalogueLanguages, ["da","fa"]);
  const gospel = getViewingEntries("scenario_the_gospel_according_to_st_matthew_1964", "The Gospel According to St. Matthew", 1964, "no");
  assert.ok(getFilmGuideCatalogueLanguages(gospel).catalogueLanguages.includes("it"));
  assert.deepEqual(getFilmGuideCatalogueLanguages(gospel).freeCatalogueLanguages, []);
});

test("11.8 language flags share the same evidence validation across filters", () => {
  const silent: ArchiveFilm = {...source, dialogueFree:true, intertitleLanguages:["nb","EN","not-a-code"], languageEvidenceUrl:"https://example.com/evidence"};
  assert.equal(getFilmGuideLanguageFlags([silent]).freeNorwegianIntertitles, true);
  assert.equal(getFilmGuideLanguageFlags([silent]).freeDialogueFree, true);
  assert.deepEqual(getEditionLanguageEvidence(silent).intertitleLanguages, ["nb"]);
  for (const url of ["http://example.com", "https://user@example.com", "not-a-url", "javascript:alert(1)"]) {
    const invalid = {...silent, languageEvidenceUrl:url};
    assert.deepEqual(getFilmGuideLanguageFlags([invalid]), {dialogueFree:false,freeDialogueFree:false,intertitles:false,norwegianIntertitles:false,freeNorwegianIntertitles:false});
  }
});
test("11.8 documented multilingual library editions and paid Norwegian versions do not share free status", () => {
  const kitchen = getViewingEntries("scenario_kitchen_stories_2003", "Kitchen Stories", 2003, "no");
  assert.deepEqual(getFilmGuideCatalogueLanguages(kitchen).freeCatalogueLanguages, ["no","sv"]);
  const square = getViewingEntries("scenario_the_square_2017", "The Square", 2017, "no");
  assert.deepEqual(getFilmGuideCatalogueLanguages(square).freeCatalogueLanguages, ["da","en","sv"]);
  const pinocchio = getViewingEntries("scenario_guillermo_del_toros_pinocchio_2022", "Guillermo del Toro's Pinocchio", 2022, "no");
  const netflix = pinocchio.find(s => s.provider === "Netflix");
  assert.ok(netflix);
  assert.deepEqual(getFilmGuideCatalogueLanguages([netflix]).catalogueLanguages, ["no"]);
  assert.deepEqual(getFilmGuideCatalogueLanguages([netflix]).freeCatalogueLanguages, []);
});

test("11.9 Norwegian library catalogue languages preserve multilingual edition evidence", () => {
  const river = getViewingEntries("scenario_let_the_river_flow_2023", "Ellos eatnu – La elva leve", 2023, "no");
  assert.deepEqual(getFilmGuideCatalogueLanguages(river).freeCatalogueLanguages, ["no","se"]);
  const what = getViewingEntries("scenario_what_will_people_say_2017", "Hva vil folk si", 2017, "no");
  assert.deepEqual(getFilmGuideCatalogueLanguages(what).freeCatalogueLanguages, ["no","ur"]);
  const fant = getViewingEntries("scenario_fant_1937", "Fant", 1937, "no").find(s => s.provider === "Filmoteket");
  assert.ok(fant);
  assert.deepEqual(getEditionLanguageEvidence(fant).catalogueLanguages, ["no"]);
  assert.equal(fant.norwegianSubtitlesListed, undefined);
  assert.equal(getFreeSubtitleEvidence(fant), "provider-policy");
});


test("12.0 international Filmoteket catalogue languages remain edition-specific", () => {
  const cases = [
  [
    "scenario_leviathan_2014",
    "Leviathan",
    2014,
    "https://filmoteket.no/film/177920",
    [
      "ru"
    ],
    true
  ],
  [
    "scenario_nitram_2021",
    "Nitram",
    2021,
    "https://filmoteket.no/film/195130",
    [
      "en"
    ],
    true
  ],
  [
    "scenario_all_the_beauty_and_the_bloodshed_2022",
    "All the Beauty and the Bloodshed",
    2022,
    "https://filmoteket.no/film/195296",
    [
      "en"
    ],
    true
  ],
  [
    "scenario_emilia_perez_2024",
    "Emilia Pérez",
    2024,
    "https://filmoteket.no/film/196354",
    [
      "en",
      "fr",
      "es"
    ],
    true
  ],
  [
    "scenario_filmworker_2017",
    "Filmworker",
    2017,
    "https://filmoteket.no/film/186954",
    [
      "en"
    ],
    true
  ],
  [
    "scenario_saint_omer_2022",
    "Saint Omer",
    2022,
    "https://filmoteket.no/film/195583",
    [
      "fr"
    ],
    true
  ],
  [
    "scenario_from_afar_2015",
    "From Afar",
    2015,
    "https://filmoteket.no/film/183168",
    [
      "es"
    ],
    true
  ],
  [
    "scenario_in_the_house_2012",
    "In the House",
    2012,
    "https://filmoteket.no/film/171671",
    [
      "fr"
    ],
    true
  ],
  [
    "candidate_fallen_angels_1995",
    "Fallen Angels",
    1995,
    "https://filmoteket.no/film/192005",
    [
      "en",
      "ja",
      "zh"
    ],
    false
  ],
  [
    "candidate_joint_security_area_2000",
    "Joint Security Area",
    2000,
    "https://filmoteket.no/film/196112",
    [
      "en",
      "ko"
    ],
    false
  ],
  [
    "candidate_memories_of_murder_2003",
    "Memories of Murder",
    2003,
    "https://filmoteket.no/film/193016",
    [
      "ko"
    ],
    false
  ],
  [
    "candidate_2046_2004",
    "2046",
    2004,
    "https://filmoteket.no/film/193255",
    [
      "zh"
    ],
    false
  ],
  [
    "scenario_compartment_no_6_2021",
    "Compartment No. 6",
    2021,
    "https://filmoteket.no/film/194850",
    [
      "fi",
      "ru"
    ],
    true
  ],
  [
    "scenario_happening_2021",
    "Happening",
    2021,
    "https://filmoteket.no/film/195129",
    [
      "fr"
    ],
    true
  ],
  [
    "scenario_close_2022",
    "Close",
    2022,
    "https://filmoteket.no/film/195291",
    [
      "fr"
    ],
    true
  ],
  [
    "scenario_perfect_days_2023",
    "Perfect Days",
    2023,
    "https://filmoteket.no/film/195642",
    [
      "ja",
      "en"
    ],
    true
  ],
  [
    "scenario_drive_my_car_2021",
    "Drive My Car",
    2021,
    "https://filmoteket.no/film/194981",
    [
      "ja"
    ],
    true
  ],
  [
    "scenario_there_is_no_evil_2020",
    "There Is No Evil",
    2020,
    "https://filmoteket.no/film/193479",
    [
      "fa"
    ],
    true
  ],
  [
    "scenario_portrait_of_a_lady_on_fire_2019",
    "Portrait of a Lady on Fire",
    2019,
    "https://filmoteket.no/film/190034",
    [
      "fr"
    ],
    true
  ],
  [
    "scenario_parasite_2019",
    "Parasite",
    2019,
    "https://filmoteket.no/film/190029",
    [
      "ko"
    ],
    true
  ],
  [
    "scenario_a_hero_2021",
    "A Hero",
    2021,
    "https://filmoteket.no/film/195113",
    [
      "fa"
    ],
    true
  ],
  [
    "scenario_quo_vadis_aida_2020",
    "Quo Vadis, Aida?",
    2020,
    "https://filmoteket.no/film/195021",
    [
      "bs",
      "en",
      "nl",
      "sr"
    ],
    true
  ],
  [
    "scenario_shoplifters_2018",
    "Shoplifters",
    2018,
    "https://filmoteket.no/film/194517",
    [
      "ja"
    ],
    true
  ],
  [
    "scenario_the_zone_of_interest_2023",
    "The Zone of Interest",
    2023,
    "https://filmoteket.no/film/195632",
    [
      "de"
    ],
    true
  ],
  [
    "scenario_fallen_leaves_2023",
    "Fallen Leaves",
    2023,
    "https://filmoteket.no/film/195671",
    [
      "fi"
    ],
    true
  ],
  [
    "scenario_spirited_away_2001",
    "Spirited Away",
    2001,
    "https://filmoteket.no/film/195237",
    [
      "ja"
    ],
    true
  ],
  [
    "scenario_boy_from_heaven_2022",
    "Boy from Heaven",
    2022,
    "https://filmoteket.no/film/195596",
    [
      "ar"
    ],
    true
  ],
  [
    "scenario_city_of_god_2002",
    "City of God",
    2002,
    "https://filmoteket.no/film/195155",
    [
      "pt"
    ],
    true
  ],
  [
    "scenario_alcarras_2022",
    "Alcarràs",
    2022,
    "https://filmoteket.no/film/195399",
    [
      "ca"
    ],
    true
  ],
  [
    "scenario_phoenix_2014",
    "Phoenix",
    2014,
    "https://filmoteket.no/film/179581",
    [
      "de"
    ],
    true
  ],
  [
    "scenario_victoria_2015",
    "Victoria",
    2015,
    "https://filmoteket.no/film/180046",
    [
      "en",
      "es",
      "de"
    ],
    true
  ],
  [
    "scenario_dahomey_2024",
    "Dahomey",
    2024,
    "https://filmoteket.no/film/195802",
    [
      "fr"
    ],
    true
  ],
  [
    "scenario_on_body_and_soul_2017",
    "On Body and Soul",
    2017,
    "https://filmoteket.no/film/184748",
    [
      "hu"
    ],
    true
  ],
  [
    "scenario_princess_mononoke_1997",
    "Princess Mononoke",
    1997,
    "https://filmoteket.no/film/195234",
    [
      "ja"
    ],
    true
  ]
] as const;
  for (const [id, title, year, url, languages, registeredFree] of cases) {
    const source = getViewingEntries(id, title, year, "no").find(s => s.provider === "Filmoteket" && s.url === url);
    assert.ok(source, title);
    assert.deepEqual(getEditionLanguageEvidence(source).catalogueLanguages, [...languages], title);
    assert.deepEqual(getFilmGuideCatalogueLanguages([source]).freeCatalogueLanguages, registeredFree ? [...languages].sort() : [], title);
  }
});


test("12.1 international and catalogue-only library language profiles keep edition status", () => {
  const cases = [["scenario_my_beautiful_laundrette_1985","My Beautiful Laundrette",1985,"https://filmoteket.no/film/181505",["en"],true],["candidate_the_grandmaster_2013","The Grandmaster",2013,"https://filmoteket.no/film/172805",["zh"],false],["candidate_girl_2018","Girl",2018,"https://filmoteket.no/film/194519",["fr","nl"],false],["candidate_sorry_we_missed_you_2019","Sorry We Missed You",2019,"https://filmoteket.no/film/190249",["en"],false],["candidate_the_old_oak_2023","The Old Oak",2023,"https://filmoteket.no/film/195652",["en"],false],["candidate_vagabond_1985","Vagabond",1985,"https://filmoteket.no/film/194093",["fr"],false],["scenario_antonia_s_line_1995","Antonia's Line",1995,"https://filmoteket.no/film/183466",["nl"],true],["scenario_the_marriage_of_maria_braun_1979","The Marriage of Maria Braun",1979,"https://filmoteket.no/film/195100",["de"],true],["scenario_orions_belt_1985","Orions belte",1985,"https://filmoteket.no/film/195864",["no"],false],["candidate_perfect_blue_1997","Perfect Blue",1997,"https://filmoteket.no/film/195157",["ja"],false],["candidate_persepolis_2007","Persepolis",2007,"https://filmoteket.no/film/118195",["en","fr","fa","de"],false],["candidate_mother_2009","Mother",2009,"https://filmoteket.no/film/193017",["ko"],false],["candidate_tinker_tailor_soldier_spy_2011","Tinker Tailor Soldier Spy",2011,"https://filmoteket.no/film/164114",["en"],false],["scenario_ali_fear_eats_the_soul_1974","Ali: Fear Eats the Soul",1974,"https://filmoteket.no/film/195099",["ar","de"],true],["scenario_the_eight_mountains_2022","The Eight Mountains",2022,"https://filmoteket.no/film/196026",["it"],true],["scenario_infernal_affairs_2002","Infernal Affairs",2002,"https://filmoteket.no/film/195294",["zh"],true],["scenario_the_seventh_seal_1957","The Seventh Seal",1957,"https://filmoteket.no/film/55538",["sv"],true],["scenario_pans_labyrinth_2006","Pan's Labyrinth",2006,"https://filmoteket.no/film/181378",["es"],true],["scenario_beasts_of_the_southern_wild_2012","Beasts of the Southern Wild",2012,"https://filmoteket.no/film/168262",["en"],true],["scenario_citizen_kane_1941","Citizen Kane",1941,"https://filmoteket.no/film/196065",["en"],true],["scenario_in_the_mood_for_love_2000","In the Mood for Love",2000,"https://filmoteket.no/film/191852",["zh"],true],["scenario_beau_travail_1999","Beau Travail",1999,"https://filmoteket.no/film/194094",["fr"],true],["scenario_persona_1966","Persona",1966,"https://filmoteket.no/film/60484",["sv"],true],["scenario_playtime_1967","Playtime",1967,"https://filmoteket.no/film/195751",["fr"],true],["scenario_8_1_2_1963","8½",1963,"https://filmoteket.no/film/63439",["it"],true],["scenario_moonlight_2016","Moonlight",2016,"https://filmoteket.no/film/194039",["en"],true],["scenario_daughters_of_the_dust_1991","Daughters of the Dust",1991,"https://filmoteket.no/film/191397",["en"],true],["scenario_the_red_shoes_1948","The Red Shoes",1948,"https://filmoteket.no/film/191987",["en"],true],["scenario_chungking_express_1994","Chungking Express",1994,"https://filmoteket.no/film/191854",["zh"],true],["scenario_happy_together_1997","Happy Together",1997,"https://filmoteket.no/film/193643",["zh","es"],true],["scenario_still_life_2006","Still Life",2006,"https://filmoteket.no/film/122219",["zh"],true],["scenario_ida_2013","Ida",2013,"https://filmoteket.no/film/175105",["pl"],true],["scenario_aftersun_2022","Aftersun",2022,"https://filmoteket.no/film/195524",["en"],true],["scenario_cache_2005","Caché",2005,"https://filmoteket.no/film/195181",["fr"],true],["scenario_everything_everywhere_all_at_once_2022","Everything Everywhere All at Once",2022,"https://filmoteket.no/film/195221",["en","zh"],true]] as const;
  for (const [id, title, year, url, languages, registeredFree] of cases) {
    const source = getViewingEntries(id, title, year, "no").find(s => s.provider === "Filmoteket" && s.url === url);
    assert.ok(source, title);
    assert.deepEqual(getEditionLanguageEvidence(source).catalogueLanguages, [...languages], title);
    assert.deepEqual(getFilmGuideCatalogueLanguages([source]).freeCatalogueLanguages, registeredFree ? [...languages].sort() : [], title);
  }
});


test("12.2 source-backed library catalogue languages preserve availability", () => {
  const cases = [["scenario_the_pot_au_feu_2023","The Taste of Things",2023,"https://filmoteket.no/film/195670",["fr"],true],["scenario_amelie_2001","Amélie",2001,"https://filmoteket.no/film/10008",["fr"],true],["scenario_blue_is_the_warmest_colour_2013","Blue Is the Warmest Colour",2013,"https://filmoteket.no/film/173129",["fr"],true],["scenario_titane_2021","Titane",2021,"https://filmoteket.no/film/194803",["fr"],true],["scenario_three_colours_red_1994","Three Colours: Red",1994,"https://filmoteket.no/film/183180",["fr"],true],["scenario_amour_2012","Amour",2012,"https://filmoteket.no/film/169644",["fr"],true],["scenario_the_double_life_of_veronique_1991","The Double Life of Véronique",1991,"https://filmoteket.no/film/181508",["fr","it","pl"],true],["scenario_happy_as_lazzaro_2018","Happy as Lazzaro",2018,"https://filmoteket.no/film/190523",["it"],true],["scenario_triangle_of_sadness_2022","Triangle of Sadness",2022,"https://filmoteket.no/film/195444",["en"],true],["scenario_cinema_paradiso_1988","Cinema Paradiso",1988,"https://filmoteket.no/film/187526",["it"],true],["scenario_secrets_and_lies_1996","Secrets & Lies",1996,"https://filmoteket.no/film/184451",["en"],true],["scenario_the_lunchbox_2013","The Lunchbox",2013,"https://filmoteket.no/film/195818",["hi"],true],["scenario_burning_2018","Burning",2018,"https://filmoteket.no/film/190594",["ko"],true],["scenario_toni_erdmann_2016","Toni Erdmann",2016,"https://filmoteket.no/film/183346",["de"],true],["scenario_tree_of_life_2011","The Tree of Life",2011,"https://filmoteket.no/film/162026",["en"],true],["scenario_amy_2015","Amy",2015,"https://filmoteket.no/film/179603",["en"],true],["scenario_the_million_dollar_hotel_2000","The Million Dollar Hotel",2000,"https://filmoteket.no/film/195084",["en"],true],["scenario_the_white_ribbon_2009","The White Ribbon",2009,"https://filmoteket.no/film/195182",["de"],true],["scenario_monster_kore_eda_2023","Monster",2023,"https://filmoteket.no/film/196242",["ja"],true]] as const;
  for (const [id, title, year, url, languages, registeredFree] of cases) {
    const source = getViewingEntries(id, title, year, "no").find(s => s.provider === "Filmoteket" && s.url === url);
    assert.ok(source, title);
    assert.deepEqual(getEditionLanguageEvidence(source).catalogueLanguages, [...languages], title);
    assert.deepEqual(getFilmGuideCatalogueLanguages([source]).freeCatalogueLanguages, registeredFree ? [...languages].sort() : [], title);
  }
});


test("12.3 library languages distinguish catalogue fields from confirmed dialogue and intertitles", () => {
  const cases = [["scenario_modern_times_1936","Modern Times",1936,"https://filmoteket.no/film/183174",["en"],true,false],["scenario_the_general_1926","The General",1926,"https://filmoteket.no/film/189939",["en"],true,false],["scenario_sirat_2025","Sirat",2025,"https://filmoteket.no/film/196365",["es"],true,false],["scenario_a_pigeon_sat_on_a_branch_reflecting_on_existence_2014","A Pigeon Sat on a Branch Reflecting on Existence",2014,"https://filmoteket.no/film/177544",["sv"],true,false],["scenario_the_impossible_2012","The Impossible",2012,"https://filmoteket.no/film/194928",["en"],true,false],["scenario_the_big_sick_2017","The Big Sick",2017,"https://filmoteket.no/film/184487",["en"],true,false],["scenario_the_rider_2017","The Rider",2017,"https://filmoteket.no/film/189808",["en"],true,false],["scenario_woman_at_war_2018","Woman at War",2018,"https://filmoteket.no/film/190593",["is"],true,false],["scenario_the_great_beauty_2013","The Great Beauty",2013,"https://filmoteket.no/film/174301",["it"],true,false],["scenario_my_skinny_sister_2015","My Skinny Sister",2015,"https://filmoteket.no/film/180049",["sv"],true,false],["scenario_the_gold_rush_1925","The Gold Rush",1925,"https://filmoteket.no/film/185820",["en"],true,false],["scenario_night_of_the_living_dead_1968","Night of the Living Dead",1968,"https://filmoteket.no/film/195028",["en"],true,false],["scenario_columbus_2017","Columbus",2017,"https://filmoteket.no/film/195778",["en"],true,false],["scenario_searching_for_sugar_man_2012","Searching for Sugar Man",2012,"https://filmoteket.no/film/170224",["en"],true,false],["scenario_halloween_1978","Halloween",1978,"https://filmoteket.no/film/196012",["en"],true,false],["scenario_nosferatu_1922","Nosferatu",1922,"https://filmoteket.no/film/190896",["de"],true,true],["scenario_the_seed_of_the_sacred_fig_2024","The Seed of the Sacred Fig",2024,"https://filmoteket.no/film/196158",["fa"],true,false],["scenario_birds_of_passage_2018","Birds of Passage",2018,"https://filmoteket.no/film/193035",["es"],true,false]] as const;
  for (const [id, title, year, url, languages, registeredFree, dialogueFree] of cases) {
    const source = getViewingEntries(id, title, year, "no").find(s => s.provider === "Filmoteket" && s.url === url);
    assert.ok(source, title);
    const evidence = getEditionLanguageEvidence(source);
    assert.deepEqual(evidence.catalogueLanguages, [...languages], title);
    assert.equal(evidence.dialogueFree, dialogueFree, title);
    assert.deepEqual(evidence.intertitleLanguages, [], title);
    assert.deepEqual(getFilmGuideCatalogueLanguages([source]).freeCatalogueLanguages, registeredFree ? [...languages].sort() : [], title);
  }
});


test("12.4 non-library language evidence does not promote paid or unavailable editions", () => {
  const cases = [["scenario_the_gospel_according_to_st_matthew_1964","The Gospel According to St. Matthew",1964,"https://filmrommet.no/matteusevangeliet",["en"],[],false,false],["scenario_the_gospel_according_to_st_matthew_1964","The Gospel According to St. Matthew",1964,"https://filmoteket.no/film/181372",["en"],[],false,false],["scenario_the_rules_of_the_game_1939","The Rules of the Game",1939,"https://www.sfanytime.com/no/movie/spelets-regler",["fr"],[],false,false],["scenario_the_straight_story_1999","The Straight Story",1999,"https://www.sfanytime.com/no/movie/the-straight-story",["en"],[],false,false],["scenario_wolfwalkers_2020","Wolfwalkers",2020,"https://tv.apple.com/no/movie/wolfwalkers/umc.cmc.amuoq00hqelfi98j0gvg641x",["en","fr","de","it","ja","pt","ru","es","tr"],[],false,false],["scenario_la_haine_1995","La Haine",1995,"https://www.sfanytime.com/no/movie/la-haine",["fr"],[],false,false],["scenario_moon_2009","Moon",2009,"https://www.sfanytime.com/no/movie/moon",["en"],[],false,false],["scenario_the_machinist_2004","The Machinist",2004,"https://www.sfanytime.com/no/movie/the-machinist",["en"],[],false,false],["scenario_earth_1930","Earth",1930,"https://online.dovzhenkocentre.org/en/product/earth/",[],["uk"],false,true],["scenario_slumdog_millionaire_2008","Slumdog Millionaire",2008,"https://filmoteket.no/film/137206",["en"],[],true,false]] as const;
  for (const [id, title, year, url, languages, intertitles, registeredFree, dialogueFree] of cases) {
    const edition = getViewingEntries(id, title, year, "no").find(s => s.url === url);
    assert.ok(edition, url);
    const evidence = getEditionLanguageEvidence(edition);
    assert.deepEqual(evidence.catalogueLanguages, [...languages], title);
    assert.deepEqual(evidence.intertitleLanguages, [...intertitles], title);
    assert.equal(evidence.dialogueFree, dialogueFree, title);
    assert.deepEqual(getFilmGuideCatalogueLanguages([edition]).freeCatalogueLanguages, registeredFree ? [...languages].sort() : [], title);
  }
});


test("12.5 registered paid audio metadata never qualifies as a free language", () => {
  const cases = [["scenario_resurrection_2025","https://tv.apple.com/no/movie/gjenf%C3%B8delse/umc.cmc.9z6qjot3xggdmpujzx9xzu5i?l=nb",["zh"]],["scenario_pinchcliffe_grand_prix_1975","https://www.sfanytime.com/no/movie/flaklypa-grand-prix",["no"]],["scenario_betrayal_1981","https://www.sfanytime.com/no/movie/loperjenten",["no"]],["scenario_death_is_a_caress_1949","https://www.sfanytime.com/no/movie/doden-er-et-kjartegn",["no"]],["scenario_farewell_my_concubine_1993","https://www.sfanytime.com/no/movie/farewell-my-concubine",["zh"]],["scenario_back_to_the_future_1985","https://www.sfanytime.com/no/movie/back-to-the-future",["en"]],["scenario_blade_runner_1982","https://www.sfanytime.com/no/movie/blade-runner",["en"]],["scenario_pulp_fiction_1994","https://www.sfanytime.com/no/movie/pulp-fiction",["en"]],["scenario_titanic_1997","https://www.sfanytime.com/no/movie/titanic",["en"]],["scenario_the_matrix_1999","https://www.sfanytime.com/no/movie/the-matrix",["en"]],["scenario_forrest_gump_1994","https://www.sfanytime.com/no/movie/forrest-gump",["en"]],["scenario_the_godfather_1972","https://www.sfanytime.com/no/movie/the-godfather",["en"]],["scenario_jaws_1975","https://www.sfanytime.com/no/movie/jaws",["en"]],["scenario_casablanca_1942","https://www.sfanytime.com/no/movie/casablanca",["en"]],["scenario_psycho_1960","https://www.sfanytime.com/no/movie/psycho",["en"]],["scenario_reservoir_dogs_1992","https://www.sfanytime.com/no/movie/reservoir-dogs",["en"]],["scenario_the_wizard_of_oz_1939","https://www.sfanytime.com/no/movie/the-wizard-of-oz",["en"]],["scenario_the_banshees_of_inisherin_2022","https://www.sfanytime.com/no/movie/the-banshees-of-inisherin",["en"]],["scenario_citizen_kane_1941","https://www.sfanytime.com/no/movie/citizen-kane",["en"]],["scenario_breakfast_at_tiffany_s_1961","https://www.sfanytime.com/no/movie/breakfast-at-tiffanys",["en"]],["scenario_lawrence_of_arabia_1962","https://www.sfanytime.com/no/movie/lawrence-of-arabia",["en"]],["scenario_2001_a_space_odyssey_1968","https://www.sfanytime.com/no/movie/2001-a-space-odyssey",["en"]]] as const;
  for (const [id, url, languages] of cases) {
    const offer = registeredOffers.find(o => o.filmId === id && o.market === "no" && o.url === url);
    assert.ok(offer, url);
    assert.deepEqual(getOfferCatalogueLanguages(offer), [...languages]);
    assert.deepEqual(getFilmGuideCatalogueLanguages([], [offer]), { catalogueLanguages: [...languages].sort(), freeCatalogueLanguages: [] });
  }
  const paid = { catalogueLanguages: ["fr"], languageEvidenceUrl: "https://example.com/paid" };
  const library = { ...source, catalogueLanguages: ["en"], languageEvidenceUrl: source.url };
  assert.deepEqual(getFilmGuideCatalogueLanguages([library], [paid]), { catalogueLanguages: ["en","fr"], freeCatalogueLanguages: ["en"] });
  assert.deepEqual(getOfferCatalogueLanguages({ ...paid, languageEvidenceUrl: "http://example.com" }), []);
  assert.deepEqual(getOfferCatalogueLanguages({ ...paid, languageEvidenceUrl: "https://user@example.com" }), []);
  assert.deepEqual(getOfferCatalogueLanguages({ catalogueLanguages: ["fr"] }), []);
});


test("12.6 SF Anytime audio fields stay distinct from free-edition language", () => {
  const cases = [["scenario_my_beautiful_laundrette_1985","https://www.sfanytime.com/no/movie/my-beautiful-laundrette",["en"]],["scenario_chameleon_street_1990","https://www.sfanytime.com/no/movie/chameleon-street",["en"]],["scenario_metropolitan_1990","https://www.sfanytime.com/no/movie/metropolitan",["en"]],["scenario_russian_ark_2002","https://www.sfanytime.com/no/movie/russian-ark",["ru"]],["scenario_cleo_from_5_to_7_1962","https://www.sfanytime.com/no/movie/cleo-from-5-to-7",["fr"]],["scenario_hiroshima_mon_amour_1959","https://www.sfanytime.com/no/movie/hiroshima-mon-amour",["fr"]],["scenario_cold_tracks_1962","https://www.sfanytime.com/no/movie/kalde-spor",["no"]],["scenario_uno_2004","https://www.sfanytime.com/no/movie/uno",["no"]],["scenario_reprise_2006","https://www.sfanytime.com/no/movie/reprise",["no"]],["scenario_the_terminator_1984","https://www.sfanytime.com/no/movie/the-terminator",["en"]],["scenario_toy_story_1995","https://www.sfanytime.com/no/movie/toy-story",["sv","da","en","fi","no"]],["scenario_the_piano_1993","https://www.sfanytime.com/no/movie/the-piano",["en"]],["scenario_moonlight_2016","https://www.sfanytime.com/no/movie/moonlight",["en"]],["scenario_the_social_network_2010","https://www.sfanytime.com/no/movie/the-social-network",["en"]],["scenario_dunkirk_2017","https://www.sfanytime.com/no/movie/dunkirk",["en"]],["scenario_brokeback_mountain_2005","https://www.sfanytime.com/no/movie/brokeback-mountain",["en"]],["scenario_oppenheimer_2023","https://www.sfanytime.com/no/movie/oppenheimer",["en"]],["scenario_anora_2024","https://www.sfanytime.com/no/movie/anora",["en"]],["scenario_perfect_days_2023","https://www.sfanytime.com/no/movie/perfect-days",["ja"]],["scenario_parasite_2019","https://www.sfanytime.com/no/movie/parasite",["ko"]],["scenario_decision_to_leave_2022","https://www.sfanytime.com/no/movie/decision-to-leave",["ko"]],["scenario_drive_my_car_2021","https://www.sfanytime.com/no/movie/drive-my-car",["ja"]],["scenario_fallen_leaves_2023","https://www.sfanytime.com/no/movie/fallen-leaves",["fi"]],["scenario_flee_2021","https://www.sfanytime.com/no/movie/flee",["da"]],["scenario_slumdog_millionaire_2008","https://www.sfanytime.com/no/movie/slumdog-millionaire",["en"]],["scenario_the_pianist_2002","https://www.sfanytime.com/no/movie/the-pianist",["en"]],["scenario_the_big_sick_2017","https://www.sfanytime.com/no/movie/the-big-sick",["en"]],["scenario_capernaum_2018","https://www.sfanytime.com/no/movie/capernaum",["ar"]],["scenario_the_impossible_2012","https://www.sfanytime.com/no/movie/the-impossible",["en"]],["scenario_the_square_2017","https://www.sfanytime.com/no/movie/the-square",["sv"]],["scenario_shoplifters_2018","https://www.sfanytime.com/no/movie/shoplifters",["ja"]],["scenario_the_guilty_2018","https://www.sfanytime.com/no/movie/den-skyldige",["da"]]] as const;
  for (const [id, url, languages] of cases) {
    const offer = registeredOffers.find(o => o.filmId === id && o.market === "no" && o.url === url);
    assert.ok(offer, url);
    assert.deepEqual(getOfferCatalogueLanguages(offer), [...languages], url);
    assert.deepEqual(getFilmGuideCatalogueLanguages([], [offer]), { catalogueLanguages: [...languages].sort(), freeCatalogueLanguages: [] }, url);
  }
});


test("12.7 Apple TV audio tracks remain separate from other providers and free editions", () => {
  const cases = [["scenario_kes_1969","https://tv.apple.com/no/movie/kes/umc.cmc.748tgzbuwa8ov97bcz1z6ekqd",["en"]],["scenario_toy_story_1995","https://tv.apple.com/no/movie/toy-story/umc.cmc.qrdx9s4xrk47f4taowt4tx82",["en"]],["scenario_another_round_2020","https://tv.apple.com/no/movie/another-round/umc.cmc.3mcqgmi9vb3ifxj9r8knajtzr",["da"]],["scenario_the_hunt_2012","https://tv.apple.com/no/movie/the-hunt/umc.cmc.46ha0yistrl29rowoi94t26qq",["da"]],["scenario_close_2022","https://tv.apple.com/no/movie/close/umc.cmc.1ldgkydezahpjwnb60btcr6hl",["fr"]],["scenario_amour_2012","https://tv.apple.com/no/movie/amour/umc.cmc.6unhxgooyohjelip1zcsstgsc",["fr"]],["scenario_city_of_god_2002","https://tv.apple.com/no/movie/city-of-god/umc.cmc.5gm6ep1tkdtkx8nnohlu9of7f",["en","pt"]],["scenario_triangle_of_sadness_2022","https://tv.apple.com/no/movie/triangle-of-sadness/umc.cmc.6oh5rve3nyng22546ojytkc9x",["en"]],["scenario_decision_to_leave_2022","https://tv.apple.com/no/movie/decision-to-leave/umc.cmc.7ikt8jklfvyxvrj5i0r0ola8c",["ko"]],["scenario_perfect_days_2023","https://tv.apple.com/no/movie/perfect-days/umc.cmc.4144icbf4p6lsxokikch0zfzq",["ja"]],["scenario_the_zone_of_interest_2023","https://tv.apple.com/no/movie/the-zone-of-interest/umc.cmc.7kkyptyet8f8uon4ijegjj1di",["de"]],["scenario_inside_out_2015","https://tv.apple.com/no/movie/inside-out/umc.cmc.e8rnwzv7klnnt9d5gq9m45nv",["en","no"]]] as const;
  for (const [id, url, languages] of cases) {
    const offer = registeredOffers.find(o => o.filmId === id && o.market === "no" && o.url === url);
    assert.ok(offer, url);
    assert.deepEqual(getOfferCatalogueLanguages(offer), [...languages], url);
    assert.deepEqual(getFilmGuideCatalogueLanguages([], [offer]), { catalogueLanguages: [...languages].sort(), freeCatalogueLanguages: [] }, url);
  }
  const toy = registeredOffers.filter(o => o.filmId === "scenario_toy_story_1995" && o.market === "no");
  const apple = toy.find(o => o.provider === "Apple TV");
  const sf = toy.find(o => o.provider === "SF Anytime");
  assert.ok(apple && sf);
  assert.deepEqual(getOfferCatalogueLanguages(apple), ["en"]);
  assert.ok(getOfferCatalogueLanguages(sf).includes("no"));
  assert.deepEqual(getFilmGuideCatalogueLanguages([], [apple, sf]).freeCatalogueLanguages, []);
});


test("12.8 SF Anytime Nordic and international audio profiles preserve free edition boundaries", () => {
  const cases = [["scenario_troll_hunter_2010","https://www.sfanytime.com/no/movie/trolljegeren",["no"]],["scenario_inside_out_2015","https://www.sfanytime.com/no/movie/inside-out",["da","no","en","sv","fi"]],["scenario_walle_2008","https://www.sfanytime.com/no/movie/wall-e___-2008",["da","en","fi","no","sv"]],["scenario_amelie_2001","https://www.sfanytime.com/no/movie/amelie-fran-montmartre",["fr"]],["scenario_mommy_2014","https://www.sfanytime.com/no/movie/mommy",["fr"]],["scenario_loveless_2017","https://www.sfanytime.com/no/movie/loveless",["ru"]],["scenario_amour_2012","https://www.sfanytime.com/no/movie/amour",["fr"]],["scenario_crouching_tiger_hidden_dragon_2000","https://www.sfanytime.com/no/movie/crouching-tiger-hidden-dragon",["zh"]],["scenario_a_prophet_2009","https://www.sfanytime.com/no/movie/a-prophet",["fr"]],["scenario_happy_as_lazzaro_2018","https://www.sfanytime.com/no/movie/happy-as-lazzaro",["it"]],["scenario_eo_2022","https://www.sfanytime.com/no/movie/eo",["pl"]],["scenario_a_hero_2021","https://www.sfanytime.com/no/movie/a-hero",["fa"]],["scenario_cold_war_2018","https://www.sfanytime.com/no/movie/cold-war",["pl"]],["scenario_son_of_saul_2015","https://www.sfanytime.com/no/movie/son-of-saul",["hu"]],["scenario_pina_2011","https://www.sfanytime.com/no/movie/pina",["en"]],["scenario_the_eight_mountains_2022","https://www.sfanytime.com/no/movie/le-otto-montagne",["it"]],["scenario_dogtooth_2009","https://www.sfanytime.com/no/movie/dogtooth-",["el"]],["scenario_princess_mononoke_1997","https://www.sfanytime.com/no/movie/princess-mononoke",["da","fi","ja","no"]],["scenario_adam_s_apples_2005","https://www.sfanytime.com/no/movie/adams-abler",["da"]],["scenario_leviathan_2014","https://www.sfanytime.com/no/movie/leviatan",["ru"]],["scenario_the_hunt_2012","https://www.sfanytime.com/no/movie/jagten",["da"]],["scenario_the_celebration_1998","https://www.sfanytime.com/no/movie/festen",["da"]],["scenario_rams_2015","https://www.sfanytime.com/no/movie/rams",["is"]],["scenario_a_somewhat_gentle_man_2010","https://www.sfanytime.com/no/movie/en-ganske-snill-mann",["no"]],["scenario_the_bothersome_man_2006","https://www.sfanytime.com/no/movie/den-brysomme-mannen",["no"]],["scenario_psychobitch_2019","https://www.sfanytime.com/no/movie/psychobitch",["no"]],["scenario_oslo_august_31st_2011","https://www.sfanytime.com/no/movie/oslo-31-august",["no"]],["scenario_gategutter_1949","https://www.sfanytime.com/no/movie/gategutter",["no"]],["scenario_fjols_til_fjells_1957","https://www.sfanytime.com/no/movie/fjols-till-fjells-1957",["no"]],["scenario_de_dodes_tjern_1958","https://www.sfanytime.com/no/movie/de-dodes-tjern",["no"]]] as const;
  for (const [id, url, languages] of cases) {
    const offer = registeredOffers.find(o => o.filmId === id && o.market === "no" && o.url === url);
    assert.ok(offer, url);
    assert.deepEqual(getOfferCatalogueLanguages(offer), [...languages], url);
    assert.deepEqual(getFilmGuideCatalogueLanguages([], [offer]), { catalogueLanguages: [...languages].sort(), freeCatalogueLanguages: [] }, url);
  }
});


test("12.9 international paid audio fields do not change free language results", () => {
  const cases = [["scenario_the_motorcycle_diaries_2004","https://www.sfanytime.com/no/movie/the-motorcycle-diaries",["es"]],["scenario_taxi_2015","https://www.sfanytime.com/no/movie/taxi-teheran",["fa"]],["scenario_in_the_mood_for_love_2000","https://www.sfanytime.com/no/movie/in-the-mood-for-love",["zh"]],["scenario_spirited_away_2001","https://www.sfanytime.com/no/movie/spirited-away",["da","fi","ja","no","sv"]],["scenario_sentimental_value_2025","https://www.sfanytime.com/no/movie/affeksjonsverdi",["no"]],["scenario_another_round_2020","https://www.sfanytime.com/no/movie/druk",["da"]],["scenario_titane_2021","https://www.sfanytime.com/no/movie/titane",["fr"]],["scenario_boy_from_heaven_2022","https://www.sfanytime.com/no/movie/boy-from-heaven",["ar"]],["scenario_close_2022","https://www.sfanytime.com/no/movie/close",["fr"]],["scenario_toni_erdmann_2016","https://www.sfanytime.com/no/movie/toni-erdmann",["de"]],["scenario_woman_at_war_2018","https://www.sfanytime.com/no/movie/woman-at-war",["is"]],["scenario_cinema_paradiso_1988","https://www.sfanytime.com/no/movie/cinema-paradiso",["it"]],["scenario_monster_kore_eda_2023","https://www.sfanytime.com/no/movie/monster-",["ja"]],["scenario_return_to_seoul_2022","https://www.sfanytime.com/no/movie/return-to-seoul",["fr"]],["scenario_evil_does_not_exist_2023","https://www.sfanytime.com/no/movie/evil-does-not-exist",["ja"]],["scenario_saint_omer_2022","https://www.sfanytime.com/no/movie/saint-omer",["fr"]],["scenario_insomnia_1997","https://www.sfanytime.com/no/movie/insomnia-1997",["no"]],["scenario_pelle_the_conqueror_1987","https://www.sfanytime.com/no/movie/pelle-erovraren",["da"]],["scenario_quo_vadis_aida_2020","https://www.sfanytime.com/no/movie/quo-vadis-aida",["bs"]],["scenario_brothers_2015","https://www.sfanytime.com/no/movie/brodre",["no"]],["scenario_homesick_2015","https://www.sfanytime.com/no/movie/de-narmeste",["no"]],["scenario_my_skinny_sister_2015","https://www.sfanytime.com/no/movie/min-lilla-syster",["sv"]],["scenario_burning_2018","https://www.sfanytime.com/no/movie/burning-2018",["ko"]],["scenario_phoenix_2014","https://www.sfanytime.com/no/movie/phoenix",["de"]],["scenario_the_assassin_2015","https://www.sfanytime.com/no/movie/the-assassin",["zh"]]] as const;
  for (const [id, url, languages] of cases) {
    const offer = registeredOffers.find(o => o.filmId === id && o.market === "no" && o.url === url);
    assert.ok(offer, url);
    assert.deepEqual(getOfferCatalogueLanguages(offer), [...languages], url);
    assert.deepEqual(getFilmGuideCatalogueLanguages([], [offer]), { catalogueLanguages: [...languages].sort(), freeCatalogueLanguages: [] }, url);
  }
});


test("13.0 archive silent editions do not invent audio or intertitle language", () => {
  const cases = [["scenario_uncle_josh_at_the_moving_picture_show_1902","Uncle Josh at the Moving Picture Show",1902,"https://www.loc.gov/item/00694324"],["scenario_the_crowd_1928","The Crowd",1928,"https://commons.wikimedia.org/wiki/File%3AThe_Crowd_%281928%29.webm"],["scenario_employees_leaving_browns_atlas_works_sheffield_1901","Employees Leaving Brown's Atlas Works, Sheffield",1901,"https://replay.bfi.org.uk/video/332/1750d95b-70c6-537f-a725-99304d87aff7"],["scenario_mr_west_bolsheviks_1924","The Extraordinary Adventures of Mr. West in the Land of the Bolsheviks",1924,"https://www.mosfilm.ru/cinema/films/neobychaynye-priklyucheniya-mistera-vesta-v-strane-bolshevikov-chem-eto-konchitsya-mister-vest-/"],["scenario_the_cheat_1915","The Cheat",1915,"https://commons.wikimedia.org/wiki/File%3AThe_Cheat_%281915%29.webm"],["scenario_it_1927","It",1927,"https://commons.wikimedia.org/wiki/File%3AIt_%281927%29.webm"],["scenario_wings_1927","Wings",1927,"https://commons.wikimedia.org/wiki/File%3AWings_%281927%29.webm"],["scenario_afgrunden_1910","Afgrunden",1910,"https://commons.wikimedia.org/wiki/File%3AThe_Abyss_%281910%29.webm"]] as const;
  for (const [id, title, year, url] of cases) {
    const edition = getViewingEntries(id, title, year, "no").find(s => s.url === url);
    assert.ok(edition, url);
    assert.deepEqual(getEditionLanguageEvidence(edition), { dialogueFree: true, catalogueLanguages: [], intertitleLanguages: [] }, url);
    assert.equal(getFilmGuideLanguageFlags([edition]).freeDialogueFree, true, url);
    assert.deepEqual(getFilmGuideCatalogueLanguages([edition]).freeCatalogueLanguages, [], url);
    assert.equal(getFreeSubtitleEvidence(edition), undefined, url);
  }
});


test("13.1 archive file descriptions support silent edition classification only", () => {
  const cases = [["scenario_queen_elizabeth_1912","Queen Elizabeth",1912,"https://commons.wikimedia.org/wiki/File:Les_Amours_de_la_reine_%C3%89lisabeth_(1912).webm"],["scenario_rescued_by_rover_1905","Rescued by Rover",1905,"https://elmbridgemuseum.org.uk/online-exhibitions/cecil-hepworth-cinemas-forgotten-pioneer/"],["scenario_life_of_an_american_fireman_1903","Life of an American Fireman",1903,"https://commons.wikimedia.org/wiki/File%3ALife_of_an_American_Fireman_%28original_uncut_version%29.webm"],["scenario_cabiria_1914","Cabiria",1914,"https://commons.wikimedia.org/wiki/File%3ACabiria_%281914%29.webm"],["scenario_uncle_josh_at_the_moving_picture_show_1902","Uncle Josh at the Moving Picture Show",1902,"https://commons.wikimedia.org/wiki/File:Uncle_Josh_at_the_moving_picture_show.webm"]] as const;
  for (const [id, title, year, url] of cases) {
    const edition = getViewingEntries(id, title, year, "no").find(s => s.url === url);
    assert.ok(edition, url);
    assert.deepEqual(getEditionLanguageEvidence(edition), { dialogueFree: true, catalogueLanguages: [], intertitleLanguages: [] }, url);
    assert.equal(getFilmGuideLanguageFlags([edition]).freeDialogueFree, true, url);
    assert.deepEqual(getFilmGuideCatalogueLanguages([edition]).freeCatalogueLanguages, [], url);
  }
});
