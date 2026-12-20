import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { filmReviews, reviewsForFilm, reviewSources, reviewDiscoveryUrl, reviewDiscoveryTitles } from "./filmReviews.js";
test("English reviews stay available in each supported language without duplication", () => {
  assert.equal(reviewsForFilm("The Machinist",2004,"en").regional.length,2);
  assert.equal(reviewsForFilm("The Machinist",2004,"en").english.length,0);
  for (const language of ["nb","fr","pt"] as const) assert.equal(reviewsForFilm("The Machinist",2004,language).english.length,2);
});
test("review identity includes year and title", () => {
  assert.equal(reviewsForFilm("The Machinist",2005,"en").regional.length,0);
  assert.equal(reviewsForFilm("Another film",2004,"en").regional.length,0);
  assert.equal(reviewsForFilm(" the machinist ",2004,"en").regional.length,2);
});
test("verified article URLs are separate from discovery queries", () => {
  assert.equal(new Set(filmReviews.map(r=>r.url)).size,filmReviews.length);
  for(const r of filmReviews) {
    assert.equal(new URL(r.url).protocol,"https:");
    assert.ok(r.englishSummary.length > 20);
    assert.ok(!r.url.includes("google.com/search"));
  }
  for(const [language,sources] of Object.entries(reviewSources)) {
    assert.ok(sources.length >= 6);
    for(const source of sources) assert.match(reviewDiscoveryUrl(source,"A & B",2000,language as keyof typeof reviewSources),/^https:\/\/www\.google\.com\/search\?q=/);
  }
});
test("Atlas has no candidate button wall and shared film info includes reviews", () => {
  const atlas = readFileSync("src/ui/components/FilmAtlasExperience.tsx","utf8");
  assert.doesNotMatch(atlas,/film-study-candidate-link/);
  assert.match(atlas,/<FilmStudyCandidatePage key=/);
  assert.match(atlas,/<FilmInfoCatalogue/);
  assert.match(readFileSync("src/ui/components/FilmInfoPanel.tsx","utf8"),/<FilmReviewsPanel title=\{title\} year=\{year\} language=\{language\}/);
});

test("regional reviews remain separate from English and candidate films are included", () => {
  assert.equal(reviewsForFilm("The Machinist",2004,"nb").regional.length,2);
  assert.equal(reviewsForFilm("The Machinist",2004,"fr").regional.length,1);
  assert.equal(reviewsForFilm("The Machinist",2004,"pt").regional.length,1);
  assert.equal(reviewsForFilm("Searching",2018,"en").regional.length,3);
  assert.equal(reviewsForFilm("Searching",2018,"nb").english.length,3);
  assert.equal(reviewsForFilm("Searching",2019,"en").regional.length,0);
});

test("festival-year identity is retained for Unfriended and new regional data is visible", () => {
  assert.equal(reviewsForFilm("Unfriended",2014,"en").regional.length,3);
  assert.equal(reviewsForFilm("Unfriended",2015,"en").regional.length,0);
  assert.equal(reviewsForFilm("Host",2020,"pt").english.length,2);
  assert.equal(reviewsForFilm("Searching",2018,"fr").regional.length,1);
  assert.equal(reviewsForFilm("Searching",2018,"fr").english.length,3);
});

test("release dates do not replace the Atlas film identity", () => {
  assert.equal(reviewsForFilm("Pulse",2001,"en").regional.length,1);
  assert.equal(reviewsForFilm("Pulse",2005,"en").regional.length,0);
  assert.equal(reviewsForFilm("Profile",2018,"en").regional.length,2);
  assert.equal(reviewsForFilm("Profile",2021,"en").regional.length,0);
  assert.equal(reviewsForFilm("Timecode",2000,"en").regional.length,1);
  assert.equal(reviewsForFilm("Waking Life",2001,"en").regional.length,2);
});

