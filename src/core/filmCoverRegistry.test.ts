import { test } from "node:test";
import assert from "node:assert/strict";
import { canDisplayFilmCover, canEmbedCover, coverImage, coverSource, filmCovers, getFilmCover } from "./filmCoverRegistry.js";

test("pilot covers use unique canonical IDs and preserve source provenance", () => {
  assert.equal(filmCovers.length, 74);
  assert.equal(filmCovers.filter(canEmbedCover).length, 62);
  assert.equal(new Set(filmCovers.map(cover => cover.filmId)).size, filmCovers.length);
  for (const cover of filmCovers) {
    assert.equal(getFilmCover(cover.filmId), cover);
    if (cover.status === "source-reviewed-public-domain") assert.ok(cover.lastAuthorDeath !== null && cover.lastAuthorDeath <= 1955);
    assert.ok(cover.width > 0 && cover.height > 0);
    assert.ok(cover.credit && cover.evidence && cover.reviewedOn);
    assert.equal(new URL(coverImage(cover)).hostname, "commons.wikimedia.org");
    assert.equal(decodeURIComponent(new URL(coverSource(cover)).pathname), "/wiki/File:" + cover.file);
  }
});
test("unreviewed or different editions never inherit a poster", () => {
  assert.equal(getFilmCover("scenario_frankenstein_2025"), undefined);
  assert.equal(getFilmCover("scenario_psycho_1998"), undefined);
  assert.equal(getFilmCover(""), undefined);
});

test("Japan-only record links to the source rather than embedding", () => {
  const cover = getFilmCover("scenario_tokyo_story_1953");
  assert.ok(cover);
  assert.equal(canEmbedCover(cover), false);
});

test("explicit Norway restriction keeps Psycho source-only", () => {
  const cover = getFilmCover("scenario_psycho_1960");
  assert.ok(cover);
  assert.equal(canEmbedCover(cover), false);
});

test("American release poster remains tied to the original Japanese film", () => {
  const cover = getFilmCover("scenario_seven_samurai_1954");
  assert.ok(cover);
  assert.equal(cover.posterYear, 1956);
  assert.equal(getFilmCover("scenario_the_magnificent_seven_1960"), undefined);
});

test("1927 It poster never attaches to the modern horror remake", () => {
  assert.equal(getFilmCover("scenario_it_1927")?.posterYear, 1927);
  assert.equal(getFilmCover("scenario_it_2017"), undefined);
});

test("historical release and special poster variants retain their identity", () => {
  assert.equal(getFilmCover("scenario_napoleon_1927")?.posterYear, 1929);
  assert.equal(getFilmCover("scenario_napoleon_2023"), undefined);
  assert.ok(getFilmCover("scenario_night_of_the_living_dead_1968")?.evidence.includes("variant only"));
});

test("Danish Blue Angel poster remains source-only while origin rights are unclear", () => {
  const cover = getFilmCover("scenario_the_blue_angel_1930");
  assert.ok(cover);
  assert.equal(canEmbedCover(cover), false);
});

test("historical promotional leaflet and territorial holds", () => {
  assert.equal(getFilmCover("scenario_the_great_train_robbery_1903")?.posterYear, 1903);
  for (const id of ["scenario_snow_white_and_the_seven_dwarfs_1937", "scenario_ugetsu_1953"]) {
    const cover = getFilmCover(id);
    assert.ok(cover);
    assert.equal(canEmbedCover(cover), false);
  }
});

test("CC BY 4.0 requires explicit license URL; uncertain Kelly Gang poster stays source-only", () => {
  const atlantis = getFilmCover("scenario_atlantis_1913");
  assert.ok(atlantis);
  assert.equal(canEmbedCover(atlantis), true);
  const { licenseUrl: omittedLicense, ...withoutLicense } = atlantis;
  assert.equal(omittedLicense, "https://creativecommons.org/licenses/by/4.0/");
  assert.equal(canEmbedCover(withoutLicense), false);
  const kelly = getFilmCover("scenario_the_story_of_the_kelly_gang_1906");
  assert.ok(kelly);
  assert.equal(canEmbedCover(kelly), false);
});

