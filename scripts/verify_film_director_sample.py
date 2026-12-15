from pathlib import Path
import io, wave, math, struct, json, subprocess, shutil, os, time
from playwright.sync_api import sync_playwright, expect
fixed=os.environ.get("FILMWORK_FIXED_SAMPLE")=="1"
spoken=os.environ.get("FILMWORK_SPOKEN_SAMPLE")=="1"
hd=os.environ.get("FILMWORK_SAMPLE_HD")=="1"
neural=os.environ.get("FILMWORK_SPEECH_ENGINE")=="piper"
aligned=os.environ.get("FILMWORK_PIPER_ALIGNMENT")=="1"
assert not neural or spoken, "Neural speech requires spoken sample"
assert not hd or (fixed and spoken), "HD sample requires fixed spoken export"
quality="hd" if hd else "preview"
expected_size=(1280,720) if hd else (480,270)
if spoken:
    from filmwork_sample_speech import make_speech, verify_speech_mix
    speech_tracks,speech_report=make_speech()
    if os.environ.get("FILMWORK_REQUIRE_DISTINCT_VOICES")=="1":
        identities={role:{(line["voice"]["modelSha256"],line["voice"]["speakerId"]) for line in speech_report if line["role"]==role} for role in ("A","B")}
        assert all(len(ids)==1 for ids in identities.values()),identities
        assert identities["A"].isdisjoint(identities["B"]),identities
        assert all(line["voice"]["distinctIdentity"] and line["voice"]["fitTempo"]==1 and line["voice"]["alignment"]["speechCoverage"]>=.95 for line in speech_report)
        print("PASS separate stable actor voice identities and native timing for all six lines",flush=True)
out=Path("lighting-game-browser-artifacts")/("neural-hd-sample-film" if neural and hd else "neural-sample-film" if neural else "spoken-hd-sample-film" if hd else "spoken-sample-film" if spoken else "fixed-sample-film" if fixed else "sample-film")
out.mkdir(parents=True,exist_ok=True)
if spoken:
    for role,data in speech_tracks.items(): (out/f"dialogue-{role}.wav").write_bytes(data)
    (out/"speech-manifest.json").write_text(json.dumps(speech_report,ensure_ascii=False,indent=2))
    if aligned:
        for role in ["A","B"]:
            cues=[cue for line in speech_report if line["role"]==role for cue in line["phoneCues"]]
            assert len(cues)>=6
            (out/f"phonemes-{role}.json").write_text(json.dumps({"version":1,"unit":"seconds","method":"piper-synthesis-alignment-v1","cues":cues},ensure_ascii=False))
