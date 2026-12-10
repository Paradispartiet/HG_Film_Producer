#!/usr/bin/env node
/* Fresh browser journey. No preloaded Film One state: all production stages are
 * completed by interacting with the actual Studio Career UI.
 */
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";

const SITE = process.env.FILMWORK_QA_URL ?? "http://127.0.0.1:4173/HG_Film_Producer/";
const REPORT_DIR = resolve(process.env.FILMWORK_QA_REPORT_DIR ?? "browser-qa-artifacts");
const SAVE_KEY = "hg-film-producer-career-run-v1";
const cases = [
  { lang: "en", viewport: { width: 1440, height: 900 } },
  { lang: "nb", viewport: { width: 360, height: 780 } }
];
const results = [];

const readSaved = (page) => page.evaluate((key) => {
  const value = window.localStorage.getItem(key);
  return value ? JSON.parse(value) : null;
}, SAVE_KEY);
async function awaitSaved(page, key, count = 1) {
  await page.waitForFunction(({ storageKey, key, count }) => {
    const state = JSON.parse(window.localStorage.getItem(storageKey) ?? "null");
    const first = state?.projects?.[0];
    if (key === "setup") return state?.projects?.length === 1;
    if (key === "film-two") return state?.projects?.length === 2;
    if (!first) return false;
    if (key === "shoot-day") return first.shootDayResults?.length >= count;
    return Boolean(first[key]);
  }, { storageKey: SAVE_KEY, key, count }, { timeout: 25000 });
}
async function checkFirst(page, selector) {
  const target = page.locator(selector).first();
  await target.check();
  assert.equal(await target.isChecked(), true, "Not selected: " + selector);
}
async function continueCareer(page, alreadySaved) {
  await page.goto(new URL("#/producer", SITE).href);
  const card = page.locator(".producer-mode-card:not(.producer-mode-card--recommended)");
  await card.locator(alreadySaved ? ":scope > .producer-mode-actions > .filmverket-primary-action" : ":scope > .producer-mode-actions > .filmverket-secondary-action").click();
}
async function expectPhase(page, selector, label, milestones) {
  const panel = page.locator(".next-project-panel").last().locator(selector);
  await panel.waitFor({ state: "visible" });
  assert.equal(await page.locator(".studio-career-primary-action").count(), 1, label + ": one primary next action");
  assert.equal(await page.locator(".studio-career-phase-step--in-progress").count(), 1, label + ": one current production phase");
  milestones.push({ label, reached: Date.now() });
  return panel;
}
/**
 * Use the same live career browser at a 320px mobile viewport. Never type:
 * select menus and radio cards must remain usable without horizontal panning.
 */
async function checkNarrowMobileChoices(page, spec, selector, label, selectNames = []) {
  if (spec.viewport.width > 400) return;
  try {
    await page.setViewportSize({ width: 320, height: 780 });
    const panel = page.locator(selector);
    await panel.waitFor({ state: "visible" });
    const widths = await page.evaluate(() => {
      const viewport = document.documentElement.clientWidth;
      const offenders = Array.from(document.querySelectorAll("body *")).map((node) => ({
        name: node.tagName.toLowerCase() + (node.className && typeof node.className === "string"
          ? "." + node.className.trim().split(/\\s+/).slice(0, 2).join(".") : ""),
        right: Math.round(node.getBoundingClientRect().right),
        left: Math.round(node.getBoundingClientRect().left)
      })).filter((item) => item.right > viewport + 2 || item.left < -2).slice(0, 18);
      return {
        viewport,
        scroll: document.documentElement.scrollWidth,
        offenders
      };
    });
    assert.ok(widths.scroll <= widths.viewport + 2,
      label + ": horizontal page overflow at 320px: " + JSON.stringify(widths));
    const panelWidth = await panel.evaluate((node) => ({ client: node.clientWidth, scroll: node.scrollWidth }));
    assert.ok(panelWidth.scroll <= panelWidth.client + 2,
      label + ": overflowing choice panel at 320px: " + JSON.stringify(panelWidth));
    for (const name of selectNames) {
      const select = panel.locator('select[name="' + name + '"]');
      assert.ok(await select.isVisible(), label + ": selection must be visible: " + name);
      const height = await select.evaluate((node) => node.getBoundingClientRect().height);
      assert.ok(height >= 44, label + ": touch target less than 44px high: " + name + " (" + height + ")");
    }
  } finally {
    await page.setViewportSize(spec.viewport);
  }
}

async function checkMobileProductionOverview(page, spec) {
  if (spec.viewport.width > 400) return;
  try {
    await page.setViewportSize({ width: 320, height: 780 });
    const hero = page.locator(".project-hero--focused").last();
    await hero.waitFor({ state: "visible" });
    const metrics = await hero.evaluate((node) => {
      const track = node.querySelector(".studio-career-phase-track");
      const action = node.querySelector(".studio-career-primary-action");
      const description = node.querySelector(".current-phase p");
      const poster = node.querySelector(".project-poster");
      if (!track || !action || !description || !poster) return null;
      return {
        pageWidth: document.documentElement.scrollWidth,
        viewport: document.documentElement.clientWidth,
        posterVisible: getComputedStyle(poster).display !== "none",
        phaseCount: track.children.length,
        trackHeight: track.getBoundingClientRect().height,
        trackScroll: track.scrollWidth,
        trackClient: track.clientWidth,
        actionHeight: action.getBoundingClientRect().height,
        actionFont: Number.parseFloat(getComputedStyle(action).fontSize),
        descriptionFont: Number.parseFloat(getComputedStyle(description).fontSize),
      };
    });
    assert.ok(metrics, "Mobile current-production controls must exist");
    assert.ok(metrics.pageWidth <= metrics.viewport + 2, "Mobile production overview overflows page: " + JSON.stringify(metrics));
    assert.equal(metrics.posterVisible, false, "Decorative poster should not push the next mobile action below the fold");
    assert.equal(metrics.phaseCount, 6, "The six existing production phases must remain available");
    assert.ok(metrics.trackScroll > metrics.trackClient, "Production stage strip should scroll horizontally, not stack vertically");
    assert.ok(metrics.trackHeight <= 100, "Production stage strip should be compact on mobile");
    assert.ok(metrics.actionHeight >= 48 && metrics.actionFont >= 16, "Main production action needs a large mobile touch target");
    assert.ok(metrics.descriptionFont >= 14, "Next-step description must be readable on mobile");
  } finally {
    await page.setViewportSize(spec.viewport);
  }
}

