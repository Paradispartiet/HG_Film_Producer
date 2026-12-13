import assert from "node:assert/strict";
import test from "node:test";
import { getFilmGuideSubtitleFlags, getFreeSubtitleEvidence, getFilmGuideLanguageFlags, getEditionLanguageEvidence, getViewingSourceLabelKey, getFilmGuideCatalogueLanguages } from "./filmGuideSubtitles.js";
import { getViewingEntries, type ArchiveFilm } from "./filmViewingSources.js";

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
