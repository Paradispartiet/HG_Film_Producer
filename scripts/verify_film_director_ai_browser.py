from pathlib import Path
from playwright.sync_api import sync_playwright, expect

out = Path("lighting-game-browser-artifacts") / "filmmaker-ai"
out.mkdir(parents=True, exist_ok=True)
url = "http://127.0.0.1:4173/HG_Film_Producer/director-studio.html"

with sync_playwright() as p:
    with p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]) as browser:
        page = browser.new_page(viewport={"width":1194,"height":834}, has_touch=True)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(url)
        expect(page.locator("#play")).to_be_enabled(timeout=120000)
        page.locator("#timeline button").first.click()
        original = page.evaluate("FilmWorkDirectorInfo().scene")
        page.locator('[data-panel="ai"]').click()
        panel = page.locator("#panel-ai")
        expect(panel).to_be_visible()
        select = panel.get_by_label("Fagassistent")
        prompt = panel.get_by_label("Instruksjon", exact=True)
        preview = panel.get_by_role("button", name="Foreslå endring", exact=True)
        apply = panel.get_by_role("button", name="Gjennomfør", exact=True)
        undo = panel.get_by_role("button", name="Angre AI-endring", exact=True)
        select.select_option("camera")
        prompt.fill("Bruk 85 mm objektiv")
        preview.click()
        expect(apply).to_be_enabled()
        assert page.evaluate("FilmWorkDirectorInfo().scene") == original
        page.screenshot(path=str(out/"proposal-ipad.png"))
        apply.click()
        expect(undo).to_be_enabled()
        assert page.evaluate("FilmWorkDirectorInfo().frame.cameraSetup.lens") == 85
        expect(page.locator("#cameraLabel")).to_contain_text("85 mm")
        assert page.evaluate("FilmWorkDirectorInfo().ready")
        undo.click()
        assert page.evaluate("FilmWorkDirectorInfo().scene") == original
        prompt.fill("Kjør inn")
        preview.click()
        page.locator("#timeline button").nth(1).click()
        expect(apply).to_be_disabled()
        assert page.evaluate("FilmWorkDirectorInfo().scene") == original
        page.locator("#timeline button").first.click()
        preview.click()
        page.locator('[data-panel="script"]').click()
        page.locator(".line:visible textarea").fill("Manuell replikk")
        page.locator(".line:visible textarea").press("Tab")
        page.locator('[data-panel="ai"]').click()
        apply.click()
        expect(panel.get_by_role("status")).to_contain_text("stale proposal")
        assert page.evaluate("FilmWorkDirectorInfo().scene.lines[0].text") == "Manuell replikk"
        select.select_option("team")
        prompt.fill("Gjør scenen mer intens, men ikke overdriv")
        preview.click()
        apply.click()
        assert page.evaluate("FilmWorkDirectorInfo().frame.cameraSetup.mode") == "push"
        assert page.evaluate("FilmWorkDirectorInfo().frame.cameraSetup.fillPower") == .35
        assert page.evaluate("FilmWorkDirectorInfo().frame.directionA") == "guarded"
        assert page.evaluate("FilmWorkDirectorInfo().scene.lines[0].text") == "Manuell replikk"
        before_compound = page.evaluate("FilmWorkDirectorInfo().scene")
        prompt.fill("Behold dialogen; bruk 70 mm objektiv; sett eksponeringen til -0,5; spill mer urolig")
        preview.click()
        expect(apply).to_be_enabled()
        expect(panel).to_contain_text("Bevaringsregler: dialog")
        assert page.evaluate("FilmWorkDirectorInfo().scene") == before_compound
        apply.click()
        assert page.evaluate("FilmWorkDirectorInfo().frame.cameraSetup.lens") == 70
        assert page.evaluate("FilmWorkDirectorInfo().frame.cameraSetup.exposure") == -.5
        assert page.evaluate("FilmWorkDirectorInfo().frame.directionA") == "uneasy"
        assert page.evaluate("FilmWorkDirectorInfo().scene.lines[0].text") == "Manuell replikk"
        undo.click()
        assert page.evaluate("FilmWorkDirectorInfo().scene") == before_compound
        prompt.fill("Kjør inn og slett alt")
        preview.click()
        expect(apply).to_be_disabled()
        assert page.evaluate("FilmWorkDirectorInfo().scene") == before_compound
        review_before = page.evaluate("FilmWorkDirectorInfo().scene")
        panel.get_by_label("Kreativt problem").select_option("Midten av filmen går for sakte")
        panel.get_by_role("button", name="Få faglig råd", exact=True).click()
        expect(panel).to_contain_text("Battleship Potemkin", timeout=15000)
        expect(panel).to_contain_text("ikke et direkte sitat")
        assert page.evaluate("FilmWorkDirectorInfo().scene") == review_before
        panel.get_by_role("button", name="Analyser scenen", exact=True).click()
        expect(panel).to_contain_text("3 av 3 tilgjengelige fagområder kontrollert")
        expect(panel).to_contain_text("ikke analyse av bilde eller lyd")
        assert page.evaluate("FilmWorkDirectorInfo().scene") == review_before
        page.locator("#save").click()
        saved = page.evaluate("FilmWorkDirectorInfo().scene")
        page.reload()
        expect(page.locator("#play")).to_be_enabled(timeout=120000)
        assert page.evaluate("FilmWorkDirectorInfo().scene") == saved
        page.locator('[data-panel="ai"]').click()
        page.set_viewport_size({"width":390,"height":844})
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+2")
        page.screenshot(path=str(out/"studio-mobile.png"))
        assert not errors, errors
        print("PASS FilmMaker AI actual studio: preview, camera, undo, shot selection, manual edit, team, persistence and mobile layout", flush=True)
