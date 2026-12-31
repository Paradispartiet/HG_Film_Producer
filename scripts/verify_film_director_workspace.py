from playwright.sync_api import sync_playwright, expect
from pathlib import Path
out=Path("lighting-game-browser-artifacts")/"game-workspace"
out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
    with p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as browser:
        page=browser.new_page(viewport={"width":1194,"height":834},has_touch=True)
        page.goto("http://127.0.0.1:4173/HG_Film_Producer/director-studio.html")
        expect(page.locator("#play")).to_be_enabled(timeout=120000)
        expect(page.locator(".line:visible")).to_have_count(1)
        assert page.evaluate("document.documentElement.scrollHeight <= innerHeight+2")
        page.locator("#timeline button").nth(1).click()
        expect(page.locator(".line:visible textarea[data-field=text]")).to_have_value("Jeg måtte snakke med deg.")
        page.locator("#allLines").check()
        expect(page.locator(".line:visible")).to_have_count(4)
        page.locator("#allLines").uncheck()
        page.locator("#timeline button").first.click()
        page.locator('[data-tool="camera"]').click()
        box=page.locator("#preview").bounding_box()
        x,y=box["x"]+box["width"]/2,box["y"]+box["height"]/2
        page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+70,y+20);page.mouse.up()
        assert page.evaluate("FilmWorkDirectorInfo().frame.cameraSetup.angle")>0
        page.locator('[data-tool="move"]').click()
        expect(page.locator("#stageMap")).to_be_visible()
        page.mouse.click(x-25,y+box["height"]*.22)
        assert page.evaluate("FilmWorkDirectorInfo().scene.lines[0].motion")=="walk"
        page.locator('[data-tool="prop"]').click()
        page.locator("#propAdd").click()
        expect(page.locator("#propSelect")).to_have_value("prop-1")
        page.locator('[data-panel="cast"]').click()
        expect(page.locator("#Acast")).to_be_visible()
        def check_role_fields():
            assert page.evaluate("""()=>{const p=document.querySelector("#panel-cast"),r=p.getBoundingClientRect();return [...p.querySelectorAll("select,input")].every(e=>{const b=e.getBoundingClientRect();return b.left>=r.left-1&&b.right<=r.right+1;});}"""),"Role fields overflow the dock"
        check_role_fields()
        page.screenshot(path=str(out/"studio-ipad.png"))
        page.set_viewport_size({"width":390,"height":844})
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+2")
        check_role_fields()
        page.screenshot(path=str(out/"studio-mobile.png"))
        print("PASS stage-first game workspace, timeline, pointer camera, floor target and mobile width",flush=True)
