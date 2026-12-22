from pathlib import Path
import json
import os
import wave
from urllib.parse import urlparse, parse_qs
from playwright.sync_api import sync_playwright, expect

out=Path("filmmaker-ai-scene-artifacts")
out.mkdir(exist_ok=True)
base="http://127.0.0.1:4173/HG_Film_Producer/"
browser_name=os.environ.get("AHA_BROWSER","chromium")
assert browser_name in ("chromium","webkit")
with sync_playwright() as p:
    engine=getattr(p,browser_name)
    options={"args":["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]} if browser_name=="chromium" else {}
    with engine.launch(**options) as browser:
        browser_context=browser.new_context(viewport={"width":1194,"height":834},has_touch=True)
        page=browser_context.new_page()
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
            panel.get_by_role("button",name="Sammenlign regigrep",exact=True).click()
            expect(status).to_contain_text("Sammenligning klar")
            expect(panel.get_by_role("heading",name="Bygg opp spenningen",exact=True)).to_be_visible()
            expect(panel.get_by_role("heading",name="Gi scenen ro og rom",exact=True)).to_be_visible()
            expect(panel.get_by_role("heading",name="La replikkene styre regien",exact=True)).to_be_visible()
            expect(panel.get_by_role("button",name="Gjennomfør",exact=True)).to_be_disabled()
            assert page.evaluate("FilmWorkDirectorInfo().scene")==before
            panel.get_by_role("button",name="Behold originalen",exact=True).click()
            expect(status).to_contain_text("Originalen er beholdt")
            panel.get_by_role("button",name="Sammenlign regigrep",exact=True).click()
            panel.get_by_role("button",name="Velg: Bygg opp spenningen",exact=True).click()
            expect(status).to_contain_text("Forslag klart")
            assert page.evaluate("FilmWorkDirectorInfo().scene")==before
            expect(panel).to_contain_text("Objektiv: 50 → 70")
            panel.get_by_role("button",name="Gjennomfør",exact=True).click()
            expect(status).to_contain_text("Endring gjennomført")
            page.locator("#seek").fill("3.2")
            assert page.evaluate("FilmWorkDirectorInfo().render.cameraPlan.lens")==70
            panel.get_by_role("button",name="Angre AI-endring",exact=True).click()
            expect(status).to_contain_text("Originalen er gjenopprettet")
            assert page.evaluate("FilmWorkDirectorInfo().scene")==before
            assert page.evaluate("localStorage.getItem('filmwork-director-v1')")==None
            assert errors==[],errors
            print("PASS: alternative direction comparison, explicit selection, actual renderer, undo and no implicit save")
            panel.get_by_role("button",name="Sammenlign kamerasekvenser",exact=True).click()
            expect(status).to_contain_text("Kamerasammenligning klar")
            expect(panel.get_by_role("heading",name="Tydelig samtale",exact=True)).to_be_visible()
            expect(panel.get_by_role("heading",name="Reaksjoner og relasjoner",exact=True)).to_be_visible()
            expect(panel.get_by_role("heading",name="Tettere dramaturgiske øyeblikk",exact=True)).to_be_visible()
            expect(panel.get_by_role("button",name="Gjennomfør",exact=True)).to_be_disabled()
            assert page.evaluate("FilmWorkDirectorInfo().scene")==before
            panel.get_by_role("button",name="Velg: Tydelig samtale",exact=True).click()
            expect(status).to_contain_text("Forslag klart")
            assert page.evaluate("FilmWorkDirectorInfo().scene")==before
            panel.get_by_role("button",name="Gjennomfør",exact=True).click()
            expect(status).to_contain_text("Endring gjennomført")
            page.locator("#seek").fill("3.2")
            assert page.evaluate("FilmWorkDirectorInfo().render.cameraPlan.mode")=="locked"
            assert page.evaluate("FilmWorkDirectorInfo().scene.lines[2]")==before["lines"][2]
            panel.get_by_role("button",name="Angre AI-endring",exact=True).click()
            expect(status).to_contain_text("Originalen er gjenopprettet")
            assert page.evaluate("FilmWorkDirectorInfo().scene")==before
            assert page.evaluate("localStorage.getItem('filmwork-director-v1')")==None
            assert errors==[],errors
            print("PASS: camera sequence comparison, real rendered camera mode, protected movement and exact undo")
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
            page.goto(base+"director-studio.html?sample=1")
            page.wait_for_function("()=>window.FilmWorkDirectorInfo?.().ready===true",timeout=120000)
            page.locator("#capture").click()
            expect(page.locator("#toEditor")).to_be_visible()
            page.locator("#toEditor").click()
            expect(page.locator("#addTake")).to_be_enabled()
            page.locator("#addTake").click()
            assert page.evaluate("FilmWorkEditorInfo().clips.some(c=>c.source.startsWith('take-regi-'))")
            page.wait_for_function("()=>window.FilmWorkEditorInfo?.().directorReady===true",timeout=120000)
            page.goto(base+"editing-room.html?room=sound")
            page.wait_for_function("()=>window.FilmWorkEditorInfo?.().directorReady===true",timeout=120000)
            page.locator("#master").fill("70")
            assert page.evaluate("JSON.parse(localStorage.getItem('filmwork-sound-pilot-v1')).master")==.7
            page.goto(base+"production-studio.html")
            register=page.get_by_role("region",name="AI-produksjonsregister")
            register.get_by_label("Prosjektnavn").fill("AI testfilm")
            register.get_by_role("button",name="Registrer filmprosjekt",exact=True).click()
            expect(register.get_by_text("AI testfilm · kontroll 1",exact=True)).to_be_visible()
            originals=page.evaluate("()=>Object.fromEntries(['filmwork-director-v1','filmwork-takes-v1','filmwork-editing-pilot-v1','filmwork-sound-pilot-v1'].map(k=>[k,localStorage.getItem(k)]))")
            register.get_by_role("button",name="Lag revisjonsplan",exact=True).click()
            expect(register.get_by_text("Revisjonsplan · AI testfilm · kontroll 1",exact=True)).to_be_visible()
            expect(register.get_by_text("1 av 1 egne opptak med registrert innstillingsanalyse.",exact=True)).to_be_visible()
            expect(register).to_contain_text("Kontroller dialogopptak og lydsynkronisering")
            expect(register.get_by_role("heading",name="Dramaturgi og filmatiske virkemidler",exact=True)).to_be_visible()
            expect(register.get_by_role("heading",name="Karakterenes uttalte mål og mulige konflikter",exact=True)).to_be_visible()
            expect(register).to_contain_text("A og B er lokale roller i ett kildeopptak")
            stored_review=page.evaluate("localStorage.getItem('filmwork-ai-production-index-v1')")
            register.get_by_role("button",name="Lag revisjonsplan",exact=True).click()
            assert page.evaluate("localStorage.getItem('filmwork-ai-production-index-v1')")==stored_review
            print("PASS: dramaturgy and character evidence visible in read-only production review")
            assert page.evaluate("()=>Object.fromEntries(['filmwork-director-v1','filmwork-takes-v1','filmwork-editing-pilot-v1','filmwork-sound-pilot-v1'].map(k=>[k,localStorage.getItem(k)]))")==originals
            page.screenshot(path=str(out/"production-review.png"))
            page.reload()
            register=page.get_by_role("region",name="AI-produksjonsregister")
            register.get_by_role("button",name="Lag revisjonsplan",exact=True).click()
            expect(register.get_by_text("Revisjonsplan · AI testfilm · kontroll 1",exact=True)).to_be_visible()
            assert errors==[],errors
            print("PASS: real captured take, saved editing and sound, production registration, revision plan, reopen, originals preserved")
            task=register.get_by_text("Lydsynkronisering må kontrolleres før automatisk trimming.",exact=False).first
            task.locator("xpath=following-sibling::button[1]").click()
            page.wait_for_url("**/editing-room.html?aiProject=**")
            context=page.get_by_role("region",name="AI-revisjonsoppgave")
            expect(context).to_contain_text("AI testfilm · kontroll 1")
            expect(context).to_contain_text("Lydsynkronisering må kontrolleres før automatisk trimming")
            page.wait_for_function("()=>window.FilmWorkEditorInfo?.().directorReady===true",timeout=120000)
            assert page.evaluate("()=>Object.fromEntries(['filmwork-director-v1','filmwork-takes-v1','filmwork-editing-pilot-v1','filmwork-sound-pilot-v1'].map(k=>[k,localStorage.getItem(k)]))")==originals
            context.get_by_role("link",name="Til produksjonsplanen").click()
            register=page.get_by_role("region",name="AI-produksjonsregister")
            register.get_by_role("button",name="Lag revisjonsplan",exact=True).click()
            page.evaluate("()=>{const k='filmwork-sound-pilot-v1',m=JSON.parse(localStorage.getItem(k));m.master=.8;localStorage.setItem(k,JSON.stringify(m));}")
            register.get_by_text("Lydsynkronisering må kontrolleres før automatisk trimming.",exact=False).first.locator("xpath=following-sibling::button[1]").click()
            expect(register).to_contain_text("Lagrede produksjonsdata samsvarer ikke med kontrollpunktet")
            assert page.url.endswith("production-studio.html")
            assert errors==[],errors
            print("PASS: revision-bound workshop navigation, visible task context, no implicit writes, stale data rejected")
            register.get_by_text("Lydsynkronisering må kontrolleres før automatisk trimming.",exact=False).first.locator("xpath=following-sibling::button[2]").click()
            expect(register).to_contain_text("Påbegynt · Avventer nytt kontrollpunkt")
            stale=page.context.new_page()
            try:
                stale.goto(base+"production-studio.html")
                stale_register=stale.get_by_role("region",name="AI-produksjonsregister")
                stale_register.get_by_role("button",name="Lag revisjonsplan",exact=True).click()
                expect(stale_register).to_contain_text("Påbegynt · Avventer nytt kontrollpunkt")
                register.get_by_role("button",name="Klar for kontroll",exact=True).click()
                expect(register).to_contain_text("Klar for kontroll · Avventer nytt kontrollpunkt")
                current=page.evaluate("localStorage.getItem('filmwork-ai-production-index-v1')")
                stale_register.get_by_role("button",name="Vurdert av bruker",exact=True).click()
                expect(stale_register).to_contain_text("Oppfølgingen ble ikke endret. Revisjonsplanen er oppdatert. Vurder handlingen på nytt.")
                expect(stale_register).to_contain_text("Klar for kontroll · Avventer nytt kontrollpunkt")
                assert stale.evaluate("localStorage.getItem('filmwork-ai-production-index-v1')")==current
                print("PASS: same-revision stale review action rejected in second actual browser tab without register writes; latest plan refreshed without retry")
            finally:
                stale.close()
            page.reload()
            register=page.get_by_role("region",name="AI-produksjonsregister")
            register.get_by_role("button",name="Lag revisjonsplan",exact=True).click()
            expect(register).to_contain_text("Klar for kontroll · Avventer nytt kontrollpunkt")
            register.get_by_role("button",name="Lagre produksjonskontroll",exact=True).click()
            register.get_by_role("button",name="Lag revisjonsplan",exact=True).click()
            expect(register).to_contain_text("Revisjonsplan · AI testfilm · kontroll 2")
            expect(register).to_contain_text("Klar for kontroll · Fortsatt observert")
            register.get_by_role("button",name="Vurdert av bruker",exact=True).click()
            expect(register).to_contain_text("Vurdert av bruker · Fortsatt observert")
            assert errors==[],errors
            print("PASS: persistent user followup state, checkpoint recheck and independent assessment")
            register.get_by_role("button",name="Vis produksjonsoversikt",exact=True).click()
            expect(register.get_by_text("Produksjonsoversikt · AI testfilm · kontroll 2",exact=True)).to_be_visible()
            expect(register.get_by_text("Aktive lagrede data samsvarer med kontrollpunktet.",exact=True)).to_be_visible()
            expect(register.get_by_text("Anbefalt neste oppgave",exact=True)).to_be_visible()
            expect(register.get_by_text("Produksjonshistorikk",exact=True)).to_be_visible()
            expect(register.get_by_text("Oppfølgingshistorikk",exact=True)).to_be_visible()
            expect(register.get_by_text("Kontroll 1 · Påbegynt ·",exact=False)).to_be_visible()
            expect(register.get_by_text("Kontroll 2 · Vurdert av bruker ·",exact=False)).to_be_visible()
            page.screenshot(path=str(out/"production-overview.png"))
            page.evaluate("()=>{const k='filmwork-sound-pilot-v1',m=JSON.parse(localStorage.getItem(k));m.master=.9;localStorage.setItem(k,JSON.stringify(m));}")
            register.get_by_role("button",name="Vis produksjonsoversikt",exact=True).click()
            expect(register.get_by_text("Kontroller aktivt prosjekt mot siste lagrede kontrollpunkt",exact=True)).to_be_visible()
            expect(register.get_by_role("button",name="Åpne anbefalt oppgave",exact=True)).to_have_count(0)
            expect(register.get_by_text("Produksjonshistorikk",exact=True)).to_be_visible()
            assert errors==[],errors
            print("PASS: saved production overview, next task, followup history and stale-data guard")
            page.evaluate("()=>{const k='filmwork-sound-pilot-v1',m=JSON.parse(localStorage.getItem(k));m.master=.8;localStorage.setItem(k,JSON.stringify(m));}")
            register.get_by_role("button",name="Vis produksjonsoversikt",exact=True).click()
            expect(register.get_by_text("Aktive lagrede data samsvarer med kontrollpunktet.",exact=True)).to_be_visible()
            register.get_by_role("button",name="Lag revisjonsplan",exact=True).click()
            expect(register.get_by_role("heading",name="Karakterforløp på tvers av opptak",exact=True)).to_be_visible()
            field=register.locator("input[aria-label^='Karakter-ID ']").first
            expect(field).to_be_visible()
            originals_before_links=page.evaluate("()=>Object.fromEntries(['filmwork-director-v1','filmwork-takes-v1','filmwork-editing-pilot-v1','filmwork-sound-pilot-v1'].map(k=>[k,localStorage.getItem(k)]))")
            stale_links=page.context.new_page()
            try:
                stale_links.goto(base+"production-studio.html")
                stale_link_register=stale_links.get_by_role("region",name="AI-produksjonsregister")
                stale_link_register.get_by_role("button",name="Lag revisjonsplan",exact=True).click()
                stale_link_register.locator("input[aria-label^='Karakter-ID ']").first.fill("Bo")
                field.fill("Ada")
                register.get_by_role("button",name="Lagre karakterkoblinger",exact=True).click()
                expect(register).to_contain_text("Revisjonsplan · AI testfilm · kontroll 3")
                expect(register.locator("input[aria-label^='Karakter-ID ']").first).to_have_value("Ada")
                linked_raw=page.evaluate("localStorage.getItem('filmwork-ai-production-index-v1')")
                stale_link_register.get_by_role("button",name="Lagre karakterkoblinger",exact=True).click()
                expect(stale_link_register).to_contain_text("Karakterkoblingene ble ikke endret. Planen er oppdatert")
                expect(stale_link_register.locator("input[aria-label^='Karakter-ID ']").first).to_have_value("Ada")
                assert stale_links.evaluate("localStorage.getItem('filmwork-ai-production-index-v1')")==linked_raw
            finally:
                stale_links.close()
            page.reload()
            register=page.get_by_role("region",name="AI-produksjonsregister")
            register.get_by_role("button",name="Lag revisjonsplan",exact=True).click()
            expect(register.locator("input[aria-label^='Karakter-ID ']").first).to_have_value("Ada")
            register.get_by_role("button",name="Lagre karakterkoblinger",exact=True).click()
            expect(register).to_contain_text("Ingen endring i karakterkoblingene.")
            assert page.evaluate("localStorage.getItem('filmwork-ai-production-index-v1')")==linked_raw
            assert page.evaluate("()=>Object.fromEntries(['filmwork-director-v1','filmwork-takes-v1','filmwork-editing-pilot-v1','filmwork-sound-pilot-v1'].map(k=>[k,localStorage.getItem(k)]))")==originals_before_links
            assert errors==[],errors
            print("PASS: persistent character identity links, stale-tab rejection, no-op and original data preservation")
            register.get_by_role("button",name="Vis produksjonsoversikt",exact=True).click()
            register.get_by_role("button",name="Vis helhetlig regissørbrief",exact=True).click()
            expect(register.get_by_role("heading",name="Helhetlig regissørbrief · AI testfilm · kontroll 3",exact=True)).to_be_visible()
            expect(register.get_by_role("heading",name="Alternative regigrep per kildeopptak",exact=True)).to_be_visible()
            expect(register).to_contain_text("Bygg opp spenningen")
            expect(register).to_contain_text("Innspilt dialog ikke kontrollert.")
            expect(register).to_contain_text("Regissørbrief klar. Ingen produksjonsdata er endret.")
            assert page.evaluate("localStorage.getItem('filmwork-ai-production-index-v1')")==linked_raw
            register.get_by_label("Behold kamera",exact=True).check()
            register.get_by_role("button",name="Oppdater regissørbrief",exact=True).click()
            expect(register.get_by_label("Behold kamera",exact=True)).to_be_checked()
            expect(register.get_by_role("heading",name="Dramaturgiske øyeblikk",exact=True)).to_be_visible()
            assert page.evaluate("localStorage.getItem('filmwork-ai-production-index-v1')")==linked_raw
            assert page.evaluate("()=>Object.fromEntries(['filmwork-director-v1','filmwork-takes-v1','filmwork-editing-pilot-v1','filmwork-sound-pilot-v1'].map(k=>[k,localStorage.getItem(k)]))")==originals_before_links
            assert errors==[],errors
            print("PASS: coordinated director brief with preservation rules and no project writes")
            register.get_by_role("button",name="Vis produksjonsoversikt",exact=True).click()
            previous_index=page.evaluate("localStorage.getItem('filmwork-ai-production-index-v1')")
            page.evaluate("()=>{const k='filmwork-takes-v1',t=JSON.parse(localStorage.getItem(k));t.find(x=>x.director).director.scene.lines[0].text+=' Endret.';localStorage.setItem(k,JSON.stringify(t));}")
            register.get_by_role("button",name="Vis produksjonsoversikt",exact=True).click()
            expect(register.get_by_text("Aktive data avviker eller kan ikke leses.",exact=True)).to_be_visible()
            register.get_by_role("button",name="Lagre produksjonskontroll",exact=True).click()
            expect(register).to_contain_text("Et registrert opptak er endret under samme ID.")
            assert page.evaluate("localStorage.getItem('filmwork-ai-production-index-v1')")==previous_index
            assert errors==[],errors
            print("PASS: same-ID source content mutation rejected without rewriting production history")
            for width,height in [(834,1194),(390,844)]:
                page.set_viewport_size({"width":width,"height":height})
                register.get_by_role("button",name="Vis produksjonsoversikt",exact=True).click()
                expect(register.get_by_text("Anbefalt neste oppgave",exact=True)).to_be_visible()
                assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),f"Horizontal overflow at {width}"
                page.screenshot(path=str(out/f"overview-{width}.png"))
            print("PASS: production dashboard portrait tablet and narrow phone layouts")
            page.set_viewport_size({"width":1194,"height":834})
            assert page.evaluate("typeof navigator.locks?.request==='function'")
            other=page.context.new_page()
            try:
                other.goto(base+"production-studio.html")
                other_register=other.get_by_role("region",name="AI-produksjonsregister")
                expect(other_register.get_by_role("button",name="Lagre produksjonskontroll",exact=True)).to_be_visible()
                page.evaluate("""()=>{window.releaseRegisterLock=null;window.heldRegisterLock=false;navigator.locks.request('filmwork-ai-production-index-v1-write',()=>new Promise(resolve=>{window.releaseRegisterLock=resolve;window.heldRegisterLock=true;}));}""")
                page.wait_for_function("window.heldRegisterLock===true")
                other_register.get_by_role("button",name="Lagre produksjonskontroll",exact=True).click()
                expect(other_register).to_have_attribute("aria-busy","true")
                assert other.evaluate("localStorage.getItem('filmwork-ai-production-index-v1')")==previous_index
                page.evaluate("window.releaseRegisterLock()")
                expect(other_register).not_to_have_attribute("aria-busy","true")
                expect(other_register).to_contain_text("Et registrert opptak er endret under samme ID.")
                assert other.evaluate("localStorage.getItem('filmwork-ai-production-index-v1')")==previous_index
                print("PASS: actual browser-wide lock waits across tabs and rejects altered source without register writes")
            finally:
                other.close()
            legacy_keys=["filmwork-director-v1","filmwork-takes-v1","filmwork-editing-pilot-v1","filmwork-sound-pilot-v1","filmwork-ai-production-index-v1"]
            legacy=page.evaluate("ks=>Object.fromEntries(ks.map(k=>[k,localStorage.getItem(k)]))",legacy_keys)
            workspaces=[]
            for title,sample,level in [("Isolert A",1,40),("Isolert B",2,80)]:
                directory=page.get_by_role("region",name="Isolerte filmprosjekter")
                directory.get_by_label("Nytt isolert prosjekt").fill(title)
                directory.get_by_role("button",name="Opprett isolert filmprosjekt",exact=True).click()
                page.wait_for_function("title=>document.body.textContent.includes('Isolert filmprosjekt: '+title)",arg=title)
                workspace=parse_qs(urlparse(page.url).query)["workspace"][0]
                workspaces.append(workspace)
                prefix="filmwork-workspace:"+workspace+":"
                assert page.evaluate("ks=>ks.every(k=>localStorage.getItem(k)===null)",[prefix+k for k in legacy_keys])
                if sample==1:
                    manuscript=page.get_by_role("region",name="AI-manusplan")
                    manuscript.get_by_label("Scene 1 – tittel",exact=True).fill("Nøkkelscenen")
                    manuscript.get_by_label("Scene 1 – karakter-ID A",exact=True).fill("Ada")
                    manuscript.get_by_label("Scene 1 – karakter-ID B",exact=True).fill("Bo")
                    manuscript.get_by_label("Scene 1 – miljø",exact=True).select_option("1")
                    manuscript.get_by_label("Scene 1 · segment 1 – sekunder",exact=True).fill("2.5")
                    manuscript.get_by_label("Scene 1 · segment 1 – replikk",exact=True).fill("Fant du nøkkelen?")
                    manuscript.get_by_role("button",name="Legg til segment i Scene 1",exact=True).click()
                    manuscript.get_by_label("Scene 1 · segment 2 – rolle",exact=True).select_option("B")
                    manuscript.get_by_label("Scene 1 · segment 2 – sekunder",exact=True).fill("2.5")
                    manuscript.get_by_label("Scene 1 · segment 2 – replikk",exact=True).fill("Den lå i skuffen.")
                    manuscript.get_by_role("button",name="Legg til segment i Scene 1",exact=True).click()
                    manuscript.get_by_label("Scene 1 · segment 3 – rolle",exact=True).select_option("A")
                    manuscript.get_by_label("Scene 1 · segment 3 – sekunder",exact=True).fill("2")
                    manuscript.get_by_label("Scene 1 · segment 3 – replikk",exact=True).fill("Da går vi.")
                    manuscript.get_by_role("button",name="Lagre manusrevisjon",exact=True).click()
                    expect(manuscript).to_contain_text("Manusrevisjon 1 lagret.")
                    shooting=manuscript.get_by_role("region",name="Intelligent opptaksplan")
                    expect(shooting).to_contain_text("1 scener trenger nye opptak")
                    expect(shooting.get_by_role("link",name="Opptaksutkast: Nøkkelscenen",exact=True)).to_be_visible()
                    shooting.get_by_label("Opptaksrekkefølge").select_option("script-order")
                    expect(shooting.get_by_role("heading",name="Manusrekkefølge",exact=True)).to_be_visible()
                    shooting.get_by_label("Opptaksrekkefølge").select_option("grouped-sets")
                    expect(shooting.get_by_role("heading",name="Gruppert etter filmsett",exact=True)).to_be_visible()
                    plan_key=prefix+"filmwork-ai-preproduction-v1"
                    plan_raw=page.evaluate("k=>localStorage.getItem(k)",plan_key)
                    assert page.evaluate("ks=>ks.every(k=>localStorage.getItem(k)===null)",[prefix+k for k in legacy_keys])
                    manuscript.get_by_role("link",name="Åpne lagret sceneutkast i regi: Nøkkelscenen",exact=True).click()
                    page.wait_for_function("()=>window.FilmWorkDirectorInfo?.().ready===true",timeout=120000)
                    handoff=page.get_by_role("region",name="Manusoverføring")
                    expect(handoff).to_contain_text("Karakter-ID-er: A = Ada · B = Bo")
                    assert page.evaluate("FilmWorkDirectorInfo().scene.title")!="Nøkkelscenen"
                    handoff.get_by_role("button",name="Bruk manusutkast i regiverkstedet",exact=True).click()
                    expect(handoff).to_contain_text("Manusutkast åpnet.")
                    assert page.evaluate("FilmWorkDirectorInfo().scene.lines.map(l=>[l.role,l.text,l.duration])")==[["A","Fant du nøkkelen?",2.5],["B","Den lå i skuffen.",2.5],["A","Da går vi.",2]]
                    assert page.evaluate("ks=>ks.every(k=>localStorage.getItem(k)===null)",[prefix+k for k in legacy_keys])
                    assert page.evaluate("k=>localStorage.getItem(k)",plan_key)==plan_raw
                    page.get_by_role("link",name="Til dette prosjektets produksjon",exact=True).click()
                    page.wait_for_url("**/production-studio.html?workspace=*")
                page.get_by_role("link",name="Scene "+str(sample)+" · "+("Leiligheten" if sample==1 else "Korridoren"),exact=True).click()
                page.wait_for_function("()=>window.FilmWorkDirectorInfo?.().ready===true",timeout=120000)
                assert parse_qs(urlparse(page.url).query)["workspace"]==[workspace]
                assert page.locator("main > header .isolated-project-context").count()==1
                assert page.locator("main > .isolated-project-context").count()==0
                assert page.evaluate("""()=>{const b=document.querySelector('#capture'),r=b.getBoundingClientRect(),t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return b===t||b.contains(t);}"""),"Capture button overlapped"
                page.locator("#capture").click()
                page.locator("#toEditor").click()
                expect(page.locator("#addTake")).to_be_enabled()
                page.locator("#addTake").click()
                page.wait_for_function("()=>window.FilmWorkEditorInfo?.().directorReady===true",timeout=120000)
                assert parse_qs(urlparse(page.url).query)["workspace"]==[workspace]
                assert page.evaluate("k=>JSON.parse(localStorage.getItem(k)).length",prefix+"filmwork-takes-v1")==1
                page.get_by_role("link",name="Lydstudio",exact=True).first.click()
                page.wait_for_url("**/editing-room.html?room=sound&workspace=*")
                expect(page.locator("#roomTitle")).to_have_text("Lydstudioet")
                page.wait_for_function("()=>window.FilmWorkEditorInfo?.().directorReady===true",timeout=120000)
                page.locator("#master").fill(str(level))
                assert page.evaluate("k=>JSON.parse(localStorage.getItem(k)).master",prefix+"filmwork-sound-pilot-v1")==level/100
                page.get_by_role("link",name="Til dette prosjektets produksjon",exact=True).click()
                if sample==1:
                    manuscript=page.get_by_role("region",name="AI-manusplan")
                    chooser=manuscript.get_by_label("Velg opptak for Nøkkelscenen",exact=True)
                    expect(chooser.locator("option")).to_have_count(2)
                    chooser.select_option(index=1)
                    manuscript.get_by_role("button",name="Bekreft opptakskobling: Nøkkelscenen",exact=True).click()
                    expect(manuscript).to_contain_text("Manusrevisjon 2 lagret.")
                    expect(manuscript).to_contain_text("Koblet opptak: take-regi-")
                    shooting=manuscript.get_by_role("region",name="Intelligent opptaksplan")
                    expect(shooting).to_contain_text("0 scener trenger nye opptak")
                    expect(shooting.get_by_role("link",name="Opptaksutkast: Nøkkelscenen",exact=True)).to_have_count(0)
                    shooting.locator("summary").filter(has_text="Nøkkelscenen").click()
                    expect(shooting).to_contain_text("7 s unik kildedekning · 7 s i tidslinjen · 3/3 hele kildesegmenter dekket.")
                    print("PASS: shooting schedule switches, explicit capture confirmation, unique timeline coverage")
                    shooting.locator("summary").filter(has_text="Kamerasekvenser fra manus").click()
                    expect(shooting.get_by_text("Tydelig samtale",exact=True)).to_be_visible()
                    expect(shooting.get_by_text("Reaksjoner og relasjoner",exact=True)).to_be_visible()
                    expect(shooting.get_by_text("Tettere dramaturgiske øyeblikk",exact=True)).to_be_visible()
                    print("PASS: read-only manuscript camera storyboard")
                    post=manuscript.get_by_role("region",name="Samordnet klipp og lyd")
                    expect(post).to_contain_text("1/1 scener har bekreftet")
                    preview_link=post.get_by_role("link",name="Prøvevis: Dialog i forgrunnen",exact=True)
                    expect(preview_link).to_be_visible()
                    before_post=page.evaluate("()=>Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)]))")
                    preview_link.click()
                    page.wait_for_function("()=>window.FilmWorkEditorInfo?.().directorReady===true",timeout=120000)
                    expect(page.locator("#roomTitle")).to_have_text("AI-prøvemontasje")
                    expect(page.locator("#master")).to_be_disabled()
                    expect(page.locator("#resetMix")).to_be_disabled()
                    preview_state=page.evaluate("FilmWorkPostproductionPreviewInfo()")
                    assert preview_state["readOnly"] is True
                    assert preview_state["revision"]==2
                    assert len(preview_state["clips"])==1 and preview_state["clips"][0]["end"]==7
                    assert preview_state["mix"]["master"]==level/100
                    assert preview_state["mix"]["effect"]["mute"] is True
                    page.locator("#seek").fill("3.2")
                    assert page.evaluate("FilmWorkEditorInfo().directorLast") is not None
                    page.locator("#play").click()
                    page.wait_for_timeout(350)
                    if page.locator("#play").inner_text()=="Pause":
                        page.locator("#play").click()
                    assert page.evaluate("()=>Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)]))")==before_post
                    page.goto(base+"editing-room.html?postPlan=compact&postRevision=1&workspace="+workspace)
                    expect(page.get_by_role("region",name="AI-prøvemontasje")).to_contain_text("utdatert")
                    expect(page.locator("#play")).to_be_disabled()
                    assert page.evaluate("()=>Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)]))")==before_post
                    page.get_by_role("link",name="Til dette prosjektets produksjon",exact=True).click()
                    page.wait_for_url("**/production-studio.html?workspace=*")
                    print("PASS: coordinated montage rendered in read-only editing room, stale preview blocked, all localStorage unchanged")
                    variant=page.get_by_role("region",name="Opprett selvstendig arbeidsvariant")
                    workflow=page.get_by_role("region",name="Samlet AI-filmproduksjon")
                    expect(workflow).to_contain_text("Opptak · Registrert")
                    expect(workflow).to_contain_text("Prøvemontasjer · Tilgjengelig")
                    original_before_variant=page.evaluate("p=>Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith(p)).sort().map(k=>[k,localStorage.getItem(k)]))",prefix)
                    variant.get_by_label("Velg klipp- og lydprofil for arbeidsvariant").select_option("dialogue")
                    expect(variant.get_by_role("button",name="Opprett ny arbeidsvariant",exact=True)).to_be_disabled()
                    variant.get_by_role("button",name="Forbered arbeidsvariant",exact=True).click()
                    expect(variant).to_contain_text("Godkjenn separat arbeidsprosjekt")
                    variant.get_by_label("Navn på arbeidsvariant").fill("Nøkkelscenen alternativ")
                    variant.get_by_role("button",name="Opprett ny arbeidsvariant",exact=True).click()
                    expect(variant).to_contain_text("Arbeidsvariant opprettet. Originalprosjektet er uendret.")
                    variant.get_by_role("link",name="Åpne ny arbeidsvariant i klipperommet").click()
                    variant_id=parse_qs(urlparse(page.url).query)["workspace"][0]
                    assert variant_id!=workspace
                    variant_prefix="filmwork-workspace:"+variant_id+":"
                    page.wait_for_function("()=>window.FilmWorkEditorInfo?.().directorReady===true",timeout=120000)
                    assert page.evaluate("FilmWorkEditorInfo().duration")==7
                    assert page.evaluate("p=>localStorage.getItem(p+'filmwork-screening-v1')",variant_prefix)==None
                    assert page.evaluate("p=>localStorage.getItem(p+'filmwork-portfolio-v1')",variant_prefix)==None
                    expect(page.locator("#roomTitle")).to_have_text("Klipperommet")
                    expect(page.locator("#outMinus")).to_be_enabled()
                    page.locator("#outMinus").click()
                    assert page.evaluate("FilmWorkEditorInfo().duration")==6.5
                    assert page.evaluate("p=>Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith(p)).sort().map(k=>[k,localStorage.getItem(k)]))",prefix)==original_before_variant
                    page.goto(base+"production-studio.html?workspace="+workspace)
                    print("PASS: approved independent editable film variant, original project byte-for-byte unchanged")
                    comparison=page.get_by_role("region",name="Sammenlign filmvarianter")
                    expect(comparison.get_by_label("Grunnfilm",exact=True)).to_have_value(workspace)
                    comparison.get_by_label("Filmvariant",exact=True).select_option(variant_id)
                    before_compare=page.evaluate("()=>Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)]))")
                    comparison.get_by_role("button",name="Sammenlign valgte filmer",exact=True).click()
                    expect(comparison).to_contain_text("Sammenligning klar. Ingen produksjonsdata er endret.")
                    # The original still includes the three stock clips (8 s).
                    expect(comparison).to_contain_text("Manusrevisjon 2 · 4 klipp · 15 s")
                    expect(comparison).to_contain_text("Manusrevisjon 2 · 1 klipp · 6.5 s")
                    expect(comparison).to_contain_text("Forskjell: -8.5 s · -3 klipp")
                    expect(comparison).to_contain_text("En tidligere hel replikk er nå avkortet")
                    expect(comparison).to_contain_text("2 identiske innledende manusrevisjoner")
                    comparison.locator("summary").filter(has_text="Nøkkelscenen").first.click()
                    expect(comparison).to_contain_text("Delvis brukt")
                    assert page.evaluate("()=>Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)]))")==before_compare
                    print("PASS: read-only variant comparison after actual editing, partial dialogue evidence, unchanged localStorage")
                    revisions=comparison.get_by_role("region",name="Intelligente revisjonsforslag")
                    expect(revisions).to_contain_text("Minst to planlagte scener kreves")
                    revisions.get_by_label("Velg revisjonsforslag",exact=True).select_option(label="Gjenopprett replikkdekning: Nøkkelscenen")
                    expect(revisions.get_by_role("button",name="Opprett godkjent revisjonsvariant",exact=True)).to_be_disabled()
                    revisions.get_by_role("button",name="Forbered revisjonsvariant",exact=True).click()
                    expect(revisions).to_contain_text("Kontroller valgt alternativ: 7 s")
                    revisions.get_by_label("Navn på revisjonsvariant",exact=True).fill("Nøkkelscenen revidert")
                    revisions.get_by_role("button",name="Opprett godkjent revisjonsvariant",exact=True).click()
                    expect(revisions).to_contain_text("Revisjonsvariant opprettet. Begge sammenlignede filmer er uendret.")
                    revisions.get_by_role("link",name="Åpne revidert film i klipperommet",exact=True).click()
                    revised_id=parse_qs(urlparse(page.url).query)["workspace"][0]
                    assert revised_id not in [workspace,variant_id]
                    page.wait_for_function("()=>window.FilmWorkEditorInfo?.().directorReady===true",timeout=120000)
                    assert page.evaluate("FilmWorkEditorInfo().duration")==7
                    assert page.evaluate("id=>localStorage.getItem('filmwork-workspace:'+id+':filmwork-screening-v1')",revised_id)==None
                    assert page.evaluate("entries=>entries.every(([k,v])=>localStorage.getItem(k)===v)",[(k,v) for k,v in before_compare.items() if k.startswith(prefix) or k.startswith(variant_prefix)])
                    page.goto(base+"production-studio.html?workspace="+workspace)
                    print("PASS: approved targeted dialogue recovery in a new editable film with both original workspaces unchanged")
                    assert page.evaluate("k=>JSON.parse(localStorage.getItem(k)).revisions.length",plan_key)==2
                    assert page.evaluate("localStorage.getItem('filmwork-ai-preproduction-v1')")==None
                    print("PASS: preproduction before capture, explicit read-only scene transfer, exact take association and local project isolation")
                register=page.get_by_role("region",name="AI-produksjonsregister")
                register.get_by_label("Prosjektnavn").fill(title)
                register.get_by_role("button",name="Registrer filmprosjekt",exact=True).click()
                expect(register.get_by_text(title+" · kontroll 1",exact=True)).to_be_visible()
                assert page.evaluate("k=>JSON.parse(localStorage.getItem(k)).projects.length",prefix+"filmwork-ai-production-index-v1")==1
                register.get_by_role("button",name="Lag revisjonsplan",exact=True).click()
                register.get_by_text("Koble godkjent manus, karakter-ID-er og fortellingstråder",exact=False).first.locator("xpath=following-sibling::button[1]").click()
                page.wait_for_url("**/director-studio.html?aiProject=**")
                page.wait_for_function("()=>window.FilmWorkDirectorInfo?.().ready===true",timeout=120000)
                assert parse_qs(urlparse(page.url).query)["workspace"]==[workspace]
                task_context=page.get_by_role("region",name="AI-revisjonsoppgave")
                expect(task_context).to_contain_text(title+" · kontroll 1")
                assert page.locator("main > section[aria-label='AI-revisjonsoppgave']").count()==0
                expect(page.locator("#capture")).to_be_enabled()
                task_context.get_by_role("link",name="Til produksjonsplanen").click()
                page.wait_for_url("**/production-studio.html?workspace=*")
                assert parse_qs(urlparse(page.url).query)["workspace"]==[workspace]
            a,b=workspaces
            assert a!=b
            assert page.evaluate("ids=>ids.map(id=>JSON.parse(localStorage.getItem('filmwork-workspace:'+id+':filmwork-sound-pilot-v1')).master)",workspaces)==[.4,.8]
            page.goto(base+"production-studio.html?workspace="+a)
            register=page.get_by_role("region",name="AI-produksjonsregister")
            register.get_by_role("button",name="Vis produksjonsoversikt",exact=True).click()
            expect(register.get_by_text("Produksjonsoversikt · Isolert A · kontroll 1",exact=True)).to_be_visible()
            expect(register.get_by_text("Aktive lagrede data samsvarer med kontrollpunktet.",exact=True)).to_be_visible()
            assert page.evaluate("ks=>Object.fromEntries(ks.map(k=>[k,localStorage.getItem(k)]))",legacy_keys)==legacy
            assert errors==[],errors
            print("PASS: two isolated real film workspaces, task handoffs, reopening, legacy data unchanged")
            portfolio_legacy=page.evaluate("localStorage.getItem('filmwork-portfolio-v1')")
            for workspace,title in [(a,"Arkivert film A"),(b,"Arkivert film B")]:
                prefix="filmwork-workspace:"+workspace+":"
                page.goto(base+"editing-room.html?room=cinema&workspace="+workspace)
                page.wait_for_function("()=>window.FilmWorkEditorInfo?.().directorReady===true",timeout=120000)
                expect(page.locator("#deliverFilm")).to_be_hidden()
                page.locator("#play").click()
                expect(page.locator("#deliverFilm")).to_be_visible(timeout=60000)
                page.locator("#deliverFilm").click()
                page.wait_for_url("**/studio-portfolio.html?brief=free-film&workspace=*")
                assert parse_qs(urlparse(page.url).query)["workspace"]==[workspace]
                page.locator("#title").fill(title)
                expect(page.locator("#deliver")).to_be_enabled()
                page.locator("#deliver").click()
                expect(page.locator("#filmTitle")).to_have_text(title,timeout=20000)
                assert page.evaluate("k=>JSON.parse(localStorage.getItem(k)).length",prefix+"filmwork-portfolio-v1")==1
                page.locator("#watch").click()
                page.wait_for_function("()=>window.FilmWorkEditorInfo?.().directorReady===true",timeout=120000)
                expect(page.locator("#roomTitle")).to_have_text(title)
                assert parse_qs(urlparse(page.url).query)["workspace"]==[workspace]
                expect(page.locator("#deliverFilm")).to_be_hidden()
                page.get_by_role("link",name="Til porteføljen",exact=True).click()
                page.wait_for_url("**/studio-portfolio.html?workspace=*")
                page.locator("#filmsTab").click()
                expect(page.locator("#filmTitle")).to_have_text(title)
            assert page.evaluate("ids=>ids.map(id=>JSON.parse(localStorage.getItem('filmwork-workspace:'+id+':filmwork-portfolio-v1'))[0].mix.master)",workspaces)==[.4,.8]
            assert page.evaluate("localStorage.getItem('filmwork-portfolio-v1')")==portfolio_legacy
            assert errors==[],errors
            print("PASS: actual cinema screening, private scoped portfolio delivery and archived playback for two film projects")
            page.goto(base+"production-studio.html?workspace="+a)
            backup_section=page.get_by_role("region",name="Sikkerhetskopi av filmprosjekt")
            with page.expect_download() as download_info:
                backup_section.get_by_role("button",name="Last ned prosjektkopi",exact=True).click()
            download=download_info.value
            backup_path=out/"test-project-backup.json"
            download.save_as(backup_path)
            document=json.loads(backup_path.read_text())
            assert document["format"]=="filmwork-project-recipes"
            assert document["media"]=="excluded"
            assert "filmwork-screening-v1" not in document["data"]
            assert len(json.loads(document["data"]["filmwork-ai-preproduction-v1"])["revisions"])==2
            backup_section.get_by_label("Åpne prosjektkopi").set_input_files(str(backup_path))
            expect(backup_section.get_by_role("button",name="Gjenopprett som nytt prosjekt",exact=True)).to_be_enabled()
            expect(backup_section).to_contain_text("Isolert A · 1 opptak")
            backup_section.get_by_role("button",name="Gjenopprett som nytt prosjekt",exact=True).click()
            page.wait_for_function("()=>document.body.textContent.includes('Isolert filmprosjekt: Isolert A (gjenopprettet)')")
            restored=parse_qs(urlparse(page.url).query)["workspace"][0]
            assert restored not in [a,b]
            assert page.evaluate("id=>localStorage.getItem('filmwork-workspace:'+id+':filmwork-screening-v1')",restored)==None
            assert page.evaluate("(args)=>Object.entries(args.data).every(([k,v])=>localStorage.getItem('filmwork-workspace:'+args.id+':'+k)===v)",{"id":restored,"data":document["data"]})
            assert page.evaluate("(args)=>Object.entries(args.data).every(([k,v])=>localStorage.getItem('filmwork-workspace:'+args.id+':'+k)===v)",{"id":a,"data":document["data"]})
            register=page.get_by_role("region",name="AI-produksjonsregister")
            register.get_by_role("button",name="Vis produksjonsoversikt",exact=True).click()
            expect(register.get_by_text("Produksjonsoversikt · Isolert A · kontroll 1",exact=True)).to_be_visible()
            expect(register.get_by_text("Aktive lagrede data samsvarer med kontrollpunktet.",exact=True)).to_be_visible()
            page.goto(base+"editing-room.html?room=cinema&workspace="+restored)
            page.wait_for_function("()=>window.FilmWorkEditorInfo?.().directorReady===true",timeout=120000)
            expect(page.locator("#deliverFilm")).to_be_hidden()
            assert errors==[],errors
            print("PASS: browser file download, validated import as new project, original and AI history preserved, fresh screening required")
            audio_path=out/"test-dialogue.wav"
            with wave.open(str(audio_path),"wb") as wav:
                wav.setnchannels(1)
                wav.setsampwidth(2)
                wav.setframerate(16000)
                wav.writeframes(b"\x00\x00"*16000)
            page.locator("#recordDialogue summary").click()
            expect(page.locator("#recordFileA")).to_be_enabled()
            page.locator("#recordFileA").set_input_files(str(audio_path))
            expect(page.locator("#recordStatus")).to_contain_text("Lydfil klar.",timeout=30000)
            page.locator("#recordOffsetA").fill("1")
            page.locator("#recordLevelA").fill("60")
            page.locator("#saveDialogue").click()
            expect(page.locator("#recordStatus")).to_contain_text("Dialog lagret lokalt")
            before_audio=page.evaluate("FilmWorkRecordedInfo().A")
            page.get_by_role("link",name="Til dette prosjektets produksjon",exact=True).click()
            backup_section=page.get_by_role("region",name="Sikkerhetskopi av filmprosjekt")
            backup_section.get_by_role("checkbox",name="Ta med lagret dialog (opptil 20 MiB)").check()
            backup_section.get_by_role("button",name="Last ned prosjektkopi",exact=True).click()
            link=backup_section.get_by_role("link",name="Last ned kopi med dialog",exact=True)
            expect(link).to_be_visible(timeout=30000)
            with page.expect_download() as audio_download:
                link.click()
            audio_backup_path=out/"test-project-with-dialogue.json"
            audio_download.value.save_as(audio_backup_path)
            media_document=json.loads(audio_backup_path.read_text())
            assert media_document["version"]==2
            assert len(media_document["dialogue"])==1
            assert media_document["dialogue"][0]["roles"]["A"]["name"]=="test-dialogue.wav"
            backup_section.get_by_label("Åpne prosjektkopi").set_input_files(str(audio_backup_path))
            expect(backup_section).to_contain_text("Dialogspor: 1.")
            backup_section.get_by_role("button",name="Gjenopprett som nytt prosjekt",exact=True).click()
            page.wait_for_function("()=>document.body.textContent.includes('Isolert filmprosjekt: Isolert A (gjenopprettet) (gjenopprettet)')")
            media_restored=parse_qs(urlparse(page.url).query)["workspace"][0]
            assert media_restored not in [a,b,restored]
            page.goto(base+"editing-room.html?room=cinema&workspace="+media_restored)
            page.wait_for_function("()=>window.FilmWorkEditorInfo?.().directorReady===true",timeout=120000)
            page.wait_for_function("()=>window.FilmWorkRecordedInfo?.().A?.name==='test-dialogue.wav'",timeout=30000)
            assert page.evaluate("FilmWorkRecordedInfo().A")==before_audio
            expect(page.locator("#deliverFilm")).to_be_hidden()
            assert errors==[],errors
            print("PASS: imported WAV, actual local dialog save, portable backup with audio, restored playback metadata and fresh screening")
            transaction_check=page.evaluate("""async()=>{
                const {openDialogueLibrary}=await import('./filmwork-director-dialogue-library.mjs');
                const db=await openDialogueLibrary(),prefix='integration-test-'+crypto.randomUUID();
                const first=prefix+'-1',second=prefix+'-2',third=prefix+'-3';
                const row=name=>({A:{blob:new Blob(['synthetic fixture'],{type:'audio/wav'}),name,offset:0,level:.8,mute:false}});
                try{
                    await db.addMany([[second,row('Existing')]]);
                    let rejected=false;
                    try{await db.addMany([[first,row('New')],[second,row('Collision')],[third,row('New')]]);}catch(e){rejected=e.name==='ConstraintError';}
                    const result=await db.readMany([first,second,third]);
                    const rolledBack=rejected&&result[0]===undefined&&result[1]?.A.name==='Existing'&&result[2]===undefined;
                    if(!rolledBack)return {rolledBack,successful:false,diagnostic:result.map(r=>r?.A?.name||null)};
                    let repeated=false;
                    try{await db.addMany([[first,row('Repeated')],[first,row('Repeated again')]]);}catch(e){repeated=e.name==='ConstraintError';}
                    if(!repeated||(await db.read(first))!==undefined)return {rolledBack,successful:false,diagnostic:'duplicate inside batch not rejected'};
                    await db.addMany([[first,row('First')],[third,row('Third')]]);
                    const after=await db.readMany([first,third]);
                    return {rolledBack,successful:after.map(r=>r.A.name).join(',')==='First,Third'};
                }finally{await db.removeMany([first,second,third]);db.close();}
            }""")
            assert transaction_check=={"rolledBack":True,"successful":True},transaction_check
            assert errors==[],errors
            print("PASS: IndexedDB batch insert is atomic on late duplicate and preserves existing recording")
            concurrent_check=page.evaluate("""async()=>{
                const {openDialogueLibrary}=await import('./filmwork-director-dialogue-library.mjs');
                const a=await openDialogueLibrary(),b=await openDialogueLibrary(),prefix='concurrent-'+crypto.randomUUID();
                const common=prefix+'-shared',left=prefix+'-left',right=prefix+'-right';
                const row=name=>({A:{blob:new Blob(['synthetic fixture'],{type:'audio/wav'}),name,offset:0,level:.8,mute:false}});
                try{
                    const results=await Promise.allSettled([a.addMany([[left,row('A')],[common,row('A')]]),b.addMany([[right,row('B')],[common,row('B')]])]);
                    const data=await a.readMany([common,left,right]);
                    const winner=data[0]?.A.name;
                    return {oneWinner:results.filter(x=>x.status==='fulfilled').length===1,
                        rejected:results.filter(x=>x.status==='rejected'&&x.reason?.name==='ConstraintError').length===1,
                        isolated:winner==='A'?data[1]?.A.name==='A'&&data[2]===undefined:winner==='B'&&data[2]?.A.name==='B'&&data[1]===undefined};
                }finally{await a.removeMany([common,left,right]);a.close();b.close();}
            }""")
            assert concurrent_check=={"oneWinner":True,"rejected":True,"isolated":True},concurrent_check
            assert errors==[],errors
            print("PASS: simultaneous database connections cannot overwrite or partially insert competing dialogue batches")
            # A real three-scene workspace pair exercises the non-linear preview and approval UI.
            dramatic=page.evaluate("""async()=>{
                const {createWorkspace}=await import('./filmwork-isolated-workspace.mjs');
                const {createPreproduction,newPlannedScene,compilePlannedScene}=await import('./filmwork-ai-preproduction.mjs');
                const {captureScene}=await import('./filmwork-director-capture.mjs');
                await import('./filmwork-takes.js');
                await import('./filmwork-sound.js');
                const a=createWorkspace(localStorage,{id:'fw-drama-base-'+crypto.randomUUID(),title:'Dramaturgi grunnfilm'});
                const b=createWorkspace(localStorage,{id:'fw-drama-variant-'+crypto.randomUUID(),title:'Dramaturgi variant'});
                const scoped=id=>({getItem:k=>localStorage.getItem('filmwork-workspace:'+id+':'+k),setItem:(k,v)=>localStorage.setItem('filmwork-workspace:'+id+':'+k,v),removeItem:k=>localStorage.removeItem('filmwork-workspace:'+id+':'+k)});
                const s=scoped(a.id),t=scoped(b.id),takes=window.FilmWorkTakes;
                const store=createPreproduction({storage:s,readTakes:()=>takes.read(s),now:()=>'test'});
                const scenes=['Jeg vil ikke dra.','Jeg vil dra.','Jeg har bestemt meg.'].map((text,i)=>Object.assign(newPlannedScene('scene-'+(i+1)),{title:['Avvisningen','Valget','Avslutningen'][i],environment:0,roles:{A:'Ada',B:'Bo'},lines:[{role:'A',text,duration:2}]}));
                const plan={title:'Dramaturgitest',logline:'Et valg',scenes};store.save({expectedRevision:0,plan});
                const clips=scenes.map((scene,i)=>{
                    const take=takes.saveDirector(s,'take-dramatic-'+(i+1),captureScene(compilePlannedScene(plan,scene.id).scene));
                    store.bindTake({expectedRevision:i+1,sceneId:scene.id,takeId:take.id});
                    return {id:'drama-'+(i+1),source:take.id,start:0,end:2};
                });
                s.setItem('filmwork-editing-pilot-v1',JSON.stringify(clips));
                const mix=window.FilmWorkSound.defaults();mix.effect.mute=true;s.setItem('filmwork-sound-pilot-v1',JSON.stringify(mix));
                for(const k of ['filmwork-ai-preproduction-v1','filmwork-takes-v1','filmwork-editing-pilot-v1','filmwork-sound-pilot-v1'])t.setItem(k,s.getItem(k));
                return {a:a.id,b:b.id,clips};
            }""")
            page.goto(base+"production-studio.html?workspace="+dramatic["a"])
            comparison=page.get_by_role("region",name="Sammenlign filmvarianter")
            comparison.get_by_label("Filmvariant",exact=True).select_option(dramatic["b"])
            comparison.get_by_role("button",name="Sammenlign valgte filmer",exact=True).click()
            revisions=comparison.get_by_role("region",name="Intelligente revisjonsforslag")
            alternative=revisions.locator("details").filter(has=page.get_by_text("Prøv å åpne med et senere vendepunkt",exact=True)).first
            alternative.locator("summary").first.click()
            expect(alternative).to_contain_text("Før: Avvisningen (0–2 s) → Valget (2–4 s) → Avslutningen (4–6 s)")
            expect(alternative).to_contain_text("Forslag: Valget (0–2 s) → Avvisningen (2–4 s) → Avslutningen (4–6 s)")
            expect(alternative).to_contain_text("Kontroller endret karakterrekkefølge: Ada")
            revisions.get_by_label("Velg revisjonsforslag",exact=True).select_option("dramaturgy-cold-open")
            revisions.get_by_role("button",name="Forbered revisjonsvariant",exact=True).click()
            expect(revisions).to_contain_text("Kontroller valgt alternativ: 6 s")
            revisions.get_by_role("button",name="Opprett godkjent revisjonsvariant",exact=True).click()
            expect(revisions).to_contain_text("Revisjonsvariant opprettet. Begge sammenlignede filmer er uendret.")
            revised=parse_qs(urlparse(revisions.get_by_role("link",name="Åpne revidert film i klipperommet",exact=True).get_attribute("href")).query)["workspace"][0]
            assert page.evaluate("id=>JSON.parse(localStorage.getItem('filmwork-workspace:'+id+':filmwork-editing-pilot-v1'))",revised)==[dramatic["clips"][1],dramatic["clips"][0],dramatic["clips"][2]]
            for original in [dramatic["a"],dramatic["b"]]:
                assert page.evaluate("id=>JSON.parse(localStorage.getItem('filmwork-workspace:'+id+':filmwork-editing-pilot-v1'))",original)==dramatic["clips"]
            assert errors==[],errors
            print("PASS: dramaturgic opening preview, character continuity warning and isolated approved scene order")
            # Recompute after the directory changed, then exercise the full artistic recipe variant.
            comparison.get_by_role("button",name="Sammenlign valgte filmer",exact=True).click()
            artistic=comparison.get_by_role("region",name="Samordnet kunstnerisk bearbeiding")
            expect(artistic.get_by_label("Velg kunstnerisk stilforsøk",exact=True).locator("option")).to_have_count(2)
            artistic.get_by_label("Velg kunstnerisk stilforsøk",exact=True).select_option("concentrated")
            before_artistic=page.evaluate("ids=>Object.fromEntries(Object.keys(localStorage).filter(k=>ids.some(id=>k.startsWith('filmwork-workspace:'+id+':'))).sort().map(k=>[k,localStorage.getItem(k)]))",[dramatic["a"],dramatic["b"]])
            expect(artistic.get_by_role("button",name="Opprett godkjent kunstnerisk variant",exact=True)).to_be_disabled()
            artistic.get_by_role("button",name="Forbered kunstnerisk variant",exact=True).click()
            expect(artistic).to_contain_text("Godkjenn en separat arbeidsfilm på 6 s")
            artistic.get_by_label("Navn på kunstnerisk variant",exact=True).fill("Dramaturgi konsentrert")
            artistic.get_by_role("button",name="Opprett godkjent kunstnerisk variant",exact=True).click()
            expect(artistic).to_contain_text("Kunstnerisk variant opprettet. Originalprosjektene er uendret.")
            artistic.get_by_role("link",name="Åpne kunstnerisk variant i klipperommet",exact=True).click()
            artistic_id=parse_qs(urlparse(page.url).query)["workspace"][0]
            assert artistic_id not in [dramatic["a"],dramatic["b"],revised]
            page.wait_for_function("()=>window.FilmWorkEditorInfo?.().directorReady===true",timeout=120000)
            assert page.evaluate("FilmWorkEditorInfo().duration")==6
            recipe_check=page.evaluate("""id=>{
                const prefix='filmwork-workspace:'+id+':',read=k=>JSON.parse(localStorage.getItem(prefix+k));
                const takes=read('filmwork-takes-v1'),clips=read('filmwork-editing-pilot-v1'),history=read('filmwork-ai-preproduction-v1').revisions,mix=read('filmwork-sound-pilot-v1');
                return {takes:takes.length,derived:clips.filter(c=>c.source.startsWith('take-ai-concentrated-')).length,
                    revisionCount:history.length,room:mix.room.level,pulse:mix.pulse.level,screened:localStorage.getItem(prefix+'filmwork-screening-v1')};
            }""",artistic_id)
            assert recipe_check=={"takes":5,"derived":2,"revisionCount":6,"room":.35,"pulse":.12,"screened":None},recipe_check
            assert page.evaluate("entries=>entries.every(([k,v])=>localStorage.getItem(k)===v)",list(before_artistic.items()))
            page.locator("#seek").fill("0.5")
            assert page.evaluate("FilmWorkEditorInfo().directorLast") is not None
            assert errors==[],errors
            print("PASS: coordinated derived virtual recipes, actual editable timeline and unchanged original workspaces")
            # Real multi-generation revision history, branch tracking and live comparison.
            page.goto(base+"production-studio.html?workspace="+artistic_id)
            history=page.get_by_role("region",name="Filmens revisjonshistorikk")
            expect(history).to_contain_text("2 registrerte revisjonskvitteringer")
            expect(history).to_contain_text("Dramaturgi variant → Dramaturgi konsentrert")
            expect(history).to_contain_text("Andre registrerte grener")
            expect(history).to_contain_text("Variant: Samsvarer med kvitteringen")
            first_receipt=page.evaluate("id=>localStorage.getItem('filmwork-workspace:'+id+':filmwork-ai-revision-receipt-v1')",artistic_id)
            assert json.loads(first_receipt)["kind"]=="artistic"
            assert json.loads(first_receipt)["baseline"]["id"]==dramatic["a"]
            # A later manual mix adjustment must not rewrite the historical receipt.
            page.evaluate("""id=>{const k='filmwork-workspace:'+id+':filmwork-sound-pilot-v1',m=JSON.parse(localStorage.getItem(k));m.master=.5;localStorage.setItem(k,JSON.stringify(m));}""",artistic_id)
            history.get_by_role("button",name="Oppdater revisjonshistorikk",exact=True).click()
            expect(history).to_contain_text("Variant: Endret etter kvitteringen")
            history.get_by_role("button",name="Sammenlign med kildeprosjektet",exact=True).first.click()
            comparison=page.get_by_role("region",name="Sammenlign filmvarianter")
            expect(comparison.get_by_label("Grunnfilm",exact=True)).to_have_value(dramatic["b"])
            expect(comparison.get_by_label("Filmvariant",exact=True)).to_have_value(artistic_id)
            artistic=comparison.get_by_role("region",name="Samordnet kunstnerisk bearbeiding")
            artistic.get_by_label("Velg kunstnerisk stilforsøk",exact=True).select_option("reflective")
            artistic.get_by_role("button",name="Forbered kunstnerisk variant",exact=True).click()
            expect(artistic).to_contain_text("Godkjenn en separat arbeidsfilm på 6 s")
            artistic.get_by_label("Navn på kunstnerisk variant",exact=True).fill("Dramaturgi ettertenksom")
            artistic.get_by_role("button",name="Opprett godkjent kunstnerisk variant",exact=True).click()
            expect(artistic).to_contain_text("Kunstnerisk variant opprettet")
            second_id=parse_qs(urlparse(artistic.get_by_role("link",name="Åpne variantens produksjonsplan",exact=True).get_attribute("href")).query)["workspace"][0]
            artistic.get_by_role("link",name="Åpne variantens produksjonsplan",exact=True).click()
            history=page.get_by_role("region",name="Filmens revisjonshistorikk")
            expect(history).to_contain_text("3 registrerte revisjonskvitteringer")
            expect(history).to_contain_text("Dramaturgi variant → Dramaturgi konsentrert → Dramaturgi ettertenksom")
            expect(history).to_contain_text("Kildeprosjektet var bearbeidet videre etter sin egen opprettelse.")
            assert page.evaluate("id=>localStorage.getItem('filmwork-workspace:'+id+':filmwork-ai-revision-receipt-v1')",artistic_id)==first_receipt
            assert page.evaluate("id=>JSON.parse(localStorage.getItem('filmwork-workspace:'+id+':filmwork-ai-revision-receipt-v1')).source.id",second_id)==artistic_id
            assert errors==[],errors
            print("PASS: explicit multi-generation history, later edits, branches and live parent comparison")



        except Exception:
            page.screenshot(path=str(out/"failure.png"))
            (out/"diagnostic.json").write_text(json.dumps({"errors":errors,"url":page.url,"status":page.locator("#status").inner_text() if page.locator("#status").count() else ""},ensure_ascii=False))
            raise
