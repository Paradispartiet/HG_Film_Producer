from pathlib import Path
import io, wave, math, struct, json, subprocess, shutil, os, time
from playwright.sync_api import sync_playwright, expect
fixed=os.environ.get("FILMWORK_FIXED_SAMPLE")=="1"
out=Path("lighting-game-browser-artifacts")/("ai-fixed-sample-film" if fixed else "ai-sample-film")
out.mkdir(parents=True,exist_ok=True)
base="http://127.0.0.1:4173/HG_Film_Producer/"
# Synthetic dialogue test signal, NOT spoken words.
def role_audio(role):
    b=io.BytesIO()
    windows={"A":[(0,2.5),(5,7),(9,11.5)],"B":[(2.5,5),(7,9),(11.5,14)]}[role]
    rate=16000
    with wave.open(b,"wb") as w:
        w.setnchannels(1);w.setsampwidth(2);w.setframerate(rate)
        w.writeframes(b"".join(struct.pack("<h",int(6000*math.sin(2*math.pi*(220 if role=="A" else 330)*i/rate)*(.6+.4*math.sin(2*math.pi*4*i/rate))) if any(a<=i/rate<b for a,b in windows) else 0) for i in range(rate*14)))
    return b.getvalue()
with sync_playwright() as p:
    with p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as browser:
        page=browser.new_page(viewport={"width":1194,"height":834},has_touch=True,accept_downloads=True)
        errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
        console_errors=[];page.on("console",lambda m:console_errors.append(m.text) if m.type=="error" else None)
        def wait_for_capture(scene):
            try:
                page.wait_for_function("""()=>{const status=document.querySelector('#status')?.textContent||'',button=document.querySelector('#capture');return !!button&&(!button.disabled||status.startsWith('3D-visning utilgjengelig')||status.startsWith('3D-visningen stoppet'));}""",timeout=120000)
                expect(page.locator("#capture")).to_be_enabled(timeout=1000)
            except Exception:
                diagnostic={"url":page.url,"status":page.locator("#status").inner_text(),"pageErrors":errors,"consoleErrors":console_errors}
                (out/f"scene-{scene}-initialization-error.json").write_text(json.dumps(diagnostic,ensure_ascii=False,indent=2))
                page.screenshot(path=str(out/f"scene-{scene}-initialization-error.png"))
                print("DIRECTOR INITIALIZATION:",json.dumps(diagnostic,ensure_ascii=False),flush=True)
                raise
        def ai_scene(index,instruction,expected):
            page.locator("#timeline button").nth(index).click()
            before=page.evaluate("FilmWorkDirectorInfo().scene")
            page.locator('[data-panel="ai"]').click()
            panel=page.locator("#panel-ai")
            panel.get_by_label("Fagassistent").select_option("team")
            panel.get_by_label("Instruksjon",exact=True).fill(instruction)
            panel.get_by_role("button",name="Foreslå endring",exact=True).click()
            apply=panel.get_by_role("button",name="Gjennomfør",exact=True)
            expect(apply).to_be_enabled()
            assert page.evaluate("FilmWorkDirectorInfo().scene")==before
            apply.click()
            after=page.evaluate("FilmWorkDirectorInfo().scene")
            for key,value in expected.items():
                assert after["lines"][index]["cameraSetup"][key]==value
            assert [x["text"] for x in after["lines"]]==[x["text"] for x in before["lines"]]
            assert [x["duration"] for x in after["lines"]]==[x["duration"] for x in before["lines"]]
            assert [x for i,x in enumerate(after["lines"]) if i!=index]==[x for i,x in enumerate(before["lines"]) if i!=index]
            panel.get_by_role("button",name="Angre AI-endring",exact=True).click()
            assert page.evaluate("FilmWorkDirectorInfo().scene")==before
            panel.get_by_role("button",name="Foreslå endring",exact=True).click()
            expect(apply).to_be_enabled()
            apply.click()
            assert page.evaluate("FilmWorkDirectorInfo().scene")==after
            panel.get_by_label("Kreativt problem").select_option("Scenen mangler spenning")
            panel.get_by_role("button",name="Få faglig råd",exact=True).click()
            expect(panel).to_contain_text("ikke et direkte sitat",timeout=15000)
            panel.get_by_role("button",name="Analyser scenen",exact=True).click()
            expect(panel).to_contain_text("3 av 3 tilgjengelige fagområder kontrollert")
            assert page.evaluate("FilmWorkDirectorInfo().scene")==after
            return after
        def room_ai(instruction,expected_status="Forslag klart"):
            page.get_by_role("button",name="FilmMaker AI",exact=True).click()
            d=page.get_by_role("dialog")
            d.get_by_label("Instruksjon").fill(instruction)
            d.get_by_role("button",name="Foreslå endring",exact=True).click()
            expect(d.get_by_role("status")).to_contain_text(expected_status,timeout=15000)
            return d
        page.goto(base+"production-studio.html")
        page.get_by_role("link",name="Scene 1 · Leiligheten").click()
        wait_for_capture(1)
        assert page.evaluate("FilmWorkDirectorInfo().duration")==7
        assert page.evaluate("localStorage.getItem('filmwork-director-v1')")==None
        page.locator("#seek").fill("3.2")
        assert page.evaluate("FilmWorkDirectorInfo().render.cinematicLook.look")=="warm"
        scene1=ai_scene(1,"Behold dialogen; bruk 70 mm objektiv; sett eksponeringen til -0,1",{"lens":70,"exposure":-.1})
        page.screenshot(path=str(out/"scene-1.png"))
        page.locator("#capture").click()
        expect(page.locator("#toEditor")).to_be_visible()
        first_take=page.evaluate("JSON.parse(localStorage.getItem('filmwork-takes-v1'))[0]")
        first=first_take["id"]
        assert first_take["director"]["scene"]==scene1
        page.goto(base+"director-studio.html?sample=2")
        wait_for_capture(2)
        page.locator("#seek").fill("3")
        assert page.evaluate("FilmWorkDirectorInfo().render.model")=="actor-03"
        assert page.evaluate("FilmWorkDirectorInfo().render.mouthRig")=="transferred"
        assert page.evaluate("FilmWorkDirectorInfo().render.cinematicLook.look")=="cool"
        assert page.evaluate("FilmWorkDirectorInfo().render.facialLighting.camera")>=1
        night=page.locator("#preview").evaluate("""c=>{const probe=document.createElement("canvas");probe.width=c.width;probe.height=c.height;const ctx=probe.getContext("2d");ctx.drawImage(c,0,0);const a=ctx.getImageData(0,0,c.width,c.height).data;let sum=0,dark=0;for(let i=0;i<a.length;i+=4){const v=(a[i]+a[i+1]+a[i+2])/3;sum+=v;if(v<12)dark++;}return {mean:sum/(a.length/4),dark:dark/(a.length/4)};}""")
        assert night["mean"]>9 and night["dark"]<.88,night
        (out/"night-luminance.json").write_text(json.dumps(night,indent=2))
        scene2=ai_scene(1,"Behold dialogen; bruk 85 mm objektiv; sett eksponeringen til 0,4",{"lens":85,"exposure":.4})
        page.screenshot(path=str(out/"scene-2.png"))
        page.locator("#capture").click()
        second_take=page.evaluate("JSON.parse(localStorage.getItem('filmwork-takes-v1'))[1]")
        second=second_take["id"]
        assert second_take["director"]["scene"]==scene2
        page.locator("#toEditor").click()
        for _ in range(3): page.locator("#remove").click()
        for take in [first,second]:
            page.locator("#takeSource").select_option(take)
            page.locator("#addTake").click()
        page.wait_for_function("FilmWorkEditorInfo().directorReady",timeout=120000)
        assert page.evaluate("FilmWorkEditorInfo().duration")==14
        page.locator("#seek").fill("9.3")
        assert page.evaluate("FilmWorkEditorInfo().directorLast.model")=="actor-03"
        page.screenshot(path=str(out/"edit.png"))
        page.goto(base+"editing-room.html?room=sound")
        page.wait_for_function("FilmWorkEditorInfo().directorReady",timeout=120000)
        for instruction in ["Sett hovedvolumet til 70 prosent","Sett romlyden til 25 prosent"]:
            d=room_ai(instruction)
            d.get_by_role("button",name="Gjennomfør",exact=True).click()
            expect(d.get_by_role("status")).to_contain_text("Endring lagret")
            d.get_by_role("button",name="Lukk",exact=True).click()
        page.goto(base+"editing-room.html")
        page.wait_for_function("FilmWorkEditorInfo().directorReady",timeout=120000)
        before_clips=page.evaluate("FilmWorkEditorInfo().clips")
        d=room_ai("Gjør klippet kortere","dialogfrie prøveopptak")
        expect(d.get_by_role("button",name="Gjennomfør",exact=True)).to_be_disabled()
        assert page.evaluate("FilmWorkEditorInfo().clips")==before_clips
        d.get_by_role("button",name="Lukk",exact=True).click()
        assert page.evaluate("JSON.parse(localStorage.getItem('filmwork-sound-pilot-v1')).room.level")==.25
        assert page.evaluate("JSON.parse(localStorage.getItem('filmwork-sound-pilot-v1')).master")==.7
        page.goto(base+"editing-room.html?room=cinema")
        page.wait_for_function("FilmWorkEditorInfo().directorReady",timeout=120000)
        page.locator("#recordDialogue summary").click()
        expect(page.locator("#recordFileA")).to_be_enabled()
        for role in ["A","B"]:
            page.locator("#recordFile"+role).set_input_files({"name":role+"-test.wav","mimeType":"audio/wav","buffer":role_audio(role)})
            page.wait_for_function("r=>FilmWorkRecordedInfo()[r]?.duration===14",arg=role)
            expect(page.locator("#saveDialogue")).to_be_enabled()
        page.locator("#saveDialogue").click()
        expect(page.locator("#recordStatus")).to_contain_text("Dialog lagret lokalt")
        page.reload()
        page.wait_for_function("FilmWorkEditorInfo().directorReady && FilmWorkRecordedInfo().A?.duration===14 && FilmWorkRecordedInfo().B?.duration===14",timeout=120000)
        page.locator("#seek").fill("9.5")
        assert page.evaluate("FilmWorkEditorInfo().directorLast.mouthSource")=="recorded-amplitude"
        assert page.evaluate("FilmWorkEditorInfo().directorLast.mouthInput.A")>0
        with page.expect_download() as subtitles:
            page.locator("#exportSrt").click()
        subtitles.value.save_as(out/"den-siste-nokkelen.srt")
        captions=(out/"den-siste-nokkelen.srt").read_text(encoding="utf-8-sig")
        assert captions.count(" --> ")==6 and "00:00:11,500 --> 00:00:14,000" in captions
        page.locator("#seek").fill("0")
        page.locator("#play").click()
        expect(page.locator("#deliverFilm")).to_be_visible(timeout=60000)
        if fixed:
            assert page.evaluate("async()=> (await import('./filmwork-director-frame-export.mjs')).frameExportSupported()")
            page.locator("#exportMethod").select_option("frames")
        start=time.monotonic()
        page.locator("#exportFilm").click()
        try: expect(page.locator("#videoDownload")).to_be_visible(timeout=1200000 if fixed else 90000)
        except AssertionError:
            print("SAMPLE EXPORT STATUS:",page.locator("#exportStatus").inner_text(),flush=True)
            raise
        with page.expect_download() as dl: page.locator("#videoDownload").click()
        file=out/("den-siste-nokkelen"+Path(dl.value.suggested_filename).suffix)
        dl.value.save_as(file)
        assert file.stat().st_size>1000
        probe=shutil.which("ffprobe")
        assert probe,"ffprobe is required for independent media verification"
        metadata=json.loads(subprocess.check_output([probe,"-v","error","-show_streams","-show_format","-of","json",str(file)]))
        video=next(s for s in metadata["streams"] if s["codec_type"]=="video")
        audio=next(s for s in metadata["streams"] if s["codec_type"]=="audio")
        assert (video["width"],video["height"])==(480,270)
        assert int(audio["sample_rate"])>0
        frames=json.loads(subprocess.check_output([probe,"-v","error","-select_streams","v:0","-count_frames","-show_entries","stream=nb_read_frames","-of","json",str(file)]))
        frame_count=int(frames["streams"][0]["nb_read_frames"])
        assert frame_count>=12,frames
        if fixed:
            assert frame_count==336,frames
            assert abs(float(metadata["format"]["duration"])-14)<.05,metadata
            stamps=json.loads(subprocess.check_output(["ffprobe","-v","error","-select_streams","v:0","-show_frames","-show_entries","frame=best_effort_timestamp_time","-of","json",str(file)]))
            ts=[float(f["best_effort_timestamp_time"]) for f in stamps["frames"]]
            assert len(ts)==336
            assert all(abs(t-i/24)<.009 for i,t in enumerate(ts)),ts[:10]
            assert all(b>a for a,b in zip(ts,ts[1:]))
            (out/"frame-timestamps.json").write_text(json.dumps(ts))
        # Real-time recorder does not guarantee 24 FPS; report actual count and rate.
        (out/"frame-rate.json").write_text(json.dumps({"frames":frame_count,"timelineSeconds":14,"effectiveFps":frame_count/14,"requestedFps":24},indent=2))
        print("SAMPLE effective FPS:",round(frame_count/14,2),"export seconds:",round(time.monotonic()-start,2),flush=True)
        # Verify decodable audio samples and non-identical decoded video frames, independent of the browser.
        pcm=subprocess.check_output(["ffmpeg","-v","error","-i",str(file),"-map","0:a:0","-ac","1","-ar","16000","-f","s16le","-"])
        assert len(pcm)>16000*2*12, len(pcm)
        samples=struct.unpack("<"+"h"*(len(pcm)//2),pcm)
        assert max(abs(v) for v in samples)>100
        if fixed:
            assert abs(len(pcm)/32000-14)<.1
            # Test role frequencies in decoded, independently mixed soundtrack.
            def power_at(hz,at):
                start=int(at*16000); block=samples[start:start+3200]
                assert len(block)==3200
                return math.hypot(sum(v*math.cos(2*math.pi*hz*i/16000) for i,v in enumerate(block)),sum(v*math.sin(2*math.pi*hz*i/16000) for i,v in enumerate(block)))
            for at,role in [(1,"A"),(3.2,"B"),(5.5,"A"),(8,"B"),(10,"A"),(12.5,"B")]:
                a,b=power_at(220,at),power_at(330,at)
                assert (a>b*2 if role=="A" else b>a*2),(at,a,b)
            print("PASS all six fixed export dialogue windows and 336 video timestamps",flush=True)
        hashes=subprocess.check_output(["ffmpeg","-v","error","-i",str(file),"-map","0:v:0","-an","-f","framemd5","-"]).decode().splitlines()
        assert len({line.rsplit(",",1)[-1].strip() for line in hashes if not line.startswith("#")})>=6
        (out/"media-probe.json").write_text(json.dumps(metadata,indent=2))
        page.locator("#recordDialogue summary").click()
        page.locator("#recordLevelA").fill("75")
        expect(page.locator("#deliverFilm")).not_to_be_visible()
        expect(page.locator("#videoDownload")).not_to_be_visible()
        page.locator("#saveDialogue").click()
        expect(page.locator("#recordStatus")).to_contain_text("Dialog lagret lokalt")
        page.locator("#recordDialogue summary").click()
        page.locator("#seek").fill("0")
        page.locator("#play").click()
        expect(page.locator("#deliverFilm")).to_be_visible(timeout=60000)
        page.locator("#deliverFilm").click()
        expect(page.locator("#brief")).to_have_value("free-film")
        page.locator("#title").fill("Den siste nøkkelen")
        expect(page.locator("#deliver")).to_be_enabled()
        page.locator("#deliver").click()
        expect(page.locator("#filmTitle")).to_have_text("Den siste nøkkelen")
        expect(page.locator("#progress")).to_have_text("0 / 3")
        page.locator("#watch").click()
        page.wait_for_function("FilmWorkEditorInfo().directorReady",timeout=120000)
        assert page.evaluate("FilmWorkEditorInfo().duration")==14
        page.wait_for_function("FilmWorkRecordedInfo().A?.duration===14 && FilmWorkRecordedInfo().B?.duration===14",timeout=30000)
        page.locator("#recordDialogue summary").click()
        expect(page.locator("#recordStatus")).to_contain_text("Arkivert dialog gjenopprettet")
        assert page.evaluate("FilmWorkRecordedInfo().A.level")==.75
        expect(page.locator("#recordFileA")).to_be_disabled()
        expect(page.locator("#saveDialogue")).to_be_disabled()
        # Archived audio can be deleted without changing the active project audio.
        page.on("dialog",lambda d:d.accept())
        page.locator("#deleteDialogue").click()
        expect(page.locator("#recordStatus")).to_contain_text("Arbeidsprosjektets lyd er bevart")
        page.goto(base+"editing-room.html?room=cinema")
        page.wait_for_function("FilmWorkRecordedInfo().A?.duration===14 && FilmWorkRecordedInfo().B?.duration===14",timeout=120000)
        assert not errors,errors
        assert page.evaluate("JSON.parse(localStorage.getItem('filmwork-takes-v1'))[0].director.scene")==scene1
        assert page.evaluate("JSON.parse(localStorage.getItem('filmwork-takes-v1'))[1].director.scene")==scene2
        print("PASS AI-adjusted two-scene production, preserved takes, AI sound, protected timeline, audio/video and archive",file.name,file.stat().st_size,flush=True)
