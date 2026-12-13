#!/usr/bin/env node
import assert from "node:assert/strict";
import { chromium, webkit } from "playwright";

const SITE = process.env.FILMWORK_QA_URL ?? "http://127.0.0.1:4173/HG_Film_Producer/";
const engine = process.argv.includes("--webkit") ? webkit : chromium;
const previewEnabled = process.env.VITE_FILMCOVER_PREVIEW === "1";
const browser = await engine.launch({ headless: true });
const fixture = '<svg xmlns="http://www.w3.org/2000/svg" width="1902" height="2907"><rect width="1902" height="2907" fill="gray"/></svg>';
const poster = "**/wiki/Special:FilePath/**";
let passed = 0;
try {
  for (const language of ["nb", "en", "fr", "pt"]) {
    const context = await browser.newContext({ viewport: { width: 768, height: 1024 }, hasTouch: true });
    try {
      await context.addInitScript(lang => localStorage.setItem("hg_filmwork_language_v1", lang), language);
      const page = await context.newPage();
      page.setDefaultTimeout(20000);
      let requested = 0;
      await page.route(poster, async route => {
        requested++;
        return route.fulfill({ contentType: "image/svg+xml", body: fixture });
      });
      const open = async (slug, id) => {
        await page.goto(new URL("#/atlas/film/" + slug, SITE).href, { waitUntil: "domcontentloaded" });
        const figure = page.locator('.film-cover[data-film-cover-id="' + id + '"]');
        await figure.waitFor({ state: "visible" });
        return figure;
      };
      const verifySource = async figure => {
        const source = figure.locator("figcaption a").first();
        assert.ok((await source.getAttribute("href"))?.startsWith("https://commons.wikimedia.org/wiki/File:"));
        assert.equal(await source.getAttribute("rel"), "noopener noreferrer");
      };
      let figure = await open("12-angry-men-1957", "scenario_12_angry_men_1957");
      if (!previewEnabled) {
        assert.equal(await figure.locator("img").count(), 0);
        await verifySource(figure);
        figure = await open("tokyo-story-1953", "scenario_tokyo_story_1953");
        assert.equal(await figure.locator("img").count(), 0);
        await verifySource(figure);
        assert.equal(requested, 0, "Ordinary build must not request candidate images");
        passed++;
        console.log("PASS FilmCover " + language + " " + engine.name() + " (public source links only)");
        continue;
      }
      const image = figure.locator("img");
      await image.scrollIntoViewIfNeeded();
      await page.waitForFunction(() => document.querySelector(".film-cover img")?.naturalWidth > 0);
      assert.equal(await image.getAttribute("width"), "1902");
      assert.equal(await image.getAttribute("height"), "2907");
      assert.ok((await image.getAttribute("alt"))?.includes("12 Angry Men"));
      assert.equal(await figure.getAttribute("data-cover-status"), "public-domain-us");
      await verifySource(figure);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 2));
      assert.ok(requested > 0);
      const before = requested;
      figure = await open("tokyo-story-1953", "scenario_tokyo_story_1953");
      assert.equal(await figure.locator("img").count(), 0);
      assert.equal(await figure.getAttribute("data-cover-status"), "public-domain-origin-link-only");
      await verifySource(figure);
      assert.equal(requested, before, "Source-only record must not request its image");
      // Separate context prevents WebKit from reusing the successful decoded image.
      const failureContext = await browser.newContext({ viewport: { width: 768, height: 1024 }, hasTouch: true });
      try {
        await failureContext.addInitScript(lang => localStorage.setItem("hg_filmwork_language_v1", lang), language);
        const failurePage = await failureContext.newPage();
        failurePage.setDefaultTimeout(20000);
        let failedRequests = 0;
        await failurePage.route(poster, async route => {
          failedRequests++;
          await route.abort("failed");
        });
        await failurePage.goto(new URL("#/atlas/film/12-angry-men-1957", SITE).href, { waitUntil: "domcontentloaded" });
        const failureFigure = failurePage.locator('.film-cover[data-film-cover-id="scenario_12_angry_men_1957"]');
        await failureFigure.waitFor({ state: "visible" });
        const failureImage = failureFigure.locator("img");
        // A fast failure can hide the lazy image before the scroll resolves.
        await failureImage.scrollIntoViewIfNeeded().catch(() => {});
        await failurePage.waitForFunction(() => document.querySelector(".film-cover img")?.hidden === true);
        await verifySource(failureFigure);
        assert.ok(failedRequests > 0, "Failure fallback must exercise a real intercepted request");
      } finally {
        await failureContext.close();
      }
      passed++;
      console.log("PASS FilmCover " + language + " " + engine.name() + " (fixture load, source-only, failure fallback)");
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
assert.equal(passed, 4);