base="http://127.0.0.1:4173/HG_Film_Producer/"
# Synthetic dialogue test signal, NOT spoken words.
def role_audio(role):
    if spoken: return speech_tracks[role]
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
        def verify_reactions(scene, samples):
            for second in samples:
                page.locator("#seek").fill(str(second))
                info=page.evaluate("FilmWorkDirectorInfo()")
                assert info["ready"] and info["render"],info
                frame,render=info["frame"],info["render"]
                for role,actor in [("A",render),("B",render["partner"])]:
                    if actor["model"] not in ("actor-02","actor-03"):
                        continue
                    expected=frame["expressions"][role]
                    timing=expected["muscleTiming"]
                    assert timing["method"]=="channel-timing-v1" and len(timing["rawWeights"])==4,timing
                    assert all(0<=v<=1 for v in timing["rawWeights"]),timing
                    assert all(abs(a-b)<1e-9 for a,b in zip(timing["delays"],[.0568,.0304,-.0432,.012],strict=True)),timing
                    actual=actor["expression"]
                    assert actual["id"]==expected["activity"],(scene,second,role,actual,expected)
                    assert all(abs(a-b)<1e-6 for a,b in zip(actual["weights"],expected["weights"],strict=True)),(scene,second,role,actual,expected)
                    art=actual["articulation"]
                    assert art["method"]=="bilateral-corner-morph-v1" and len(art["weights"])==2,art
                    rounding,spreading,pressing=actor["viseme"]["weights"]
                    cap=1-.72*max(rounding,pressing)
                    assert all(0<=w<=expected["weights"][k]*cap+1e-6 for k,w in enumerate(art["weights"])),(scene,second,role,art)
                    release=actual["speechCorrection"]
                    assert release["method"]=="local-expression-release-v1"
                    for k,w in enumerate(release["weights"]):
                        assert abs(w-expected["weights"][k]*.78*max(rounding,pressing))<1e-6,(scene,second,role,release)
                    cheek=actual["smileCheek"]
                    smile,drop=expected["weights"][:2]
                    target=smile*(1-.65*drop)
                    assert cheek["method"]=="orbital-cheek-lift-v1"
                    assert target*.88-1e-6<=cheek["weight"]<=target+1e-6,(scene,second,role,cheek)
                    eyelid=actor["blink"]
                    aperture=eyelid["emotion"]
                    assert aperture["method"]=="expression-aperture-v1"
                    assert 0<=aperture["narrow"]<=.30 and 0<=aperture["wide"]<=.23
                    assert eyelid["weight"]+aperture["narrow"]<=1+1e-6
                    if eyelid["weight"]>=1-1e-6:
                        assert aperture["narrow"]<=1e-6 and aperture["wide"]<=1e-6
                    shared=expected["embodiment"]
                    assert set(shared)=={"openness","tension","concern","engagement"} and all(0<=v<=1 for v in shared.values()),shared
                    body=actor["gesture"]["emotionBody"]
                    assert all(len(v)==3 and all(math.isfinite(x) and abs(x)<=.024001 for x in v) for v in body.values()),body
                    movement=frame["movement"][role]
                    if movement.get("motion") not in ("walk","run","wave") and shared["engagement"]*(shared["openness"]+shared["tension"]+shared["concern"])>1e-8:
                        assert "head" in body and "spine_02" in body,(scene,second,role,body)
                page.screenshot(path=str(out/f"scene-{scene}-reaction-{second}.png"))
            page.locator("#seek").fill(str(samples[0]))
            first=page.evaluate("FilmWorkDirectorInfo().render")
            page.locator("#seek").fill(str(samples[-1]))
            page.locator("#seek").fill(str(samples[0]))
            repeat=page.evaluate("FilmWorkDirectorInfo().render")
            for role in ["A","B"]:
                a=first if role=="A" else first["partner"]
                b=repeat if role=="A" else repeat["partner"]
                assert a["expression"]==b["expression"],(scene,role)
                assert a["blink"]==b["blink"] and a["eyes"]==b["eyes"],(scene,role)
                if a["model"] in ("actor-02","actor-03"):
                    assert a["gesture"]["emotionBody"]==b["gesture"]["emotionBody"],(scene,role)
        page.goto(base+"production-studio.html")
        page.get_by_role("link",name="Kontinuitetsfilm · scene 1" if spoken else "Scene 1 · Leiligheten").click()
        wait_for_capture(1)
        assert page.evaluate("FilmWorkDirectorInfo().duration")==7
        assert page.evaluate("localStorage.getItem('filmwork-director-v1')")==None
        verify_reactions(1,[1,3.2,6])
        if spoken:
            def appearance(render):
                result={}
                for r,a in (("A",render),("B",render["partner"])):
                    entry={k:a[k] for k in ("model","costume","hair","beard","top","trousers","shoes")}
                    entry["top"]=dict(entry["top"])
                    # Pose-dependent seam diagnostics are not wardrobe identity.
                    fit=entry["top"].pop("collarFit")
                    assert fit["method"]=="pose-space-seam-alignment-v1" and fit["samples"]>=184,fit
                    assert fit["singular"]==0 and fit["limited"]==0 and fit["maxAfter"]<0.00001,fit
                    result[r]=entry
                return result
            first_appearance=appearance(page.evaluate("FilmWorkDirectorInfo().render"))
            assert first_appearance["A"]["model"]=="actor-03" and first_appearance["B"]["model"]=="actor-02"
            assert first_appearance["A"]["top"]["style"]=="jacket" and first_appearance["B"]["top"]["style"]=="sweater"
        page.locator("#seek").fill("3.2")
        assert page.evaluate("FilmWorkDirectorInfo().render.cinematicLook.look")=="warm"
        page.screenshot(path=str(out/"scene-1.png"))
        page.locator("#capture").click()
        expect(page.locator("#toEditor")).to_be_visible()
        first=page.evaluate("JSON.parse(localStorage.getItem('filmwork-takes-v1'))[0].id")
        page.goto(base+"director-studio.html?sample=2"+("&variant=continuous" if spoken else ""))
        wait_for_capture(2)
        verify_reactions(2,[1,3,5.5])
        if spoken:
            second_appearance=appearance(page.evaluate("FilmWorkDirectorInfo().render"))
            assert first_appearance==second_appearance,(first_appearance,second_appearance)
            (out/"cast-continuity.json").write_text(json.dumps(first_appearance,indent=2))
            print("PASS identical actor appearance and costume across both scenes",flush=True)
        page.locator("#seek").fill("3")
        assert page.evaluate("FilmWorkDirectorInfo().render.model")=="actor-03"
        assert page.evaluate("FilmWorkDirectorInfo().render.mouthRig")=="transferred"
        assert page.evaluate("FilmWorkDirectorInfo().render.cinematicLook.look")=="cool"
        assert page.evaluate("FilmWorkDirectorInfo().render.facialLighting.camera")>=1
        night=page.locator("#preview").evaluate("""c=>{const probe=document.createElement("canvas");probe.width=c.width;probe.height=c.height;const ctx=probe.getContext("2d");ctx.drawImage(c,0,0);const a=ctx.getImageData(0,0,c.width,c.height).data;let sum=0,dark=0;for(let i=0;i<a.length;i+=4){const v=(a[i]+a[i+1]+a[i+2])/3;sum+=v;if(v<12)dark++;}return {mean:sum/(a.length/4),dark:dark/(a.length/4)};}""")
        assert night["mean"]>9 and night["dark"]<.88,night
        (out/"night-luminance.json").write_text(json.dumps(night,indent=2))
        page.screenshot(path=str(out/"scene-2.png"))
        page.locator("#capture").click()
        second=page.evaluate("JSON.parse(localStorage.getItem('filmwork-takes-v1'))[1].id")
        page.locator("#toEditor").click()
        for _ in range(3): page.locator("#remove").click()
        for take in [first,second]:
            page.locator("#takeSource").select_option(take)
            page.locator("#addTake").click()
        page.wait_for_function("FilmWorkEditorInfo().directorReady",timeout=120000)
        assert page.evaluate("FilmWorkEditorInfo().duration")==14
        page.locator("#seek").fill("9.3")
        assert page.evaluate("FilmWorkEditorInfo().directorLast.model")=="actor-03"
        replay=page.evaluate("FilmWorkEditorInfo().directorLast")
        assert replay["expression"]["id"]=="speaking" and replay["partner"]["expression"]["id"]=="listening",replay
        page.screenshot(path=str(out/"edit.png"))
        page.goto(base+"editing-room.html?room=sound")
        page.wait_for_function("FilmWorkEditorInfo().directorReady",timeout=120000)
        page.locator("#master").fill("70")
        page.locator("#roomLevel").fill("25")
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
        if spoken:
            lip_checks=[]
            for line in speech_report:
                samples=page.evaluate("""line=>Array.from({length:12},(_,i)=>FilmWorkLipInfo(line.speechStart+(line.speechEnd-line.speechStart)*(i+.5)/12))""",line)
                assert max(x[line["role"]] for x in samples)>.2,line
                other="B" if line["role"]=="A" else "A"
                assert max(x[other] for x in samples)<.04,line
                peak=max(range(len(samples)),key=lambda i:samples[i][line["role"]])
                at=round(round((line["speechStart"]+(line["speechEnd"]-line["speechStart"])*(peak+.5)/12)/.05)*.05,2)
                page.locator("#seek").fill(format(at, ".2f").rstrip("0").rstrip("."))
                assert abs(float(page.locator("#seek").input_value())-at)<1e-7, at
                actual=page.evaluate("FilmWorkEditorInfo().directorLast")
                for role,actor in [("A",actual),("B",actual["partner"])]:
                    assert actor["viseme"]["source"]=="recorded-spectral-proxy",(at,role,actor["viseme"])
                    assert all(0<=w<=1 for w in actor["viseme"]["weights"]),(at,role)
                    if role!=line["role"]: assert max(actor["viseme"]["weights"])<.05,(at,role,actor["viseme"])
                assert actual["mouthInput"][line["role"]]>0,(at,line,actual["mouthInput"])
                lip_checks.append({"time":at,"role":line["role"],"mouthInput":actual["mouthInput"],"A":actual["viseme"],"B":actual["partner"]["viseme"]})
                page.screenshot(path=str(out/f"spoken-lip-{len(lip_checks)}.png"))
            (out/"spoken-lip-verification.json").write_text(json.dumps(lip_checks,indent=2))
            print("PASS six rendered speech poses, independent lips and continuous cast",flush=True)
        else: assert page.evaluate("FilmWorkEditorInfo().directorLast.mouthInput.A")>0
        if aligned:
            page.locator("#recordDialogue summary").click()
            for role in ["A","B"]:
                page.locator("#phoneFile"+role).set_input_files(str(out/f"phonemes-{role}.json"))
                page.wait_for_function("r=>FilmWorkRecordedInfo()[r]?.phoneMethod==='piper-synthesis-alignment-v1'",arg=role)
            page.locator("#saveDialogue").click()
            expect(page.locator("#recordStatus")).to_contain_text("Dialog lagret lokalt")
            page.reload()
            page.wait_for_function("FilmWorkEditorInfo().directorReady && FilmWorkRecordedInfo().A?.phoneMethod==='piper-synthesis-alignment-v1' && FilmWorkRecordedInfo().B?.phoneMethod==='piper-synthesis-alignment-v1'",timeout=120000)
            native_checks=[]
            support_peaks=0
            for line in speech_report:
                role=line["role"];other="B" if role=="A" else "A"
                candidates=[i/20 for i in range(math.ceil(line["speechStart"]*20),math.floor(line["speechEnd"]*20)+1)]
                poses=page.evaluate("times=>times.map(t=>FilmWorkLipInfo(t))",candidates)
                peak=max(range(len(poses)),key=lambda i:poses[i][role])
                at=candidates[peak]
                assert poses[peak][role]>.1 and poses[peak][other]==0,(line,poses[peak])
                page.locator("#seek").fill(format(at, ".2f").rstrip("0").rstrip("."))
                assert abs(float(page.locator("#seek").input_value())-at)<1e-7, at
                actual=page.evaluate("FilmWorkEditorInfo().directorLast")
                for actor in [actual,actual["partner"]]: assert actor["viseme"]["source"]=="piper-synthesis-alignment",actor["viseme"]
                active=actual if role=="A" else actual["partner"]
                listener=actual["partner"] if role=="A" else actual
                support=active["viseme"]["support"]
                assert support["method"]=="continuous-signed-area-support-v1" and sum(support["weights"])>0 and support["scale"]>.99,support
                assert listener["viseme"]["support"]["weights"]==[0,0,0],listener["viseme"]
                support_peaks+=1
                native_checks.append({"time":at,"role":role,"mouthInput":actual["mouthInput"],"support":support})
                page.screenshot(path=str(out/f"native-phone-{len(native_checks)}.png"))
            (out/"native-phone-verification.json").write_text(json.dumps(native_checks,indent=2))
            assert support_peaks==6
            print("PASS six native synthesis phoneme poses and independent jaw/cheek support",flush=True)
            # The peak-jaw checks above deliberately select open phonemes.
            # Also inspect actual Piper bilabial cue midpoints, even when
            # shorter than the interactive seek slider's 50 ms step.
            contact_checks=[]
            closed_cues=[(line["role"],cue) for line in speech_report for cue in line["phoneCues"]
                         if cue["phoneme"].translate(str.maketrans("","","ːˑˈˌ")) in ("m","b","p")]
            assert closed_cues,"The native sample must exercise at least one bilabial phone"
            seek=page.locator("#seek")
            previous_step=seek.get_attribute("step")
            def exact_seek(at):
                # Use the browser's numeric range setter, not Playwright fill.
                seek.evaluate("(el,t)=>{el.step='any';el.valueAsNumber=t;el.dispatchEvent(new Event('input',{bubbles:true}));}",at)
                assert abs(float(seek.input_value())-at)<1e-7,at
            try:
                seek.evaluate("(el)=>el.step='any'")
                for role,cue in closed_cues:
                    at=(cue["start"]+cue["end"])/2
                    exact_seek(at)
                    assert abs(float(seek.input_value())-at)<1e-7,(role,cue)
                    expected=page.evaluate("t=>FilmWorkLipInfo(t)",at)
                    actual=page.evaluate("FilmWorkEditorInfo().directorLast")
                    actor=actual if role=="A" else actual["partner"]
                    other=actual["partner"] if role=="A" else actual
                    v=actor["viseme"]
                    q=v["contact"]
                    assert expected["visemes"][role]["id"]==v["id"]=="closed",(role,cue,expected,v)
                    assert v["source"]=="piper-synthesis-alignment" and q["method"]=="pose-guarded-contact-v1",v
                    assert q["surfaceMethod"]=="projected-lip-surface-v1",q
                    assert v["support"]["weights"]==[0,0,0],v
                    assert abs(v["weights"][2]-.8)<1e-6 and q["requested"]>.999, v
                    assert sum(q["weights"])>0 and q["after"]["maxDistance"]<q["before"]["maxDistance"],q
                    assert q["after"]["meanDistance"]<q["before"]["meanDistance"],q
                    assert other["viseme"]["contact"]["weights"]==[0,0],other["viseme"]
                    contact_checks.append({"role":role,"cue":cue,"time":at,"actor":actor["model"],"contact":q})
                    page.screenshot(path=str(out/f"native-contact-{len(contact_checks)}.png"))
            finally:
                seek.evaluate("(el,step)=>el.step=step",previous_step)
            (out/"native-contact-verification.json").write_text(json.dumps(contact_checks,ensure_ascii=False,indent=2))
            print("PASS actual Piper bilabial contact poses",len(contact_checks),"independent listener",flush=True)

            # RC25.4: exercise both actors with native M/B/P-rich speech without
            # changing the original film. Restore the saved original soundtrack
            # by reloading before the HD export. Never save the alternate tracks.
            from filmwork_sample_speech import CONTACT_LINES
            stress_tracks,stress_report=make_speech(CONTACT_LINES)
            stress_out=out/"native-contact-stress"
            stress_out.mkdir(exist_ok=True)
            (stress_out/"speech-manifest.json").write_text(json.dumps(stress_report,ensure_ascii=False,indent=2))
            for line in stress_report:
                assert line["voice"]["fitTempo"]==1 and line["voice"]["alignment"]["speechCoverage"]>=.95,line
            stress_cues=[(line["role"],cue) for line in stress_report for cue in line["phoneCues"]
                         if cue["phoneme"].translate(str.maketrans("","","ːˑˈˌ")) in ("m","b","p")]
            coverage={role:{phone:sum(r==role and c["phoneme"].translate(str.maketrans("","","ːˑˈˌ"))==phone
                           for r,c in stress_cues) for phone in ("m","b","p")} for role in ("A","B")}
            assert all(n>=1 for counts in coverage.values() for n in counts.values()),coverage
            original=page.evaluate("FilmWorkRecordedInfo()")
            if not page.locator("#recordDialogue").evaluate("(el)=>el.open"):
                page.locator("#recordDialogue summary").click()
            try:
                for role in ("A","B"):
                    audio_name=f"stress-{role}.wav"
                    cues=[cue for line in stress_report if line["role"]==role for cue in line["phoneCues"]]
                    track={"version":1,"unit":"seconds","method":"piper-synthesis-alignment-v1","cues":cues}
                    (stress_out/audio_name).write_bytes(stress_tracks[role])
                    phone_path=stress_out/f"phonemes-{role}.json"
                    phone_path.write_text(json.dumps(track,ensure_ascii=False))
                    expect(page.locator("#recordFile"+role)).to_be_enabled()
                    page.locator("#recordFile"+role).set_input_files(str(stress_out/audio_name))
                    page.wait_for_function("a=>{const r=FilmWorkRecordedInfo()[a.role];return r?.name===a.name && r.duration===14 && !r.phoneMethod}",arg={"role":role,"name":audio_name},timeout=30000)
                    expect(page.locator("#phoneFile"+role)).to_be_enabled()
                    page.locator("#phoneFile"+role).set_input_files(str(phone_path))
                    page.wait_for_function("r=>FilmWorkRecordedInfo()[r]?.phoneMethod==='piper-synthesis-alignment-v1'",arg=role,timeout=30000)
                    expect(page.locator("#recordFile"+role)).to_be_enabled()
                page.locator("#recordDialogue summary").click()
                seek=page.locator("#seek")
                seek.evaluate("(el)=>el.step='any'")
                # Render actual native cue midpoints and audit the real fixed
                # exporter grid, separately from arbitrary exact-time seeks.
                grid=page.evaluate("()=>Array.from({length:336},(_,i)=>FilmWorkLipInfo(i/24))")
                fixed_grid=page.evaluate("()=>Array.from({length:336},(_,i)=>FilmWorkLipInfo(i/24,24))")
                rows=[];adjustments=[]
                for i,(before,after) in enumerate(zip(grid,fixed_grid,strict=True)):
                    for r in ("A","B"):
                        a=before["visemes"][r];b=after["visemes"][r]
                        if "frameContact" not in b:
                            assert a==b,(i,r,a,b)
                        else:
                            q=b["frameContact"]
                            assert b["id"]=="closed" and b["weights"][2]==.8 and abs(q["offset"])<=1/48+1e-9,q
                            assert a["id"]!="closed" or a["weights"][2]<.72,a
                            adjustments.append({"frame":i,"role":r,**q})
                for role,cue in stress_cues:
                    phone=cue["phoneme"].translate(str.maketrans("","","ːˑˈˌ"))
                    at=(cue["start"]+cue["end"])/2
                    exact_seek(at)
                    assert abs(float(seek.input_value())-at)<1e-7
                    actual=page.evaluate("FilmWorkEditorInfo().directorLast")
                    active=actual if role=="A" else actual["partner"]
                    listener=actual["partner"] if role=="A" else actual
                    v=active["viseme"];q=v["contact"]
                    assert active["model"]==("actor-03" if role=="A" else "actor-02"),active["model"]
                    assert v["id"]=="closed" and v["source"]=="piper-synthesis-alignment",v
                    assert q["surfaceMethod"]=="projected-lip-surface-v1" and q["requested"]>.999,q
                    assert sum(q["weights"])>0 and q["after"]["maxDistance"]<q["before"]["maxDistance"],q
                    assert q["after"]["meanDistance"]<q["before"]["meanDistance"],q
                    assert v["support"]["weights"]==[0,0,0],v
                    assert listener["viseme"]["contact"]["weights"]==[0,0] and listener["viseme"]["support"]["weights"]==[0,0,0],listener["viseme"]
                    frames=[i for i in range(336) if cue["start"]<=i/24<cue["end"]]
                    strong=[i for i in frames if grid[i]["visemes"][role]["id"]=="closed" and grid[i]["visemes"][role]["weights"][2]>=.72]
                    def matches_cue(i):
                        fv=fixed_grid[i]["visemes"][role]
                        if fv["id"]!="closed" or fv["weights"][2]<.72: return False
                        detail=fv.get("frameContact")
                        if detail:
                            return abs(detail["start"]-cue["start"])<1e-9 and abs(detail["end"]-cue["end"])<1e-9
                        return cue["start"]<=i/24<cue["end"]
                    corrected=[i for i in range(336) if matches_cue(i)]
                    assert not strong or corrected,(role,cue,strong,corrected)
                    frame_check=None
                    if corrected:
                        i=max(corrected,key=lambda i:fixed_grid[i]["visemes"][role]["weights"][2])
                        rendered=page.evaluate("t=>FilmWorkPreviewFrame(t,24)",i/24)
                        fv=(rendered if role=="A" else rendered["partner"])["viseme"]
                        assert fv["id"]=="closed" and sum(fv["contact"]["weights"])>0,fv
                        assert fv["contact"]["after"]["maxDistance"]<fv["contact"]["before"]["maxDistance"],fv
                        assert fv.get("frameContact")==fixed_grid[i]["visemes"][role].get("frameContact"),fv
                        other=(rendered["partner"] if role=="A" else rendered)["viseme"]
                        assert other["contact"]["weights"]==[0,0],other
                        frame_check={"frame":i,"time":i/24,"contact":fv["contact"],"frameContact":fv.get("frameContact")}
                        page.screenshot(path=str(stress_out/f"{role}-{phone}-{len(rows)+1:03d}-frame.png"))
                    exact_seek(at)
                    repeat=page.evaluate("FilmWorkEditorInfo().directorLast")
                    rv=(repeat if role=="A" else repeat["partner"])["viseme"]
                    assert rv==v,(role,cue,"non-deterministic contact after seek")
                    page.screenshot(path=str(stress_out/f"{role}-{phone}-{len(rows)+1:03d}-midpoint.png"))
                    rows.append({"role":role,"phone":phone,"cue":cue,"durationMs":(cue["end"]-cue["start"])*1000,
                                 "actor":active["model"],"midpoint":at,"contact":q,"framesInCue":frames,
                                 "strongFrameIndices":strong,"correctedFrameIndices":corrected,"verifiedFrame":frame_check})
                per_role={role:{"cues":sum(x["role"]==role for x in rows),
                                "cuesWithFrame":sum(x["role"]==role and bool(x["framesInCue"]) for x in rows),
                                "cuesWithStrongFrame":sum(x["role"]==role and bool(x["strongFrameIndices"]) for x in rows),
                                "cuesWithCorrectedFrame":sum(x["role"]==role and bool(x["correctedFrameIndices"]) for x in rows)}
                          for role in ("A","B")}
                assert all(x["cuesWithCorrectedFrame"]>=x["cuesWithStrongFrame"]>0 for x in per_role.values()),per_role
                (stress_out/"contact-frame-audit.json").write_text(json.dumps({"fps":24,"frames":336,
                    "coverage":coverage,"perRole":per_role,"adjustments":adjustments,"cues":rows},ensure_ascii=False,indent=2))
                print("PASS native M/B/P stress fixture",json.dumps({"coverage":coverage,"perRole":per_role}),flush=True)
            finally:
                # The original aligned film tracks were saved before this
                # test. Do not persist the alternative speech/captions mismatch.
                page.reload()
                page.wait_for_function("original=>FilmWorkEditorInfo().directorReady && ['A','B'].every(r=>{const a=FilmWorkRecordedInfo()[r],b=original[r];return a?.name===b.name&&a.phoneMethod===b.phoneMethod&&a.phoneCues===b.phoneCues&&a.duration===b.duration})",arg=original,timeout=120000)
                assert page.evaluate("FilmWorkRecordedInfo()")==original,"Authored soundtrack restoration failed"
            print("PASS original authored soundtrack restored before HD export",flush=True)
        with page.expect_download() as subtitles:
            page.locator("#exportSrt").click()
        subtitles.value.save_as(out/"den-siste-nokkelen.srt")
        captions=(out/"den-siste-nokkelen.srt").read_text(encoding="utf-8-sig")
        assert captions.count(" --> ")==6 and "00:00:11,500 --> 00:00:14,000" in captions
        page.locator("#seek").fill("0")
        page.locator("#play").click()
        expect(page.locator("#deliverFilm")).to_be_visible(timeout=60000)
        page.locator("#exportQuality").select_option(quality)
        if fixed:
            assert page.evaluate("async quality=> (await import('./filmwork-director-frame-export.mjs')).frameExportSupported(quality)",quality)
            page.locator("#exportMethod").select_option("frames")
        start=time.monotonic()
        page.locator("#exportFilm").click()
        try: expect(page.locator("#videoDownload")).to_be_visible(timeout=1200000 if fixed else 90000)
        except AssertionError:
            print("SAMPLE EXPORT STATUS:",page.locator("#exportStatus").inner_text(),flush=True)
            raise
        with page.expect_download() as dl: page.locator("#videoDownload").click()
        file=out/("den-siste-nokkelen"+("-hd" if hd else "")+Path(dl.value.suggested_filename).suffix)
        dl.value.save_as(file)
        assert file.stat().st_size>1000
        probe=shutil.which("ffprobe")
        assert probe,"ffprobe is required for independent media verification"
        metadata=json.loads(subprocess.check_output([probe,"-v","error","-show_streams","-show_format","-of","json",str(file)]))
        video=next(s for s in metadata["streams"] if s["codec_type"]=="video")
        audio=next(s for s in metadata["streams"] if s["codec_type"]=="audio")
        assert (video["width"],video["height"])==expected_size,video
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
            packets=json.loads(subprocess.check_output([probe,"-v","error","-select_streams","a:0","-show_packets","-show_entries","packet=pts_time,dts_time,duration_time","-of","json",str(file)]))["packets"]
            audio_pts=[float(p["pts_time"]) for p in packets]
            audio_dts=[float(p["dts_time"]) for p in packets]
            assert len(audio_pts)>=700 and len(audio_pts)<=702, len(audio_pts)
            assert all(math.isfinite(t) for t in audio_pts+audio_dts)
            assert all(b>a for a,b in zip(audio_pts,audio_pts[1:])), "Duplicate or reversed audio PTS"
            assert all(b>a for a,b in zip(audio_dts,audio_dts[1:])), "Duplicate or reversed audio DTS"
            assert all(abs(b-a-.020)<.002 for a,b in zip(audio_pts,audio_pts[1:])), "Unexpected Opus packet gap"
            (out/"audio-packet-timestamps.json").write_text(json.dumps({"packets":packets,"count":len(packets),"strictlyIncreasing":True},indent=2))
            print("PASS independent audio packet timeline",len(audio_pts),"packets",flush=True)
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
            if spoken:
                matches=verify_speech_mix(pcm,speech_tracks,speech_report)
                (out/"speech-verification.json").write_text(json.dumps(matches,ensure_ascii=False,indent=2))
                print("PASS six independently matched Norwegian synthesized speech windows and 336 video timestamps",expected_size,flush=True)
            else:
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
        print("PASS complete two-scene sample production, audio/video file, free-film archive",file.name,file.stat().st_size,flush=True)
