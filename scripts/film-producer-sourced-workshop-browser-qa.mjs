#!/usr/bin/env node
/**
 * Targeted browser interaction QA for all 1,938 film-workshop decisions.
 * No new workflow job; not a substitute for physical iPad or editorial review.
 */
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { build } from "esbuild";
import { chromium, webkit } from "playwright";

const tablet = process.argv.includes("--webkit");
const SITE = process.env.FILMWORK_QA_URL ?? "http://127.0.0.1:4173/HG_Film_Producer/";
const REPORT_DIR = resolve(tablet ? "ipad-webkit-qa-artifacts" : "browser-qa-artifacts");
const languages = ["en", "nb", "fr", "pt"];
const statuses = {
  en: ["The sources point to a different production choice", "Supported by the cited production evidence"],
  nb: ["Kildene peker mot et annet produksjonsvalg", "Valget støttes av de oppgitte produksjonskildene"],
  fr: ["Les sources indiquent un autre choix de production", "Choix confirmé par les sources de production"],
  pt: ["As fontes indicam outra escolha de produção", "Escolha sustentada pelas fontes de produção"],
};
const draftStatuses = {
  en: ["Consider the recommended choice in this draft exercise", "Recommended choice in this draft exercise"],
  nb: ["Vurder det anbefalte valget i denne utkastøvelsen", "Anbefalt valg i denne utkastøvelsen"],
  fr: ["Examiner le choix recommandé dans cet exercice provisoire", "Choix recommandé dans cet exercice provisoire"],
  pt: ["Considerar a escolha recomendada neste exercício provisório", "Escolha recomendada neste exercício provisório"],
};
const missingConsequence = {
  en: "An individual consequence has not yet been authored for this alternative.",
  nb: "En individuell konsekvensforklaring er ennå ikke skrevet for dette alternativet.",
  fr: "Une conséquence individuelle n’a pas encore été rédigée pour cette option.",
  pt: "Ainda não foi redigida uma consequência individual para esta alternativa.",
};
const failures = [], passed = [];

async function bundle(path) {
  const result = await build({ entryPoints: [path], bundle: true, platform: "node", format: "esm", write: false, logLevel: "warning" });
  assert.equal(result.outputFiles.length, 1);
  return import("data:text/javascript;base64," + Buffer.from(result.outputFiles[0].text).toString("base64"));
}

const [data, scenarios, briefs, norwegian] = await Promise.all([
  bundle("src/ui/data/scenarioProductionSourceWorkshops.ts"),
  bundle("src/ui/data/filmScenarios.ts"),
  bundle("src/ui/data/scenarioProductionBriefs.ts"),
  bundle("src/ui/data/scenarioProductionSourceWorkshopsNorwegianCanon.ts"),
]);
const { norwegianCanonStrategyReflection } = await bundle('src/ui/data/norwegianCanonStrategyReflection.ts');
const { norwegianCanonReferenceStrategies } = await bundle('src/ui/data/norwegianCanonStrategyEvaluation.ts');
const { internationalWorkshopDepth } = await bundle('src/ui/data/internationalWorkshopDepth.ts');
const catalogue = scenarios.getClassicFilmScenarios();
const draftIds = new Set(norwegian.norwegianCanonSourceWorkshops.map(w => w.scenarioId));
const cases = data.SOURCE_BACKED_CASE_WORKSHOPS.map(workshop => {
  const scenario = catalogue.find(s => s.id === workshop.scenarioId);
  assert.ok(scenario, "Missing case: " + workshop.scenarioId);
  assert.equal(briefs.resolveScenarioProductionBrief(scenario).briefType, "production_case", "Missing playable brief: " + workshop.scenarioId);
  return { workshop, scenario, isDraft: draftIds.has(workshop.scenarioId) };
});
assert.equal(cases.length, 646);
assert.equal(cases.filter(c => c.isDraft).length, 32);
assert.equal(cases.reduce((n, c) => n + c.workshop.questions.length, 0), 1938);

