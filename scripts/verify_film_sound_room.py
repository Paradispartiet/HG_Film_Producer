"""Sound-room playback, controls and shared edit regression."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
base="http://127.0.0.1:4173/HG_Film_Producer/editing-room.html"
out=Path("lighting-game-browser-artifacts")
out.mkdir(exist_ok=True)
with sync_playwright() as p:
    for engine in (p.chromium,p.webkit):
        with engine.launch(args=["--disable-webgl"] if engine.name=="chromium" else []) as browser:
            for w,h in ((1194,834),(834,1194),(390,844)):
                page=browser.new_page(viewport={"width":w,"height":h},has_touch=True)
                errors=[]
                page.on("pageerror",lambda e:errors.append(str(e)))
                page.goto(base)
                page.locator("#outMinus").click()
                edit=page.evaluate("localStorage.getItem('filmwork-editing-pilot-v1')")
                page.goto(base+"?room=sound")
                expect(page.locator("#roomTitle")).to_have_text("Lydstudioet")
                expect(page.locator("#mixRoom")).to_be_visible()
                expect(page.locator("#time")).to_have_text("0,0 / 7,5 s")
                dims=page.locator("#editor").evaluate("(e)=>({h:e.clientHeight,s:e.scrollHeight,w:e.clientWidth,x:e.scrollWidth})")
                assert dims["s"]<=dims["h"]+2 and dims["x"]<=dims["w"]+2,dims
                for button in page.locator("button:visible").all():
                    assert button.bounding_box()["height"]>=44
                page.locator("#roomLevel").fill("25")
                expect(page.locator("#roomValue")).to_have_text("25 %")
                page.locator("#pulseMute").click()
                page.locator("#pulseSolo").click()
                expect(page.locator("#pulseSolo")).to_have_attribute("aria-pressed","true")
                page.locator("#cue").fill("3.5")
                expect(page.locator("#cueValue")).to_have_text("3,5 s")
                page.locator("#play").click()
                page.wait_for_function("Number(document.querySelector('#seek').value)>.15")
                expect(page.locator("#audioStatus")).to_have_text("Lydmiksen spilles av.")
                page.locator("#allMute").click()
                for track in ("room","pulse","effect"):
                    expect(page.locator("#"+track+"Mute")).to_have_attribute("aria-pressed","true")
                page.locator("#play").click()
                expect(page.locator("#play")).to_have_text("Spill av")
                page.reload()
                expect(page.locator("#roomValue")).to_have_text("25 %")
                expect(page.locator("#cueValue")).to_have_text("3,5 s")
                expect(page.locator("#pulseSolo")).to_have_attribute("aria-pressed","false")
                page.locator("#resetMix").click()
                expect(page.locator("#roomValue")).to_have_text("55 %")
                expect(page.locator("#pulseMute")).to_have_attribute("aria-pressed","true")
                assert page.evaluate("localStorage.getItem('filmwork-editing-pilot-v1')")==edit
                page.screenshot(path=str(out/f"sound-{engine.name}-{w}x{h}.png"))
                page.locator("#mixRoom a[href=\"./editing-room.html\"]").click()
                expect(page.locator("#time")).to_have_text("0,0 / 7,5 s")
                assert not errors,errors
                page.close()
                print("PASS sound mix, shared edit and playback",engine.name,w,h,flush=True)