test("regional discovery searches include documented distribution titles without changing film identity", () => {
  assert.deepEqual(reviewDiscoveryTitles("The Machinist",2004,"nb"),["The Machinist","Maskinisten"]);
  assert.deepEqual(reviewDiscoveryTitles("The Machinist",2004,"pt"),["The Machinist","O Maquinista","O Operário"]);
  assert.deepEqual(reviewDiscoveryTitles("Searching",2018,"pt"),["Searching","Pesquisa Obsessiva","Buscando"]);
  assert.deepEqual(reviewDiscoveryTitles("Searching",2019,"pt"),["Searching"]);
  const source = reviewSources.pt.find(candidate => candidate.domain === "publico.pt");
  assert.ok(source, "Público remains a registered Portuguese-language source");
  const query = new URL(reviewDiscoveryUrl(source,"The Machinist",2004,"pt")).searchParams.get("q");
  assert.equal(query,'site:publico.pt ("The Machinist" OR "O Maquinista" OR "O Operário") 2004 crítica filme');
  assert.equal(reviewsForFilm("O Operário",2004,"pt").regional.length,0);
  assert.equal(reviewsForFilm("The Machinist",2004,"pt").regional.length,1);
});
test("regional backfill retains language, production year and independent sources", () => {
  assert.ok(filmReviews.length >= 31, "Regional backfill baseline must not regress");
  assert.equal(reviewsForFilm("Searching",2018,"nb").regional.length,1);
  assert.equal(reviewsForFilm("Searching",2018,"pt").regional.length,1);
  assert.equal(reviewsForFilm("Pulse",2001,"fr").regional[0]?.publisher,"Le Monde");
  assert.equal(reviewsForFilm("Pulse",2005,"fr").regional.length,0);
  assert.equal(reviewsForFilm("Unfriended",2014,"fr").regional[0]?.published,"2015-06-22");
  assert.equal(reviewsForFilm("Unfriended",2014,"pt").regional.length,1);
  assert.equal(reviewsForFilm("Unfriended",2015,"pt").regional.length,0);
  assert.equal(reviewsForFilm("Unfriended",2014,"pt").english.length,3);
  assert.ok(filmReviews.some(r => r.publisher === "Jornal do Brasil" && r.language === "pt"));
});

test("all eight seeded Atlas films have at least one independently registered non-English review", () => {
  const seeds = [
    ["The Machinist",2004],["Searching",2018],["Pulse",2001],["Unfriended",2014],
    ["Host",2020],["Profile",2018],["Timecode",2000],["Waking Life",2001],
  ] as const;
  for (const [title, year] of seeds) {
    const localCount = (["nb","fr","pt"] as const).reduce((sum,language) => sum + reviewsForFilm(title,year,language).regional.length,0);
    assert.ok(localCount > 0, title + " must have a non-English review");
  }
});
test("localized reviews retain canonical identity even when regional releases occur later", () => {
  assert.equal(reviewsForFilm("Host",2020,"pt").regional.length,1);
  assert.equal(reviewsForFilm("Host",2021,"pt").regional.length,0);
  assert.equal(reviewsForFilm("Profile",2018,"pt").regional.length,1);
  assert.equal(reviewsForFilm("Perfil",2018,"pt").regional.length,0);
  assert.deepEqual(reviewDiscoveryTitles("Profile",2018,"pt"),["Profile","Perfil"]);
  assert.deepEqual(reviewDiscoveryTitles("Timecode",2000,"fr"),["Timecode","Time Code"]);
  assert.equal(reviewsForFilm("Timecode",2000,"fr").regional.length,1);
  assert.equal(reviewsForFilm("Timecode",2001,"fr").regional.length,0);
  assert.equal(reviewsForFilm("Waking Life",2001,"nb").regional[0]?.publisher,"Montages");
  assert.equal(reviewsForFilm("Waking Life",2001,"pt").regional[0]?.publisher,"Folha de S.Paulo");
});

