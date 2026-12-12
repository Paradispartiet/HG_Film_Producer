from pathlib import Path
import subprocess,json
from playwright.sync_api import sync_playwright,expect
out=Path("lighting-game-browser-artifacts")/"fixed-frame-export"
out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
    with p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as browser:
        page=browser.new_page(accept_downloads=True)
        page.goto("http://127.0.0.1:4173/HG_Film_Producer/editing-room.html?room=cinema")
        supported=page.evaluate("async()=> (await import('./filmwork-director-frame-export.mjs')).frameExportSupported()")
        assert supported,"Chromium CI must support VP8/Opus WebCodecs"
        # A short real scene exercises the complete encoding path without timing out on software GL.
        page.evaluate("""localStorage.setItem("filmwork-editing-pilot-v1",JSON.stringify([{id:"fixed",source:"wide",start:0,end:2}]))""")
        page.reload()
        page.locator("#exportMethod").select_option("frames")
        duration=page.evaluate("FilmWorkEditorInfo().duration")
        assert duration==2
        page.locator("#exportFilm").click()
        try: expect(page.locator("#videoDownload")).to_be_visible(timeout=240000)
        except AssertionError:
            print("FIXED EXPORT STATUS:",page.locator("#exportStatus").inner_text(),flush=True)
            raise
        with page.expect_download() as d: page.locator("#videoDownload").click()
        file=out/"fixed.webm";d.value.save_as(file)
        meta=json.loads(subprocess.check_output(["ffprobe","-v","error","-count_frames","-show_streams","-show_format","-of","json",str(file)]))
        v=next(s for s in meta["streams"] if s["codec_type"]=="video")
        a=next(s for s in meta["streams"] if s["codec_type"]=="audio")
        assert int(v["nb_read_frames"])==round(duration*24),v
        assert v["width"]==480 and v["height"]==270
        assert a["codec_name"]=="opus"
        assert abs(float(meta["format"]["duration"])-duration)<.05
        pcm=subprocess.check_output(["ffmpeg","-v","error","-i",str(file),"-map","0:a:0","-ac","1","-ar","48000","-f","s16le","-"])
        assert abs(len(pcm)/96000-duration)<.1
        (out/"probe.json").write_text(json.dumps(meta,indent=2))
        print("PASS fixed-frame export",v["nb_read_frames"],"frames at 24fps",duration,"seconds",flush=True)
