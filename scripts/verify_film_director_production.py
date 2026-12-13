from playwright.sync_api import sync_playwright, expect
with sync_playwright() as p:
    with p.chromium.launch() as browser:
        page=browser.new_page(viewport={"width":1194,"height":834})
        base="http://127.0.0.1:4173/HG_Film_Producer/"
        page.goto(base+"production-studio.html")
        expect(page.locator("#next")).to_have_text("Start regien →")
        page.evaluate("""()=>{const scene={version:1,title:"Prøvefilm",A:{},B:{},environment:0,props:[],lines:[{role:"A",text:"Hei",duration:4}]};localStorage.setItem("filmwork-director-v1",JSON.stringify(scene));FilmWorkTakes.saveDirector(localStorage,"take-production",{version:1,duration:4,scene});}""")
        page.reload()
        expect(page.locator("#projectTitle")).to_have_text("Prøvefilm")
        expect(page.locator("#next")).to_have_text("Fortsett til klipperommet →")
        page.locator("#next").click()
        expect(page.locator("#takeSource")).to_be_visible()
        print("PASS production studio progress and real editor navigation",flush=True)
