import io, math, struct, wave
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
out=Path("lighting-game-browser-artifacts")/"recorded-dialogue"
out.mkdir(parents=True,exist_ok=True)
def tone(freq):
    b=io.BytesIO()
    with wave.open(b,"wb") as w:
        w.setnchannels(1);w.setsampwidth(2);w.setframerate(16000)
        w.writeframes(b"".join(struct.pack("<h",int(8000*math.sin(2*math.pi*freq*i/16000))) for i in range(16000)))
    return b.getvalue()
with sync_playwright() as p:
    with p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as browser:
        page=browser.new_page(accept_downloads=True,viewport={"width":1194,"height":834})
        page.goto("http://127.0.0.1:4173/HG_Film_Producer/editing-room.html?room=cinema")
        page.evaluate("localStorage.setItem('filmwork-editing-pilot-v1',JSON.stringify([{id:'x',source:'wide',start:0,end:3}]))")
        page.reload()
        page.locator("#recordDialogue summary").click()
        for role,freq in [("A",440),("B",660)]:
            page.locator("#recordFile"+role).set_input_files({"name":role+".wav","mimeType":"audio/wav","buffer":tone(freq)})
            page.wait_for_function("r=>FilmWorkRecordedInfo()[r]?.duration===1",arg=role)
        page.locator("#recordOffsetB").fill("1.5")
        page.locator("#recordLevelB").click()
        assert page.evaluate("FilmWorkRecordedInfo().B.offset")==1.5
        lip=page.evaluate("FilmWorkLipInfo(0.5)")
        assert lip["visemes"]["A"]["source"]=="recorded-spectral-proxy" and lip["visemes"]["A"]["jaw"]>0
        assert lip["visemes"]["B"]["weights"]==[0,0,0],lip
        assert page.evaluate("FilmWorkLipInfo(2).visemes.B.jaw")>0
        page.locator("#alignmentTextA").fill("Mamma")
        page.locator("#estimatePhonesA").click()
        page.wait_for_function("FilmWorkRecordedInfo().A.phoneMethod===\"script-estimate-v1\"")
        assert page.evaluate("FilmWorkLipInfo(0.5).visemes.A.source")=="estimated-script-alignment"
        import json
        cues={"version":1,"unit":"seconds","cues":[{"start":0.1,"end":0.4,"phoneme":"m"},{"start":0.4,"end":0.8,"phoneme":"a"}]}
        page.locator("#phoneFileA").set_input_files({"name":"A.json","mimeType":"application/json","buffer":json.dumps(cues).encode()})
        page.wait_for_function("FilmWorkRecordedInfo().A.phoneCues===2")
        expect(page.locator("#estimatePhonesA")).to_be_disabled()
        assert page.evaluate("FilmWorkLipInfo(0.25).visemes.A.id")=="closed"
        assert page.evaluate("FilmWorkLipInfo(0.6).visemes.A.id")=="open"
        expect(page.locator("#cinemaDialogue")).to_be_disabled()
        result=page.evaluate("""async()=>{const m=await import('./filmwork-director-recorded-dialogue.mjs');const ctx=new OfflineAudioContext(1,48000,16000);const b=ctx.createBuffer(1,16000,16000);b.getChannelData(0).fill(.5);m.createRecordedDialogue(ctx).start([{buffer:b,offset:1.5,level:.6}],0,3,.5);const out=await ctx.startRendering(),v=out.getChannelData(0);return [v[1000],v[26000],v[45000]];}""")
        assert abs(result[0])<.001 and .14<result[1]<.16 and abs(result[2])<.001,result
        page.locator("#saveDialogue").click()
        expect(page.locator("#recordStatus")).to_contain_text("Dialog lagret lokalt")
        page.reload()
        page.wait_for_function("FilmWorkRecordedInfo().A?.duration===1 && FilmWorkRecordedInfo().B?.offset===1.5")
        page.locator("#recordDialogue summary").click()
        expect(page.locator("#recordNameA")).to_contain_text("A.wav")
        assert page.evaluate("FilmWorkRecordedInfo().A.phoneCues")==2
        assert page.evaluate("FilmWorkLipInfo(0.6).visemes.A.source")=="imported-phoneme-timing"
        page.locator("#recordDialogue summary").click()
        page.locator("#exportFilm").click()
        try:
            expect(page.locator("#videoDownload")).to_be_visible(timeout=30000)
        except AssertionError:
            print("EXPORT STATUS:",page.locator("#exportStatus").inner_text(),flush=True)
            raise
        expect(page.locator("#exportStatus")).to_contain_text("importert dialog inkludert")
        with page.expect_download() as dl:
            page.locator("#videoDownload").click()
        file=out/dl.value.suggested_filename
        dl.value.save_as(file)
        assert file.stat().st_size>1000
        page.locator("#recordDialogue summary").click()
        page.on("dialog",lambda d:d.accept())
        page.locator("#deleteDialogue").click()
        expect(page.locator("#recordStatus")).to_contain_text("Lagret dialog slettet")
        page.reload()
        page.wait_for_function("document.getElementById('saveDialogue').disabled===false")
        assert page.evaluate("FilmWorkRecordedInfo().A")==None
        print("PASS local dialogue persistence, deletion and video export",flush=True)