// Each CI shard exercises a disjoint subset of the complete language/case matrix.
// Local runs retain full coverage by default.
const shardCount = Number(process.env.FILMWORK_QA_SHARD_COUNT ?? "1");
const shardIndex = Number(process.env.FILMWORK_QA_SHARD_INDEX ?? "0");
assert.ok(Number.isInteger(shardCount) && shardCount > 0);
assert.ok(Number.isInteger(shardIndex) && shardIndex >= 0 && shardIndex < shardCount);
const journeys = languages.flatMap(language => cases.map(item => ({ language, item })));
assert.ok(shardCount <= journeys.length);
const selectedJourneys = journeys.filter((_, index) => index % shardCount === shardIndex);
assert.ok(selectedJourneys.length > 0);
console.log(`Workshop shard ${shardIndex + 1}/${shardCount}: ${selectedJourneys.length}/${journeys.length} journeys`);

async function check(browser, language, item) {
  const context = await browser.newContext({
    viewport: tablet ? { width: 768, height: 1024 } : { width: 1440, height: 900 },
    deviceScaleFactor: tablet ? 2 : 1, hasTouch: tablet,
    locale: { en: "en-GB", nb: "nb-NO", fr: "fr-FR", pt: "pt-PT" }[language],
  });
  await context.addInitScript(lang => localStorage.setItem("hg_filmwork_language_v1", lang), language);
  const page = await context.newPage();
  page.setDefaultTimeout(25000);
  const label = (tablet ? "webkit" : "chromium") + "-" + language + "-" + item.workshop.scenarioId;
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  try {
    await page.goto(new URL("#/producer", SITE).href, { waitUntil: "domcontentloaded" });
    await page.locator(".producer-mode-card--recommended button").click();
    const search = page.locator(".scenario-search input[type=search]");
    await search.waitFor({ state: "visible" });
    await search.fill(item.scenario.film.title);
    // The search can match many films (especially short titles such as "It").
    // Expand only the target decade, not a snapshot of buttons whose nth indices
    // change whenever a React-rendered expansion removes one of them.
    const decade = String(Math.floor(item.scenario.film.year / 10) * 10) + "s";
    const era = page.locator(".scenario-era").filter({
      has: page.locator(".scenario-era-rail b").filter({ hasText: new RegExp("^" + decade + "$") }),
    });
    await era.waitFor({ state: "visible" });
    assert.equal(await era.count(), 1, label + ": unique decade");
    const card = era.locator(".scenario-card")
      .filter({ has: page.getByRole("heading", { name: item.scenario.film.title, exact: true }) })
      .filter({ has: page.locator(".scenario-meta dd").filter({ hasText: new RegExp("^" + item.scenario.film.year + "$") }) });
    if (await card.count() === 0) {
      const expand = era.locator(".scenario-era-show-all");
      await expand.waitFor({ state: "visible" });
      assert.equal(await expand.count(), 1, label + ": unique decade expansion");
      await expand.click();
    }
    await card.waitFor({ state: "visible" });
    assert.equal(await card.count(), 1, label + ": unique film and year");
    await card.locator("button").last().click();

    const panel = page.locator(".scenario-source-workshop");
    await panel.waitFor({ state: "visible" });
    assert.equal(await page.locator("html").getAttribute("lang"), language, label + ": language");
    assert.equal(await panel.locator(".scenario-source-workshop__question").count(), 3, label + ": three questions");
    const strategy = panel.locator(".scenario-source-workshop__strategy");
    const evaluation = panel.locator(".scenario-source-workshop__evaluation");
    assert.equal(await evaluation.count(), 0, label + ": evaluation hidden until complete");
    assert.equal(await strategy.count(), 1);
    assert.match(await strategy.locator(".scenario-source-workshop__strategy-progress").textContent(), /0 \/ 3$/);
    assert.equal(await strategy.locator(".scenario-source-workshop__strategy-complete").count(), 0);
    const before = await page.evaluate(() => JSON.stringify({ ...localStorage }));

    for (const [i, question] of item.workshop.questions.entries()) {
      const row = panel.locator(".scenario-source-workshop__question").nth(i);
      assert.equal((await row.locator("h5").textContent())?.trim(), question.prompt[language], label + ": question " + question.id);
      const buttons = row.locator(".scenario-source-workshop__choice");
      const comparison = row.locator(".scenario-source-workshop__comparison");
      assert.equal(await comparison.count(), 0, label + ": comparison hidden before answer");
      assert.equal(await buttons.count(), 3);
      assert.equal(await row.locator('.scenario-source-workshop__choice[aria-pressed="true"]').count(), 0);
      for (const [index, option] of question.options.entries()) {
        assert.equal((await buttons.nth(index).textContent())?.trim(), option.label[language], label + ": option " + question.id);
      }
      const right = question.options.findIndex(o => o.id === question.bestSupportedOptionId);
      const wrong = question.options.findIndex(o => o.id !== question.bestSupportedOptionId);
      assert.ok(right >= 0 && wrong >= 0);
      await buttons.nth(wrong).click();
      assert.equal(await buttons.nth(wrong).getAttribute("aria-pressed"), "true");
      const feedback = row.locator(".scenario-source-workshop__feedback");
      assert.equal((await feedback.locator("strong").textContent())?.trim(), (item.isDraft ? draftStatuses : statuses)[language][0], label + ": wrong feedback");
      assert.equal((await feedback.locator(".scenario-source-workshop__explanation").textContent())?.trim(), question.explanation[language], label + ": explanation");
      {
        assert.equal(await comparison.count(), 1, label + ": comparison available after answer");
        assert.equal(await comparison.getAttribute("open"), null);
        await comparison.locator("summary").click();
        assert.equal(await comparison.locator("li").count(), 3);
        for (const [index, option] of question.options.entries()) {
          const entry = comparison.locator("li").nth(index);
          assert.equal(await entry.getAttribute("data-option-id"), option.id);
          assert.equal((await entry.locator(".scenario-source-workshop__comparison-label").textContent())?.trim(), option.label[language]);
          if (option.consequence) assert.equal((await entry.locator("p").textContent())?.trim(), option.consequence[language]);
          else if (option.id !== question.bestSupportedOptionId) assert.equal((await entry.locator("p").textContent())?.trim(), missingConsequence[language]);
        }
        assert.equal(await comparison.locator(".scenario-source-workshop__comparison-recommended").count(), 1);
        for (const [index, option] of question.options.entries()) {
          if (!option.consequence) continue;
          await buttons.nth(index).click();
          assert.equal(await row.locator('.scenario-source-workshop__choice[aria-pressed="true"]').count(), 1);
          assert.equal(await comparison.locator(".scenario-source-workshop__comparison-chosen").count(), 1);
          assert.equal(await comparison.locator("li").nth(index).locator(".scenario-source-workshop__comparison-chosen").count(), 1);
          const impact = feedback.locator(".scenario-source-workshop__choice-impact");
          assert.equal(await impact.count(), 1, label + ": choice-specific consequence");
          assert.equal((await impact.locator(":scope > p").textContent())?.trim(), option.consequence[language], label + ": selected consequence");
          assert.equal((await impact.locator(".scenario-source-workshop__recommended p").textContent())?.trim(), question.options[right].label[language], label + ": recommendation");
        }
      }
      await buttons.nth(right).click();
      assert.equal(await row.locator('.scenario-source-workshop__choice[aria-pressed="true"]').count(), 1);
      assert.equal((await feedback.locator("strong").textContent())?.trim(), (item.isDraft ? draftStatuses : statuses)[language][1], label + ": supported feedback");
      assert.equal(await feedback.locator(".scenario-source-workshop__choice-impact").count(), 0, label + ": previous alternative consequence cleared");

      assert.equal(await comparison.locator("li").nth(right).locator(".scenario-source-workshop__comparison-chosen").count(), 1);
      await comparison.locator("summary").click();
      assert.equal(await comparison.getAttribute("open"), null);
      const sources = row.locator("details.scenario-source-workshop__sources");
      await sources.locator("summary").click();
      const links = sources.locator("li a");
      assert.equal(await links.count(), question.sourceIds.length, label + ": source links");
      for (const [k, id] of question.sourceIds.entries()) {
        const record = item.workshop.sources.find(s => s.id === id);
        assert.ok(record);
        assert.equal(await links.nth(k).getAttribute("href"), record.url, label + ": source " + id);
      }
    }
    {
      assert.match(await strategy.locator(".scenario-source-workshop__strategy-progress").textContent(), /3 \/ 3$/);
      assert.equal(await strategy.locator(".scenario-source-workshop__strategy-complete > ol > li").count(), 3);
      if (item.isDraft) assert.equal((await strategy.locator(".scenario-source-workshop__strategy-reflection").textContent())?.trim(), norwegianCanonStrategyReflection[item.workshop.scenarioId][language]);
      else if (internationalWorkshopDepth[item.workshop.scenarioId]) assert.equal((await strategy.locator(".scenario-source-workshop__strategy-reflection").textContent())?.trim(), internationalWorkshopDepth[item.workshop.scenarioId].reflection[language]);
      else assert.ok((await strategy.locator(".scenario-source-workshop__strategy-reflection").textContent())?.trim());
      for (const [index, question] of item.workshop.questions.entries()) {
        const entry = strategy.locator(".scenario-source-workshop__strategy-complete > ol > li").nth(index);
        assert.equal(await entry.getAttribute("data-question-id"), question.id);
        assert.equal((await entry.locator(".scenario-source-workshop__strategy-choice").textContent())?.trim(), question.options.find(option => option.id === question.bestSupportedOptionId).label[language]);
      }
      assert.equal(await evaluation.count(), 1);
      const alignment = evaluation.locator(".scenario-source-workshop__evaluation-alignment");
      const revisions = evaluation.locator(".scenario-source-workshop__evaluation-revisions li");
      assert.equal(await alignment.getAttribute("data-alignment"), "aligned");
      assert.equal(await revisions.count(), 0);
      if (item.isDraft) {
        assert.equal((await evaluation.locator(".scenario-source-workshop__evaluation-reference").textContent())?.trim(), norwegianCanonReferenceStrategies[item.workshop.scenarioId][language]);
      } else {
        const depth = internationalWorkshopDepth[item.workshop.scenarioId];
        if (depth) assert.equal((await evaluation.locator(".scenario-source-workshop__evaluation-reference").textContent())?.trim(), depth.reference[language]);
        else assert.equal(await evaluation.locator(".scenario-source-workshop__evaluation-reference").count(), 0);
        const reference = evaluation.locator(".scenario-source-workshop__evaluation-source-references li");
        assert.equal(await reference.count(), 3);
        for (const [index, question] of item.workshop.questions.entries()) {
          const entry = reference.nth(index);
          assert.equal(await entry.getAttribute("data-question-id"), question.id);
          assert.equal((await entry.locator(".scenario-source-workshop__evaluation-reference-choice").textContent())?.trim(), question.options.find(option => option.id === question.bestSupportedOptionId).label[language]);
          assert.equal((await entry.locator(".scenario-source-workshop__evaluation-reference-reason").textContent())?.trim(), question.explanation[language]);
          assert.deepEqual(await entry.locator("a").evaluateAll(links => links.map(a => a.getAttribute("href"))), question.sourceIds.map(id => item.workshop.sources.find(source => source.id === id).url));
        }
      }
      const first = item.workshop.questions[0];
      const alternate = first.options.findIndex(option => option.id !== first.bestSupportedOptionId);
      await panel.locator(".scenario-source-workshop__question").first().locator(".scenario-source-workshop__choice").nth(alternate).click();
      assert.equal((await strategy.locator(".scenario-source-workshop__strategy-complete > ol > li").first().locator(".scenario-source-workshop__strategy-choice").textContent())?.trim(), first.options[alternate].label[language]);
      if (first.options[alternate].consequence) assert.equal((await strategy.locator(".scenario-source-workshop__strategy-complete > ol > li").first().locator(".scenario-source-workshop__strategy-impact").textContent())?.trim(), first.options[alternate].consequence[language]);
      else assert.equal(await strategy.locator(".scenario-source-workshop__strategy-complete > ol > li").first().locator(".scenario-source-workshop__strategy-impact").count(), 0);
      assert.equal(await alignment.getAttribute("data-alignment"), "mixed");
      assert.equal(await revisions.count(), 1);
      assert.equal(await revisions.first().getAttribute("data-question-id"), first.id);
      if (first.options[alternate].consequence) assert.equal((await revisions.first().locator(".scenario-source-workshop__evaluation-impact").textContent())?.trim(), first.options[alternate].consequence[language]);
      else {
        assert.equal(await revisions.first().locator(".scenario-source-workshop__evaluation-impact").count(), 0);
        assert.ok((await revisions.first().locator(".scenario-source-workshop__evaluation-existing-reason").textContent())?.includes(first.explanation[language]));
      }
      for (let i = 1; i < 3; i++) {
        const question = item.workshop.questions[i];
        const other = question.options.findIndex(option => option.id !== question.bestSupportedOptionId);
        await panel.locator(".scenario-source-workshop__question").nth(i).locator(".scenario-source-workshop__choice").nth(other).click();
      }
      assert.equal(await alignment.getAttribute("data-alignment"), "alternative");
      assert.equal(await revisions.count(), 3);
      for (let i = 1; i < 3; i++) {
        const question = item.workshop.questions[i];
        await panel.locator(".scenario-source-workshop__question").nth(i).locator(".scenario-source-workshop__choice").nth(question.options.findIndex(option => option.id === question.bestSupportedOptionId)).click();
      }
      assert.equal(await alignment.getAttribute("data-alignment"), "mixed");
      const recommended = first.options.findIndex(option => option.id === first.bestSupportedOptionId);
      await panel.locator(".scenario-source-workshop__question").first().locator(".scenario-source-workshop__choice").nth(recommended).click();
      assert.equal(await strategy.locator(".scenario-source-workshop__strategy-complete > ol > li").first().locator(".scenario-source-workshop__strategy-impact").count(), 0);
      assert.equal(await alignment.getAttribute("data-alignment"), "aligned");
      assert.equal(await revisions.count(), 0);
    }
    assert.equal(await page.evaluate(() => JSON.stringify({ ...localStorage })), before, label + ": saved progress unchanged");
    const width = await page.evaluate(() => ({ client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    assert.ok(width.scroll <= width.client + 2, label + ": horizontal overflow " + JSON.stringify(width));
    assert.deepEqual(pageErrors, [], label + ": no browser errors");
    passed.push(label);
    console.log("PASS " + label);
  } catch (error) {
    failures.push({ label, error: String(error?.stack ?? error), pageErrors });
    console.error("FAIL " + label + ": " + String(error?.message ?? error));
    try { await page.screenshot({ path: resolve(REPORT_DIR, label + "-failure.png"), fullPage: true, timeout: 10000 }); } catch {}
  } finally { await context.close(); }
}

await mkdir(REPORT_DIR, { recursive: true });
let browser;
try {
  browser = await (tablet ? webkit : chromium).launch({ headless: true });
  for (const { language, item } of selectedJourneys) await check(browser, language, item);
} catch (error) {
  failures.push({ setup: String(error?.stack ?? error) });
} finally { await browser?.close(); }
await writeFile(resolve(REPORT_DIR, "sourced-workshop-" + (tablet ? "webkit" : "chromium") + `-shard-${shardIndex + 1}-of-${shardCount}-summary.json`), JSON.stringify({
  scope: "646 films (614 audited core, 32 editorial drafts), 1938 decisions, four languages; real UI clicks, source URLs and preserved progress, but not physical iPad or editorial approval",
  shardIndex, shardCount, totalExpected: journeys.length,
  expected: selectedJourneys.length, passed, failures,
}, null, 2) + "\n");
console.log("Sourced workshop " + (tablet ? "WebKit" : "Chromium") + ": " + passed.length + "/" + selectedJourneys.length + " passed, " + failures.length + " failures");
if (failures.length || passed.length !== selectedJourneys.length) process.exitCode = 1;
