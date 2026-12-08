#!/usr/bin/env node
// Focused 4.2–4.5 browser regression. Run against local Vite preview, not production.
// node scripts/film-academy-review-browser-smoke.mjs [--webkit]
import assert from "node:assert/strict";
import {build} from "esbuild";
import {readFile} from "node:fs/promises";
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
  const context=await browser.newContext({viewport:tablet?{width:768,height:1024}:{width:1440,height:900},hasTouch:tablet,acceptDownloads:true,locale:{nb:"nb-NO",en:"en-GB",fr:"fr-FR",pt:"pt-PT"}[language]});
  try{
   // Seed once in a fresh isolated context; reload must preserve real UI changes.
   await context.addInitScript(({language,id,qid,alternative})=>{
    localStorage.setItem("hg_filmwork_language_v1",language);
    if(!sessionStorage.getItem("review-smoke-seeded")){
     localStorage.setItem("hg_filmwork_workshop_progress_v1",JSON.stringify({[id]:{[qid]:alternative}}));
     localStorage.setItem("hg_filmwork_film_notes_v1",JSON.stringify({[id]:"QA_SECRET_NOTE"}));
     localStorage.setItem("hg_filmwork_personal_projects_v1",JSON.stringify([{id:"QA_SECRET_PROJECT_ID",format:"short",phase:"production",areas:["camera"],references:[id],capstone:{title:"QA_SECRET_TITLE",steps:{concept:{done:true,note:"QA_SECRET_CAPSTONE"}}}}]));
     localStorage.setItem("hg_filmwork_academy_weekly_plan_v1",JSON.stringify({week:"2026-11-30",focus:"camera",target:1,workshopIds:[id],journal:{entries:[],reflection:"QA_SECRET_REFLECTION"}}));
     sessionStorage.setItem("review-smoke-seeded","yes");
    }
   },{language,id:workshop.scenarioId,qid:q.id,alternative});
   const page=await context.newPage(),errors=[];
   page.setDefaultTimeout(25000);
   page.on("pageerror",e=>errors.push(e.message));
   const dashboard=page.locator(".film-academy-dashboard");
   const nav=dashboard.locator(".film-academy-navigation");
   const destinations=nav.locator("button[data-academy-view]");
   const groups=nav.locator("button[data-academy-group]");
   const groupFor={timeline:"history",learning:"school",workshops:"workshops",review:"workshops",studio:"studio",library:"library",study:"library",calendar:"library",portfolio:"development",report:"development",goals:"development"};
   async function selectView(view){
    if(view!=="overview"){
     const group=nav.locator('[data-academy-group="'+groupFor[view]+'"]');
     if(await group.getAttribute("aria-expanded")!=="true")await group.click();
    }
    const button=nav.locator('[data-academy-view="'+view+'"]');
    await button.click();
    assert.equal(await button.getAttribute("aria-pressed"),"true");
   }
   const review=page.locator(".film-academy-review");
   async function openReview(){
    await page.locator(".film-atlas-tabs button[aria-pressed]").click();
    await dashboard.waitFor({state:"visible"});
    assert.equal(await destinations.count(),12);
    await selectView("review");
    await review.waitFor({state:"visible"});
    assert.equal((await review.locator("h3").textContent()).trim(),titles[language]);
    assert.equal(await page.locator(".film-academy-competence").isVisible(),false);
   }
   await page.goto(new URL("#/atlas",site).href,{waitUntil:"domcontentloaded"});
   await openReview();
   assert.equal(await groups.count(),6);
   assert.deepEqual((await destinations.evaluateAll(buttons=>buttons.map(b=>b.dataset.academyView))).sort(),["overview",...Object.keys(groupFor)].sort());
   for(const view of Object.keys(groupFor)){
    await selectView(view);
    const sections=page.locator('[data-academy-section="'+view+'"]');
    assert.ok(await sections.count()>0,"missing section "+view);
    for(const section of await sections.all())assert.equal(await section.isVisible(),true);
    assert.equal(await page.locator('[data-academy-section]:not([data-academy-section="'+view+'"]):visible').count(),0);
   }
   for(const viewport of [{width:360,height:800},{width:768,height:1024},{width:1024,height:768},{width:1440,height:900}]){
    await page.setViewportSize(viewport);
    await selectView("goals");
    assert.ok(await nav.evaluate(n=>n.scrollWidth<=n.clientWidth+2),"navigation overflow "+viewport.width);
    assert.ok(await nav.locator("button:visible").evaluateAll(buttons=>buttons.every(b=>b.getBoundingClientRect().height>=44)),"small navigation target "+viewport.width);
   }
   await page.setViewportSize(tablet?{width:768,height:1024}:{width:1440,height:900});
   await selectView("overview");
   assert.equal(await page.locator(".film-academy-study-plan").isVisible(),true);
   await selectView("review");
   const cards=review.locator("article");
   assert.equal(await cards.count(),1);
   const filters=review.locator(".film-guide-filters button");
   assert.equal(await filters.count(),6);
   await filters.nth(2).click(); // editing
   assert.equal(await cards.count(),0);
   await filters.nth(1).click(); // camera
   assert.equal(await cards.count(),1);
   await cards.locator("button").click();
   const activeWorkshop=page.locator(".film-workshop-catalogue[data-active-academy-workshop]:visible");
   const panel=activeWorkshop.locator(".scenario-source-workshop");
   async function assertActiveWorkshop(){
    await activeWorkshop.waitFor({state:"visible"});
    assert.equal(await activeWorkshop.getAttribute("data-active-academy-workshop"),workshop.scenarioId);
    assert.equal(await page.locator(".scenario-source-workshop").count(),1,"Exactly one workshop panel must be mounted");
    assert.equal(await panel.count(),1);
    assert.equal(await activeWorkshop.locator(".film-workshop-project-bridge").count(),1);
    await panel.waitFor({state:"visible"});
   }
   await assertActiveWorkshop();
   const row=panel.locator(".scenario-source-workshop__question").nth(index);
   const choices=row.locator(".scenario-source-workshop__choice");
   assert.equal(await choices.nth(other).getAttribute("aria-pressed"),"true");
   await choices.nth(supported).click();
   await row.locator(".scenario-source-workshop__feedback").waitFor({state:"visible"});
   assert.equal(await choices.nth(supported).getAttribute("aria-pressed"),"true");
   await activeWorkshop.locator(":scope > button").first().click();
   await review.waitFor({state:"visible"});
   assert.equal(await cards.count(),0);
   await page.reload({waitUntil:"domcontentloaded"});
   await openReview();
   assert.equal(await cards.count(),0);
   const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem("hg_filmwork_workshop_progress_v1")??"{}"));
   assert.equal(saved[workshop.scenarioId][q.id],q.bestSupportedOptionId);
   // The aggregate report must retain valid practice but exclude all seeded private content.
   assert.equal(await destinations.count(),12);
   await selectView("report");
   const report=page.locator(".film-academy-report");
   await report.waitFor({state:"visible"});
   const reportTitles={nb:"Min læringsrapport",en:"My learning report",fr:"Mon bilan d’apprentissage",pt:"O meu relatório de aprendizagem"};
   assert.equal((await report.locator("h3").textContent()).trim(),reportTitles[language]);
   assert.equal(await review.isVisible(),false);
   assert.equal(await report.locator(".film-academy-metrics > div").count(),10);
   assert.ok(await report.locator("progress").count()>=5);
   const pending=page.waitForEvent("download");
   await report.locator("button").click();
   const downloaded=await pending;
   assert.equal(await downloaded.failure(),null);
   assert.equal(downloaded.suggestedFilename(),"filmwork-learning-report.json");
   const raw=await readFile(await downloaded.path(),"utf8"),result=JSON.parse(raw);
   assert.equal(result.version,1);
   assert.equal(result.current.answered,1);
   assert.equal(result.current.explored,1);
   assert.equal(result.current.noted,1);
   assert.equal(result.current.review,0);
   assert.equal(result.projects.total,1);
   assert.equal(result.projects.capstones,1);
   assert.equal(result.projects.stepsCompleted,1);
   assert.equal(result.projects.stepsTotal,7);
   assert.equal(result.crafts.length,5);
   assert.equal(result.crafts.find(c=>c.area==="camera").answered,1);
   assert.equal(result.decades.reduce((n,d)=>n+d.explored,0),1);
   assert.ok(!raw.includes("QA_SECRET_"));
   assert.ok(!raw.includes(workshop.scenarioId));
   assert.equal(await destinations.count(),12);
   await selectView("timeline");
   const timeline=page.locator(".film-academy-timeline");
   await timeline.waitFor({state:"visible"});
   const timelineTitles={nb:"Min filmhistoriske tidslinje",en:"My film-history timeline",fr:"Ma frise de l’histoire du cinéma",pt:"A minha cronologia do cinema"};
   assert.equal((await timeline.locator("h3").textContent()).trim(),timelineTitles[language]);
   assert.equal(await report.isVisible(),false);
   const films=timeline.locator("ol > li");
   assert.equal(await films.count(),1);
   const year=Number((await films.locator("strong").textContent()).split(" · ")[0]);
   assert.ok(Number.isFinite(year));
   const decade=String(Math.floor(year/10)*10);
   const picker=timeline.locator("select");
   const values=await picker.locator("option").evaluateAll(options=>options.map(o=>o.value));
   const otherDecade=values.find(v=>v!=="all"&&v!==decade);
   assert.ok(otherDecade);
   await picker.selectOption(otherDecade);
   assert.equal(await films.count(),0);
   await picker.selectOption(decade);
   assert.equal(await films.count(),1);
   const timelineFilters=timeline.locator(".film-guide-filters button");
   assert.equal(await timelineFilters.count(),6);
   await timelineFilters.nth(3).click(); // no archived evidence
   assert.equal(await films.count(),0);
   await timelineFilters.nth(4).click(); // note exists
   assert.equal(await films.count(),1);
   await timelineFilters.nth(5).click(); // project reference exists
   assert.equal(await films.count(),1);
   assert.ok(!(await timeline.innerText()).includes("QA_SECRET_"));
   await films.locator("button").click();
   await assertActiveWorkshop();
   assert.equal(await choices.nth(supported).getAttribute("aria-pressed"),"true");
   await activeWorkshop.locator(":scope > button").first().click();
   await timeline.waitFor({state:"visible"});
   assert.equal(await films.count(),1);
   const dimensions=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
   assert.ok(dimensions.scroll<=dimensions.client+2,"timeline horizontal overflow");
   // Goals are optional; selecting and clearing one must not change the others.
   assert.equal(await destinations.count(),12);
   await selectView("goals");
   const goals=page.locator(".film-academy-goals");
   await goals.waitFor({state:"visible"});
   const goalTitles={nb:"Mine læringsmål",en:"My learning goals",fr:"Mes objectifs d’apprentissage",pt:"Os meus objetivos de aprendizagem"};
   assert.equal((await goals.locator("h3").textContent()).trim(),goalTitles[language]);
   assert.equal(await timeline.isVisible(),false);
   const goalCards=goals.locator("article"),goalPickers=goalCards.locator("select");
   const untouchedKeys=["hg_filmwork_academy_weekly_plan_v1","hg_filmwork_film_notes_v1","hg_filmwork_personal_projects_v1"];
   const readUntouched=()=>page.evaluate(keys=>Object.fromEntries(keys.map(key=>[key,localStorage.getItem(key)])),untouchedKeys);
   const untouched=await readUntouched();
   const labels=await goalPickers.evaluateAll(selects=>selects.map(s=>s.getAttribute("aria-label")));
   assert.ok(labels.every(Boolean));
   assert.equal(new Set(labels).size,4);
   assert.equal(await goalCards.count(),4);
   assert.deepEqual(await goalPickers.evaluateAll(selects=>selects.map(s=>s.value)),["0","0","0","0"]);
   assert.equal(await goals.locator("progress").count(),0);
   for(const [i,target] of ["5","10","3","1"].entries())await goalPickers.nth(i).selectOption(target);
   const goalValues=()=>goalCards.locator("strong").allTextContents();
   assert.deepEqual(await goalValues(),["0/5","1/10","1/3","0/1"]);
   assert.equal(await goals.locator("progress").count(),4);
   const goalKey="hg_filmwork_academy_goals_v1";
   const readGoals=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)??"{}"),goalKey);
   assert.deepEqual(await readGoals(),{workshops:5,exercises:10,decades:3,projects:1});
   // Complete the same real workshop; goal totals must update without changing targets.
   await selectView("timeline");
   await timeline.waitFor({state:"visible"});
   await films.locator("button").click();
   await assertActiveWorkshop();
   for(const [i,question] of workshop.questions.entries()){
    const best=question.options.findIndex(o=>o.id===question.bestSupportedOptionId);
    assert.ok(best>=0);
    await panel.locator(".scenario-source-workshop__question").nth(i).locator(".scenario-source-workshop__choice").nth(best).click();
   }
   await activeWorkshop.locator(":scope > button").first().click();
   await dashboard.waitFor({state:"visible"});
   await selectView("goals");
   await goals.waitFor({state:"visible"});
   assert.deepEqual(await goalValues(),["1/5",workshop.questions.length+"/10","1/3","0/1"]);
   await page.reload({waitUntil:"domcontentloaded"});
   await openReview();
   await selectView("goals");
   await goals.waitFor({state:"visible"});
   assert.deepEqual(await goalPickers.evaluateAll(selects=>selects.map(s=>s.value)),["5","10","3","1"]);
   assert.deepEqual(await goalValues(),["1/5",workshop.questions.length+"/10","1/3","0/1"]);
   await goalPickers.nth(3).selectOption("0");
   assert.deepEqual(await readGoals(),{workshops:5,exercises:10,decades:3});
   assert.equal(await goals.locator("progress").count(),3);
   assert.equal(await goalCards.nth(3).locator("strong").textContent(),"0");
   assert.deepEqual(await readUntouched(),untouched,"Goal edits and workshop completion must not alter weekly plan, notes or project data");
   await selectView("report");
   await report.waitFor({state:"visible"});
   assert.equal(await goals.isVisible(),false);
   const updatedDownload=page.waitForEvent("download");
   await report.locator("button").click();
   const updatedFile=await updatedDownload;
   assert.equal(await updatedFile.failure(),null);
   const updatedReport=JSON.parse(await readFile(await updatedFile.path(),"utf8"));
   assert.equal(updatedReport.current.completed,1);
   assert.equal(updatedReport.current.answered,workshop.questions.length);
   assert.equal(updatedReport.current.explored,1);
   // Analysis -> same canonical workshop -> analysis; persisted choices must survive.
   await selectView("timeline");
   await timeline.locator("ol > li button").click();
   await assertActiveWorkshop();
   const filmTitle=await activeWorkshop.locator("h2").textContent();
   await activeWorkshop.locator("[data-learning-film]").click();
   const bridge=page.locator(".film-learning-bridge");
   await bridge.waitFor({state:"visible"});
   assert.equal(await bridge.locator("button").count(),3);
   await bridge.locator("[data-learning-destination=workshop]").click();
   await assertActiveWorkshop();
   assert.equal(await activeWorkshop.locator("h2").textContent(),filmTitle);
   assert.equal(await choices.nth(supported).getAttribute("aria-pressed"),"true");
   assert.deepEqual(await readUntouched(),untouched);
   await activeWorkshop.locator("[data-learning-film]").click();
   await bridge.locator("[data-learning-destination=school]").click();
   const cameraCount=workshop.questions.filter(q=>q.area==="camera").length;
   const editingSoundCount=workshop.questions.filter(q=>q.area==="editing"||q.area==="sound").length;
   await page.waitForURL("**/#/school/course/"+(cameraCount>=editingSoundCount?"camera":"editingSound"));
   await page.locator(".school-course-selector").waitFor({state:"visible"});
   await page.goBack();
   await bridge.waitFor({state:"visible"});
   await bridge.locator("[data-learning-destination=history]").click();
   await page.waitForURL(/#\/history(?:\/chapter\/[^/]+)?$/);
   await page.locator(".film-history-book-reader").waitFor({state:"visible"});
   const chapterId=new URL(page.url()).hash.split("/")[3];
   if(chapterId) assert.equal(await page.locator(".film-history-book-reader").getAttribute("data-history-chapter"),decodeURIComponent(chapterId));
   // Transfer an existing canonical reference to a second, explicitly chosen project.
   await page.evaluate(()=>{
    const key="hg_filmwork_personal_projects_v1";
    const projects=JSON.parse(localStorage.getItem(key)??"[]");
    localStorage.setItem(key,JSON.stringify([...projects,{id:"transfer-target",format:"feature",phase:"planning",areas:["sound"],references:[]}]));
   });
   await page.goto(new URL("#/atlas",site).href,{waitUntil:"domcontentloaded"});
   await page.reload({waitUntil:"domcontentloaded"});
   await openReview();
   await selectView("timeline");
   await timeline.locator("ol > li button").click();
   await assertActiveWorkshop();
   const transfer=activeWorkshop.locator(".film-workshop-project-bridge");
   const projectPicker=transfer.locator("[data-workshop-project]");
   const transferButton=transfer.locator("[data-workshop-transfer]");
   assert.equal(await transferButton.isEnabled(),false);
   // An option inside a wrapping label can be retargeted to the enabled
   // select by Playwright's isDisabled(). Inspect the native option itself.
   assert.equal(await projectPicker.locator('option[value="QA_SECRET_PROJECT_ID"]').evaluate(option=>option.disabled),true,
    "The already-linked project must not be an available transfer target");
   assert.equal(await projectPicker.locator('option[value="transfer-target"]').evaluate(option=>option.disabled),false,
    "The unlinked project must remain an available transfer target");
   const beforeTransfer=await readUntouched();
   const beforeProgress=await page.evaluate(()=>localStorage.getItem("hg_filmwork_workshop_progress_v1"));
   await projectPicker.selectOption("transfer-target");
   await transferButton.click();
   const studio=page.locator(".film-personal-studio");
   await studio.waitFor({state:"visible"});
   assert.equal(await studio.locator("[data-studio-project]").inputValue(),"transfer-target");
   const afterTransfer=await readUntouched();
   const beforeProjects=JSON.parse(beforeTransfer.hg_filmwork_personal_projects_v1);
   const afterProjects=JSON.parse(afterTransfer.hg_filmwork_personal_projects_v1);
   assert.deepEqual(afterProjects,[beforeProjects[0],{...beforeProjects[1],references:[workshop.scenarioId]}]);
   assert.equal(afterTransfer.hg_filmwork_film_notes_v1,beforeTransfer.hg_filmwork_film_notes_v1);
   assert.equal(afterTransfer.hg_filmwork_academy_weekly_plan_v1,beforeTransfer.hg_filmwork_academy_weekly_plan_v1);
   assert.equal(await page.evaluate(()=>localStorage.getItem("hg_filmwork_workshop_progress_v1")),beforeProgress);
   await page.reload({waitUntil:"domcontentloaded"});
   await openReview();
   await selectView("studio");
   await studio.locator("[data-studio-project]").selectOption("transfer-target");
   assert.equal(await studio.locator(".film-studio-references").first().locator("article").count(),1);
   await selectView("portfolio");
   const portfolio=page.locator(".film-academy-portfolio");
   await portfolio.waitFor({state:"visible"});
   const transferredProject=portfolio.locator('[data-project-practice="transfer-target"]');
   await transferredProject.locator("xpath=ancestor::details[1]/summary").click();
   const projectCard=transferredProject.locator("xpath=ancestor::article[1]");
   assert.equal(await projectCard.locator("button").count(),1);
   assert.equal((await projectCard.locator("button").textContent()).trim(),filmTitle.trim());
   assert.deepEqual(await readUntouched(),afterTransfer);
   await selectView("studio");
   await studio.locator("[data-studio-project]").selectOption("transfer-target");
   const practice=studio.locator(".film-project-practice");
   await practice.waitFor({state:"visible"});
   assert.equal(await practice.locator("details").count(),5);
   const soundExercise=practice.locator('[data-practice-area="sound"]');
   await soundExercise.locator("summary").click();
   const completedBox=soundExercise.locator("input[type=checkbox]");
   await completedBox.check();
   assert.equal(await practice.locator("progress").getAttribute("value"),"1");
   const practiceSaved=await readUntouched();
   assert.deepEqual(JSON.parse(practiceSaved.hg_filmwork_personal_projects_v1),[afterProjects[0],{...afterProjects[1],practiceCompleted:["sound"]}]);
   assert.equal(practiceSaved.hg_filmwork_film_notes_v1,afterTransfer.hg_filmwork_film_notes_v1);
   assert.equal(practiceSaved.hg_filmwork_academy_weekly_plan_v1,afterTransfer.hg_filmwork_academy_weekly_plan_v1);
   assert.equal(await page.evaluate(()=>localStorage.getItem("hg_filmwork_workshop_progress_v1")),beforeProgress);
   await page.reload({waitUntil:"domcontentloaded"});
   await openReview();
   await selectView("studio");
   await studio.locator("[data-studio-project]").selectOption("transfer-target");
   assert.equal(await practice.locator("progress").getAttribute("value"),"1");
   await studio.locator(".film-studio-references").first().locator("article button").first().click();
   await assertActiveWorkshop();
   assert.equal(await activeWorkshop.getAttribute("data-active-academy-workshop"),workshop.scenarioId);
   await activeWorkshop.locator(":scope > button").first().click();
   await studio.waitFor({state:"visible"});
   assert.equal(await studio.locator("[data-studio-project]").inputValue(),"transfer-target");
   assert.equal(await practice.locator("progress").getAttribute("value"),"1");
   await soundExercise.locator("summary").click();
   assert.equal(await completedBox.isChecked(),true);
   await selectView("portfolio");
   const projectPractice=portfolio.locator('[data-project-practice="transfer-target"]');
   const practiceDetails=projectPractice.locator("xpath=ancestor::details[1]");
   if(await practiceDetails.getAttribute("open")===null)await practiceDetails.locator("summary").click();
   assert.ok((await projectPractice.innerText()).startsWith("1/5"));
   await selectView("studio");
   await completedBox.uncheck();
   assert.equal(await practice.locator("progress").getAttribute("value"),"0");
   // Format guidance and task state belong to the selected personal project.
   const production=studio.locator(".film-project-production-plan");
   await production.waitFor({state:"visible"});
   assert.equal(await production.getAttribute("data-production-format"),"feature");
   assert.equal(await production.locator("[data-production-task]").count(),18);
   assert.equal(await production.locator("[data-format-guidance]").count(),6);
   const planPhase=production.locator('[data-production-phase="planning"]');
   if(await planPhase.getAttribute("open")===null)await planPhase.locator("summary").click();
   const featureGuidance=await planPhase.locator("[data-format-guidance]").textContent();
   const scheduleTask=planPhase.locator('[data-production-task="schedule"]');
   await scheduleTask.check();
   assert.equal(await production.locator("progress").getAttribute("value"),"1");
   const projectStorage=()=>page.evaluate(()=>JSON.parse(localStorage.getItem("hg_filmwork_personal_projects_v1")??"[]"));
   const planned=await projectStorage();
   assert.deepEqual(planned[1].productionTasks,["schedule"]);
   assert.equal(planned[1].phase,"planning");
   assert.equal(planned[0].productionTasks,undefined);
   await studio.locator("[data-studio-project]").selectOption("QA_SECRET_PROJECT_ID");
   assert.equal(await production.getAttribute("data-production-format"),"short");
   assert.notEqual(await planPhase.locator("[data-format-guidance]").textContent(),featureGuidance);
   assert.equal(await production.locator("progress").getAttribute("value"),"0");
   await page.reload({waitUntil:"domcontentloaded"});
   await openReview();
   await selectView("studio");
   await studio.locator("[data-studio-project]").selectOption("transfer-target");
   assert.equal(await production.locator("progress").getAttribute("value"),"1");
   assert.equal(await scheduleTask.isChecked(),true);
   if(await planPhase.getAttribute("open")===null)await planPhase.locator("summary").click();
   await scheduleTask.uncheck();
   assert.equal(await production.locator("progress").getAttribute("value"),"0");
   assert.deepEqual((await projectStorage())[1].productionTasks,[]);
   const ideaPhase=production.locator('[data-production-phase="idea"]');
   if(await ideaPhase.getAttribute("open")===null)await ideaPhase.locator("summary").click();
   for(const task of ["premise","audience","scope"])await ideaPhase.locator('[data-production-task="'+task+'"]').check();
   assert.equal(await production.locator("[data-production-milestone]").count(),6);
   assert.equal(await production.locator('[data-production-milestone="idea"]').getAttribute("data-milestone-status"),"complete");
   assert.equal(await production.locator("[data-next-production-phase]").getAttribute("data-next-production-phase"),"research");
   assert.ok((await production.locator("[data-production-milestones]").innerText()).startsWith("1/6"));
   await selectView("portfolio");
   const planCount=portfolio.locator('[data-project-production="transfer-target"]');
   const planDetails=planCount.locator("xpath=ancestor::details[1]");
   if(await planDetails.getAttribute("open")===null)await planDetails.locator("summary").click();
   assert.ok((await planCount.innerText()).startsWith("3/18"));
   assert.ok((await portfolio.locator('[data-project-milestones="transfer-target"]').innerText()).startsWith("1/6"));
   await selectView("studio");
   await studio.locator("[data-studio-project]").selectOption("transfer-target");
   if(await ideaPhase.getAttribute("open")===null)await ideaPhase.locator("summary").click();
   await ideaPhase.locator('[data-production-task="scope"]').uncheck();
   assert.equal(await production.locator("[data-next-production-phase]").getAttribute("data-next-production-phase"),"idea");
   assert.equal(await production.locator('[data-production-milestone="idea"]').getAttribute("data-milestone-status"),"started");
   const identity=studio.locator(".film-project-identity");
   const title=identity.locator("[data-project-title]"),description=identity.locator("[data-project-description]");
   await title.fill("QA_PRIVATE_WORKING_TITLE");
   await description.fill("QA_PRIVATE_PROJECT_DESCRIPTION");
   assert.ok((await studio.locator('[data-studio-project] option[value="transfer-target"]').textContent()).includes("QA_PRIVATE_WORKING_TITLE"));
   assert.equal((await projectStorage())[0].identity,undefined);
   assert.deepEqual((await projectStorage())[1].identity,{title:"QA_PRIVATE_WORKING_TITLE",description:"QA_PRIVATE_PROJECT_DESCRIPTION"});
   const exportIdentity=studio.locator("[data-export-project-identity]");
   assert.equal(await exportIdentity.isChecked(),false);
   await exportIdentity.check();
   await studio.locator("[data-studio-project]").selectOption("QA_SECRET_PROJECT_ID");
   assert.equal(await title.inputValue(),"");
   assert.equal(await exportIdentity.isChecked(),false);
   await page.reload({waitUntil:"domcontentloaded"});
   await openReview();
   await selectView("studio");
   await studio.locator("[data-studio-project]").selectOption("transfer-target");
   assert.equal(await title.inputValue(),"QA_PRIVATE_WORKING_TITLE");
   assert.equal(await description.inputValue(),"QA_PRIVATE_PROJECT_DESCRIPTION");
   assert.equal(await exportIdentity.isChecked(),false);
   assert.deepEqual(errors,[]);
   console.log("PASS "+language+" "+(tablet?"WebKit":"Chromium")+" review filtering, workshop feedback, live removal, reload, private aggregate report export, film-history timeline and persistent learning goals");
  }finally{await context.close();}
 }
}finally{await browser.close();}
