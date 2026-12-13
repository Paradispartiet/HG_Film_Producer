"""Run against the built Vite preview on port 4173."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

base = "http://127.0.0.1:4173/HG_Film_Producer/"
out = Path("lighting-game-browser-artifacts")
out.mkdir(exist_ok=True)

with sync_playwright() as p:
    for engine in (p.chromium, p.webkit):
        with engine.launch() as browser:
            for w,h in ((1194,834),(834,1194),(390,844)):
                page=browser.new_page(viewport={"width":w,"height":h},has_touch=True)
                page.add_init_script("localStorage.setItem('hg_filmwork_language_v1','nb')")
                errors=[]
                page.on("pageerror", lambda error: errors.append(str(error)))
                page.goto(base+"?studio=1#/")
                expect(page.locator(".studio-hub")).to_be_visible(timeout=60000)
                for index, name in enumerate(("Filmsettet","Produksjonen","Filmakademiet","Filmarkivet","Klipperommet","Lydstudioet")):
                    page.locator(".studio-hub-rooms button").nth(index).click()
                    expect(page.locator(".studio-hub h1")).to_have_text(name)
                    metrics=page.locator(".studio-hub").evaluate("(e)=>({height:e.clientHeight,scroll:e.scrollHeight,wide:e.scrollWidth,width:e.clientWidth})")
                    assert metrics["scroll"]<=metrics["height"]+2 and metrics["wide"]<=metrics["width"]+2, metrics
                    for button in page.locator(".studio-hub button:visible").all():
                        assert button.bounding_box()["height"]>=44
                    page.screenshot(path=str(out/f"hub-{engine.name}-{w}x{h}-{index}.png"))
                page.locator(".studio-hub-enter").click()
                expect(page).to_have_url(base+"editing-room.html?room=sound")
                expect(page.locator("#mixRoom")).to_be_visible()
                page.locator("header a").click()
                expect(page.locator(".studio-hub")).to_be_visible(timeout=60000)
                page.locator(".studio-hub-rooms button").nth(4).click()
                page.locator(".studio-hub-enter").click()
                expect(page).to_have_url(base+"editing-room.html")
                expect(page.locator("#editor")).to_be_visible()
                page.locator("header a").click()
                expect(page.locator(".studio-hub")).to_be_visible(timeout=60000)
                page.locator(".studio-hub-rooms button").nth(3).click()
                page.locator(".studio-hub-enter").click()
                expect(page).to_have_url(base+"?studio=1#/atlas")
                expect(page.locator(".studio-hub")).to_have_count(0)
                page.locator(".filmwork-app-logo").click()
                expect(page.locator(".studio-hub")).to_be_visible()
                page.locator(".studio-hub-rooms button").nth(2).click()
                page.locator(".studio-hub-enter").click()
                expect(page).to_have_url(base+"?studio=1#/school")
                page.locator(".filmwork-app-logo").click()
                expect(page.locator(".studio-hub")).to_be_visible()
                page.locator(".studio-hub-bottom button").last.click()
                expect(page.locator(".studio-hub")).to_have_count(0)
                page.locator(".studio-hub-launch").click()
                expect(page.locator(".studio-hub")).to_be_visible()
                page.reload()
                expect(page.locator(".studio-hub")).to_be_visible(timeout=60000)
                page.locator(".studio-hub-enter").click()
                expect(page).to_have_url(base+"lighting-game.html?renderer=3d&from=hub")
                expect(page.locator("#game")).to_be_visible(timeout=60000)
                page.locator(".top a").click()
                expect(page.locator(".studio-hub")).to_be_visible(timeout=60000)
                assert not errors, errors
                page.close()
                print("PASS immersive home", engine.name,w,h,flush=True)
