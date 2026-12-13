// Read-only audit of the actual runtime catalogue, excluding editorial candidates.
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import { build } from "esbuild";
import { buildResearchProgress, buildFreeResearchProgress } from "./film-info-research-progress.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const bundle = await build({
  stdin: {
    contents: `
      export { getClassicFilmScenarios, getRepresentationAuditedFilmScenarios } from "./src/ui/data/filmScenarios.ts";
      export { getViewingEntries, getFreeFilmEntries, filmViewingSources } from "./src/core/filmViewingSources.ts";
      export { getFilmInfoOffers } from "./src/ui/components/FilmInfoPanel.tsx";
      export { getFilmGuideSubtitleFlags, getFilmGuideLanguageFlags, getFilmGuideCatalogueLanguages } from "./src/core/filmGuideSubtitles.ts";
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
// The same film ID alias must resolve both registered paid offers and free sources.
const treeCanonical = runtime.getFreeFilmEntries("scenario_tree_of_life_2011", "The Tree of Life", 2011, market);
const treeAlias = runtime.getFreeFilmEntries("scenario_the_tree_of_life_2011", "The Tree of Life", 2011, market);
assert.deepEqual(treeAlias, treeCanonical, "Tree of Life alias loses free viewing sources");
assert.ok(treeAlias.some(s => s.url === "https://filmoteket.no/film/162026"), "Known Filmoteket reference not resolved through alias");
assert.equal(new Set(treeAlias.map(s => s.url)).size, treeAlias.length, "Duplicate viewing source through alias");
assert.equal(runtime.getFreeFilmEntries("scenario_the_tree_of_life_2011", "The Tree of Life", 2010, market).length, 0, "Alias must not bypass year check");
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
    ...runtime.getFilmGuideLanguageFlags(sources),
    ...runtime.getFilmGuideCatalogueLanguages(sources, offers),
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
    withDialogueFree: count("dialogueFree"), withFreeDialogueFree: count("freeDialogueFree"), withIntertitles: count("intertitles"), withNorwegianIntertitles: count("norwegianIntertitles"), withFreeNorwegianIntertitles: count("freeNorwegianIntertitles"),
    withCatalogueLanguage: group.filter(r => r.catalogueLanguages.length > 0).length,
    withFreeCatalogueLanguage: group.filter(r => r.freeCatalogueLanguages.length > 0).length,
    withNorwegianCatalogueLanguage: group.filter(r => r.catalogueLanguages.includes("no")).length,
    withFreeNorwegianCatalogueLanguage: group.filter(r => r.freeCatalogueLanguages.includes("no")).length,
    onlyOtherSource: count("onlyOtherSource") };
}
const researchLog = JSON.parse(readFileSync(new URL("../data/film/film-info-research-log.json", import.meta.url), "utf8"));
assert.equal(researchLog.schemaVersion, 1);
assert.equal(researchLog.market, market);
const latestReview = new Map();
const validFreeReviews = new Set(["registered", "lead", "conflict", "not-found"]);
const knownIds = new Set(rows.map(r => r.id));
const validOutcomes = new Set(["free", "paid", "subscription", "negative", "foreign_only", "conflict", "lead", "inconclusive"]);
for (const entry of researchLog.entries) {
  assert.ok(knownIds.has(entry.id), `Unknown research film: ${entry.id}`);
  assert.equal(entry.market, market);
  assert.ok(validOutcomes.has(entry.outcome), `Invalid outcome: ${entry.outcome}`);
  assert.match(entry.reviewedOn, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(entry.urls.length > 0 && entry.urls.every(url => new URL(url).protocol === "https:"));
  assert.ok(entry.note.trim());
  if (entry.freeReview !== undefined) assert.ok(validFreeReviews.has(entry.freeReview), `Invalid free review: ${entry.id}`);
  latestReview.set(entry.id, entry);
}
// Editorial candidates have separate provenance and must never inflate runtime progress.
const candidateLog = JSON.parse(readFileSync(new URL("../data/film/film-info-candidate-research-log.json", import.meta.url), "utf8"));
assert.equal(candidateLog.schemaVersion, 1);
assert.equal(candidateLog.market, market);
for (const entry of candidateLog.entries) {
  assert.ok(entry.id.startsWith("candidate_") && !knownIds.has(entry.id), `Invalid candidate identity: ${entry.id}`);
  assert.equal(entry.market, market);
  assert.ok(validOutcomes.has(entry.outcome));
  assert.match(entry.reviewedOn, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(entry.urls.length > 0 && entry.urls.every(url => new URL(url).protocol === "https:"));
  assert.ok(entry.note.trim());
  assert.ok(runtime.filmViewingSources.some(s => s.id === entry.id && s.catalogueOnly && entry.urls.includes(s.url)), `Missing candidate catalogue reference: ${entry.id}`);
  assert.notEqual(entry.freeReview, "registered");
}
const unresolved = rows.filter(r => !r.hasRoute);
const queueRank = r => !latestReview.has(r.id) ? 0 : ["lead", "conflict", "inconclusive"].includes(latestReview.get(r.id).outcome) ? 1 : 2;
const researchQueue = [...unresolved].sort((a,b) => queueRank(a) - queueRank(b) || a.year - b.year || a.id.localeCompare(b.id)).map(({id,title,year,onlyOtherSource}) => ({id,title,year,referenceOnly:onlyOtherSource,previousReview:latestReview.get(id) ?? null}));
const progress = buildResearchProgress(rows, researchLog.entries);
const freeProgress = buildFreeResearchProgress(rows, researchLog.entries);
const result = {
  market, observedAt: new Date(now).toISOString(),
  scope: "Runtime canon only; registered evidence, not verified playback or live availability",
  total: summarize(rows),
  auditedCore: summarize(rows.filter(r => r.group === "audited-core")),
  norwegianExpansion: summarize(rows.filter(r => r.group === "norwegian-expansion")),
  research: { editorialCandidateAttempts: candidateLog.entries.length, attempts: researchLog.entries.length, uniqueTitles: latestReview.size, unresolvedWithoutLoggedReview: unresolved.filter(r => !latestReview.has(r.id)).length, unresolvedWithLoggedReview: unresolved.filter(r => latestReview.has(r.id)).length },
  researchProgress: progress.summary,
  nextResearchBatch: progress.nextBatch,
  freeResearchProgress: freeProgress.summary,
  nextFreeResearchBatch: freeProgress.nextBatch,
  priorities: {
    researchQueue,
    pendingResearch: progress.pending,
    pendingFreeResearch: freeProgress.pending,
    reviewedRevisit: progress.revisit,
    missingSource: rows.filter(r => !r.hasSource).map(({id,title,year}) => ({id,title,year})),
    withoutViewing: rows.filter(r => !r.hasRoute).map(({id,title,year,onlyOtherSource}) => ({id,title,year,referenceOnly:onlyOtherSource})),
    freeWithoutSubtitleEvidence: rows.filter(r => r.hasFree && !r.freeSubtitles).map(({id,title,year}) => ({id,title,year})),
    withoutFree: rows.filter(r => !r.hasFree).map(({id,title,year}) => ({id,title,year})),
  },
};
console.log(JSON.stringify(process.argv.includes("--summary") ? { ...result, priorities: undefined } : result, null, 2));
