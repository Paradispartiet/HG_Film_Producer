"""Editing-room browser regression against Vite preview."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
url="http://127.0.0.1:4173/HG_Film_Producer/editing-room.html"
out=Path("lighting-game-browser-artifacts")
out.mkdir(exist_ok=True)
with sync_playwright() as p:
    for browser_type in (p.chromium,p.webkit):
        args=["--disable-webgl"] if browser_type.name=="chromium" else []
        with browser_type.launch(args=args) as browser:
            for w,h in ((1194,834),(834,1194),(390,844)):
                page=browser.new_page(viewport={"width":w,"height":h},has_touch=True)
                errors=[]
                page.on("pageerror",lambda e:errors.append(str(e)))
                page.goto(url)
                expect(page.locator("#timeline button")).to_have_count(3)
                expect(page.locator("#time")).to_have_text("0,0 / 8,0 s")
                dims=page.locator("#editor").evaluate("(e)=>({h:e.clientHeight,s:e.scrollHeight,w:e.clientWidth,x:e.scrollWidth})")
                assert dims["s"]<=dims["h"]+2 and dims["x"]<=dims["w"]+2,dims
                for button in page.locator("button:visible").all():
                    assert button.bounding_box()["height"]>=44
                page.locator("#timeline button").nth(1).click()
                page.locator("#outMinus").click()
                expect(page.locator("#outValue")).to_have_text("Ut 3,5")
                expect(page.locator("#time")).to_have_text("3,0 / 7,5 s")
                page.locator("#left").click()
                expect(page.locator("#timeline button").first).to_have_attribute("data-source","reaction")
                page.locator("#seek").fill("3")
                expect(page.locator("#shotLabel")).to_contain_text("Oversikt")
                page.locator("[data-add=detail]").click()
                expect(page.locator("#timeline button")).to_have_count(4)
                page.locator("#remove").click()
                expect(page.locator("#timeline button")).to_have_count(3)
                page.reload()
                expect(page.locator("#timeline button").first).to_have_attribute("data-source","reaction")
                expect(page.locator("#time")).to_have_text("0,0 / 7,5 s")
                page.locator("#play").click()
                page.wait_for_function("Number(document.querySelector('#seek').value)>.15")
                page.locator("#play").click()
                expect(page.locator("#play")).to_have_text("Spill av")
                page.screenshot(path=str(out/f"editing-{browser_type.name}-{w}x{h}.png"))
                page.locator("#reset").click()
                expect(page.locator("#time")).to_have_text("0,0 / 8,0 s")
                for _ in range(3):
                    page.locator("#remove").click()
                expect(page.locator("#play")).to_be_disabled()
                page.reload()
                expect(page.locator("#timeline button")).to_have_count(0)
                page.locator("[data-add=wide]").click()
                expect(page.locator("#play")).to_be_enabled()
                assert not errors,errors
                page.close()
                print("PASS editing room",browser_type.name,w,h,flush=True)
    with p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as browser:
        page=browser.new_page(viewport={"width":1194,"height":834})
        page.goto(url)
        expect(page.locator("#modeLabel")).to_have_text("3D")
        def frame():return page.locator("#scene").evaluate("(c)=>c.toDataURL()")
        initial=frame()
        page.locator("#timeline button").nth(1).click()
        assert frame()!=initial
        page.locator("#timeline button").nth(2).click()
        assert frame()!=initial
        page.screenshot(path=str(out/"editing-webgl.png"))
        print("PASS editing 3D preview",flush=True)