async function run(browser, spec) {
  const context = await browser.newContext({ viewport: spec.viewport });
  await context.addInitScript((lang) => {
    window.localStorage.setItem("hg_filmwork_language_v1", lang);
  }, spec.lang);
  const page = await context.newPage();
  page.setDefaultTimeout(25000);
  const milestones = [], errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  try {
    await continueCareer(page, false);
    assert.equal(await readSaved(page), null, "Journey must start without a saved career");
    const setup = page.locator(".setup-panel");
    await setup.waitFor({ state: "visible" });
    assert.equal(await setup.locator('input[type="text"], textarea').count(), 0,
      "New Film Producer careers must not ask for typed answers");
    await setup.locator('select[name="studio-name-choice"]').selectOption("Northlight Pictures");
    await checkFirst(page, '.setup-panel input[name="strategic-goal"]');
    await setup.locator('select[name="first-film-title-choice"]').selectOption("Harbor Lights");
    await checkNarrowMobileChoices(page, spec, ".setup-panel", "First film setup", ["studio-name-choice", "first-film-title-choice"]);
    await checkFirst(page, '.setup-panel input[name="genre"]');
    await checkFirst(page, '.setup-panel input[name="script-template"]');
    await setup.locator('.setup-actions button[type="submit"]').click();
    await awaitSaved(page, "setup");
    await checkMobileProductionOverview(page, spec);

    // A saved career is surfaced on the actual app home; requesting a new one
    // cannot erase it without an explicit second choice.
    const originalSave = await readSaved(page);
    // Both the dashboard reset and the summary's setup edit are destructive:
    // neither may discard the career without explicit confirmation.
    const inGameWarning = page.locator(".filmwork-career-reset-confirmation");
    await page.locator(".game-section-heading > button.secondary-button").click();
    await inGameWarning.waitFor({ state: "visible" });
    assert.deepEqual(await readSaved(page), originalSave, "Dashboard reset prompt preserves the saved career");
    await inGameWarning.locator("button.secondary-button").click();
    assert.equal(await inGameWarning.count(), 0, "Dashboard reset cancellation closes the prompt");
    assert.equal(await page.locator('[data-career-screen="summary"]').isVisible(),false);
    const focusSave=await readSaved(page);
    await page.locator('[data-career-view="summary"]').click();
    assert.equal(await page.locator('[data-career-screen="play"]').isVisible(),false);
    assert.equal(await page.locator('[data-career-screen="summary"]').isVisible(),true);
    assert.deepEqual(await readSaved(page),focusSave,"Switching screens must not alter saved career");
    await page.locator(".run-summary-panel .panel-heading button.secondary-button").click();
    await inGameWarning.waitFor({ state: "visible" });
    assert.deepEqual(await readSaved(page), originalSave, "Edit setup cannot silently reset the career");
    await inGameWarning.locator("button.secondary-button").click();
    assert.deepEqual(await readSaved(page), originalSave, "Both reset cancel paths leave the save unchanged");
    await page.locator('[data-career-view="play"]').click();
    assert.equal(await page.locator('[data-career-screen="play"]').isVisible(),true);
    assert.equal(await page.locator('[data-career-screen="summary"]').isVisible(),false);
    // The running career is an in-app view: a hash-only page.goto does not
    // unmount it. Use the actual game Home control, then the FilmWork home tab.
    await page.locator(".game-navigation .game-brand").click();
    await page.locator(".filmwork-app-logo").click();
    const resume = page.locator(".filmwork-resume-banner");
    await resume.waitFor({ state: "visible" });
    assert.ok((await resume.innerText()).includes("Harbor Lights"), "Home should identify the saved film");
    if (spec.viewport.width <= 400) {
      await page.setViewportSize({ width: 320, height: 720 });
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
      }));
      assert.ok(dimensions.document <= dimensions.viewport + 2,
        "Saved-game banner must not cause horizontal overflow at 320px: " + JSON.stringify(dimensions));
      assert.ok(await resume.locator("button").isVisible(), "Resume action remains usable at 320px");
      await page.setViewportSize(spec.viewport);
    }
    await page.goto(new URL("#/producer", SITE).href);
    const careerCard = page.locator(".producer-mode-card:not(.producer-mode-card--recommended)");
    await careerCard.locator(":scope > .producer-mode-actions > .filmverket-secondary-action").click();
    const warning = careerCard.locator(".producer-replace-confirmation");
    await warning.waitFor({ state: "visible" });
    assert.deepEqual(await readSaved(page), originalSave, "First new-career click must preserve existing work");
    await warning.locator(".filmverket-secondary-action").click();
    assert.equal(await careerCard.locator(".producer-replace-confirmation").count(), 0, "Cancel closes the warning");
    assert.deepEqual(await readSaved(page), originalSave, "Cancel must preserve all saved decisions");

    // The career backup is a real downloadable JSON file. Importing it requires
    // a valid preview and a second explicit click before any saved data changes.
    const downloadEvent = page.waitForEvent("download");
    await careerCard.locator(".filmwork-career-backup-actions button").click();
    const backupDownload = await downloadEvent;
    assert.equal(backupDownload.suggestedFilename(), "filmwork-studio-career-backup.json");
    const careerBackup = JSON.stringify({
      format: "filmwork-studio-career-backup",
      version: 1,
      exportedAt: new Date().toISOString(),
      state: originalSave,
    });
    const backupInput = careerCard.locator(".filmwork-career-backup-import input[type=file]");
    await backupInput.setInputFiles({ name: "invalid.json", mimeType: "application/json", buffer: Buffer.from("{}") });
    await careerCard.locator(".filmwork-career-backup [role=alert]").waitFor({ state: "visible" });
    assert.deepEqual(await readSaved(page), originalSave, "Invalid backup never changes the game");
    await backupInput.setInputFiles({ name: "career.json", mimeType: "application/json", buffer: Buffer.from(careerBackup) });
    const backupPrompt = careerCard.locator(".filmwork-career-backup-confirm");
    await backupPrompt.waitFor({ state: "visible" });
    assert.deepEqual(await readSaved(page), originalSave, "Backup preview never changes the game");
    await backupPrompt.locator("button.filmverket-secondary-action").click();
    assert.equal(await backupPrompt.count(), 0, "Cancel restore leaves the current game intact");
    assert.deepEqual(await readSaved(page), originalSave, "Cancelled restore preserves all saved choices");
    if (spec.viewport.width <= 400) {
      await page.setViewportSize({ width: 320, height: 720 });
      const backupWidth = await page.evaluate(() => ({
        document: document.documentElement.scrollWidth,
        viewport: document.documentElement.clientWidth,
      }));
      assert.ok(backupWidth.document <= backupWidth.viewport + 2, "Backup picker must not overflow at 320px: " + JSON.stringify(backupWidth));
      await page.setViewportSize(spec.viewport);
    }
    await backupInput.setInputFiles({ name: "career.json", mimeType: "application/json", buffer: Buffer.from(careerBackup) });
    await backupPrompt.waitFor({ state: "visible" });
    await backupPrompt.locator("button.filmverket-primary-action").click();
    await page.locator(".development-panel").waitFor({ state: "visible" });
    assert.deepEqual(await readSaved(page), originalSave, "Confirmed backup restoration preserves every saved choice");
    await page.locator(".game-navigation .game-brand").click();

    await page.locator(".filmwork-app-logo").click();
    await page.locator(".filmwork-resume-banner button").click();
    await page.locator(".development-panel").waitFor({ state: "visible" });
    await page.waitForFunction(() => {
      const target = document.querySelector('[id^="phase-action-"]');
      if (!target) return false;
      const box = target.getBoundingClientRect();
      return box.top >= -20 && box.top < window.innerHeight * 0.85 && box.bottom > 0;
    }, null, { timeout: 8000 });
    assert.deepEqual(await readSaved(page), originalSave, "Home resume must load the intact career");
    // Opening a Production Case must never destroy an existing Studio Career without a second choice.
    await page.locator(".game-navigation .game-brand").click();
    await page.locator(".filmwork-app-logo").click();
    await page.goto(new URL("#/atlas", SITE).href);
    await page.locator(".film-analysis-actions button.filmverket-secondary-action").first().click();
    await page.locator(".scenario-library").waitFor({ state: "visible" });
    await page.locator(".production-case-dashboard button.secondary-button").first().click();
    const caseWarning = page.locator(".filmwork-scenario-reset-dialog");
    await caseWarning.waitFor({ state: "visible" });
    assert.deepEqual(await readSaved(page), originalSave, "Case start prompts before overwriting the saved career");
    await caseWarning.locator("button.secondary-button").click();
    assert.equal(await caseWarning.count(), 0, "Cancel dismisses the case replacement warning");
    assert.deepEqual(await readSaved(page), originalSave, "Cancel case switch preserves the saved career");
    await page.reload();
    await continueCareer(page, true);
    await page.locator(".development-panel").waitFor({ state: "visible" });
    assert.deepEqual(await readSaved(page), originalSave, "Saved career survives reload and return from Production Cases");

    const development = await expectPhase(page, ".development-panel", "development", milestones);
    await development.locator(".development-path-grid button").nth(2).click();
    await development.locator(".script-starter-card").waitFor({ state: "visible" });
    assert.equal(await development.locator('input[name="script-producer-note"]').count(), 3, "Producer has three writing notes");
    const firstPreview = await development.locator(".script-note-preview").innerText();
    await development.locator('input[name="script-producer-note"][value="scene_momentum"]').check();
    const newPreview = await development.locator(".script-note-preview").innerText();
    assert.notEqual(newPreview, firstPreview, "Writing note changes live evaluation");
    await development.locator(".development-choice-panel button.primary-button").click();
    await development.locator(".development-decision-feedback").waitFor({ state: "visible" });
    assert.match(await development.locator(".development-decision-feedback").innerText(), /100/);
    await development.locator(".development-actions > button.primary-button").click();
    await awaitSaved(page, "developmentResult");
    const scriptResult = (await readSaved(page)).projects[0].developmentResult;
    assert.equal(scriptResult.path, "script");
    assert.equal(scriptResult.revisionFocusId, "scene_momentum", "Producer writing note persists");
    assert.ok(scriptResult.scoreBreakdown?.pacing > 50, "Pacing revision changes the evaluated screenplay");

    const pre = await expectPhase(page, ".pre-production-panel", "pre-production", milestones);
    await checkFirst(page, '.pre-production-panel input[name="pre-production-location"]');
    for (const discipline of ["directing", "cinematography", "editing"]) {
      await checkFirst(page, '.pre-production-panel input[name="crew-' + discipline + '"]');
    }
    const cast = pre.locator('.casting-grid input[type="checkbox"]');
    assert.ok(await cast.count() >= 2, "At least two actors available");
    await cast.nth(0).check();
    await cast.nth(1).check();
    const budgetChoice = pre.locator('.pre-budget-section input[value="crew_focus"]');
    assert.equal(await pre.locator('.pre-budget-section input[type="radio"]').count(), 3, "Three budget priorities");
    await budgetChoice.check();
    await page.waitForFunction((key) => JSON.parse(window.localStorage.getItem(key) ?? "null")?.projects?.[0]?.preProductionSelections?.budgetPriorityId === "crew_focus", SAVE_KEY);
    await pre.locator(".pre-production-actions button.primary-button").click();
    await awaitSaved(page, "preProductionResult");
    const savedPre = (await readSaved(page)).projects[0];
    assert.equal(savedPre.preProductionResult.budgetPriority.id, "crew_focus", "Funded team plan reaches the engine");
    assert.ok(savedPre.preProductionResult.budgetPriority.investmentCost > 0, "Team preparation costs actual money");
    assert.ok(savedPre.preProductionResult.budgetPriority.crewGain > 0, "Paid team preparation changes actual crew evaluation");

    await expectPhase(page, ".shoot-panel", "shoot", milestones);
    const storyHandoff = page.locator(".shoot-panel .script-to-shoot-handoff");
    await page.locator(".shoot-scene-background>summary").click();
    await storyHandoff.waitFor({ state: "visible" });
    assert.ok((await storyHandoff.innerText()).includes("100"), "Approved screenplay note changes visible shooting pressure");
    assert.ok((await storyHandoff.innerText()).length > 60, "The producer learns the film-craft consequences");
    await page.locator(".shoot-scene-background>summary").click();
    const planDisclosure = page.locator(".shoot-panel .shoot-context-details");
    assert.equal(await planDisclosure.getAttribute("open"), null, "Planning background should start collapsed so decisions appear first");
    assert.ok(await page.locator(".shoot-panel .shoot-day-context-strip").isVisible(), "Current shooting day remains visible above playable choices");
    assert.equal(await planDisclosure.locator(".shoot-schedule-grid").isVisible(), false, "Full schedule stays available without taking over the screen");
    await planDisclosure.locator("summary").click();
    await planDisclosure.locator(".shoot-schedule-grid").waitFor({ state: "visible" });
    await planDisclosure.locator(".scene-difficulty-grid").waitFor({ state: "visible" });
    await planDisclosure.locator("summary").click();
    assert.equal(await planDisclosure.locator(".scene-difficulty-grid").isVisible(), false, "Player can close supporting plans and return to decisions");
    if (spec.viewport.width <= 400) {
      await checkNarrowMobileChoices(page, spec, ".shoot-day-context-strip", "Current shoot context");
    }
    const assignedEvent=page.locator('.shoot-panel [data-assigned-event="true"]');
    assert.equal(await assignedEvent.count(),1,"Simulation assigns exactly one event");
    assert.equal(await page.locator('.shoot-panel .production-event-grid input[type="radio"]').count(),0,"Career cannot select its own obstacle");
    const firstAssignedId=await assignedEvent.getAttribute("data-event-id");
    if(spec.viewport.width<=400){await page.setViewportSize({width:320,height:780});await checkNarrowMobileChoices(page,{...spec,viewport:{width:320,height:780}},".shoot-panel .production-event-grid","Assigned situation");await page.setViewportSize(spec.viewport);}
    assert.equal(await assignedEvent.getAttribute("data-event-id"),firstAssignedId);
    let days = 0;
    while (await page.locator(".shoot-panel .shoot-actions button.primary-button").count()) {
      const financeDisclosure = page.locator(".shoot-panel details.shoot-budget-details");
      const monitor = financeDisclosure.locator(".shoot-budget-monitor");
      if (days === 0) assert.equal(await financeDisclosure.getAttribute("open"), null, "Finances are secondary, collapsed by default");
      if (!(await monitor.isVisible())) await financeDisclosure.locator(":scope > summary").click();
      await monitor.waitFor({ state: "visible" });
      const previousActualSpend = days === 0 ? 0
        : (await readSaved(page)).projects[0].shootDayResults
          .reduce((sum, day) => sum + day.shootDayResult.costSpent, 0);
      assert.equal(Number(await monitor.locator(".shoot-budget-metrics").first().getAttribute("data-spent")), previousActualSpend, "Live shoot ledger must equal costs saved from resolved days");
      // Exercise the producer role against a real artistic obstacle rather than
      // just selecting a day-stopping weather event in every run.
      const assignedId=await assignedEvent.getAttribute("data-event-id");
      assert.ok(assignedId,"Daily event assigned");
      const priorId=(await readSaved(page)).projects[0].shootDayResults.at(-1)?.selectedEventId;
      const shootScene=page.locator(".shoot-scene-workspace");
      assert.equal(await shootScene.getAttribute("data-shoot-scene"),"event");
      const beforeSceneNavigation=(await readSaved(page)).projects[0].shootDayResults;
      await page.locator("[data-shoot-scene-next]").click();
      assert.equal(await shootScene.getAttribute("data-shoot-scene"),"team");
      assert.equal(await page.locator("[data-shoot-scene-panel]:visible").count(),1);
      assert.deepEqual((await readSaved(page)).projects[0].shootDayResults,beforeSceneNavigation);
      const briefing = page.locator('.shoot-panel .on-set-dialogue[data-dialogue-phase="briefing"]');
      const conversation = page.locator('.shoot-panel .on-set-dialogue[data-dialogue-phase="response"]');
      await briefing.waitFor({ state: "visible" });
      await conversation.waitFor({ state: "visible" });
      const namedSpeaker=await briefing.getAttribute("data-person-id");
      const roster=(await readSaved(page)).projects[0].preProductionResult;
      const hiredIds=[...roster.crew.hired,...roster.casting.actors].map(person=>person.id);
      if(namedSpeaker)assert.ok(hiredIds.includes(namedSpeaker),"Named speaker must belong to hired roster");
      assert.equal(await conversation.getAttribute("data-person-id"),namedSpeaker);
      assert.equal(await briefing.locator(".on-set-dialogue-turn").count(), 1,
        "The crew concern is shown once before the producer decides");
      assert.equal(await conversation.locator(".on-set-dialogue-turn").count(), 2,
        "Only selected producer response and team reaction follow the choice");
      assert.equal(await briefing.locator(".on-set-dialogue-step").count()
        + await conversation.locator(".on-set-dialogue-step").count(), 3,
        "All three conversation stages have localized labels");
      assert.equal(await briefing.locator(".on-set-dialogue-producer").count(), 0,
        "A crew briefing must not announce a producer response before the choice");
      assert.equal(await conversation.locator(".on-set-dialogue-concern").count(), 0,
        "Do not repeat a long crew concern after the player's choice");
      const dialogueOrder = await briefing.evaluate((node) => {
        const priorities = document.querySelector(".shoot-panel .producer-priority-section");
        const response = document.querySelector('.shoot-panel .on-set-dialogue[data-dialogue-phase="response"]');
        return priorities && response
          && Boolean(node.compareDocumentPosition(priorities) & Node.DOCUMENT_POSITION_FOLLOWING)
          && Boolean(priorities.compareDocumentPosition(response) & Node.DOCUMENT_POSITION_FOLLOWING);
      });
      assert.ok(dialogueOrder, "Team speaks before priority choice, and response follows it");
      assert.ok(["matched", "partial", "stopped"].includes(await conversation.getAttribute("data-dialogue-state")),
        "Reaction state comes from the existing day resolver");
      assert.equal(await conversation.getAttribute("data-dialogue-status-mode"), "preview",
        "Unconfirmed responses must be clearly presented as hypothetical");
      if (days === 0) {
        await checkNarrowMobileChoices(page, spec,
          '.shoot-panel .on-set-dialogue[data-dialogue-phase="briefing"]', "Crew briefing");
        await checkNarrowMobileChoices(page, spec,
          '.shoot-panel .on-set-dialogue[data-dialogue-phase="response"]', "Producer conversation");
      }
      if (days > 0) {
        const shifted = await briefing.locator(".on-set-dialogue-continuity").getAttribute("data-focus-shifted");
        const need = briefing.locator(".on-set-dialogue-open-need");
        if (shifted === "true") {
          assert.equal(await need.count(), 1, "Real unresolved priority is visible when continuity shifts");
          assert.ok((await need.getAttribute("data-need-id"))?.length,
            "Open need points to the saved continuity priority");
        } else {
          assert.equal(await need.count(), 0, "No invented follow-up priority");
        }
        assert.ok((await briefing.locator(".on-set-dialogue-continuity").innerText()).length > 40, "Later conversation reflects the previous producer decision");
        assert.ok((await briefing.locator(".on-set-dialogue-follow-up").innerText()).length > 20, "The current team member responds to the earlier real production challenge");
      } else {
        assert.equal(await briefing.locator(".on-set-dialogue-follow-up").count(), 0, "No invented follow-up on the first shoot day");
      }
      const beforeReply = await conversation.locator(".on-set-dialogue-producer").innerText();
      assert.ok((await briefing.locator(".on-set-dialogue-concern").innerText()).length > 40, "A real team member raises a concrete filmmaking concern");
      const creativeChoices = page.locator('.shoot-panel .producer-priority-grid input[type="radio"]');
      assert.equal(await creativeChoices.count(), 3, "Three creative producing choices, distinct from Film Director");
      const chosenPriority = days % 2 === 0 ? "performance_trust" : "story_clarity";
      await creativeChoices.nth(days % 2 === 0 ? 1 : 0).check();
      await page.waitForFunction(({ key, id }) => {
        const state = JSON.parse(window.localStorage.getItem(key) ?? "null");
        return state?.projects?.[0]?.selectedProducerPriorityId === id;
      }, { key: SAVE_KEY, id: chosenPriority });
      const afterReply = await conversation.locator(".on-set-dialogue-producer").innerText();
      assert.notEqual(afterReply, beforeReply, "Changing producer priority changes what the producer actually says to the team");
      const concreteProducerAction = await page.locator(".shoot-panel .producer-priority-card--selected small").innerText();
      assert.ok(concreteProducerAction.length > 20, "Both a cast conflict and a camera opportunity have concrete production responses");
      assert.equal(await conversation.locator(".on-set-dialogue-producer p").innerText(), concreteProducerAction,
        "Spoken producer decision matches the selected scenario action");
      assert.ok((await conversation.locator(".on-set-dialogue-reaction").innerText()).length > 25, "The team reacts to the real selected producer response");
      const forecastStatusLabel = await conversation.locator(".on-set-dialogue-state").innerText();
      const expectedSteadyCost = Number(await monitor.locator(".shoot-budget-projection").getAttribute("data-forecast-cost"));
      const outcome = page.locator(".shoot-panel .shoot-decision-preview");
      assert.equal(Number(await outcome.getAttribute("data-cost-spent")), expectedSteadyCost, "Visible outcome and budget estimate use the same engine before changing strategy");
      assert.ok(Number.isFinite(expectedSteadyCost) && expectedSteadyCost >= 0, "Event selection provides a real projected day cost");
      await page.locator("[data-shoot-scene-next]").click();
      assert.equal(await shootScene.getAttribute("data-shoot-scene"),"strategy");
      const responseRadios = page.locator('.shoot-panel .shoot-strategy-grid input[type="radio"]');
      assert.equal(await responseRadios.count(), 5, "Five actionable shoot responses");
      const chosenResponse = days === 0 ? "extra_takes" : days === 1 ? "trim_scope" : days === 2 ? "replan_shoot" : "steady";
      if (days < 3) {
        await responseRadios.nth(days === 0 ? 1 : days === 1 ? 3 : 4).check();
        await page.waitForFunction(({ key, id }) => {
          const state = JSON.parse(window.localStorage.getItem(key) ?? "null");
          return state?.projects?.[0]?.selectedShootStrategyId === id;
        }, { key: SAVE_KEY, id: chosenResponse });
      }
      await page.locator("[data-shoot-scene-next]").click();
      assert.equal(await shootScene.getAttribute("data-shoot-scene"),"review");
      await outcome.waitFor({state:"visible"});
      assert.equal(await page.locator("[data-shoot-scene-panel]:visible").count(),1);
      assert.deepEqual((await readSaved(page)).projects[0].shootDayResults,beforeSceneNavigation);
      // The review must echo actual selected choices rather than fixed copy
      // or a separate simulation, on every language and phone size.
      const perspectives=await page.locator('.shoot-panel [data-perspective-mode="preview"] [data-perspective-person]').evaluateAll(nodes=>nodes.map(n=>({id:n.dataset.perspectivePerson,reaction:n.dataset.perspectiveReaction})));
      assert.ok(perspectives.every(p=>hiredIds.includes(p.id)),"Strategy perspectives are from actual hired people");
      const decisionReview = outcome.locator(".shoot-decision-preview-selections");
      assert.equal(await decisionReview.locator("div[data-decision]").count(), 3,
        "The confirmation review names event, producer support and shoot response");
      assert.equal(await decisionReview.locator('[data-decision="event"] dd').innerText(),
        await page.locator(".shoot-panel .production-event-card--selected > strong").innerText(),
        "The review shows the actual chosen event");
      assert.equal(await decisionReview.locator('[data-decision="producer"] dd').innerText(),
        await page.locator(".shoot-panel .producer-priority-card--selected strong").innerText(),
        "The review updates when producer support changes");
      assert.equal(await decisionReview.locator('[data-decision="strategy"] dd').innerText(),
        await page.locator(".shoot-panel .shoot-strategy-card--selected strong").innerText(),
        "The review updates when shooting approach changes");
      if (days === 0) await checkNarrowMobileChoices(page, spec,
        ".shoot-decision-preview-selections", "Selected production decisions");

      const preview = monitor.locator(".shoot-budget-projection");
      const predictedCost = Number(await preview.getAttribute("data-forecast-cost"));
      const outcomeForecast = {
        costSpent: Number(await outcome.getAttribute("data-cost-spent")),
        takeQuality: Number(await outcome.getAttribute("data-take-quality")),
        completedScenes: Number(await outcome.getAttribute("data-scenes-completed")),
        delayedScenes: Number(await outcome.getAttribute("data-scenes-delayed")),
        scheduleDeltaDays: Number(await outcome.getAttribute("data-schedule-delta")),
      };
      assert.equal(outcomeForecast.costSpent, predictedCost, "Visible day total matches budget monitor when producer and strategy choices change");
      if (days === 0) await checkNarrowMobileChoices(page, spec, ".shoot-decision-preview", "Shoot outcome preview");
      const projectedHeadroom = Number(await preview.getAttribute("data-forecast-headroom"));
      assert.ok(Number.isFinite(projectedHeadroom), "Risk preview must show a numeric reserve");
      assert.ok(["healthy", "tight", "over"].includes(await preview.getAttribute("data-forecast-risk")), "Preview risk uses real cost thresholds");
      if (days === 0) assert.ok(predictedCost > expectedSteadyCost, "Extra takes must visibly increase the projected shoot cost");
      if (days === 1 || days === 2) assert.ok(predictedCost < expectedSteadyCost, "Budget response must visibly cut the projected shoot cost");
      await page.locator(".shoot-panel .shoot-actions button.primary-button").click();
      days += 1;
      assert.ok(days < 50, "Shoot loop should terminate");
      await awaitSaved(page, "shoot-day", days);
      const savedDay = (await readSaved(page)).projects[0].shootDayResults[days - 1];
      assert.equal(savedDay.shootDayResult.costSpent, predictedCost, "Budget forecast and recorded day cost use the same engine");
      assert.deepEqual(outcomeForecast, {
        costSpent: savedDay.shootDayResult.costSpent,
        takeQuality: savedDay.shootDayResult.takeQuality,
        completedScenes: savedDay.shootDayResult.completedSceneIds.length,
        delayedScenes: savedDay.shootDayResult.delayedSceneIds.length,
        scheduleDeltaDays: savedDay.shootDayResult.scheduleDeltaDays,
      }, "The exact visible decision preview must match the actual saved shooting result");
      assert.equal(savedDay.strategySummary?.id, chosenResponse);
      assert.equal(savedDay.producerPrioritySummary?.id, chosenPriority, "Creative producer choice is persisted with the day");
      assert.equal(savedDay.practicalActionVersion, 2, "New reports record the practical action version without changing the priority engine");
      assert.equal(savedDay.selectedEventId,assignedId,"Assigned dilemma survives into the saved report");
      assert.equal(savedDay.personalSpeaker?.id??null,namedSpeaker,"The confirmed speaker matches the preview");
      assert.deepEqual((savedDay.personalPerspectives??[]).map(p=>({id:p.person.id,reaction:p.reaction})),perspectives,"Confirmed perspectives match the strategy preview");
      if (days > 1) {
        assert.equal(savedDay.teamContinuity?.previousEventId,priorId,"Continuation remembers the prior assigned challenge");
      } else {
        assert.equal(savedDay.teamContinuity, undefined, "First shooting day has no invented relationship history");
      }
      assert.equal(savedDay.producerPrioritySummary?.approachFits,savedDay.producerPrioritySummary?.recommendedId===chosenPriority,"Match is determined by the actual event and previous support");
      assert.ok(savedDay.producerPrioritySummary?.takeQualityDelta >= 0, "Creative support cannot hurt usable footage");
      if (days === 1) {
        assert.ok(savedDay.strategySummary.costDelta > 0, "Extra takes increase actual daily costs");
        assert.equal(savedDay.strategySummary.delayDaysDelta, 1, "Extra takes add a real shooting delay");
      }
      if (days === 2) {
        assert.ok(savedDay.strategySummary.costDelta < 0, "Reducing coverage saves real money");
        assert.ok(savedDay.strategySummary.takeQualityDelta <= 0, "Reducing coverage never improves the footage");
      }
      if (days === 3) {
        assert.ok(savedDay.strategySummary.costDelta < 0, "Re-planning saves real money");
        assert.equal(savedDay.strategySummary.delayDaysDelta, 1, "Re-planning adds one real shooting day");
      }
      // Once the last day is resolved, the UI advances straight to post-production.
      // The day feedback is therefore verified while another shoot day remains.
      const liveShoot = !(await readSaved(page)).projects[0].shootResult;
      if (liveShoot) {
        assert.equal(await shootScene.getAttribute("data-shoot-scene"),"result");
        assert.equal(await page.locator("[data-shoot-scene-panel]:visible").count(),1);
        const savedConversation = page.locator(".shoot-panel details.on-set-conversation-review").first();
        assert.equal(await savedConversation.count(), 1, "Completed day retains a replayable team conversation");
        await savedConversation.locator("summary").click();
        await savedConversation.locator(".on-set-dialogue-producer").waitFor({ state: "visible" });
        assert.equal(await savedConversation.locator(".on-set-dialogue").getAttribute("data-person-id"),namedSpeaker,"Saved conversation preserves the actual named speaker");
        assert.equal(await savedConversation.locator(".on-set-dialogue").getAttribute("data-dialogue-status-mode"), "confirmed",
          "Saved dialogue must be identified as a confirmed result rather than a forecast");
        assert.notEqual(await savedConversation.locator(".on-set-dialogue-state").innerText(), forecastStatusLabel,
          "Forecast and actual result cannot use identical final-sounding wording");
        assert.equal(await savedConversation.locator(".on-set-dialogue-producer p").innerText(), concreteProducerAction, "Both situation types replay their saved practical producer action");
        assert.equal(await savedConversation.locator(".on-set-dialogue-follow-up").count(), days > 1 ? 1 : 0, "Replayed dialogue preserves genuine cross-day follow-up");
        const producerOutcome = page.locator(".shoot-panel .producer-priority-feedback").first();
        await producerOutcome.waitFor({ state: "visible" });
        assert.ok((await producerOutcome.innerText()).length > 45, "Creative producing teaches why the support mattered");
        if(savedDay.producerPrioritySummary?.approachFits||savedDay.producerPrioritySummary?.interrupted)assert.equal(await producerOutcome.locator(".producer-priority-unmet").count(),0);
        const strategyOutcome = page.locator(".shoot-panel .shoot-strategy-consequence").first();
        await strategyOutcome.waitFor({ state: "visible" });
        assert.ok((await strategyOutcome.innerText()).length > 20, "Response tradeoff shown alongside saved result");
        const latestOutcome = page.locator(".shoot-panel .shoot-decision-consequence").first();
        await latestOutcome.waitFor({ state: "visible" });
        assert.ok((await latestOutcome.locator("strong").innerText()).trim().length > 0, "Selected event is visible in outcome");
        if (days > 1) {
          const past = page.locator(".shoot-panel details.shoot-prior-days");
          assert.equal(await past.count(), 1, "Older reports are grouped");
          assert.equal(await past.getAttribute("open"), null, "Older reports start collapsed");
        }
      }
      if(liveShoot){await page.locator("[data-shoot-next-day]").click();assert.equal(await shootScene.getAttribute("data-shoot-scene"),"event");}
      if (days === 1) {
        const nextAssigned=liveShoot?await assignedEvent.getAttribute("data-event-id"):null;
        await page.reload();
        await page.locator(".producer-mode-card:not(.producer-mode-card--recommended) .filmverket-primary-action").click();
        assert.equal((await readSaved(page)).projects[0].shootDayResults.length, 1, "Shoot day survives reload");
        if(liveShoot){await page.locator(".shoot-panel").waitFor({ state: "visible" });assert.equal(await assignedEvent.getAttribute("data-event-id"),nextAssigned,"Reload cannot reroll the next production event");}
      }
    }
    assert.ok(days > 0, "Shoot was actually played");
    await awaitSaved(page, "shootResult");
    assert.equal((await readSaved(page)).projects[0].shootResult.scriptRevisionFocusId, "scene_momentum", "The shoot used the producer's approved script revision");

    const post = await expectPhase(page, ".post-production-panel", "post-production", milestones);
    const savedShoot = (await readSaved(page)).projects[0].shootResult;
    const editingHandoff = post.locator(".editing-handoff");
    await editingHandoff.waitFor({ state: "visible" });
    assert.ok((await editingHandoff.innerText()).includes(String(savedShoot.shootEvaluation.averageTakeQuality)),
      "The edit room shows actual average take quality from the completed shoot");
    const producerReplay = editingHandoff.locator("details");
    assert.equal(await producerReplay.count(), 1, "The edit room retains one real recorded producer decision");
    await producerReplay.locator("summary").click();
    assert.ok((await producerReplay.locator("p").first().innerText()).length > 20,
      "A recorded practical producer action survives into the edit room");
    assert.ok((await producerReplay.locator("p").last().innerText()).length > 30,
      "The team's saved reaction remains visible before editing");
    const decisions = post.locator(".post-decision-section");
    assert.equal(await decisions.count(), 5, "Five editorial / sound / music / color / trailer choices");
    for (let i = 0; i < 5; i++) {
      await decisions.nth(i).locator('input[type="radio"]').first().check();
    }
    const boldCut = post.locator('.editing-tradeoff-section input[value="bold_cut"]');
    await boldCut.check();
    assert.equal(await boldCut.isChecked(), true, "Bold cut must be selected before locking");
    const previewButton = post.locator(".post-production-action-buttons button.secondary-button");
    const preview = post.locator(".post-production-preview");
    const beforePreviewSave = await readSaved(page);
    await previewButton.click();
    await preview.waitFor({ state: "visible" });
    assert.deepEqual(await readSaved(page), beforePreviewSave, "Screening a trial cut must not lock or mutate the saved film");
    const boldPreviewScores = (await preview.locator(".post-metric strong").allInnerTexts()).map(Number);
    assert.equal(boldPreviewScores.length, 5, "Preview must report all actual audience scores");
    const revision = preview.locator(".screening-revision");
    assert.equal(await revision.locator(".screening-revision-option").count(), 2, "Two alternative real cuts must be selectable");
    assert.equal(await revision.locator(".screening-revision-deltas > span").count(), 10, "Predictions must cover five screening metrics for each cut");
    const balancedAlternative = revision.locator('.screening-revision-option[data-approach="balanced"]');
    const predictedBalanced = JSON.parse(await balancedAlternative.getAttribute("data-predicted-scores"));
    assert.equal(predictedBalanced.length, 5);
    await balancedAlternative.click();
    assert.equal(await post.locator('.editing-tradeoff-section input[value="balanced"]').isChecked(), true,
      "Selecting a revision must update the actual editing approach");
    assert.equal(await preview.count(), 0, "Selecting a revision must invalidate the old screening");
    const afterRevisionSave = await readSaved(page);
    assert.ok(!afterRevisionSave.projects[0].postProductionResult, "Choosing a cut must never lock the film");
    assert.deepEqual(afterRevisionSave.projects[0].shootResult, beforePreviewSave.projects[0].shootResult,
      "An editing revision must preserve the completed shoot");
    await previewButton.click();
    await preview.waitFor({ state: "visible" });
    const balancedPreviewScores = (await preview.locator(".post-metric strong").allInnerTexts()).map(Number);
    assert.notDeepEqual(balancedPreviewScores, boldPreviewScores, "Creative changes must produce new screening results");
    assert.deepEqual(balancedPreviewScores, predictedBalanced, "Projection must equal a real new screening, not invented values");
    const predictedBold = JSON.parse(await revision.locator('.screening-revision-option[data-approach="bold_cut"]').getAttribute("data-predicted-scores"));
    assert.deepEqual(predictedBold, boldPreviewScores, "Reversing the cut must project the original deterministic screening");
    await revision.locator('.screening-revision-option[data-approach="bold_cut"]').click();
    assert.equal(await boldCut.isChecked(), true, "Revision action must support returning to the bold cut");
    assert.equal(await preview.count(), 0, "A previous screening must not be presented as current");
    await previewButton.click();
    await preview.waitFor({ state: "visible" });
    const lockedPreviewScores = (await preview.locator(".post-metric strong").allInnerTexts()).map(Number);
    assert.deepEqual(lockedPreviewScores, boldPreviewScores, "Replaying unchanged choices must be deterministic");
    // Dramaturgical choices use actual script/footage evidence and the same
    // preview/lock engine. They must persist, remain reversible and never
    // rewrite the completed shoot or lock the film before confirmation.
    const drama = preview.locator(".screening-dramaturgy");
    // Reading comfort is part of functional QA on all languages / viewports.
    const readingStyle = await drama.locator("p").first().evaluate((element) => {
      const style = window.getComputedStyle(element);
      return { size: Number.parseFloat(style.fontSize), lineHeight: Number.parseFloat(style.lineHeight) };
    });
    assert.ok(readingStyle.size >= 15, "Dramaturgy explanation should remain 15px or larger");
    assert.ok(readingStyle.lineHeight >= readingStyle.size * 1.5, "Explanation needs comfortable line spacing");
    const resultsInk = await preview.locator(".post-metric strong").evaluateAll((nodes) =>
      nodes.map((element) => window.getComputedStyle(element).color));
    assert.equal(resultsInk.length, 5);
    assert.notEqual(resultsInk[4], resultsInk[0], "Confusion risk must be distinguishable from other screening measures");
    assert.equal(await drama.locator(".screening-dramaturgy-option").count(), 4,
      "Four dramaturgical multiple-choice alternatives must be available");
    const dramaConflict = drama.locator('.screening-dramaturgy-option[data-dramaturgy="conflict"]');
    const projectedDrama = JSON.parse(await dramaConflict.getAttribute("data-predicted-scores"));
    assert.equal(projectedDrama.length, 5, "Dramaturgy projects five real screening values");
    await dramaConflict.click();
    await preview.waitFor({ state: "visible" });
    const playedDrama = (await preview.locator(".post-metric strong").allInnerTexts()).map(Number);
    assert.deepEqual(playedDrama, projectedDrama,
      "Choosing conflict must immediately rescreen the same projected cut");
    const afterDramaSave = (await readSaved(page)).projects[0];
    assert.equal(afterDramaSave.postProductionChoices.dramaturgyDecisionId, "conflict",
      "Dramaturgy choice must be retained in the career save");
    assert.ok(!afterDramaSave.postProductionResult, "Dramaturgy preview must not lock a film");
    assert.deepEqual(afterDramaSave.shootResult, beforePreviewSave.projects[0].shootResult,
      "Dramaturgy cannot change previous shoot evidence");
    const restore = preview.locator('.screening-dramaturgy-option[data-dramaturgy="original"]');
    const projectedOriginal = JSON.parse(await restore.getAttribute("data-predicted-scores"));
    assert.deepEqual(projectedOriginal, lockedPreviewScores, "Original cut must remain reversible");
    await restore.click();
    await preview.waitFor({ state: "visible" });
    const restoredDrama = (await preview.locator(".post-metric strong").allInnerTexts()).map(Number);
    assert.deepEqual(restoredDrama, lockedPreviewScores,
      "Returning to original dramaturgy must restore the original screening");
    assert.equal((await readSaved(page)).projects[0].postProductionChoices.dramaturgyDecisionId, "original");

    // Sound and music cards predict the scores from the SAME engine that locks
    // the film. Choices change the actual decision and require a fresh preview.
    let finalCraftScores = lockedPreviewScores;
    const craft = preview.locator(".screening-craft-revision");
    assert.equal(await craft.locator('.screening-craft-group[data-craft-kind="sound"] .screening-craft-option').count(), 2,
      "Two sound choices must be compared");
    assert.equal(await craft.locator('.screening-craft-group[data-craft-kind="music"] .screening-craft-option').count(), 2,
      "Two music choices must be compared");
    assert.equal(await craft.locator(".screening-craft-option .screening-revision-deltas > span").count(), 20,
      "Both craft groups must project all five audience values");
    for (const kind of ["sound", "music"]) {
      const choice = craft.locator(`.screening-craft-group[data-craft-kind="${kind}"] .screening-craft-option`).first();
      const predicted = JSON.parse(await choice.getAttribute("data-predicted-scores"));
      assert.equal(predicted.length, 5);
      await choice.click();
      assert.equal(await preview.count(), 0, "A revised mix or score invalidates the old preview");
      const afterCraft = await readSaved(page);
      assert.ok(!afterCraft.projects[0].postProductionResult, "Craft revisions must not lock the film");
      assert.deepEqual(afterCraft.projects[0].shootResult, beforePreviewSave.projects[0].shootResult,
        "Mix and score revisions must retain the filmed footage");
      await previewButton.click();
      await preview.waitFor({ state: "visible" });
      finalCraftScores = (await preview.locator(".post-metric strong").allInnerTexts()).map(Number);
      assert.deepEqual(finalCraftScores, predicted,
        `The actual new ${kind} screening must equal its projected scores`);
    }
    await checkNarrowMobileChoices(page, spec, ".post-production-panel", "Screening preview");
    await post.locator(".post-production-actions button.primary-button").click();
    await awaitSaved(page, "postProductionResult");
    const savedPost = (await readSaved(page)).projects[0];
    assert.deepEqual(finalCraftScores, [
      savedPost.postProductionResult.testScreeningResult.clarityScore,
      savedPost.postProductionResult.testScreeningResult.pacingScore,
      savedPost.postProductionResult.testScreeningResult.emotionScore,
      savedPost.postProductionResult.testScreeningResult.audienceHookScore,
      savedPost.postProductionResult.testScreeningResult.confusionRisk
    ], "Locking must commit exactly the test-screened cut");
    assert.equal(savedPost.postProductionChoices.editingApproachId, "bold_cut", "Editing choice must persist in career save");
    assert.equal(savedPost.postProductionResult.editingApproachId, "bold_cut", "Editing choice must reach the game engine");
    assert.deepEqual(savedPost.postProductionResult.scriptCraftScores, scriptResult.scoreBreakdown, "Locked cut uses approved screenplay conflict, pacing and emotion");
    assert.ok(savedPost.postProductionResult.testScreeningResult.notes.some((note) => note.includes("Approved screenplay craft")), "The actual screening used screenplay craft evidence");
    assert.ok(savedPost.postProductionResult.testScreeningResult.notes.some((note) => note.includes("Editing approach bold_cut")), "Editing compromise must affect the screening result");
    const completedScript = savedPost.developmentResults.find((action) => action.path === "script");
    assert.ok(completedScript, "Script action must be available even after production advances");
    assert.ok(savedPost.postProductionResult.testScreeningResult.notes.some((note) =>
      note.includes(completedScript.overallScore + "/100")
    ), "Script score was actually used during the screening");
    // Reopen the finished post-production step and verify player-facing evidence.
    const finishedPostRow = page.locator(".completed-phase-row").last();
    await finishedPostRow.locator("button").click();
    const screenplayEvidence = page.locator(".post-production-result-panel .script-screening-evidence");
    await screenplayEvidence.waitFor({ state: "visible" });
    const craftEvidence = page.locator(".post-production-result-panel .script-to-screening-handoff");
    await craftEvidence.waitFor({ state: "visible" });
    assert.ok((await craftEvidence.innerText()).includes(String(scriptResult.scoreBreakdown.pacing)), "The screenplay's original craft scores remain readable after post-production");
    const editingEvidence = page.locator(".post-production-result-panel .editing-tradeoff-evidence");
    await editingEvidence.waitFor({ state: "visible" });
    assert.ok((await editingEvidence.innerText()).length > 20, "Creative consequence must be visible after locking");
    assert.match(await screenplayEvidence.innerText(), new RegExp(String(completedScript.overallScore)));
    await finishedPostRow.locator("button").click();

    const release = await expectPhase(page, ".release-step-panel", "release", milestones);
    const releaseHandoff = release.locator(".release-craft-handoff");
    await checkNarrowMobileChoices(page, spec, ".release-step-panel", "Film release");
    await releaseHandoff.waitFor({ state: "visible" });
    const recordedPost = (await readSaved(page)).projects[0].postProductionResult;
    assert.ok((await releaseHandoff.innerText()).includes(String(recordedPost.postProductionEvaluation.lockedCutQuality)),
      "Release carries the actual locked-cut quality");
    assert.ok((await releaseHandoff.innerText()).includes(String(recordedPost.postProductionEvaluation.trailerScore)),
      "Release carries the real trailer-strength score");
    assert.equal(await releaseHandoff.locator(".release-craft-handoff-promise p").innerText(),
      recordedPost.trailerCutResult.note, "The real recorded trailer promise survives the post-production handoff");
    await release.locator(".release-option-grid--strategies input[type=radio]").first().check();
    await release.locator(".release-option-grid--festivals input[type=radio]").first().check();
    await release.locator(".release-actions button.primary-button").click();
    await awaitSaved(page, "releaseResult");
    const completedFilm = (await readSaved(page)).projects[0];
    const spentOnPreparation = completedFilm.preProductionResult.budgetPriority.investmentCost;
    const finance=completedFilm.releaseResult.productionFinance;
    assert.ok(finance,"Release saves a production finance breakdown");
    assert.equal(finance.shootCost,completedFilm.shootResult.shootEvaluation.totalCostSpent);
    assert.equal(finance.shootOverrun,Math.max(0,finance.shootCost-finance.baseBudget));
    assert.equal(finance.additionalProductionSpend,finance.shootOverrun+spentOnPreparation+(completedFilm.preProductionResult.contractPremium??0));
    const revenue=completedFilm.releaseResult.revenueResult;
    const settlement=completedFilm.releaseResult.financingSettlement;
    const projectNet=revenue.grossRevenue-finance.fundingRequired-revenue.distributionCost;
    assert.equal(revenue.netRevenue,projectNet+(settlement?settlement.advance-settlement.repayment:0),"Production expenses and financing appear once in final P&L");
    if(finance.fundingGap>0){assert.ok(settlement,"Funding gap requires a recorded live financing choice");assert.equal(settlement.advance,finance.fundingGap);assert.equal(settlement.projectNet,projectNet);assert.equal(settlement.studioNet,revenue.netRevenue);}
    assert.equal(finance.fundingGap,Math.max(0,finance.fundingRequired-finance.startingCash));
    const postSpend = completedFilm.postProductionResult.postProductionEvaluation.totalCost;
    assert.ok(completedFilm.releaseResult.filmResult.budgetSpent >= spentOnPreparation + postSpend,
      "Pre-production investment must flow into film expenses at release");
    // The completed release can be reopened without changing the saved outcome.
    const completedRelease = page.locator(".completed-phase-row").last();
    await completedRelease.locator("button").click();
    const decisionReview = page.locator(".release-step-panel .film-decision-review");
    await decisionReview.waitFor({ state: "visible" });
    assert.equal(await decisionReview.locator(".film-decision-review-stage").count(), 4, "Four production stages explained");
    assert.equal(await decisionReview.locator(".film-decision-review-lesson strong").count(), 1, "A next-film learning suggestion is present");
    const savedRelease = (await readSaved(page)).projects[0].releaseResult;
    const scoreText = await decisionReview.locator(".film-decision-review-final .film-decision-review-signal strong").allTextContents();
    assert.deepEqual(scoreText.map((value) => Number(value.split("/")[0])), [
      savedRelease.filmResult.quality,
      savedRelease.filmResult.audienceAppeal,
      savedRelease.filmResult.criticalAppeal
    ], "Film outcome is read from the saved result");
    const reviewWidth = await decisionReview.evaluate((el) => ({ width: el.clientWidth, scroll: el.scrollWidth }));
    assert.ok(reviewWidth.scroll <= reviewWidth.width + 2, "Decision review overflows: " + JSON.stringify(reviewWidth));
    await completedRelease.locator("button").click();

    const review = await expectPhase(page, ".career-application-panel", "career review", milestones);
    await review.locator(".career-application-heading button.primary-button").click();
    await awaitSaved(page, "careerApplicationResult");
    const completed = (await readSaved(page)).projects[0];
    assert.equal(completed.careerApplicationResult.updatedCareerState.completedFilms.length, 1);
    assert.equal(completed.shootDayResults.length, days);
    assert.equal(await page.locator(".studio-career-phase-step--complete").count(), 6);
    const debrief = page.locator(".studio-career-debrief:not(.studio-career-debrief--handoff)");
    await debrief.waitFor({ state: "visible" });
    const measuredStages = debrief.locator(".studio-career-debrief-step");
    assert.equal(await measuredStages.count(), 5, "The film debrief should show five genuine production results");
    const observedValues = [
      completed.developmentResult.pipelineStep.score,
      completed.preProductionResult.teamEvaluation.overall,
      completed.shootResult.shootEvaluation.averageTakeQuality,
      completed.postProductionResult.postProductionEvaluation.lockedCutQuality,
      completed.releaseResult.releaseOutcomeEvaluation.overall,
    ];
    for (let index = 0; index < observedValues.length; index += 1) {
      assert.equal(Number(await measuredStages.nth(index).locator(".studio-career-debrief-value strong").innerText()), observedValues[index], "The visible score must match the saved engine result");
    }
    const closedYear = debrief.locator(".studio-career-debrief-carryover");
    assert.equal(await closedYear.count(), 1, "Year-close net changes shown separately from the production");
    assert.ok((await closedYear.innerText()).includes(String(Math.abs(completed.careerApplicationResult.reputationDelta))), "Actual reputation change shown");

    await page.screenshot({ path: resolve(REPORT_DIR, "career-fresh-" + spec.lang + "-completed.png"), fullPage: false });

    const setupTwo = page.locator(".next-project-setup-section");
    await setupTwo.waitFor({ state: "visible" });
    await page.locator(".studio-career-primary-action").click();
    const form = setupTwo.locator("form.next-project-form");
    assert.equal(await form.locator('input[type="text"], textarea').count(), 0,
      "Second-film setup must use prewritten title options");
    await form.locator('select[name="next-film-title-choice"]').selectOption("Second Winter");
    await checkNarrowMobileChoices(page, spec, "form.next-project-form", "Film Two setup", ["next-film-title-choice"]);
    await form.locator('input[name="genre"]').first().check();
    await form.locator('input[name="script-template"]').first().check();
    await form.locator('button[type="submit"]').click();
    await awaitSaved(page, "film-two");
    const finalState = await readSaved(page);
    assert.equal(finalState.projects[0].careerApplicationResult.completedFilmRecord.projectId, completed.careerApplicationResult.completedFilmRecord.projectId);
    assert.equal(finalState.projects[1].run.project.title, "Second Winter");
    assert.equal(await page.locator(".past-project-summary").count(), 1);
    const handoff = page.locator(".studio-career-debrief--handoff");
    assert.equal(await handoff.count(), 1, "Film Two should be able to review Film One's decisions");
    assert.equal(await handoff.getAttribute("open"), null, "The retrospective stays compact by default");
    await handoff.locator("summary").click();
    assert.equal(await handoff.locator(".studio-career-debrief-step").count(), 5);
    const handoffBounds = await handoff.evaluate((el) => ({ width: el.clientWidth, scroll: el.scrollWidth }));
    assert.ok(handoffBounds.scroll <= handoffBounds.width + 2, "Film Two history overflows: " + JSON.stringify(handoffBounds));

    assert.equal(await page.locator(".studio-career-primary-action").count(), 1);
    const overflow = await page.locator(".project-hero--focused").last().evaluate((el) => ({ width: el.clientWidth, scroll: el.scrollWidth }));
    assert.ok(overflow.scroll <= overflow.width + 2, "Film Two overflows: " + JSON.stringify(overflow));
    // Simulate closing and reopening the app after a complete film and the start of Film Two.
    await page.reload();
    await continueCareer(page, true);
    await page.locator(".past-project-summary").waitFor({ state: "visible" });
    assert.deepEqual(await readSaved(page), finalState, "Reload preserves all completed-film decisions and Film Two setup");
    assert.equal(await page.locator(".next-project-panel").count(), 2, "Both films remain in the resumed career");
    await page.screenshot({ path: resolve(REPORT_DIR, "career-fresh-" + spec.lang + "-film-two.png"), fullPage: false });
    assert.deepEqual(errors, [], "No browser errors");
    results.push({ ...spec, days, milestones, passed: true });
    console.log("PASS fresh Studio Career " + spec.lang + " " + spec.viewport.width + "px: setup -> all phases -> Film Two (" + days + " shoot days)");
  } catch (error) {
    await page.screenshot({ path: resolve(REPORT_DIR, "career-fresh-" + spec.lang + "-failure.png"), fullPage: true }).catch(() => undefined);
    results.push({ ...spec, milestones, passed: false, error: String(error?.stack ?? error), browserErrors: errors });
    console.error("FAIL fresh Studio Career " + spec.lang + ": " + String(error?.message ?? error));
  } finally {
    await context.close();
  }
}

await mkdir(REPORT_DIR, { recursive: true });
let browser;
try {
  browser = await chromium.launch({ headless: true });
  for (const spec of cases) await run(browser, spec);
} catch (error) {
  results.push({ setupError: String(error?.stack ?? error), passed: false });
} finally {
  await browser?.close();
}
await writeFile(resolve(REPORT_DIR, "career-fresh-report.json"), JSON.stringify(results, null, 2) + "\n");
if (results.length !== cases.length || results.some((r) => !r.passed)) process.exitCode = 1;
