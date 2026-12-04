#!/usr/bin/env node
// Focused FilmWork 4.0 candidate smoke. Start Vite preview before running.
// node scripts/film-academy-browser-smoke.mjs [--webkit]
// No production data, network writes, or additional workflow jobs.
import assert from "node:assert/strict";
import { chromium, webkit } from "playwright";

const tablet = process.argv.includes("--webkit");
const site = process.env.FILMWORK_QA_URL ?? "http://127.0.0.1:4173/HG_Film_Producer/";
const views = [
  [".film-academy-portfolio", 2],
  [".film-academy-specialization", 3],
  [".film-handbook", 4],
  [".film-personal-studio", 5],
  [".film-academy-library", 6],
  [".film-academy-calendar", 7],
];
const titles = {nb:"Filmakademiet",en:"Film Academy",fr:"Académie du cinéma",pt:"Academia de cinema"};
const browser = await (tablet ? webkit : chromium).launch({headless:true});
const errors = [];
try {
  for (const language of ["nb","en","fr","pt"]) {
    const context = await browser.newContext({
      viewport: tablet ? {width:768,height:1024} : {width:1440,height:900},
      hasTouch:tablet,
      locale:{nb:"nb-NO",en:"en-GB",fr:"fr-FR",pt:"pt-PT"}[language],
    });
    try {
      await context.addInitScript(lang=>localStorage.setItem("hg_filmwork_language_v1",lang),language);
      const page=await context.newPage();
      page.setDefaultTimeout(25000);
      page.on("pageerror",e=>errors.push(language+": "+e.message));
      const dashboard=page.locator(".film-academy-dashboard");
      const nav=dashboard.locator(".film-academy-navigation button[aria-pressed]");
      async function openAcademy(){
        await page.locator(".film-atlas-tabs button[aria-pressed]").click();
        await dashboard.waitFor({state:"visible"});
        assert.equal((await dashboard.locator("h2").textContent()).trim(),titles[language]);
        assert.equal(await nav.count(),8);
      }
      async function select(index){
        await nav.nth(index).click();
        assert.equal(await nav.nth(index).getAttribute("aria-pressed"),"true");
      }
      await page.goto(new URL("#/atlas",site).href,{waitUntil:"domcontentloaded"});
      await openAcademy();
      await page.locator(".film-academy-study-plan").waitFor({state:"visible"});
      await page.locator(".film-academy-journal").waitFor({state:"visible"});
      for(const [selector,index] of views){
        await select(index);
        await page.locator(selector).waitFor({state:"visible"});
        for(const [other] of views) if(other!==selector)
          assert.equal(await page.locator(other).isVisible(),false,language+": "+other+" should be hidden");
      }
      await select(0);
      for(const [selector] of views) await page.locator(selector).waitFor({state:"visible"});
      const plan=page.locator(".film-academy-study-plan");
      await plan.locator("button.filmverket-primary-action").first().click();
      await plan.locator("progress").waitFor({state:"visible"});
      const savedPlan=await page.evaluate(()=>localStorage.getItem("hg_filmwork_academy_weekly_plan_v1"));
      assert.ok(savedPlan,language+": weekly plan not persisted");
      await select(7);
      const calendar=page.locator(".film-academy-calendar");
      const picker=calendar.locator("select").nth(1);
      await picker.locator("option").nth(1).waitFor({state:"attached"});
      const ref=await picker.locator("option").nth(1).getAttribute("value");
      assert.ok(ref);
      await picker.selectOption(ref);
      await calendar.locator(".film-study-picker:has(select)").locator("button").click();
      const done=calendar.locator("article input[type=checkbox]");
      await done.check();
      const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem("hg_filmwork_academy_calendar_v1")??"[]"));
      assert.equal(saved.length,1);
      assert.equal(saved[0].refId,ref);
      assert.equal(saved[0].done,true);
      await page.reload({waitUntil:"domcontentloaded"});
      await openAcademy();
      await page.locator(".film-academy-study-plan progress").waitFor({state:"visible"});
      await select(7);
      await done.waitFor({state:"visible"});
      assert.equal(await done.isChecked(),true,language+": calendar completion lost on reload");
      await select(2);
      const privateBox=page.locator(".film-academy-portfolio input[type=checkbox]");
      assert.equal(await privateBox.count(),1);
      assert.equal(await privateBox.isChecked(),false,language+": private export must be opt-in");
      console.log("PASS "+language+" "+(tablet?"WebKit tablet":"Chromium")+": navigation, study plan, calendar persistence and portfolio privacy default");
    } finally { await context.close(); }
  }
  assert.deepEqual(errors,[]);
} finally { await browser.close(); }
