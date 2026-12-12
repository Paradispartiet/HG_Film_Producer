"""End-to-end virtual take -> editing -> sound -> cinema, with real WebGL."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

base="http://127.0.0.1:4173/HG_Film_Producer/"
out=Path("lighting-game-browser-artifacts")
out.mkdir(exist_ok=True)
with sync_playwright() as p:
    with p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as browser:
        page=browser.new_page(viewport={"width":1194,"height":834},has_touch=True)
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(base+"lighting-game.html?renderer=3d&from=hub")
        expect(page.locator("#game")).to_have_attribute("data-renderer","webgl")
        page.locator("#environment").select_option("1")
        for step in range(9):
            if step==3:
                page.locator("#intensity").fill("63")
            else:
                page.locator("#choices button").last.click()
            page.locator("#next").click()
        expect(page.locator("#saveTake")).to_be_visible()
        page.locator("#saveTake").click()
        expect(page.locator("#saveTake")).to_have_text("Opptak 1 lagret")
        page.locator("#openSet").click()
        page.locator("#cameraHandle").focus()
        page.keyboard.press("ArrowRight")
        page.locator("#saveSetTake").click()
        expect(page.locator("#saveSetTake")).to_have_text("Opptak 2 lagret")
        takes=page.evaluate("JSON.parse(localStorage.getItem('filmwork-takes-v1'))")
        assert len(takes)==2
        assert takes[0]["recipe"]["environment"]==1
        assert takes[0]["recipe"]["power"]==.63
        assert takes[0]["recipe"]["movement"]==2
        assert takes[0]["recipe"]["acting"]==2
        assert takes[0]["recipe"]["manualSet"]==0
        assert takes[1]["recipe"]["manualSet"]==1
        assert takes[1]["recipe"]["cameraX"]!=takes[0]["recipe"]["cameraX"]
        page.screenshot(path=str(out/"production-capture.png"))
        page.goto(base+"editing-room.html")
        expect(page.locator("#takeSource option")).to_have_count(2)
        page.locator("#takeSource").select_option(takes[1]["id"])
        page.locator("#addTake").click()
        expect(page.locator("#timeline button")).to_have_count(4)
        expect(page.locator("#shotLabel")).to_contain_text("Opptak 2")
        expect(page.locator("#modeLabel")).to_have_text("3D")
        pixels=page.locator("#scene").evaluate("(c)=>c.toDataURL()")
        # Independently render the stored recipe at the same source time.
        same=page.evaluate("""(recipe)=>{
          const canvas=document.createElement('canvas');
          const engine=window.FilmWorkScene3D.create(canvas);
          engine.draw({...recipe,time:0});
          const url=canvas.toDataURL();
          canvas.getContext('webgl').getExtension('WEBGL_lose_context')?.loseContext();
          return url;
        }""",takes[1]["recipe"])
        assert pixels==same,"Editor must reproduce saved camera and lighting"
        page.locator("#outMinus").click()
        expect(page.locator("#time")).to_have_text("8,0 / 10,5 s")
        page.screenshot(path=str(out/"production-edit.png"))
        timeline=page.evaluate("localStorage.getItem('filmwork-editing-pilot-v1')")
        page.goto(base+"editing-room.html?room=sound")
        expect(page.locator("#time")).to_have_text("0,0 / 10,5 s")
        page.locator("#pulseMute").click()
        page.locator("#master").fill("40")
        page.locator("#cue").fill("8")
        page.screenshot(path=str(out/"production-sound.png"))
        mix=page.evaluate("localStorage.getItem('filmwork-sound-pilot-v1')")
        page.goto(base+"editing-room.html?room=cinema")
        expect(page.locator("#cinemaRoom")).to_be_visible()
        expect(page.locator("#roomTitle")).to_have_text("Kino")
        page.locator("#seek").fill("8")
        expect(page.locator("#shotLabel")).to_contain_text("Opptak 2")
        page.locator("#play").click()
        page.wait_for_function("Number(document.querySelector('#seek').value)>8.1")
        expect(page.locator("#scene")).to_have_attribute("width","320")
        expect(page.locator("#scene")).to_have_attribute("height","180")
        expect(page.locator("#cinemaStatus")).to_have_text("Lydmiksen spilles av.")
        page.locator("#play").click()
        expect(page.locator("#scene")).to_have_attribute("width","480")
        expect(page.locator("#scene")).to_have_attribute("height","270")
        page.screenshot(path=str(out/"production-cinema.png"))
        assert page.evaluate("localStorage.getItem('filmwork-editing-pilot-v1')")==timeline
        assert page.evaluate("localStorage.getItem('filmwork-sound-pilot-v1')")==mix
        assert not errors,errors
        page.close()
        print("PASS virtual production end-to-end",flush=True)
