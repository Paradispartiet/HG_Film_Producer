from pathlib import Path
import json
from playwright.sync_api import sync_playwright, expect

out=Path("filmmaker-ai-scene-artifacts")
out.mkdir(exist_ok=True)
base="http://127.0.0.1:4173/HG_Film_Producer/"
with sync_playwright() as p:
    with p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as browser:
        page=browser.new_page(viewport={"width":1194,"height":834},has_touch=True)
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        try:
            page.goto(base+"director-studio.html?sample=1")
            page.wait_for_function("()=>window.FilmWorkDirectorInfo?.().ready===true",timeout=120000)
            page.locator("#seek").fill("3.2")
            before=page.evaluate("FilmWorkDirectorInfo().scene")
            assert page.evaluate("FilmWorkDirectorInfo().render.cameraPlan.lens")==50
            page.locator('[data-panel="ai"]').click()
            panel=page.locator("#panel-ai")
            status=panel.locator('[role="status"]').first
            def propose(text):
                panel.get_by_role("button",name=text,exact=True).click()
                panel.get_by_role("button",name="Foreslå endring",exact=True).click()
            propose("Analyser dramaturgien i scenen")
            expect(status).to_contain_text("Analyse ferdig")
            expect(panel).to_contain_text("Fant du nøkkelen?")
            expect(panel.get_by_role("button",name="Gjennomfør",exact=True)).to_be_disabled()
            assert page.evaluate("FilmWorkDirectorInfo().scene")==before
            propose("Analyser karaktermål og undertekst")
            expect(status).to_contain_text("Analyse ferdig")
            expect(panel).to_contain_text("Rolle A")
            propose("Bygg opp spenningen med regi, kamera og lys")
            expect(status).to_contain_text("Forslag klart")
            expect(panel).to_contain_text("Objektiv: 50 → 70")
            assert page.evaluate("FilmWorkDirectorInfo().scene")==before
            page.screenshot(path=str(out/"preview.png"))
            panel.get_by_role("button",name="Gjennomfør",exact=True).click()
            expect(status).to_contain_text("Endring gjennomført")
            after=page.evaluate("FilmWorkDirectorInfo().scene")
            assert [x["text"] for x in after["lines"]]==[x["text"] for x in before["lines"]]
            assert [x["duration"] for x in after["lines"]]==[x["duration"] for x in before["lines"]]
            assert after["props"]==before["props"]
            assert after["lines"][1]["cameraSetup"]["lens"]==70
            page.locator("#seek").fill("3.2")
            assert page.evaluate("FilmWorkDirectorInfo().render.cameraPlan.lens")==70
            page.screenshot(path=str(out/"approved.png"))
            panel.get_by_role("button",name="Angre AI-endring",exact=True).click()
            expect(status).to_contain_text("Originalen er gjenopprettet")
            assert page.evaluate("FilmWorkDirectorInfo().scene")==before
            assert page.evaluate("FilmWorkDirectorInfo().render.cameraPlan.lens")==50
            propose("Bygg opp spenningen med regi, kamera og lys")
            expect(status).to_contain_text("Forslag klart")
            panel.get_by_role("button",name="Avvis",exact=True).click()
            assert page.evaluate("FilmWorkDirectorInfo().scene")==before
            assert page.evaluate("localStorage.getItem('filmwork-director-v1')")==None
            assert errors==[],errors
            print("PASS: active FilmWork scene, read-only evidence, actual rendered lens, apply, undo, discard, no implicit save")
            journal_key="filmwork-ai-scene-journal-v1"
            panel.get_by_role("button",name="Start lokal revisjonslogg",exact=True).click()
            expect(panel.get_by_text("Lagre den aktive scenen først.",exact=True)).to_be_visible()
            assert page.evaluate("k=>localStorage.getItem(k)",journal_key)==None
            page.locator("#save").click()
            panel.get_by_role("button",name="Start lokal revisjonslogg",exact=True).click()
            expect(panel.get_by_text("Revisjonslogg: Den siste nøkkelen · 1 · 1 kontrollpunkter.",exact=True)).to_be_visible()
            propose("Bygg opp spenningen med regi, kamera og lys")
            panel.get_by_role("button",name="Gjennomfør",exact=True).click()
            panel.get_by_role("button",name="Kontroller sceneutkast",exact=True).click()
            expect(panel.get_by_text("Ny innstillingskontroll. Ingen sceneendringer utført.",exact=True)).to_be_visible()
            panel.get_by_role("button",name="Lagre scenekontroll",exact=True).click()
            expect(panel.get_by_text("Lagre den aktive scenen først.",exact=True)).to_be_visible()
            page.locator("#save").click()
            panel.get_by_role("button",name="Lagre scenekontroll",exact=True).click()
            expect(panel.get_by_text("Revisjonslogg: Den siste nøkkelen · 1 · 2 kontrollpunkter.",exact=True)).to_be_visible()
            assert page.evaluate("k=>JSON.parse(localStorage.getItem(k)).logs[0].entries.length",journal_key)==2
            page.goto(base+"director-studio.html")
            page.wait_for_function("()=>window.FilmWorkDirectorInfo?.().ready===true",timeout=120000)
            page.locator('[data-panel="ai"]').click()
            panel=page.locator("#panel-ai")
            panel.get_by_label("Lagret revisjonslogg").select_option(index=0)
            panel.get_by_role("button",name="Åpne valgt logg",exact=True).click()
            expect(panel.get_by_text("Revisjonslogg: Den siste nøkkelen · 1 · 2 kontrollpunkter.",exact=True)).to_be_visible()
            page.locator("#reset").click()
            panel.get_by_role("button",name="Vis lokal historikk",exact=True).click()
            expect(panel.get_by_text("Start eller åpne en revisjonslogg først.",exact=True)).to_be_visible()
            assert errors==[],errors
            print("PASS: explicit local saved-scene checkpoints, reload resume and reset isolation")
        except Exception:
            page.screenshot(path=str(out/"failure.png"))
            (out/"diagnostic.json").write_text(json.dumps({"errors":errors,"url":page.url,"status":page.locator("#status").inner_text()},ensure_ascii=False))
            raise