test("all eleven seeded films now have verified English and regional editorial coverage", () => {
  assert.ok(filmReviews.length >= 39);
  for (const [title, year, count] of [["In Vanda's Room",2000,1],["West of the Tracks",2002,2],["A Scanner Darkly",2006,1]] as const) {
    assert.equal(reviewsForFilm(title,year,"en").regional.length,count);
    assert.ok(reviewsForFilm(title,year,"fr").regional.length > 0);
  }
  assert.equal(reviewsForFilm("A Scanner Darkly",2006,"pt").regional[0]?.publisher,"Plano Crítico");
});
test("related editions are visibly distinguished and do not silently match a different Atlas year", () => {
  const {regional,english} = reviewsForFilm("West of the Tracks",2002,"fr");
  assert.equal(regional.length + english.length,3);
  for (const review of [...regional,...english]) {
    assert.match(review.reviewedEdition ?? "", /Expanded 2003 triptych/);
    assert.match(review.reviewedEdition ?? "", /not the shorter 2002 Atlas cut/);
  }
  assert.equal(reviewsForFilm("West of the Tracks",2003,"en").regional.length,0);
  assert.match(readFileSync("src/ui/components/FilmReviewsPanel.tsx","utf8"), /item\.reviewedEdition && <small>/);
});
test("discovery uses regional titles without changing canonical matches", () => {
  assert.deepEqual(reviewDiscoveryTitles("In Vanda's Room",2000,"pt"),["In Vanda's Room","No Quarto da Vanda"]);
  assert.deepEqual(reviewDiscoveryTitles("West of the Tracks",2002,"fr"),["West of the Tracks","À l'ouest des rails"]);
  assert.deepEqual(reviewDiscoveryTitles("A Scanner Darkly",2006,"pt"),["A Scanner Darkly","O Homem Duplo"]);
  assert.equal(reviewsForFilm("O Homem Duplo",2006,"pt").regional.length,0);
});

test("FilmReviews 1.7 expands to two Atlas films with all four language regions", () => {
  assert.ok(filmReviews.length >= 55);
  for (const [title, year] of [["Parasite",2019],["Flee",2021]] as const) {
    for (const language of ["en","nb","fr","pt"] as const) {
      const {regional,english} = reviewsForFilm(title,year,language);
      assert.ok(regional.length >= 1, title + " " + language);
      assert.ok(regional.every(r => r.language === language));
      assert.ok(english.every(r => r.language === "en"));
      assert.equal(english.length, language === "en" ? 0 : reviewsForFilm(title,year,"en").regional.length);
    }
    assert.equal(reviewsForFilm(title,year+1,"en").regional.length,0);
  }
});
test("new regional titles are discovery-only and preserve the Atlas identity", () => {
  assert.deepEqual(reviewDiscoveryTitles("Parasite",2019,"nb"),["Parasite","Parasitt"]);
  assert.deepEqual(reviewDiscoveryTitles("Parasite",2019,"pt"),["Parasite","Parasita"]);
  assert.deepEqual(reviewDiscoveryTitles("Flee",2021,"nb"),["Flee","Flukt","Flugt"]);
  assert.ok(reviewDiscoveryTitles("Flee",2021,"pt").includes("Flee — A Fuga"));
  assert.equal(reviewsForFilm("Parasitt",2019,"nb").regional.length,0);
  assert.equal(reviewsForFilm("Flukt",2021,"nb").regional.length,0);
});
test("regional gaps are filled without confusing remakes or replacing prior reviews", () => {
  for (const [title,year,language,publisher] of [
    ["Host",2020,"nb","CINEMA"],["Host",2020,"fr","Cineuropa"],["Pulse",2001,"pt","Plano Crítico"],
    ["In Vanda's Room",2000,"pt","Metropolis"],["Timecode",2000,"pt","Folha de S.Paulo"],
    ["A Scanner Darkly",2006,"pt","Folha de S.Paulo"],["Waking Life",2001,"en","The Guardian"],
    ["Profile",2018,"en","The Guardian"],
  ] as const) {
    assert.ok(reviewsForFilm(title,year,language).regional.some(r => r.publisher === publisher), title);
  }
  assert.equal(reviewsForFilm("Pulse",2006,"pt").regional.length,0);
  assert.ok(reviewsForFilm("A Scanner Darkly",2006,"pt").regional.some(r => r.publisher === "Plano Crítico"));
  assert.match(reviewsForFilm("Parasite",2019,"fr").regional[0]?.englishSummary ?? "",/accessible introduction/);
  assert.match(reviewsForFilm("Flee",2021,"fr").regional[0]?.englishSummary ?? "",/subscription/);
});