test("archival flyer with unverified underlying rights must remain source only", () => {
  const flyer = getFilmCover("scenario_the_red_shoes_1948");
  assert.ok(flyer);
  assert.equal(flyer.assetKind, "promotional-flyer");
  assert.equal(canEmbedCover(flyer), false);
});

test("Jaws uses the specific documented JPEG rather than a different variant", () => {
  const cover = getFilmCover("scenario_jaws_1975");
  assert.ok(cover);
  assert.equal(cover.file, "Jaws_movie_poster.jpg");
  assert.equal(cover.width, 2395);
  assert.equal(cover.height, 3600);
  assert.ok(cover.evidence.includes("Contradictory territory tables"));
});

test("origin-country status does not imply US clearance", () => {
  const cover = getFilmCover("scenario_the_battle_of_algiers_1966");
  assert.ok(cover);
  assert.equal(cover.originCountry, "Algeria");
  assert.equal(canEmbedCover(cover), false);
});

test("new poster sources preserve release years and unresolved rights holds", () => {
  assert.equal(getFilmCover("scenario_la_strada_1954")?.posterYear, 1956);
  assert.equal(getFilmCover("scenario_12_angry_men_1957")?.height, 2907);
  const orochi = getFilmCover("scenario_orochi_1925");
  assert.ok(orochi);
  assert.equal(canEmbedCover(orochi), false);
});

test("Wonderful Life uses canonical original poster file, not the redirect or movie still", () => {
  const cover = getFilmCover("scenario_it_s_a_wonderful_life_1946");
  assert.ok(cover);
  assert.equal(cover.file, "It\x27s_a_Wonderful_Life_(1946_poster).jpeg");
  assert.equal(cover.height, 3000);
});

test("Aguirre retains the original film identity and US release poster year", () => {
  const cover = getFilmCover("scenario_aguirre_the_wrath_of_god_1972");
  assert.ok(cover);
  assert.equal(cover.posterYear, 1977);
  assert.equal(cover.width, 1832);
  assert.equal(cover.height, 2702);
  assert.equal(cover.status, "public-domain-us");
});

test("Soviet silent-film posters preserve historical edition and rights evidence", () => {
  const mother = getFilmCover("scenario_mother_1926");
  assert.ok(mother);
  assert.equal(mother.width, 3210);
  assert.equal(mother.height, 4000);
  assert.equal(canEmbedCover(mother), true);
  const october = getFilmCover("scenario_october_1928");
  assert.ok(october);
  assert.equal(october.posterYear, 1927);
  assert.equal(october.assetKind, "withdrawn-poster");
  assert.equal(canEmbedCover(october), true);
  const enthusiasm = getFilmCover("scenario_enthusiasm_1930");
  assert.ok(enthusiasm);
  assert.equal(enthusiasm.posterYear, 1931);
  assert.equal(enthusiasm.originCountry, "Ukraine");
  assert.equal(canEmbedCover(enthusiasm), false);
  for (const id of ["scenario_ashes_and_diamonds_1958", "scenario_viridiana_1961"]) {
    const cover = getFilmCover(id);
    assert.ok(cover);
    assert.equal(canEmbedCover(cover), false);
  }
});

test("Breakfast at Tiffany's uses the audited original image dimensions", () => {
  const cover = getFilmCover("scenario_breakfast_at_tiffany_s_1961");
  assert.ok(cover);
  assert.equal(cover.width, 1904);
  assert.equal(cover.height, 2938);
});

test("Cœur fidèle preserves the source and does not confuse producer with poster artist", () => {
  const cover = getFilmCover("scenario_coeur_fidele_1923");
  assert.ok(cover);
  assert.equal(cover.file, "Cœur_fidèle_(1923),_affiche.jpg");
  assert.equal(cover.lastAuthorDeath, null);
  assert.equal(cover.width, 590);
  assert.equal(cover.height, 801);
  assert.equal(canEmbedCover(cover), true);
});

test("ordinary builds never embed pilot images; explicit preview still respects source-only holds", () => {
  for (const cover of filmCovers) {
    assert.equal(canDisplayFilmCover(cover), false);
    assert.equal(canDisplayFilmCover(cover, false), false);
    assert.equal(canDisplayFilmCover(cover, true), canEmbedCover(cover));
  }
});
