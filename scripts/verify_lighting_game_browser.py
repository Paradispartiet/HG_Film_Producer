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

    # Focused studio missions run independently of the nine-step guided mission.
    for browser_type in (p.chromium, p.webkit):
        with browser_type.launch() as browser:
            for area, count, result, theory in (
                ("camera", 7, "Din kameratest", ("Lys", "Kamera")),
                ("sound", 1, "Din lydtest", ("Lyd",)),
            ):
                page = browser.new_page(viewport={"width": 834, "height": 1194}, has_touch=True)
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                page.goto(url + "?practice=" + area)
                expect(page.locator("#counter")).to_have_text(f"1 / {count}")
                expect(page.locator("#back")).not_to_be_visible()
                expect(page.locator("#next")).to_be_disabled()
                for step in range(count):
                    expect(page.locator("#counter")).to_have_text(f"{step+1} / {count}")
                    if area == "camera" and step == 3:
                        page.locator("#intensity").fill("55")
                    else:
                        page.locator("#choices button").first.click()
                    check_layout(page, f"{browser_type.name}-practice-{area}-{step}")
                    page.locator("#next").click()
                expect(page.locator("#heading")).to_have_text(result)
                expect(page.locator("#playShot")).to_be_visible()
                page.locator("#knowledge").click()
                for heading in theory:
                    expect(page.locator("#theoryHeading")).to_contain_text(heading)
                    check_layout(page, f"{browser_type.name}-practice-{area}-theory-{heading}")
                    if len(theory)>1:
                        page.locator("#theoryNext").click()
                if area == "sound":
                    expect(page.locator("#theoryNext")).not_to_be_visible()
                page.locator("#knowledge").click()
                page.locator("#next").click()
                expect(page.locator("#counter")).to_have_text(f"1 / {count}")
                expect(page.locator("#next")).to_be_disabled()
                assert not errors, errors
                page.close()
                print("PASS focused studio practice", browser_type.name, area, flush=True)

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
        expect(page.locator("#environment")).to_be_visible()
        locations = []
        for value, title, name in (("0","Skap uro","factory"),("1","Skap nærhet","apartment"),("2","Skap forventning","corridor")):
            page.locator("#environment").select_option(value)
            expect(page.locator("#heading")).to_have_text(title)
            check_layout(page, "3d-location-" + name)
            locations.append(pixels())
            page.screenshot(path=str(out / ("3d-location-" + name + ".png")))
        assert len(set(locations)) == 3, "Locations must have distinct rendered pixels"
        page.locator("#environment").select_option("0")
        expect(page.locator("#next")).to_be_disabled()
        print("PASS three 3D film locations", flush=True)
        first = pixels()
        page.locator("#choices button").nth(1).click()
        assert pixels() != first, "Front and side lighting must render different pixels"
        page.locator("#environment").select_option("1")
        expect(page.locator("#choices button").nth(1)).to_have_attribute("aria-pressed", "true")
        expect(page.locator("#next")).to_be_enabled()
        page.locator("#environment").select_option("0")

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
        page.locator("#next").click()
        for step in range(4):
            page.locator("#choices button").first.click()
            page.locator("#next").click()
        expect(page.locator("#openSet")).to_be_visible()
        guided = pixels()
        page.locator("#openSet").click()
        expect(page.locator("#setWorkspace")).to_be_visible()
        check_layout(page, "3d-film-set")
        before = pixels()
        handle = page.locator("#cameraHandle")
        original = handle.get_attribute("transform")
        handle.focus()
        page.keyboard.press("ArrowRight")
        assert handle.get_attribute("transform") != original
        assert pixels() != before, "Camera movement must change image"
        before = pixels()
        lamp = page.locator("#lampHandle")
        box = lamp.bounding_box()
        assert box
        page.mouse.move(box["x"] + box["width"]/2, box["y"] + box["height"]/2)
        page.mouse.down()
        page.mouse.move(box["x"] + box["width"]/2 + 22, box["y"] + box["height"]/2 - 16, steps=3)
        page.mouse.up()
        assert pixels() != before, "Light drag must change image"
        before = pixels()
        page.locator("#pickLamp").click()
        page.locator("#setHeight").fill("1.2")
        expect(page.locator("#heightValue")).to_have_text("1,20 m")
        assert pixels() != before, "Light height must change image"
        page.screenshot(path=str(out / "3d-film-set.png"))
        page.locator("#resetSet").click()
        expect(handle).to_have_attribute("transform", original)
        page.locator("#closeSet").click()
        expect(page.locator("#setWorkspace")).not_to_be_visible()
        assert pixels() == guided, "Returning must preserve guided camera and light settings"
        print("PASS 3D film-set drag, height, reset and return", flush=True)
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
          const gl = canvas.getContext('webgl');
          const lightFrames = {};
          const lightStates = {
            side:{direction:0}, front:{direction:1}, back:{direction:2},
            hard:{softness:0}, soft:{softness:1},
            dark:{power:.1}, bright:{power:1},
            lowFill:{fillLight:.12}, highFill:{fillLight:.85}
          };
          for(const [name, overrides] of Object.entries(lightStates)){
            engine.draw({...state, acting:0, time:0, ...overrides});
            const data = new Uint8Array(canvas.width*canvas.height*4);
            gl.readPixels(0,0,canvas.width,canvas.height,gl.RGBA,gl.UNSIGNED_BYTE,data);
            let total=0, min=255, max=0;
            for(let i=0;i<data.length;i+=4){
              const y=.2126*data[i]+.7152*data[i+1]+.0722*data[i+2];
              total+=y;min=Math.min(min,y);max=Math.max(max,y);
            }
            lightFrames[name]={mean:total/(data.length/4),range:max-min,png:canvas.toDataURL()};
          }
          const blink = renderer.poseAt(.13, 0).blink;
          const open = renderer.poseAt(.20, 0).blink;
          const error = gl.getError();
          gl.getExtension('WEBGL_lose_context')?.loseContext();
          return {unique:new Set(frames).size, blink, open, error, lightFrames};
        }""")
        assert pose_checks["unique"] == 3, pose_checks
        assert pose_checks["blink"] > .9 and pose_checks["open"] == 0, pose_checks
        assert pose_checks["error"] == 0, pose_checks
        print("PASS 3D performance pixel differences and blink timing", flush=True)
        from base64 import b64decode
        lighting = pose_checks["lightFrames"]
        for name, frame in lighting.items():
            assert frame["range"] > 10, (name, frame["range"])
            (out / ("3d-light-" + name + ".png")).write_bytes(b64decode(frame["png"].split(",", 1)[1]))
        for pair in (("side","front"),("front","back"),("hard","soft"),("dark","bright"),("lowFill","highFill")):
            assert lighting[pair[0]]["png"] != lighting[pair[1]]["png"], pair
        assert lighting["bright"]["mean"] > lighting["dark"]["mean"]
        assert lighting["highFill"]["mean"] > lighting["lowFill"]["mean"]
        print("PASS 3D light direction, softness, fill and intensity", flush=True)
        assert not errors, errors
        page.close()
        print("PASS experimental WebGL lighting and camera pixels", flush=True)
    with p.chromium.launch(args=["--disable-webgl"]) as browser:
        page = browser.new_page()
        page.goto(url + "?renderer=3d")
        expect(page.locator("#game")).to_have_attribute("data-renderer", "svg")
        expect(page.locator("#scene3d")).not_to_be_visible()
        expect(page.locator("#environment")).not_to_be_visible()
        expect(page.locator("#cameraImage")).to_be_visible()
        page.close()
        print("PASS WebGL unavailable fallback", flush=True)
