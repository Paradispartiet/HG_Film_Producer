import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium, webkit } from "playwright";

const site = process.env.FILMWORK_QA_URL ?? "http://127.0.0.1:4173/HG_Film_Producer/";
const viewports = [
  { width: 390, height: 844 },
  { width: 834, height: 1112 },
  { width: 1440, height: 900 },
];
await mkdir("design-qa-artifacts", { recursive: true });

for (let attempt = 0; ; attempt++) {
  try {
    if ((await fetch(site)).ok) break;
  } catch {}
  if (attempt >= 30) throw new Error("Preview server did not become ready");
  await new Promise(resolve => setTimeout(resolve, 1000));
}

async function checkFooter(page, label) {
  const footer = page.locator("footer.filmwork-app-footer");
  await footer.waitFor({ state: "visible" });
  const result = await footer.evaluate(node => {
    const style = getComputedStyle(node);
    const rect = node.getBoundingClientRect();
    const content = document.querySelector(".filmwork-app-content");
    return {
      fixed: style.position === "fixed",
      color: style.backgroundColor,
      border: style.borderTopColor,
      borderWidth: parseFloat(style.borderTopWidth),
      bottomDelta: Math.abs(rect.bottom - innerHeight),
      widthDelta: Math.abs(rect.width - innerWidth),
      padding: parseFloat(getComputedStyle(content).paddingBottom),
      height: rect.height,
      followsContent: content.nextElementSibling === node,
      tabCount: node.querySelectorAll(".filmwork-app-tab").length,
    };
  });
  assert.equal(result.fixed, true, label);
  assert.equal(result.color, "rgb(0, 0, 0)", label);
  assert.equal(result.border, "rgb(255, 255, 255)", label);
  assert.ok(result.borderWidth >= 1, label);
  assert.ok(result.bottomDelta <= 2 && result.widthDelta <= 2, JSON.stringify(result));
  assert.ok(result.padding >= result.height, JSON.stringify(result));
  assert.equal(result.followsContent, true, label);
  assert.equal(result.tabCount, 6, label);
}

for (const [name, engine] of [["chromium", chromium], ["webkit", webkit]]) {
  const browser = await engine.launch();
  try {
    for (const viewport of viewports) {
      const label = name + "-" + viewport.width;
      const context = await browser.newContext({ viewport, hasTouch: viewport.width < 1000 });
      try {
        await context.addInitScript(() => localStorage.setItem("hg_filmwork_language_v1", "nb"));
        const page = await context.newPage();
        page.setDefaultTimeout(25000);
        const errors = [];
        page.on("pageerror", error => errors.push(error.message));
        await page.goto(site, { waitUntil: "domcontentloaded" });
        await checkFooter(page, label);
        const nav = page.locator(".filmwork-app-navigation");
        const home = nav.getByRole("button", { name: "Hjem", exact: true });
        const atlas = nav.getByRole("button", { name: "Atlas", exact: true });
        const producer = nav.getByRole("button", { name: "Producer", exact: true });
        const more = nav.getByRole("button", { name: "Mer", exact: true });
        await atlas.click();
        await page.waitForFunction(() => location.hash.startsWith("#/atlas"));
        await page.waitForFunction(() => document.querySelector(".filmwork-app-tab[aria-current='page']")?.textContent === "Atlas");
        await checkFooter(page, label + "-atlas");
        await page.screenshot({ path: "design-qa-artifacts/" + label + "-atlas.png" });
        await more.click();
        const menu = page.locator(".filmwork-app-more-menu");
        await menu.waitFor({ state: "visible" });
        assert.ok(await menu.evaluate(node => node.getBoundingClientRect().bottom <= document.querySelector(".filmwork-app-footer").getBoundingClientRect().top + 2), label + " menu opens up");
        await more.click();
        await producer.click();
        await page.waitForFunction(() => location.hash === "#/producer");
        await checkFooter(page, label + "-producer");
        await home.click();
        await page.waitForFunction(() => location.hash === "#/");
        assert.deepEqual(errors, [], label);
        console.log("PASS " + label);
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser.close();
  }
}
