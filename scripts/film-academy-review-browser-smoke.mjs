#!/usr/bin/env node
// Focused 4.2 browser regression. Run against local Vite preview, not production.
// node scripts/film-academy-review-browser-smoke.mjs [--webkit]
import assert from "node:assert/strict";
import {build} from "esbuild";
import {chromium,webkit} from "playwright";

const tablet=process.argv.includes("--webkit");
const site=process.env.FILMWORK_QA_URL??"http://127.0.0.1:4173/HG_Film_Producer/";
const bundle=await build({entryPoints:["src/ui/data/scenarioProductionSourceWorkshops.ts"],bundle:true,platform:"node",format:"esm",write:false,logLevel:"warning"});
const data=await import("data:text/javascript;base64,"+Buffer.from(bundle.outputFiles[0].text).toString("base64"));
const workshop=data.SOURCE_BACKED_CASE_WORKSHOPS.find(w=>w.questions.some(q=>q.area==="camera"&&q.options.some(o=>o.id===q.bestSupportedOptionId)&&q.options.some(o=>o.id!==q.bestSupportedOptionId)));
assert.ok(workshop);
const index=workshop.questions.findIndex(q=>q.area==="camera"&&q.options.some(o=>o.id===q.bestSupportedOptionId)&&q.options.some(o=>o.id!==q.bestSupportedOptionId));
const q=workshop.questions[index];
const alternative=q.options.find(o=>o.id!==q.bestSupportedOptionId).id;
const supported=q.options.findIndex(o=>o.id===q.bestSupportedOptionId);
const other=q.options.findIndex(o=>o.id===alternative);
const browser=await (tablet?webkit:chromium).launch({headless:true});
const titles={nb:"Mitt fordypningsrom",en:"My review room",fr:"Mon espace d’approfondissement",pt:"O meu espaço de aprofundamento"};
try{
 for(const language of ["nb","en","fr","pt"]){
  const context=await browser.newContext({viewport:tablet?{width:768,height:1024}:{width:1440,height:900},hasTouch:tablet,locale:{nb:"nb-NO",en:"en-GB",fr:"fr-FR",pt:"pt-PT"}[language]});
  try{
   // Seed once in a fresh isolated context; reload must preserve real UI changes.
   await context.addInitScript(({language,id,qid,alternative})=>{
    localStorage.setItem("hg_filmwork_language_v1",language);
    if(!sessionStorage.getItem("review-smoke-seeded")){
     localStorage.setItem("hg_filmwork_workshop_progress_v1",JSON.stringify({[id]:{[qid]:alternative}}));
     sessionStorage.setItem("review-smoke-seeded","yes");
    }
   },{language,id:workshop.scenarioId,qid:q.id,alternative});
   const page=await context.newPage(),errors=[];
   page.setDefaultTimeout(25000);
   page.on("pageerror",e=>errors.push(e.message));
   const dashboard=page.locator(".film-academy-dashboard");
   const nav=dashboard.locator(".film-academy-navigation button[aria-pressed]");
   const review=page.locator(".film-academy-review");
   async function openReview(){
    await page.locator(".film-atlas-tabs button[aria-pressed]").click();
    await dashboard.waitFor({state:"visible"});
    assert.equal(await nav.count(),9);
    await nav.nth(8).click();
    await review.waitFor({state:"visible"});
    assert.equal((await review.locator("h3").textContent()).trim(),titles[language]);
    assert.equal(await page.locator(".film-academy-competence").isVisible(),false);
   }
   await page.goto(new URL("#/atlas",site).href,{waitUntil:"domcontentloaded"});
   await openReview();
   const cards=review.locator("article");
   assert.equal(await cards.count(),1);
   const filters=review.locator(".film-guide-filters button");
   assert.equal(await filters.count(),6);
   await filters.nth(2).click(); // editing
   assert.equal(await cards.count(),0);
   await filters.nth(1).click(); // camera
   assert.equal(await cards.count(),1);
   await cards.locator("button").click();
   const panel=page.locator(".scenario-source-workshop");
   await panel.waitFor({state:"visible"});
   const row=panel.locator(".scenario-source-workshop__question").nth(index);
   const choices=row.locator(".scenario-source-workshop__choice");
   assert.equal(await choices.nth(other).getAttribute("aria-pressed"),"true");
   await choices.nth(supported).click();
   await row.locator(".scenario-source-workshop__feedback").waitFor({state:"visible"});
   assert.equal(await choices.nth(supported).getAttribute("aria-pressed"),"true");
   await page.locator(".film-workshop-catalogue > button").first().click();
   await review.waitFor({state:"visible"});
   assert.equal(await cards.count(),0);
   await page.reload({waitUntil:"domcontentloaded"});
   await openReview();
   assert.equal(await cards.count(),0);
   const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem("hg_filmwork_workshop_progress_v1")??"{}"));
   assert.equal(saved[workshop.scenarioId][q.id],q.bestSupportedOptionId);
   assert.deepEqual(errors,[]);
   console.log("PASS "+language+" "+(tablet?"WebKit":"Chromium")+" review filtering, workshop feedback, live removal and reload");
  }finally{await context.close();}
 }
}finally{await browser.close();}
