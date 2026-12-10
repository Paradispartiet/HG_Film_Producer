// Read-only audit of the actual runtime catalogue, excluding editorial candidates.
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = fileURLToPath(new URL("../", import.meta.url));
const bundle = await build({
  stdin: {
    contents: `
      export { getClassicFilmScenarios, getRepresentationAuditedFilmScenarios } from "./src/ui/data/filmScenarios.ts";
      export { getViewingEntries, getFreeFilmEntries } from "./src/core/filmViewingSources.ts";
      export { getFilmInfoOffers } from "./src/ui/components/FilmInfoPanel.tsx";
      export { getFilmGuideSubtitleFlags } from "./src/core/filmGuideSubtitles.ts";
      export { getFilmViewingCoverage } from "./src/core/filmViewingCoverage.ts";
    `,
    resolveDir: root, loader: "ts", sourcefile: "film-info-runtime-audit.ts",
  },
  bundle: true, platform: "node", format: "esm", write: false, logLevel: "warning",
  loader: { ".css": "empty" },
});
const runtime = await import("data:text/javascript;base64," + Buffer.from(bundle.outputFiles[0].text).toString("base64"));
const scenarios = runtime.getClassicFilmScenarios();
const core = new Set(runtime.getRepresentationAuditedFilmScenarios().map(s => s.id));
assert.equal(new Set(scenarios.map(s => s.id)).size, scenarios.length, "Duplicate runtime film IDs");
assert.equal(core.size, 614, "Unexpected audited core count");
assert.equal(scenarios.length, 646, "Unexpected integrated catalogue count");
assert.ok([...core].every(id => scenarios.some(s => s.id === id)), "Audited film lost");
const market = "no";
const now = Date.now();
const rows = scenarios.map(s => {
  const { title, year } = s.film;
  const sources = runtime.getViewingEntries(s.id, title, year, market);
  const free = runtime.getFreeFilmEntries(s.id, title, year, market);
  const offers = runtime.getFilmInfoOffers(s.id, market, now);
  const flags = runtime.getFilmGuideSubtitleFlags(sources, offers);
  const coverage = runtime.getFilmViewingCoverage(sources, offers.length);
  assert.equal(coverage.free, free.length > 0, `Free filter mismatch: ${s.id}`);
  return {
    id: s.id, title, year, group: core.has(s.id) ? "audited-core" : "norwegian-expansion",
    hasSource: coverage.hasReference,
    hasFree: coverage.free, hasProvider: coverage.paid,
    hasSubscription: coverage.subscription, hasRoute: coverage.hasRoute,
    ...flags,
    onlyOtherSource: coverage.referenceOnly,
    sourceCount: sources.length, freeCount: free.length, providerCount: offers.length,
  };
});
function summarize(group) {
  const count = key => group.filter(r => r[key]).length;
  return { films: group.length, withSource: count("hasSource"), withoutSource: group.length - count("hasSource"),
    withFree: count("hasFree"), withoutFree: group.length - count("hasFree"), withProvider: count("hasProvider"), withSubscription: count("hasSubscription"),
    withRegisteredViewingRoute: count("hasRoute"),
    withoutRegisteredViewingRoute: group.length - count("hasRoute"),
    withNorwegianSubtitlesListed: count("subtitles"), withFreeNorwegianSubtitlesListed: count("freeSubtitles"),
    onlyOtherSource: count("onlyOtherSource") };
}
const result = {
  market, observedAt: new Date(now).toISOString(),
  scope: "Runtime canon only; registered evidence, not verified playback or live availability",
  total: summarize(rows),
  auditedCore: summarize(rows.filter(r => r.group === "audited-core")),
  norwegianExpansion: summarize(rows.filter(r => r.group === "norwegian-expansion")),
  priorities: {
    missingSource: rows.filter(r => !r.hasSource).map(({id,title,year}) => ({id,title,year})),
    withoutViewing: rows.filter(r => !r.hasRoute).map(({id,title,year,onlyOtherSource}) => ({id,title,year,referenceOnly:onlyOtherSource})),
    freeWithoutSubtitleEvidence: rows.filter(r => r.hasFree && !r.freeSubtitles).map(({id,title,year}) => ({id,title,year})),
    withoutFree: rows.filter(r => !r.hasFree).map(({id,title,year}) => ({id,title,year})),
  },
};
console.log(JSON.stringify(process.argv.includes("--summary") ? { ...result, priorities: undefined } : result, null, 2));
