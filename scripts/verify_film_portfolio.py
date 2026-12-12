"""Portfolio delivery and archived cinema playback without mutating active production."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

base="http://127.0.0.1:4173/HG_Film_Producer/"
out=Path("lighting-game-browser-artifacts")
out.mkdir(exist_ok=True)
with sync_playwright() as p:
    for engine in (p.chromium,p.webkit):
        with engine.launch(args=["--disable-webgl"] if engine.name=="chromium" else []) as browser:
            page=browser.new_page(viewport={"width":834,"height":1194},has_touch=True)
            errors=[]
            page.on("pageerror",lambda e:errors.append(str(e)))
            page.goto(base+"studio-portfolio.html")
            expect(page.locator("#deliver")).to_be_disabled()
            # Use two independently captured virtual takes as test fixtures.
            page.evaluate("""()=>{
              const a=FilmWorkTakes.append([], 'take-one', {environment:0,shot:0}, 'silence');
              const takes=FilmWorkTakes.append(a,'take-two',{environment:0,shot:1},'pulse');
              localStorage.setItem(FilmWorkTakes.KEY,JSON.stringify(takes));
              localStorage.setItem('filmwork-editing-pilot-v1',JSON.stringify(takes.map((t,i)=>({id:'clip'+i,source:t.id,start:0,end:2}))));
              localStorage.setItem('filmwork-sound-pilot-v1',JSON.stringify(FilmWorkSound.defaults()));
            }""")
            page.reload()
            expect(page.locator("#checks [data-ok=true]")).to_have_count(3)
            page.locator("#title").fill("Første film")
            expect(page.locator("#deliver")).to_be_disabled()
            page.locator('a[href="./editing-room.html?room=cinema"]').click()
            page.locator("#play").click()
            expect(page.locator("#deliverFilm")).to_be_visible(timeout=30000)
            page.locator("#deliverFilm").click()
            expect(page.locator("#checks [data-ok=true]")).to_have_count(4)
            page.locator("#title").fill("Første film")
            page.locator("#deliver").click()
            expect(page.locator("#filmTitle")).to_have_text("Første film")
            expect(page.locator("#progress")).to_have_text("1 / 3")
            page.screenshot(path=str(out/f"portfolio-{engine.name}.png"))
            original=page.evaluate("localStorage.getItem('filmwork-portfolio-v1')")
            page.evaluate("""()=>{
              localStorage.setItem('filmwork-editing-pilot-v1',JSON.stringify(FilmWorkEditing.initial()));
              localStorage.setItem('filmwork-sound-pilot-v1',JSON.stringify({...FilmWorkSound.defaults(),master:.2}));
            }""")
            before=page.evaluate("JSON.stringify([localStorage.getItem('filmwork-editing-pilot-v1'),localStorage.getItem('filmwork-sound-pilot-v1'),localStorage.getItem('hg-film-producer-career-run-v1')])")
            page.locator("#watch").click()
            expect(page.locator("#roomTitle")).to_have_text("Første film")
            expect(page.locator("#time")).to_have_text("0,0 / 4,0 s")
            expect(page.locator("#deliverFilm")).not_to_be_visible()
            page.locator("#seek").fill("2")
            expect(page.locator("#shotLabel")).to_contain_text("Opptak 2")
            assert page.evaluate("JSON.stringify([localStorage.getItem('filmwork-editing-pilot-v1'),localStorage.getItem('filmwork-sound-pilot-v1'),localStorage.getItem('hg-film-producer-career-run-v1')])")==before
            assert page.evaluate("localStorage.getItem('filmwork-portfolio-v1')")==original
            # A missing take must not be silently removed from an active edit.
            page.evaluate("""()=>localStorage.setItem('filmwork-editing-pilot-v1',JSON.stringify([{id:'lost',source:'take-missing',start:0,end:2}]))""")
            bad=page.evaluate("localStorage.getItem('filmwork-editing-pilot-v1')")
            page.goto(base+"editing-room.html")
            expect(page.locator("#saved")).to_have_text("Lagringsfeil")
            expect(page.locator("#reset")).to_be_disabled()
            expect(page.locator("[data-add=wide]")).to_be_disabled()
            assert page.evaluate("localStorage.getItem('filmwork-editing-pilot-v1')")==bad
            page.goto(base+"studio-portfolio.html")
            expect(page.locator("#deliver")).to_be_disabled()
            expect(page.locator("#status")).to_contain_text("ingen lagrede filmer er overskrevet")
            assert page.evaluate("localStorage.getItem('filmwork-portfolio-v1')")==original
            assert not errors,errors
            page.close()
            print("PASS portfolio delivery and archived playback",engine.name,flush=True)
