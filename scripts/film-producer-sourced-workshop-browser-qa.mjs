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
const norwegianOnly = process.argv.includes("--norwegian-only");
const engine = tablet ? "webkit" : "chromium";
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
const failures = [], passed = [];

async function bundle(path) {
  const result = await build({ entryPoints: [path], bundle: true, platform: "node", format: "esm", write: false, logLevel: "warning" });
  assert.equal(result.outputFiles.length, 1);
  return import("data:text/javascript;base64," + Buffer.from(result.outputFiles[0].text).toString("base64"));
}

const [data, scenarios, briefs, norwegian, practical, visual, camera, light, editing, sound, comparison, storyboardArt] = await Promise.all([
  bundle("src/ui/data/scenarioProductionSourceWorkshops.ts"),
  bundle("src/ui/data/filmScenarios.ts"),
  bundle("src/ui/data/scenarioProductionBriefs.ts"),
  bundle("src/ui/data/scenarioProductionSourceWorkshopsNorwegianCanon.ts"),
  bundle("src/ui/data/norwegianCanonPracticalExercises.ts"),
  bundle("src/core/norwegianCanonVisualLab.ts"),
  bundle("src/core/norwegianCanonCameraLab.ts"),
  bundle("src/core/norwegianCanonLightLab.ts"),
  bundle("src/core/norwegianCanonEditingLab.ts"),
  bundle("src/core/norwegianCanonSoundLab.ts"),
  bundle("src/core/norwegianCanonComparisonLab.ts"),
  bundle("src/core/norwegianCanonStoryboardArt.ts"),
]);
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
const fullJourneys = languages.flatMap(language => cases.map(item => ({ language, item })));
const journeys = norwegianOnly ? fullJourneys.filter(j => j.item.isDraft) : fullJourneys;
assert.equal(journeys.length, norwegianOnly ? 128 : 2584);
assert.ok(shardCount <= journeys.length);
// Keep the existing shard assignment; only move Norwegian cases to the front within each shard.
const assignedJourneys = journeys.filter((_, index) => index % shardCount === shardIndex);
const selectedJourneys = [...assignedJourneys.filter(j => j.item.isDraft), ...assignedJourneys.filter(j => !j.item.isDraft)];
assert.equal(selectedJourneys.length, assignedJourneys.length);
assert.equal(new Set(selectedJourneys).size, assignedJourneys.length);
const norwegianExpected = selectedJourneys.filter(j => j.item.isDraft).length;
const norwegianPassed = [], norwegianFailures = [];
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
    const before = await page.evaluate(() => JSON.stringify({ ...localStorage }));

    for (const [i, question] of item.workshop.questions.entries()) {
      const row = panel.locator(".scenario-source-workshop__question").nth(i);
      assert.equal((await row.locator("h5").textContent())?.trim(), question.prompt[language], label + ": question " + question.id);
      const buttons = row.locator(".scenario-source-workshop__choice");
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
      if (item.isDraft) {
        for (const [index, option] of question.options.entries()) {
          if (!option.consequence) continue;
          await buttons.nth(index).click();
          assert.equal(await row.locator('.scenario-source-workshop__choice[aria-pressed="true"]').count(), 1);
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
    const experiment = practical.getNorwegianCanonPracticalExercise(item.workshop.scenarioId);
    const practicalPanel = panel.locator(".scenario-source-workshop__practical");
    assert.equal(await practicalPanel.count(), experiment ? 1 : 0, label + ": practical exercise scope");
    if (experiment) {
      await practicalPanel.locator("summary").click();
      assert.equal(await practicalPanel.locator("p").isVisible(), true);
      assert.equal((await practicalPanel.locator("p").textContent())?.trim(), experiment[language]);
    }
    const kind = visual.getNorwegianVisualLab(item.workshop.scenarioId);
    const lab = panel.locator(".norwegian-visual-lab");
    assert.equal(await lab.count(), kind ? 1 : 0, label + ": visual lab scope");
    if (kind) {
      await lab.locator("summary").click();
      const status = lab.locator(".norwegian-visual-lab__status");
      const previous = lab.locator('[data-action="previous"]');
      const next = lab.locator('[data-action="next"]');
      assert.equal(await status.getAttribute("data-frame"), "0");
      assert.equal(await previous.isDisabled(), true);
      for (let f=0; f<3; f++) await next.click();
      assert.equal(await status.getAttribute("data-frame"), "3");
      if (kind === "motion") assert.equal(Number(await lab.locator("[data-motion-position]").getAttribute("data-motion-position")), visual.motionPosition(3,"a"));
      else assert.equal(await lab.locator("[data-gesture]").getAttribute("data-gesture"), "true");
      await lab.locator('[data-variant="b"]').click();
      assert.equal(await lab.locator('[data-variant="b"]').getAttribute("aria-pressed"), "true");
      assert.equal(await status.getAttribute("data-frame"), "3");
      if (kind === "motion") assert.equal(Number(await lab.locator("[data-motion-position]").getAttribute("data-motion-position")), visual.motionPosition(3,"b"));
      else assert.equal(await lab.locator("[data-gesture]").getAttribute("data-gesture"), "false");
      for (let f=3; f<11; f++) await next.click();
      assert.equal(await next.isDisabled(), true);
      await previous.click();
      assert.equal(await status.getAttribute("data-frame"), "10");
      await lab.locator('[data-action="reset"]').click();
      assert.equal(await status.getAttribute("data-frame"), "0");
    }
    const cameraKind = camera.getNorwegianCameraLab(item.workshop.scenarioId);
    const cameraPanel = panel.locator(".norwegian-camera-lab");
    assert.equal(await cameraPanel.count(), cameraKind ? 1 : 0, label + ": camera lab scope");
    if (cameraKind) {
      await cameraPanel.locator("summary").click();
      const svg = cameraPanel.locator("svg");
      const status = cameraPanel.locator(".norwegian-camera-lab__status");
      const first = await status.textContent();
      for (const variant of ["a","b","a"]) {
        await cameraPanel.locator('[data-camera-variant="' + variant + '"]').click();
        assert.equal(await cameraPanel.locator('[aria-pressed="true"]').count(),1);
        assert.equal(await status.getAttribute("data-camera-selected"),variant);
        const expected = camera.cameraLabScene(cameraKind,variant);
        assert.equal(await svg.getAttribute("viewBox"),expected.viewBox);
        assert.equal(await svg.getAttribute("data-camera-horizon"),String(expected.horizon));
        assert.equal(await svg.getAttribute("data-camera-occluded"),String(expected.occluded));
        if (variant === "b") assert.notEqual(await status.textContent(),first);
      }
      assert.equal(await status.textContent(),first);
    }
    const lightKind = light.getNorwegianLightLab(item.workshop.scenarioId);
    const lightPanel = panel.locator(".norwegian-light-lab");
    assert.equal(await lightPanel.count(), lightKind ? 1 : 0, label + ": light lab scope");
    if (lightKind) {
      await lightPanel.locator("summary").click();
      const svg = lightPanel.locator("svg");
      const status = lightPanel.locator(".norwegian-light-lab__status");
      const first = await status.textContent();
      for (const variant of ["a","b","a"]) {
        await lightPanel.locator('[data-light-variant="' + variant + '"]').click();
        assert.equal(await lightPanel.locator('[aria-pressed="true"]').count(),1);
        assert.equal(await status.getAttribute("data-light-selected"),variant);
        const expected = light.lightLabScene(lightKind,variant);
        assert.equal(await svg.getAttribute("data-light-direction"),expected.direction);
        assert.equal(await svg.getAttribute("data-shadow-opacity"),String(expected.shadowOpacity));
        if (variant === "b") assert.notEqual(await status.textContent(),first);
      }
      assert.equal(await status.textContent(),first);
    }
    const editingKind = editing.getNorwegianEditingLab(item.workshop.scenarioId);
    const editingPanel = panel.locator(".norwegian-editing-lab");
    assert.equal(await editingPanel.count(), editingKind ? 1 : 0, label + ": editing lab scope");
    if (editingKind) {
      await editingPanel.locator("summary").click();
      const strip = editingPanel.locator(".norwegian-editing-lab__strip");
      const status = editingPanel.locator(".norwegian-editing-lab__status");
      const first = await status.textContent();
      assert.equal(await strip.getAttribute("data-editing-order"),"abc");
      assert.equal(await strip.locator('[data-shot="a"] [data-move="earlier"]').isDisabled(),true);
      assert.equal(await strip.locator('[data-shot="c"] [data-move="later"]').isDisabled(),true);
      await strip.locator('[data-shot="c"] [data-move="earlier"]').click();
      assert.equal(await strip.getAttribute("data-editing-order"),"acb");
      await strip.locator('[data-shot="c"] [data-move="earlier"]').click();
      assert.equal(await strip.getAttribute("data-editing-order"),"cab");
      assert.notEqual(await status.textContent(),first);
      assert.deepEqual(await strip.locator("[data-shot]").evaluateAll(nodes=>nodes.map(n=>n.getAttribute("data-shot"))),["c","a","b"]);
      await strip.locator('[data-shot="c"] [data-move="later"]').click();
      assert.equal(await strip.getAttribute("data-editing-order"),"acb");
      await editingPanel.locator("[data-editing-reset]").click();
      assert.equal(await strip.getAttribute("data-editing-order"),"abc");
      assert.equal(await status.textContent(),first);
    }
    const soundKind = sound.getNorwegianSoundLab(item.workshop.scenarioId);
    const soundPanel = panel.locator(".norwegian-sound-lab");
    assert.equal(await soundPanel.count(), soundKind ? 1 : 0, label + ": sound lab scope");
    if (soundKind) {
      await soundPanel.locator("summary").click();
      const audio = soundPanel.locator("audio");
      const status = soundPanel.locator(".norwegian-sound-lab__status");
      assert.equal(await audio.getAttribute("src"),null);
      assert.equal(await status.getAttribute("data-sound-phase"),"ready");
      await soundPanel.locator('[data-sound-variant="b"]').click();
      assert.equal(await status.getAttribute("data-sound-selected"),"b");
      assert.equal(await audio.getAttribute("src"),null);
      await soundPanel.locator("[data-sound-play]").click();
      assert.ok((await audio.getAttribute("src"))?.startsWith("data:audio/wav;base64,"));
      await soundPanel.locator("[data-sound-stop]").click();
      assert.equal(await audio.getAttribute("src"),null);
      assert.equal(await status.getAttribute("data-sound-phase"),"ready");
      await soundPanel.locator('[data-sound-variant="a"]').click();
      assert.equal(await status.getAttribute("data-sound-selected"),"a");
    }
    const focusedPanel=kind?lab:cameraKind?cameraPanel:lightKind?lightPanel:editingKind?editingPanel:soundKind?soundPanel:null;
    if(focusedPanel){
      const opener=focusedPanel.locator("[data-special-studio-open]");
      const dialog=focusedPanel.locator("dialog.norwegian-special-studio");
      await opener.click();
      await dialog.waitFor({state:"visible"});
      assert.equal(await dialog.evaluate(node=>node.open),true,label+": special studio open");
      assert.equal(await focusedPanel.locator("[data-special-art]").count(),editingKind?3:1,label+": single experiment instance");
      if(kind){
        await dialog.locator('[data-frame-jump="7"]').click();
        assert.equal(await dialog.locator("[data-frame]").getAttribute("data-frame"),"7");
        assert.equal(await dialog.locator('[data-frame-jump="7"]').getAttribute("aria-pressed"),"true");
        await dialog.locator('[data-variant="b"]').click();
        assert.equal(await dialog.locator("[data-frame]").getAttribute("data-frame"),"7");
        await dialog.locator('[data-action="reset"]').click();
        const transport=dialog.locator("[data-animation-state]");
        const frameStatus=dialog.locator("[data-frame]");
        assert.equal(await transport.getAttribute("data-animation-state"),"paused");
        await dialog.locator('[data-animation-speed="8"]').click();
        assert.equal(await transport.getAttribute("data-animation-rate"),"8");
        await dialog.locator("[data-animation-play]").click();
        await dialog.locator('[data-animation-state="paused"]').waitFor({state:"visible",timeout:8000});
        assert.equal(await frameStatus.getAttribute("data-frame"),"11");
        await dialog.locator('[data-animation-speed="2"]').click();
        await dialog.locator("[data-animation-play]").click();
        await dialog.locator('[data-frame="1"]').waitFor({state:"visible",timeout:8000});
        await dialog.locator('[data-action="reset"]').click();
        assert.equal(await transport.getAttribute("data-animation-state"),"paused");
        assert.equal(await frameStatus.getAttribute("data-frame"),"0");
        await dialog.locator("[data-animation-loop]").click();
        assert.equal(await dialog.locator("[data-animation-loop]").getAttribute("aria-pressed"),"true");
        await dialog.locator('[data-animation-speed="8"]').click();
        await dialog.locator('[data-frame-jump="10"]').click();
        await dialog.locator("[data-animation-play]").click();
        await dialog.locator('[data-frame="0"]').waitFor({state:"visible",timeout:8000});
        await dialog.locator('[data-action="reset"]').click();
        await dialog.locator("[data-animation-loop]").click();
        assert.equal(await transport.getAttribute("data-animation-state"),"paused");
      }
      if(cameraKind || lightKind){
        const prefix=cameraKind?"camera":"light";
        await dialog.locator('[data-'+prefix+'-variant="b"]').click();
        assert.equal(await dialog.locator('[data-'+prefix+'-selected]').getAttribute("data-"+prefix+"-selected"),"b");
      }
      if(editingKind){
        await dialog.locator('[data-shot="c"] [data-move="earlier"]').click();
        assert.equal(await dialog.locator("[data-editing-order]").getAttribute("data-editing-order"),"acb");
        const screen=dialog.locator("[data-edit-preview-shot]");
        const transport=dialog.locator("[data-edit-preview-state]");
        assert.equal(await screen.getAttribute("data-edit-preview-shot"),"a");
        await dialog.locator('[data-edit-seek="1"]').click();
        assert.equal(await screen.getAttribute("data-edit-preview-shot"),"c");
        await dialog.locator("[data-edit-preview-next]").click();
        assert.equal(await screen.getAttribute("data-edit-preview-shot"),"b");
        assert.ok(await dialog.locator("[data-edit-preview-next]").isDisabled());
        await dialog.locator('[data-shot="c"] [data-edit-duration="longer"]').click();
        assert.equal(await dialog.locator('[data-shot="c"] [data-edit-duration-ms]').getAttribute("data-edit-duration-ms"),"2000");
        assert.equal(await transport.getAttribute("data-edit-total-ms"),"5000");
        await dialog.locator('[data-edit-ruler="c"]').click();
        assert.equal(await screen.getAttribute("data-edit-preview-shot"),"c");
        assert.equal(await transport.getAttribute("data-edit-elapsed-ms"),"1500");
        await dialog.locator("[data-edit-scrub]").evaluate(node=>{const setter=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set;setter.call(node,"3500");node.dispatchEvent(new Event("input",{bubbles:true}));node.dispatchEvent(new Event("change",{bubbles:true}));});
        assert.equal(await screen.getAttribute("data-edit-preview-shot"),"b");
        await dialog.locator('[data-edit-seek="0"]').click();
        await dialog.locator("[data-edit-preview-play]").click();
        assert.equal(await transport.getAttribute("data-edit-preview-state"),"playing");
        assert.equal(await screen.getAttribute("data-edit-preview-shot"),"a");
        await screen.locator('[data-edit-preview-art="c"]').waitFor({state:"visible",timeout:5000});
        await dialog.locator("[data-edit-preview-play]").click();
        assert.equal(await transport.getAttribute("data-edit-preview-state"),"paused");
        assert.equal(await screen.getAttribute("data-edit-preview-shot"),"c");
        await dialog.locator('[data-edit-seek="0"]').click();

      }
      if(soundKind){
        assert.equal(await dialog.locator("audio").getAttribute("src"),null,label+": no automatic playback");
        await dialog.locator('[data-sound-variant="b"]').click();
        const mixer=dialog.locator("[data-mix-custom]");
        const track=dialog.locator('[data-mix-track="'+(soundKind==="effort"?"steps":"cue")+'"]');
        await track.locator('[data-mix-value="0"]').click();
        assert.equal(await mixer.getAttribute("data-mix-silent"),"true");
        await track.locator('[data-mix-value="50"]').click();
        assert.equal(await track.getAttribute("data-mix-gain"),"50");
        assert.equal(await mixer.getAttribute("data-mix-custom"),"true");
        assert.equal(await dialog.locator("audio").getAttribute("src"),null);
        if(soundKind==="cue"){
          await dialog.locator("[data-cue-earlier]").click();
          assert.equal(await dialog.locator("[data-cue-start-ms]").getAttribute("data-cue-start-ms"),"2400");
        }
        await dialog.locator("[data-mix-reset]").click();
        assert.equal(await mixer.getAttribute("data-mix-custom"),"false");
        assert.equal(await track.getAttribute("data-mix-gain"),"100");
        await dialog.locator("[data-sound-play]").click();
        assert.ok((await dialog.locator("audio").getAttribute("src"))?.startsWith("data:audio/wav;base64,"));
      }
      const modalWidth=await dialog.evaluate(node=>({client:node.clientWidth,scroll:node.scrollWidth}));
      assert.ok(modalWidth.scroll<=modalWidth.client+2,label+": focused special studio horizontal overflow");
      if(editingKind){
        const originalViewport=page.viewportSize();
        if(originalViewport){
          try{
            for(const viewport of [{width:1440,height:900},{width:1024,height:768}]){
              await page.setViewportSize(viewport);
              await dialog.evaluate(node=>node.scrollTop=0);
              const monitor=dialog.locator(".norwegian-edit-preview");
              const strip=dialog.locator(".norwegian-editing-lab__strip");
              const a=await monitor.boundingBox(), b=await strip.boundingBox();
              assert.ok(a&&b&&a.x+a.width<=b.x+2,label+": monitor and timeline side by side");
              assert.equal(await monitor.evaluate(node=>getComputedStyle(node).position),"sticky");
              await dialog.locator('[data-shot="b"] [data-edit-duration="longer"]').click();
              const screen=await dialog.locator("[data-edit-preview-shot]").boundingBox();
              const header=await dialog.locator(".norwegian-studio__header").boundingBox();
              assert.ok(screen&&header&&screen.y>=header.y+header.height-2&&screen.y+screen.height<=viewport.height+2,label+": preview visible during timeline editing");
              await dialog.locator('[data-shot="b"] [data-edit-duration="shorter"]').click();
              if(language==="nb") await dialog.screenshot({path:resolve(REPORT_DIR,label+"-edit-workspace-"+viewport.width+".png"),timeout:10000,animations:"disabled"});
            }
          }finally{await page.setViewportSize(originalViewport);}
        }
      }
      if(language==="nb") await dialog.screenshot({path:resolve(REPORT_DIR,label+"-special-studio-review.png"),timeout:10000,animations:"disabled"});
      await dialog.locator("[data-special-studio-close]").click();
      await dialog.waitFor({state:"detached"});
      assert.equal(await opener.evaluate(node=>document.activeElement===node),true,label+": special studio focus restored");
      await opener.click();
      await dialog.waitFor({state:"visible"});
      await page.keyboard.press("Escape");
      await dialog.waitFor({state:"detached"});
      assert.equal(await opener.evaluate(node=>document.activeElement===node),true,label+": special Escape focus restored");
      if(kind) assert.equal(await focusedPanel.locator("[data-frame]").getAttribute("data-frame"),"0");
      if(cameraKind || lightKind){
        const prefix=cameraKind?"camera":"light";
        assert.equal(await focusedPanel.locator('[data-'+prefix+'-selected]').getAttribute("data-"+prefix+"-selected"),"b");
        await focusedPanel.locator('[data-'+prefix+'-variant="a"]').click();
      }
      if(editingKind){
        assert.equal(await focusedPanel.locator("[data-editing-order]").getAttribute("data-editing-order"),"acb");
        await focusedPanel.locator("[data-editing-reset]").click();
      }
      if(soundKind){
        assert.equal(await focusedPanel.locator("audio").getAttribute("src"),null,label+": audio stopped on close");
        assert.equal(await focusedPanel.locator("[data-sound-phase]").getAttribute("data-sound-phase"),"ready");
        await focusedPanel.locator('[data-sound-variant="a"]').click();
      }
    }
    const comparisonData = comparison.getNorwegianComparisonLab(item.workshop.scenarioId);
    const comparisonPanel = panel.locator(".norwegian-comparison-lab");
    assert.equal(await comparisonPanel.count(), comparisonData ? 1 : 0, label + ": comparison lab scope");
    if (comparisonData) {
      await comparisonPanel.locator("summary").click();
      const strip = comparisonPanel.locator(".norwegian-comparison-lab__strip");
      const status = comparisonPanel.locator(".norwegian-comparison-lab__status");
      const customArt=storyboardArt.getNorwegianStoryboardArt(item.workshop.scenarioId);
      const initialArt=await strip.locator("[data-art-frame]").evaluateAll(nodes=>nodes.map(node=>[node.getAttribute("data-art-frame"),node.querySelector("[data-art-static]")?.innerHTML]));
      for (const variant of ["a","b","a"]) {
        await comparisonPanel.locator('[data-comparison-variant="' + variant + '"]').click();
        const expected = comparison.comparisonLayout(comparisonData.mode,variant);
        assert.equal(await status.getAttribute("data-comparison-selected"),variant);
        assert.equal(await strip.getAttribute("data-comparison-order"),expected.order.join(""));
        assert.equal(await strip.getAttribute("data-comparison-widths"),expected.widths.join(","));
        assert.equal(await strip.getAttribute("data-comparison-level"),String(expected.level));
        assert.deepEqual(await strip.locator("[data-comparison-shot] strong").allTextContents(),expected.order.map(i=>comparisonData.copy[language].shots[i]));
        assert.ok((await status.textContent()).includes(comparisonData.copy[language].reflection));
        const artNodes=await strip.locator("[data-art-frame]").evaluateAll(nodes=>nodes.map(node=>[node.getAttribute("data-art-frame"),node.querySelector("[data-art-static]")?.innerHTML]));
        assert.equal(artNodes.length,customArt?expected.order.length:0);
        if(customArt){
          assert.deepEqual(artNodes.map(n=>n[0]),expected.order.map(i=>item.workshop.scenarioId+":"+i));
          for(const artNode of artNodes) assert.deepEqual(artNode,initialArt.find(n=>n[0]===artNode[0]));
          const wave=strip.locator("[data-art-wave]");
          assert.equal(await wave.count(),comparisonData.mode==="mix"?1:0);
          if(comparisonData.mode==="mix") assert.equal(await wave.getAttribute("data-art-wave"),String(expected.level));
        }
      }
      const studio=comparisonPanel.locator("dialog.norwegian-studio");
      await comparisonPanel.locator("[data-studio-open]").click();
      assert.equal(await studio.evaluate(node=>node.open),true,label+": focused studio opened");
      assert.equal(await studio.locator("[data-studio-reflection-text]").count(),0,label+": reflection initially hidden");
      for(const variant of ["b","a"]){
        await studio.locator('[data-studio-variant="'+variant+'"]').click();
        const expected=comparison.comparisonLayout(comparisonData.mode,variant);
        assert.equal(await studio.locator("[data-studio-order]").getAttribute("data-studio-order"),expected.order.join(""));
        assert.equal(await studio.locator("[data-studio-shot]").getAttribute("data-studio-shot"),String(expected.order[0]));
        assert.ok(await studio.locator("[data-studio-prev]").isDisabled());
        await studio.locator("[data-studio-next]").click();
        assert.equal(await studio.locator("[data-studio-shot]").getAttribute("data-studio-shot"),String(expected.order[1]));
        await studio.locator('[data-studio-frame="'+expected.order.at(-1)+'"]').click();
        assert.equal(await studio.locator("[data-studio-shot]").getAttribute("data-studio-shot"),String(expected.order.at(-1)));
        assert.ok(await studio.locator("[data-studio-next]").isDisabled());
      }
      await studio.locator("[data-studio-reflection]").click();
      assert.equal((await studio.locator("[data-studio-reflection-text]").textContent()).trim(),comparisonData.copy[language].reflection);
      await studio.locator("[data-studio-reflection]").click();
      assert.equal(await studio.locator("[data-studio-reflection-text]").count(),0);
      const modalWidth=await studio.evaluate(node=>({client:node.clientWidth,scroll:node.scrollWidth}));
      assert.ok(modalWidth.scroll<=modalWidth.client+2,label+": studio horizontal overflow");
      if(language==="nb") await studio.screenshot({path:resolve(REPORT_DIR,label+"-studio-review.png"),timeout:10000,animations:"disabled"});
      await studio.locator("[data-studio-close]").click();
      assert.equal(await studio.evaluate(node=>node.open),false,label+": focused studio closed");
      assert.equal(await comparisonPanel.locator("[data-studio-open]").evaluate(node=>document.activeElement===node),true,label+": focus restored");
      await comparisonPanel.locator("[data-studio-open]").click();
      await studio.waitFor({state:"visible"});
      const originalViewport=page.viewportSize();
      if(originalViewport){
        try {
          await page.setViewportSize({width:1024,height:768});
          const landscape=await studio.evaluate(node=>{
            const header=node.querySelector(".norwegian-studio__header");
            const viewer=node.querySelector(".norwegian-studio__viewer");
            const timeline=node.querySelector(".norwegian-studio__timeline");
            return {client:node.clientWidth,scroll:node.scrollWidth,viewerRight:viewer.getBoundingClientRect().right,timelineLeft:timeline.getBoundingClientRect().left,sticky:getComputedStyle(header).position};
          });
          assert.ok(landscape.scroll<=landscape.client+2,label+": landscape horizontal overflow");
          assert.ok(landscape.viewerRight<=landscape.timelineLeft+2,label+": landscape split workspace");
          assert.equal(landscape.sticky,"sticky");
          if(language==="nb") await studio.screenshot({path:resolve(REPORT_DIR,label+"-studio-landscape-review.png"),timeout:10000,animations:"disabled"});
        } finally { await page.setViewportSize(originalViewport); }
      }
      await page.keyboard.press("Escape");
      await studio.waitFor({state:"hidden"});
      assert.equal(await comparisonPanel.locator("[data-studio-open]").evaluate(node=>document.activeElement===node),true,label+": storyboard Escape focus restored");
    }
    const specialArt=panel.locator("[data-special-art]");
    if(kind || cameraKind || lightKind || editingKind || soundKind){
      assert.equal(await specialArt.count(),editingKind?3:1,label+": specialized illustration scope");
      assert.ok((await specialArt.first().getAttribute("data-special-art"))?.length,label+": specialized art identity");
    }else assert.equal(await specialArt.count(),0,label+": no specialized art in storyboard-only lab");
    if(soundKind){
      const wave=panel.locator("[data-audio-waveform]");
      assert.equal(await wave.count(),1);
      assert.equal(await wave.locator("path").count(),140);
      const firstWave=await wave.innerHTML();
      await soundPanel.locator('[data-sound-variant="b"]').click();
      assert.equal(await wave.getAttribute("data-audio-waveform"),"b");
      assert.notEqual(await wave.innerHTML(),firstWave,label+": waveform changes with actual PCM");
      await soundPanel.locator('[data-sound-variant="a"]').click();
      assert.equal(await wave.innerHTML(),firstWave);
    }
    assert.equal(await page.evaluate(() => JSON.stringify({ ...localStorage })), before, label + ": saved progress unchanged");
    const width = await page.evaluate(() => ({ client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    assert.ok(width.scroll <= width.client + 2, label + ": horizontal overflow " + JSON.stringify(width));
    assert.deepEqual(pageErrors, [], label + ": no browser errors");
    if (item.isDraft && language === "nb") {
      const lab = panel.locator("details.norwegian-visual-lab, details.norwegian-camera-lab, details.norwegian-light-lab, details.norwegian-editing-lab, details.norwegian-sound-lab, details.norwegian-comparison-lab");
      assert.equal(await lab.count(), 1, label + ": one visual review panel");
      assert.equal(await lab.evaluate(node => node.open), true, label + ": opened lab");
      await lab.screenshot({ path: resolve(REPORT_DIR, label + "-lab-review.png"), timeout: 10000, animations: "disabled" });
    }
    passed.push(label);
    if (item.isDraft) norwegianPassed.push(label);
    console.log("PASS " + label);
  } catch (error) {
    const failure = { label, error: String(error?.stack ?? error), pageErrors };
    failures.push(failure);
    if (item.isDraft) norwegianFailures.push(failure);
    console.error("FAIL " + label + ": " + String(error?.message ?? error));
    try { await page.screenshot({ path: resolve(REPORT_DIR, label + "-failure.png"), fullPage: true, timeout: 10000 }); } catch {}
  } finally { await context.close(); }
}

await mkdir(REPORT_DIR, { recursive: true });
const reportPrefix = "sourced-workshop-" + engine + (norwegianOnly ? "-norwegian-only" : "") + `-shard-${shardIndex + 1}-of-${shardCount}`;
async function writeNorwegianReport(complete) {
  await writeFile(resolve(REPORT_DIR, reportPrefix + "-norwegian-summary.json"), JSON.stringify({
    scope: "32 Norwegian editorial drafts, four languages, browser interactions and Norwegian-language lab screenshots",
    engine, shardIndex, shardCount, norwegianOnly, expected: norwegianExpected,
    passed: norwegianPassed, failures: norwegianFailures, complete,
    verified: complete && norwegianPassed.length === norwegianExpected && norwegianFailures.length === 0,
  }, null, 2) + "\n");
}
let browser;
try {
  browser = await (tablet ? webkit : chromium).launch({ headless: true });
  for (const { language, item } of selectedJourneys) {
    await check(browser, language, item);
    if (item.isDraft) await writeNorwegianReport(norwegianPassed.length + norwegianFailures.length === norwegianExpected);
  }
} catch (error) {
  failures.push({ setup: String(error?.stack ?? error) });
} finally { await browser?.close(); }
await writeNorwegianReport(norwegianPassed.length + norwegianFailures.length === norwegianExpected && norwegianExpected > 0);
await writeFile(resolve(REPORT_DIR, reportPrefix + "-summary.json"), JSON.stringify({
  scope: norwegianOnly ? "32 Norwegian editorial drafts, 96 decisions, four languages; real UI clicks and preserved progress" : "646 films (614 audited core, 32 editorial drafts), 1938 decisions, four languages; real UI clicks, source URLs and preserved progress, but not physical iPad or editorial approval",
  norwegianOnly, fullMatrixExpected: fullJourneys.length,
  shardIndex, shardCount, totalExpected: journeys.length,
  expected: selectedJourneys.length, passed, failures,
}, null, 2) + "\n");
console.log("Sourced workshop " + (tablet ? "WebKit" : "Chromium") + ": " + passed.length + "/" + selectedJourneys.length + " passed, " + failures.length + " failures");
if (failures.length || passed.length !== selectedJourneys.length) process.exitCode = 1;
