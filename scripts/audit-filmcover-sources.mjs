#!/usr/bin/env node
/**
 * Independent source availability audit. Run from repository root:
 * node scripts/audit-filmcover-sources.mjs [--offline]
 * No image downloads, no rights clearance and no changes to registry.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile("src/core/filmCoverRegistry.ts", "utf8");
const match = source.match(/export const filmCovers: readonly FilmCover\[\] = (\[[\s\S]*?\]);/);
assert.ok(match, "Cannot locate JSON cover registry");
const covers = JSON.parse(match[1]);
assert.equal(new Set(covers.map(c => c.filmId)).size, covers.length, "Duplicate film IDs");
const contract = JSON.parse(await readFile("data/film/film_history_representation_coverage_v1.json", "utf8"));
assert.ok(Array.isArray(contract.scenario_reviews), "Missing audited Atlas catalogue");
const catalogueIds = new Set(contract.scenario_reviews.map(row => row.scenario_id));
assert.ok(catalogueIds.size > 0, "Empty audited Atlas catalogue");
const orphanIds = covers.filter(cover => !catalogueIds.has(cover.filmId)).map(cover => cover.filmId);
assert.deepEqual(orphanIds, [], "Cover records missing from audited Atlas catalogue");
const offline = process.argv.includes("--offline");
const normalized = text => text.replaceAll("_", " ").normalize("NFC").trim();
const groups = new Map();
for (const cover of covers) {
  assert.ok(cover.file && cover.credit && cover.evidence && cover.reviewedOn);
  assert.ok(cover.width > 0 && cover.height > 0);
  const title = "File:" + normalized(cover.file);
  const group = groups.get(title) ?? [];
  group.push(cover);
  groups.set(title, group);
}
assert.equal(groups.size, covers.length, "Duplicate source files assigned to different films");
console.log("Registry: " + covers.length + " films; " + groups.size + " distinct Commons files; all IDs match the audited Atlas catalogue (" + catalogueIds.size + " films).");
if (!offline) {
  const titles = [...groups.keys()];
  const result = [];
  for (let start = 0; start < titles.length; start += 20) {
    const batch = titles.slice(start, start + 20);
    const url = new URL("https://commons.wikimedia.org/w/api.php");
    url.search = new URLSearchParams({
      action: "query", format: "json", formatversion: "2",
      prop: "imageinfo", iiprop: "url|size|mime", redirects: "1",
      titles: batch.join("|")
    });
    let data;
    try {
      const response = await fetch(url, {headers: {"User-Agent": "HGFilmProducer-FilmCoverAudit/1.0 (https://github.com/Paradispartiet/HG_Film_Producer)"}, signal: AbortSignal.timeout(25000)});
      if (!response.ok) throw Error("HTTP " + response.status);
      data = await response.json();
      if (data.error || !data.query?.pages) throw Error("Unexpected API response");
    } catch (error) {
      for (const title of batch) for (const cover of groups.get(title)) result.push({filmId: cover.filmId, file: cover.file, state: "request-failed", detail: String(error)});
      continue;
    }
    const mapped = new Map([...(data.query.normalized ?? []), ...(data.query.redirects ?? [])].map(x => [x.from, x.to]));
    for (const title of batch) {
      let current = title;
      for (let depth = 0; depth < 10 && mapped.has(current); depth++) current = mapped.get(current);
      const page = data.query.pages.find(x => normalized(x.title) === normalized(current));
      const info = page?.imageinfo?.[0];
      for (const cover of groups.get(title)) {
        const state = !info ? "missing-or-unavailable" :
          !info.mime?.startsWith("image/") ? "not-image" :
          info.width !== cover.width || info.height !== cover.height ? "dimensions-changed" : "metadata-matches";
        result.push({filmId: cover.filmId, file: cover.file, state, canonicalTitle: page?.title, actual: info ? {width: info.width, height: info.height, mime: info.mime, url: info.url} : null});
      }
    }
  }
  const summary = result.reduce((counts, row) => (counts[row.state] = (counts[row.state] ?? 0) + 1, counts), {});
  console.log(JSON.stringify({scope: "Commons metadata only; not actual browser loading or rights review", summary, records: result}, null, 2));
  if (result.some(row => row.state !== "metadata-matches")) process.exitCode = 1;
}