test("FilmReviews 1.8 adds full press-region coverage for three Atlas films", () => {
  assert.ok(filmReviews.length >= 67);
  for (const [title, year] of [["Oppenheimer",2023],["Anora",2024],["Sentimental Value",2025]] as const) {
    for (const language of ["en","nb","fr","pt"] as const) {
      const {regional,english,translated} = reviewsForFilm(title,year,language);
      assert.ok(regional.length >= 1, title + " " + language);
      assert.ok(regional.every(r => r.language === language));
      assert.equal(english.length, language === "en" ? 0 : reviewsForFilm(title,year,"en").regional.length);
      assert.equal(translated.length, language === "en" ? 1 : 0);
    }
    assert.equal(reviewsForFilm(title,year+1,"en").regional.length,0);
  }
  assert.deepEqual(reviewDiscoveryTitles("Sentimental Value",2025,"nb"),["Sentimental Value","Affeksjonsverdi"]);
  assert.deepEqual(reviewDiscoveryTitles("Sentimental Value",2025,"fr"),["Sentimental Value","Valeur sentimentale"]);
  assert.deepEqual(reviewDiscoveryTitles("Sentimental Value",2025,"pt"),["Sentimental Value","Valor Sentimental"]);
  assert.equal(reviewsForFilm("Affeksjonsverdi",2025,"nb").regional.length,0);
});
test("publisher English editions are separate links to the same review, not extra article records", () => {
  const translations = filmReviews.filter(r => r.englishUrl);
  assert.ok(translations.length >= 3);
  const urls = new Set(filmReviews.map(r => r.url));
  for (const r of translations) {
    assert.notEqual(r.language,"en");
    assert.ok(r.englishUrl);
    const original = new URL(r.url);
    const english = new URL(r.englishUrl);
    assert.equal(english.protocol,"https:");
    assert.equal(english.hostname,original.hostname);
    assert.ok(!urls.has(r.englishUrl), "English edition must not duplicate a registered article or translation");
    urls.add(r.englishUrl);
    const en = reviewsForFilm(r.filmTitle,r.year,"en");
    assert.ok(en.translated.includes(r));
    assert.ok(!en.regional.includes(r));
    assert.ok(reviewsForFilm(r.filmTitle,r.year,r.language).regional.includes(r));
  }
  const panel = readFileSync("src/ui/components/FilmReviewsPanel.tsx","utf8");
  assert.match(panel,/item\.englishUrl && <a href=\{item\.englishUrl\}/);
  assert.match(panel,/groups\.translated\.length > 0 && reviewGroup\(ui\.translated,groups\.translated\)/);
  assert.match(panel,/aria-label=\{\x60\$\{ui\.englishEdition\}/);
});

test("FilmReviews 1.9 adds three Atlas identities with coverage in all four regions", () => {
  assert.ok(filmReviews.length >= 83);
  for (const [title, year] of [["Drive My Car",2021],["Perfect Days",2023],["Anatomy of a Fall",2023]] as const) {
    for (const language of ["en","nb","fr","pt"] as const) {
      const {regional,english} = reviewsForFilm(title,year,language);
      assert.ok(regional.length >= 1, title + " " + language);
      assert.ok(regional.every(r => r.language === language));
      assert.equal(english.length, language === "en" ? 0 : reviewsForFilm(title,year,"en").regional.length);
    }
    assert.equal(reviewsForFilm(title,year+1,"en").regional.length,0);
    const regional = reviewsForFilm(title,year,"pt").regional;
    assert.ok(regional.some(r => r.publisher === "Folha de S.Paulo"));
    assert.ok(regional.some(r => r.publisher === "Observador"));
  }
});
test("regional release titles remain discovery-only and the new English edition is not double counted", () => {
  assert.ok(reviewDiscoveryTitles("Drive My Car",2021,"pt").includes("Conduz o Meu Carro"));
  assert.deepEqual(reviewDiscoveryTitles("Perfect Days",2023,"pt"),["Perfect Days","Dias Perfeitos"]);
  assert.deepEqual(reviewDiscoveryTitles("Anatomy of a Fall",2023,"nb"),["Anatomy of a Fall","Fritt fall"]);
  assert.deepEqual(reviewDiscoveryTitles("Anatomy of a Fall",2023,"fr"),["Anatomy of a Fall","Anatomie d’une chute"]);
  assert.equal(reviewsForFilm("Fritt fall",2023,"nb").regional.length,0);
  const result = reviewsForFilm("Perfect Days",2023,"en");
  assert.equal(result.regional.length,2);
  assert.equal(result.translated.length,1);
  assert.equal(result.translated[0]?.publisher,"Le Monde");
  assert.match(result.translated[0]?.englishUrl ?? "",/lemonde\.fr\/en\/culture\//);
  assert.equal(reviewsForFilm("Perfect Days",2023,"fr").regional.length,1);
  assert.ok(!!reviewsForFilm("Perfect Days",2023,"fr").regional[0]?.englishUrl);
});

test("FilmReviews 2.0 crosses one hundred articles and adds four canonical films with all regions", () => {
  assert.ok(filmReviews.length >= 103);
  assert.ok(new Set(filmReviews.map(r => r.filmTitle + ":" + r.year)).size >= 23);
  for (const [title, year] of [["Fallen Leaves",2023],["Flow",2024],["The Boy and the Heron",2023],["Decision to Leave",2022]] as const) {
    for (const language of ["nb","en","fr","pt"] as const) {
      const {regional,english} = reviewsForFilm(title,year,language);
      assert.ok(regional.length > 0,title + " " + language);
      assert.ok(regional.every(r => r.language === language));
      assert.equal(english.length, language === "en" ? 0 : reviewsForFilm(title,year,"en").regional.length);
    }
    assert.equal(reviewsForFilm(title,year+1,"en").regional.length,0);
    const pt = reviewsForFilm(title,year,"pt").regional;
    assert.ok(pt.some(r => r.publisher === "Folha de S.Paulo"));
    assert.ok(pt.some(r => r.publisher === "Observador" || r.publisher === "Cinema Sétima Arte"));
  }
});
test("new distribution titles guide searches without altering canonical identity or subscriber qualification", () => {
  assert.deepEqual(reviewDiscoveryTitles("Fallen Leaves",2023,"pt"),["Fallen Leaves","Folhas de Outono","Folhas Caídas"]);
  assert.deepEqual(reviewDiscoveryTitles("The Boy and the Heron",2023,"nb"),["The Boy and the Heron","Gutten og hegren"]);
  assert.ok(reviewDiscoveryTitles("Flow",2024,"fr").includes("Flow, le chat qui n’avait plus peur de l’eau"));
  assert.deepEqual(reviewDiscoveryTitles("Decision to Leave",2022,"pt"),["Decision to Leave","Decisão de Partir"]);
  assert.equal(reviewsForFilm("Gutten og hegren",2023,"nb").regional.length,0);
  assert.equal(reviewsForFilm("Fallen Leaves",2024,"pt").regional.length,0);
  const flow = reviewsForFilm("Flow",2024,"nb").regional.find(r=>r.publisher === "Morgenbladet");
  assert.match(flow?.englishSummary ?? "",/accessible introduction/);
  assert.match(flow?.englishSummary ?? "",/subscription/);
});
