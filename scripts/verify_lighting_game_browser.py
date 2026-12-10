"""Browser checks for the isolated FilmWork game. Run: python scripts/verify_lighting_game_browser.py"""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

url = (Path(__file__).resolve().parents[1] / "public" / "lighting-game.html").as_uri()
out = Path("lighting-game-browser-artifacts")
out.mkdir(exist_ok=True)

def check_layout(page, name):
    sizes = page.evaluate("""() => ({
      viewport: innerHeight, document: document.documentElement.scrollHeight,
      controlsHeight: document.querySelector('.controls').clientHeight,
      controlsScroll: document.querySelector('.controls').scrollHeight,
      stage: document.querySelector('.stage').getBoundingClientRect().height
    })""")
    assert sizes["document"] <= sizes["viewport"] + 2, (name, sizes)
    assert sizes["controlsScroll"] <= sizes["controlsHeight"] + 3, (name, sizes)
    assert sizes["stage"] >= 180, (name, sizes)
    frame = page.locator(".camera-view").bounding_box()
    image = page.locator("#cameraImage").bounding_box()
    assert frame and image, (name, frame, image)
    assert abs(frame["width"] / frame["height"] - 16 / 9) < .025, (name, frame)
    assert abs(frame["width"] - image["width"]) <= 2, (name, frame, image)
    assert abs(frame["height"] - image["height"]) <= 2, (name, frame, image)
    assert page.locator('g[clip-path="url(#frameClip)"]').count() == 1
    for button in page.locator("button:visible").all():
        box = button.bounding_box()
        assert box and box["height"] >= 44, (name, box)

with sync_playwright() as p:
    for browser_type in (p.chromium, p.webkit):
        with browser_type.launch() as browser:
            for width, height in ((1194, 834), (834, 1194), (390, 844)):
                tag = f"{browser_type.name}-{width}x{height}"
                page = browser.new_page(viewport={"width": width, "height": height}, has_touch=True)
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                page.goto(url)
                expect(page.locator("#next")).to_be_disabled()
                check_layout(page, tag + "-start")
                page.screenshot(path=str(out / (tag + "-start.png")))
                for step in range(9):
                    if step == 3:
                        page.locator("#intensity").fill("42")
                        expect(page.locator("#intensityValue")).to_have_text("42 %")
                    else:
                        page.locator("#choices button").last.click()
                    check_layout(page, tag + f"-step{step+1}")
                    page.locator("#next").click()
                expect(page.locator("#heading")).to_have_text("Din kameratest")
                check_layout(page, tag + "-result")
                page.screenshot(path=str(out / (tag + "-result.png")))
                page.locator("#knowledge").click()
                expect(page.locator("#missionHeading")).not_to_be_visible()
                for title in ("Lys", "Kamera", "Skuespill", "Lyd"):
                    expect(page.locator("#theoryHeading")).to_contain_text(title)
                    page.screenshot(path=str(out / (tag + "-theory-" + title + ".png")))
                    check_layout(page, tag + "-theory-" + title)
                    page.locator("#theoryNext").click()
                page.locator("#knowledge").click()
                expect(page.locator("#missionHeading")).to_be_visible()
                page.locator("#compare").click()
                expect(page.locator("#playShot")).to_be_disabled()
                page.locator("#cinema").click()
                expect(page.locator("#game")).to_have_attribute("data-cinema", "true")
                expect(page.locator(".controls")).not_to_be_visible()
                check_layout(page, tag + "-cinema")
                expect(page.locator("#playShot")).to_have_text("Stopp")
                page.wait_for_function("Number(document.querySelector('#playProgress').value) > 0.1")
                page.screenshot(path=str(out / (tag + "-cinema.png")))
                page.locator("#cinema").click()
                expect(page.locator("#game")).to_have_attribute("data-cinema", "false")
                expect(page.locator(".controls")).to_be_visible()
                page.locator("#next").click()
                expect(page.locator("#heading")).to_have_text("Skap uro")
                assert not errors, (tag, errors)
                page.close()
                print("PASS", tag, flush=True)

    # The new renderer is opt-in; verify actual WebGL output in Chromium software rendering.
    with p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]) as browser:
        page = browser.new_page(viewport={"width": 1194, "height": 834}, has_touch=True)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(url + "?renderer=3d")
        expect(page.locator("#game")).to_have_attribute("data-renderer", "webgl")
        expect(page.locator("#scene3d")).to_be_visible()
        def pixels():
            return page.locator("#scene3d").evaluate("(c) => c.toDataURL()")
        first = pixels()
        page.locator("#choices button").nth(1).click()
        assert pixels() != first, "Front and side lighting must render different pixels"
        page.screenshot(path=str(out / "chromium-3d-lighting.png"))
        page.locator("#next").click()
        page.locator("#choices button").last.click()
        page.locator("#next").click()
        page.locator("#choices button").last.click()
        page.locator("#next").click()
        page.locator("#intensity").fill("40")
        page.locator("#next").click()
        before = pixels()
        page.locator("#choices button").last.click()
        assert pixels() != before, "Camera framing must change pixels"
        page.screenshot(path=str(out / "chromium-3d-detail.png"))
        # Render each performance at the same normalized time and camera settings.
        pose_checks = page.evaluate("""() => {
          const renderer = window.FilmWorkScene3D;
          const canvas = document.createElement('canvas');
          const engine = renderer.create(canvas);
          const state = {direction:1, softness:1, fillLight:.8, power:.8,
                         shot:1, composition:0, movement:0, time:.35};
          const frames = [0,1,2].map(acting => {
            engine.draw({...state, acting});
            return canvas.toDataURL();
          });
          const blink = renderer.poseAt(.13, 0).blink;
          const open = renderer.poseAt(.20, 0).blink;
          const gl = canvas.getContext('webgl');
          const error = gl.getError();
          gl.getExtension('WEBGL_lose_context')?.loseContext();
          return {unique:new Set(frames).size, blink, open, error};
        }""")
        assert pose_checks["unique"] == 3, pose_checks
        assert pose_checks["blink"] > .9 and pose_checks["open"] == 0, pose_checks
        assert pose_checks["error"] == 0, pose_checks
        print("PASS 3D performance pixel differences and blink timing", flush=True)
        assert not errors, errors
        page.close()
        print("PASS experimental WebGL lighting and camera pixels", flush=True)
    with p.chromium.launch(args=["--disable-webgl"]) as browser:
        page = browser.new_page()
        page.goto(url + "?renderer=3d")
        expect(page.locator("#game")).to_have_attribute("data-renderer", "svg")
        expect(page.locator("#scene3d")).not_to_be_visible()
        expect(page.locator("#cameraImage")).to_be_visible()
        page.close()
        print("PASS WebGL unavailable fallback", flush=True)
