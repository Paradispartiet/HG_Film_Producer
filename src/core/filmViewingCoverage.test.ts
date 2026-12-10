import assert from "node:assert/strict";
import test from "node:test";
import { getFilmViewingCoverage } from "./filmViewingCoverage.js";
import type { ArchiveFilm } from "./filmViewingSources.js";

const source: ArchiveFilm = { title: "Example", year: 2000, provider: "Example", url: "https://example.com/film", kind: "library" };
test("coverage separates references from viewing routes", () => {
  assert.deepEqual(getFilmViewingCoverage([], 0), { free:false, paid:false, subscription:false, hasRoute:false, hasReference:false, withoutViewing:true, referenceOnly:false });
  for (const excluded of [{ catalogueOnly:true }, { kind:"excerpt" as const }, { kind:"unconfirmed" as const }, { access:"screening" as const }]) {
    const flags = getFilmViewingCoverage([{...source,...excluded}], 0);
    assert.equal(flags.withoutViewing,true);
    assert.equal(flags.referenceOnly,true);
    assert.equal(flags.free,false);
  }
  assert.equal(getFilmViewingCoverage([source], 0).hasRoute,true);
  assert.equal(getFilmViewingCoverage([], 1).paid,true);
  assert.equal(getFilmViewingCoverage([{...source,kind:"official",access:"subscription"}], 0).subscription,true);
  assert.equal(getFilmViewingCoverage([{...source,kind:"official",access:"subscription",catalogueOnly:true}], 0).hasRoute,false);
});

test("non-affiliate paid sources require explicit market and direct official access", () => {
  const direct: ArchiveFilm = {...source, kind:"official", access:"paid", market:"no"};
  assert.equal(getFilmViewingCoverage([direct], 0).paid, true);
  assert.equal(getFilmViewingCoverage([direct], 0).free, false);
  assert.equal(getFilmViewingCoverage([direct], 0).hasRoute, true);
  assert.equal(getFilmViewingCoverage([{...direct,catalogueOnly:true}], 0).hasRoute, false);
  assert.equal(getFilmViewingCoverage([{...source,kind:"official",access:"paid"}], 0).hasRoute, false);
  assert.equal(getFilmViewingCoverage([{...direct,kind:"unconfirmed"}], 0).hasRoute, false);
});
