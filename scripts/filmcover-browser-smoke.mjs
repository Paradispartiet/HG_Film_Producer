import assert from "node:assert/strict";
import { chromium, devices, webkit } from "playwright";

const tablet = process.argv.includes("--webkit");
const site = process.env.FILMWORK_QA_URL ?? "http://127.0.0.1:4173/HG_Film_Producer/";
const browser = await (tablet ? webkit : chromium).launch();
try {
  const page = await browser.newPage(tablet ? devices["iPad (gen 7)"] : {});
  const guideButton = page.getByRole("button", { name: /^(Filmguide|Film guide|Guide des films|Guia de filmes)$/ });
  const deadline = Date.now() + 30_000;
  while (true) {
    try {
      await page.goto(new URL("#/atlas", site).href, { waitUntil: "domcontentloaded", timeout: 5_000 });
      break;
    } catch (error) {
      if (Date.now() >= deadline) throw error;
      await new Promise(resolve => setTimeout(resolve, 300));
    }
  }
  await guideButton.click();
  const guide = page.locator(".film-guide-editorial-preview");
  await guide.waitFor();

  const search = guide.getByRole("searchbox");
  await search.fill("Reprise");
  const cover = guide.getByRole("button", { name: /Reprise/ }).locator("img");
  await cover.scrollIntoViewIfNeeded();
  await cover.evaluate(image => image.decode());

  const archive = guide.locator("details").filter({ has: page.locator("summary") });
  await archive.locator("summary").click();
  const figures = archive.locator("figure");
  assert.equal(await figures.count(), 137);
  const image = figures.first().locator("img");
  await image.scrollIntoViewIfNeeded();
  await image.evaluate(element => element.decode());
  console.log("FilmCover: catalogue cover and 137 archive entries verified");
} finally {
  await browser.close();
}
