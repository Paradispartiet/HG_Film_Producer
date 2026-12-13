from pathlib import Path
from playwright.sync_api import sync_playwright, expect
out=Path("lighting-game-browser-artifacts")/"director"
out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
    with p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as browser:
        page=browser.new_page(viewport={"width":1194,"height":834},has_touch=True)
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto("http://127.0.0.1:4173/HG_Film_Producer/director-studio.html?layout=classic")
        expect(page.locator("#play")).to_be_enabled(timeout=120000)
        assert page.evaluate("FilmWorkDirectorInfo().duration")==15
        page.locator("#sceneryPanel summary").click()
        page.locator("#propType").select_option("lamp")
        page.locator("#propAdd").click()
        assert page.evaluate("FilmWorkDirectorInfo().render.scenery.lights")==1
        page.locator("#prop-x").fill("0.9")
        page.locator("#prop-z").click()
        assert page.evaluate("FilmWorkDirectorInfo().render.scenery.props[0].x")==0.9
        page.locator("#propDuplicate").click()
        assert page.evaluate("FilmWorkDirectorInfo().render.scenery.props.length")==2
        page.locator("#propRemove").click()
        assert page.evaluate("FilmWorkDirectorInfo().render.scenery.props.length")==1
        page.locator("#propExample").click()
        assert page.evaluate("FilmWorkDirectorInfo().render.scenery.props.length")==3
        page.screenshot(path=str(out/"scenery.png"))
        page.locator("#sceneryPanel summary").click()
        page.locator("#seek").fill("1.2")
        assert page.evaluate("FilmWorkDirectorInfo().render.gesture.joints")>0
        assert page.evaluate("FilmWorkDirectorInfo().render.partner.gesture.joints")>0
        page.locator("#lines .line").first.get_by_label("Kroppsspråk A").select_option("anger")
        assert page.evaluate("FilmWorkDirectorInfo().render.gesture.id")=="anger"
        page.locator("#seek").fill("0")
        assert page.evaluate("FilmWorkDirectorInfo().render.gesture.joints")==0
        page.locator("#seek").fill("1.2")
        page.screenshot(path=str(out/"body-language.png"))
        first=page.locator("#lines .line").first
        first.locator(".camera-fields summary").click()
        first.get_by_label("Kamerabevegelse").select_option("push")
        first.get_by_label("Objektiv").select_option("35")
        page.locator("#seek").fill("0")
        start=page.evaluate("FilmWorkDirectorInfo().render.cameraPlan")
        page.locator("#seek").fill("3")
        end=page.evaluate("FilmWorkDirectorInfo().render.cameraPlan")
        assert start["lens"]==35 and end["mode"]=="push"
        assert end["position"][2]<start["position"][2]
        page.screenshot(path=str(out/"camera-push.png"))
        before=page.locator("#preview").evaluate("(c)=>c.toDataURL()")
        first.get_by_label("Filmprofil").select_option("noir")
        assert page.evaluate("FilmWorkDirectorInfo().render.cinematicLook.saturation")==0
        assert page.locator("#preview").evaluate("(c)=>c.toDataURL()")!=before
        first.get_by_label("Dybdeuskarphet").fill("0.8")
        first.get_by_label("Fokusjustering (m)").click()
        assert page.evaluate("FilmWorkDirectorInfo().render.cinematicLook.aperture")==.8
        page.screenshot(path=str(out/"cinematic-look.png"))
        first.get_by_label("Filmprofil").select_option("original")
        first.get_by_label("Dybdeuskarphet").fill("0")
        first.get_by_label("Fokusjustering (m)").click()
        assert page.locator("#preview").evaluate("(c)=>c.toDataURL()")==before
        page.locator("#lines .line").first.get_by_label("Handling").select_option("walk")
        page.locator("#lines .line").first.get_by_label("Mål Z").fill("-0.8")
        page.locator("#clock").click()
        page.locator("#seek").fill("1")
        assert page.evaluate("FilmWorkDirectorInfo().render.position[2]")<0
        ground=page.evaluate("FilmWorkDirectorInfo().render.ground")
        assert ground["samples"]>0 and abs(ground["correction"])<=.16,ground
        page.locator("#seek").fill("0")
        page.screenshot(path=str(out/"movement-map.png"))
        before=page.locator("#preview").evaluate("(c)=>c.toDataURL()")
        page.locator("#timeline button").nth(1).click()
        assert page.evaluate("FilmWorkDirectorInfo().render.directorCamera")=="B"
        page.locator("#seek").fill("4.4")
        assert page.evaluate("FilmWorkDirectorInfo().render.partner.animation").startswith("walk")
        assert page.evaluate("FilmWorkDirectorInfo().render.partner.position[2]") < -0.08
        ground=page.evaluate("FilmWorkDirectorInfo().render.partner.ground")
        assert ground["samples"]>0 and abs(ground["correction"])<=.16,ground
        assert page.locator("#preview").evaluate("(c)=>c.toDataURL()")!=before
        page.screenshot(path=str(out/"close-b.png"))
        page.locator("#lines textarea[data-field=text]").first.fill("Ny replikk fra regissøren.")
        page.locator("#lines textarea[data-field=spokenText]").first.fill("Ny replikk fra rejissøren.")
        page.locator("#title").fill("Min prøvefilm")
        page.locator("#add").click()
        expect(page.locator("#lines .line")).to_have_count(5)
        page.get_by_role("button",name="Flytt replikk ned").first.click()
        expect(page.locator("#lines textarea[data-field=text]").nth(1)).to_have_value("Ny replikk fra regissøren.")
        expect(page.locator("#lines textarea[data-field=spokenText]").nth(1)).to_have_value("Ny replikk fra rejissøren.")
        page.locator("#lines .line").nth(1).get_by_role("button",name="Flytt replikk opp").click()
        expect(page.locator("#lines textarea[data-field=text]").first).to_have_value("Ny replikk fra regissøren.")
        page.locator("#save").click()
        page.reload()
        expect(page.locator("#play")).to_be_enabled(timeout=120000)
        expect(page.locator("#title")).to_have_value("Min prøvefilm")
        expect(page.locator("#lines textarea[data-field=spokenText]").first).to_have_value("Ny replikk fra rejissøren.")
        expect(page.locator("#lines textarea[data-field=text]").first).to_have_value("Ny replikk fra regissøren.")
        assert page.evaluate("FilmWorkDirectorInfo().duration")==19
        assert page.evaluate("FilmWorkDirectorInfo().render.scenery.props.length")==3
        page.locator("#play").click()
        page.wait_for_function("FilmWorkDirectorInfo().frame.time>.2")
        page.locator("#play").click()
        expect(page.locator("#play")).to_have_text("Spill scene")
        page.screenshot(path=str(out/"director-workspace.png"))
        page.locator("#capture").click()
        expect(page.locator("#toEditor")).to_be_visible()
        page.locator("#toEditor").click()
        expect(page.locator("#takeSource")).to_be_visible()
        page.locator("#addTake").click()
        page.wait_for_function("FilmWorkEditorInfo().directorReady",timeout=120000)
        assert page.evaluate("FilmWorkEditorInfo().duration")==27
        assert page.evaluate("FilmWorkEditorInfo().directorLast.scenery.props.length")==3
        assert page.evaluate("FilmWorkEditorInfo().directorLast.directorCamera")=="wide"
        page.locator("#outMinus").click()
        assert page.evaluate("FilmWorkEditorInfo().duration")==26.5
        page.locator("#seek").fill("12.4")
        assert page.evaluate("FilmWorkEditorInfo().directorLast.directorCamera")=="B"
        page.screenshot(path=str(out/"director-editing.png"))
        page.goto("http://127.0.0.1:4173/HG_Film_Producer/editing-room.html?room=cinema")
        page.wait_for_function("FilmWorkEditorInfo().directorReady",timeout=120000)
        page.locator("#recordDialogue summary").click()
        import io, math, struct, wave
        payload=io.BytesIO()
        with wave.open(payload,"wb") as w:
            w.setnchannels(1);w.setsampwidth(2);w.setframerate(16000)
            w.writeframes(b"".join(struct.pack("<h",int(9000*math.sin(2*math.pi*180*i/16000))) for i in range(16000)))
        page.locator("#recordFileA").set_input_files({"name":"A.wav","mimeType":"audio/wav","buffer":payload.getvalue()})
        page.wait_for_function("FilmWorkRecordedInfo().A?.duration===1")
        page.locator("#recordOffsetA").fill("8")
        page.locator("#recordLevelA").click()
        page.locator("#seek").fill("8.4")
        assert page.evaluate("FilmWorkEditorInfo().directorLast.mouthSource")=="recorded-amplitude"
        assert page.evaluate("FilmWorkEditorInfo().directorLast.face[0]")>.5
        page.locator("#seek").fill("9.6")
        assert page.evaluate("FilmWorkEditorInfo().directorLast.face[0]")==0
        page.locator("#seek").fill("8.4")
        assert page.evaluate("FilmWorkEditorInfo().directorLast.face[0]")>.5
        page.screenshot(path=str(out/"recorded-mouth.png"))
        assert not errors,errors
        print("PASS director editing, camera cut, persistence and playback",flush=True)
