from pathlib import Path
from playwright.sync_api import sync_playwright, expect
out=Path("lighting-game-browser-artifacts")/"export"
out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
    with p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as browser:
        page=browser.new_page(accept_downloads=True,viewport={"width":1194,"height":834})
        page.goto("http://127.0.0.1:4173/HG_Film_Producer/editing-room.html?room=cinema")
        page.evaluate("localStorage.setItem('filmwork-editing-pilot-v1',JSON.stringify([{id:'x',source:'wide',start:0,end:2}]))")
        page.reload()
        page.locator("#exportFilm").click()
        try:
            expect(page.locator("#videoDownload")).to_be_visible(timeout=30000)
        except AssertionError:
            print("EXPORT STATUS:",page.locator("#exportStatus").inner_text(),flush=True)
            raise
        with page.expect_download() as dl:
            page.locator("#videoDownload").click()
        file=out/dl.value.suggested_filename
        dl.value.save_as(file)
        assert file.stat().st_size>1000
        result=page.evaluate("""async()=>{const v=document.createElement('video');v.src=document.getElementById('videoDownload').href;await new Promise((r,j)=>{v.onloadedmetadata=r;v.onerror=j;});return {width:v.videoWidth,height:v.videoHeight};}""")
        assert result=={"width":480,"height":270},result
        assert file.stat().st_size>1000
        print("PASS actual downloadable video",file.name,file.stat().st_size,flush=True)
        previous_url=page.locator("#videoDownload").get_attribute("href")
        expect(page.locator("#exportFilm")).to_be_enabled(timeout=30000)
        page.locator("#exportQuality").select_option("hd")
        page.locator("#exportFilm").click()
        try:
            # Software-rendered HD can finish just after the old 60s deadline.
            page.wait_for_function("""previous=>{
                const link=document.getElementById('videoDownload');
                return !link.hidden && link.href.startsWith('blob:') &&
                    link.href!==previous && document.getElementById('exportStatus').textContent.startsWith('Film klar');
            }""",arg=previous_url,timeout=120000)
            expect(page.locator("#videoDownload")).to_be_visible(timeout=10000)
            expect(page.locator("#exportFilm")).to_be_enabled(timeout=30000)
        except Exception:
            print("HD EXPORT STATUS:",page.locator("#exportStatus").inner_text(),flush=True)
            raise
        with page.expect_download() as hd_dl:
            page.locator("#videoDownload").click()
        hd_file=out/("hd-"+hd_dl.value.suggested_filename)
        hd_dl.value.save_as(hd_file)
        assert hd_file.stat().st_size>1000
        result=page.evaluate("""async()=>{const v=document.createElement('video');v.src=document.getElementById('videoDownload').href;await new Promise((r,j)=>{v.onloadedmetadata=r;v.onerror=j;});return {width:v.videoWidth,height:v.videoHeight};}""")
        assert result=={"width":1280,"height":720},result
        print("PASS native HD export metadata",flush=True)
