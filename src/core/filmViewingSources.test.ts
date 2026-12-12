import assert from "node:assert/strict";
import test from "node:test";
import { filmViewingSources, getViewingEntries, getFreeFilmEntries, isFullFilm } from "./filmViewingSources.js";

test("registered viewing sources have distinct HTTPS URLs", () => {
  const urls = filmViewingSources.map(film => film.url);
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.every(url => new URL(url).protocol === "https:"));
});

test("paid, institutional and cinema sources cannot count as free even without catalogue flag", () => {
  for (const access of ["paid", "institution", "screening", "cinema"] as const) {
    assert.equal(isFullFilm({ title: "Fixture", year: 2000, provider: "Fixture", url: "https://example.com", kind: "official", access }), false);
  }
  for (const [id, title, year] of [
    ["scenario_hunger_1966", "Sult", 1966],
    ["scenario_pinchcliffe_grand_prix_1975", "Flåklypa Grand Prix", 1975],
    ["scenario_farewell_solidarity_1985", "Adjø solidaritet", 1985],
    ["scenario_x_1986", "X", 1986],
    ["scenario_reprise_2006", "Reprise", 2006],
  ] as const) {
    const entries = getViewingEntries(id, title, year, "no");
    assert.ok(entries.some(film => film.access && !isFullFilm(film)), id);
  }
});

test("catalogue entries, excerpts and unconfirmed copies do not count as free", () => {
  const base = { title: "Fixture", year: 2000, provider: "Fixture", url: "https://example.com" };
  assert.equal(isFullFilm({ ...base, kind: "library", catalogueOnly: true }), false);
  assert.equal(isFullFilm({ ...base, kind: "excerpt" }), false);
  assert.equal(isFullFilm({ ...base, kind: "unconfirmed" }), false);
  assert.equal(isFullFilm({ ...base, kind: "library" }), true);
  assert.equal(isFullFilm({ ...base, kind: "archive" }), true);
  assert.equal(isFullFilm({ ...base, kind: "official" }), true);
});

test("Norwegian library sources respect market, film ID and year", () => {
  const id = "scenario_ninjababy_2021";
  assert.ok(getFreeFilmEntries(id, "Ninjababy", 2021, "no").some(film => film.provider === "Filmoteket"));
  assert.ok(!getFreeFilmEntries(id, "Ninjababy", 2021, "uk").some(film => film.provider === "Filmoteket"));
  assert.equal(getFreeFilmEntries("wrong_id", "Ninjababy", 2021, "no").length, 0);
  assert.equal(getFreeFilmEntries(id, "Ninjababy", 2020, "no").length, 0);
});

test("mixed archive sources keep unconfirmed copies out of the free filter", () => {
  const args = ["scenario_rescued_by_rover_1905", "Rescued by Rover", 1905, "no"] as const;
  assert.ok(getViewingEntries(...args).some(film => film.kind === "unconfirmed"));
  const free = getFreeFilmEntries(...args);
  assert.ok(free.some(film => film.provider === "Elmbridge Museum"));
  assert.ok(free.every(isFullFilm));
});

test("only actual scenario IDs contribute to the registered free-route milestone", () => {
  const free = filmViewingSources.filter(film => film.id?.startsWith("scenario_") && isFullFilm(film));
  assert.ok(free.length >= 200);
  assert.ok(filmViewingSources.filter(film => film.id?.startsWith("candidate_")).every(film => !isFullFilm(film)));
});

test("recent archive and territorial reviews do not turn uncertain access into a free route", () => {
  for (const [id, title, year, provider] of [
    ["scenario_true_romance_1993", "True Romance", 1993, "Plex"],
    ["scenario_atlantis_1913", "Atlantis", 1913, "Det Danske Filminstitut / Stumfilm.dk"],
    ["scenario_earth_1930", "Earth", 1930, "Dovzhenko Centre Online"],
    ["scenario_enthusiasm_1930", "Enthusiasm", 1930, "Dovzhenko Centre Online"],
    ["scenario_the_phantom_carriage_1921", "The Phantom Carriage", 1921, "Open Classic Cinema"],
    ["scenario_the_fall_of_the_romanov_dynasty_1927", "The Fall of the Romanov Dynasty", 1927, "Plex"],
    ["scenario_holy_spider_2022", "Holy Spider", 2022, "Norsk filmklubbforbund"],
    ["scenario_bicycle_thieves_1948", "Bicycle Thieves", 1948, "Cinemateket"],
  ] as const) {
    const entries = getViewingEntries(id, title, year, "no").filter(film => film.provider === provider);
    assert.ok(entries.length > 0, id);
    assert.ok(entries.every(film => !isFullFilm(film)), id);
    assert.ok(getFreeFilmEntries(id, title, year, "no").every(film => film.provider !== provider), id);
  }
});

test("multiple archive editions are counted as routes, not distinct films", () => {
  const free = getFreeFilmEntries("scenario_blacksmith_scene_1893", "Blacksmith Scene", 1893, "no");
  assert.ok(free.filter(film => film.provider === "Wikimedia Commons").length >= 2);
  assert.equal(new Set(free.map(film => film.id)).size, 1);
});

test("viewing registry has no duplicate canonical URLs or Plex sharing parameters", () => {
  const keys = filmViewingSources.map(film => {
    const url = new URL(film.url);
    for (const key of [...url.searchParams.keys()]) {
      const tracking = key.startsWith("utm_") || key === "fbclid" || key === "gclid";
      const plexSharing = url.hostname === "watch.plex.tv" && (key.startsWith("context.") || ["supportsMentions", "supportsPublicPosts", "supportsUdpDiscussionUgcCards", "detailsSource"].includes(key));
      assert.ok(!plexSharing, film.url);
      if (tracking || plexSharing) url.searchParams.delete(key);
    }
    url.searchParams.sort();
    return url.hostname.replace(/^www\./, "") + decodeURIComponent(url.pathname).replace(/\/$/, "") + url.search;
  });
  assert.equal(new Set(keys).size, keys.length);
  // Keep meaningful identifiers, including Filmarkivet filmid and YouTube v.
});

test("10.0 territorial conflicts retain references but not free offers", () => {
  for (const [id, title, year] of [
    ["scenario_requiem_for_a_dream_2000", "Requiem for a Dream", 2000],
    ["scenario_detachment_2011", "Detachment", 2011],
    ["scenario_buffalo_66_1998", "Buffalo '66", 1998],
  ] as const) {
    assert.ok(getViewingEntries(id, title, year, "no").some(s => s.provider === "Plex" && s.catalogueOnly));
    assert.ok(getFreeFilmEntries(id, title, year, "no").every(s => s.provider !== "Plex"));
  }
  const goodTime = getViewingEntries("scenario_good_time_2017", "Good Time", 2017, "no").find(s => s.provider === "Viaplay");
  assert.ok(goodTime && goodTime.access === "subscription" && goodTime.norwegianSubtitlesListed && !isFullFilm(goodTime));
});
