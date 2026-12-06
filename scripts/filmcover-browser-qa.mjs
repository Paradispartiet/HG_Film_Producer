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
      // External archive sources must be visible and clickable without loading a poster.
      for (const [slug, id, href, status] of [
        ["m-1931", "scenario_m_1931", "https://www.filmportal.de/node/20141/material/740346", "restricted"],
        ["rome-open-city-1945", "scenario_rome_open_city_1945", "https://peoplesgdarchive.org/item/9640/roma-citta-aperta-posters", "unverified"],
      ]) {
        await page.goto(new URL("#/atlas/film/" + slug, SITE).href, { waitUntil: "domcontentloaded" });
        const aside = page.locator('.film-cover-archive[data-film-cover-id="' + id + '"]');
        await aside.waitFor({ state: "visible" });
        assert.equal(await aside.getAttribute("data-cover-status"), status);
        assert.equal(await aside.locator("img").count(), 0);
        const link = aside.locator("a").first();
        assert.equal(await link.getAttribute("href"), href);
        assert.equal(await link.getAttribute("target"), "_blank");
        assert.equal(await link.getAttribute("rel"), "noopener noreferrer");
        const expected = {
          nb: ["Plakatkilde", "Tillatelse kreves", "Gjenbruksrettigheter uavklart"],
          en: ["Poster source", "Permission required", "Reuse rights unverified"],
          fr: ["Source de l’affiche", "Autorisation requise", "Droits de réutilisation non vérifiés"],
          pt: ["Fonte do cartaz", "Autorização necessária", "Direitos de reutilização não verificados"]
        }[language];
        assert.ok((await link.innerText()).includes(expected[0]));
        assert.ok((await aside.innerText()).includes(expected[status === "restricted" ? 1 : 2]));
        assert.equal(requested, 0, "External source records must not load Commons images");
      }
      console.log("PASS FilmCover archive links " + language + " " + engine.name());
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
