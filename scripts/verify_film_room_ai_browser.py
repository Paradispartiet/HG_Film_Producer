from playwright.sync_api import sync_playwright, expect
from pathlib import Path
url="http://127.0.0.1:4173/HG_Film_Producer/editing-room.html"
out=Path("lighting-game-browser-artifacts")/"room-ai"
out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
    for engine in (p.chromium,p.webkit):
        with engine.launch(args=["--disable-webgl"] if engine.name=="chromium" else []) as browser:
            page=browser.new_page(viewport={"width":1194,"height":834},has_touch=True)
            errors=[]
            page.on("pageerror",lambda e:errors.append(str(e)))
            page.goto(url+"?room=sound")
            page.get_by_role("button",name="FilmMaker AI",exact=True).click()
            dialog=page.get_by_role("dialog")
            prompt=dialog.get_by_label("Instruksjon")
            preview=dialog.get_by_role("button",name="Foreslå endring",exact=True)
            apply=dialog.get_by_role("button",name="Gjennomfør",exact=True)
            undo=dialog.get_by_role("button",name="Angre AI-endring",exact=True)
            prompt.fill("Sett romlyden til 25 prosent")
            preview.click()
            expect(apply).to_be_enabled()
            expect(page.locator("#roomValue")).to_have_text("55 %")
            apply.click()
            expect(undo).to_be_enabled()
            expect(page.locator("#roomValue")).to_have_text("25 %")
            undo.click()
            expect(page.locator("#roomValue")).to_have_text("55 %")
            prompt.fill("Demp helt lydeffekten")
            preview.click()
            expect(apply).to_be_enabled()
            apply.click()
            expect(page.locator("#effectMute")).to_have_attribute("aria-pressed","true")
            dialog.get_by_role("button",name="Lukk",exact=True).click()
            page.reload()
            expect(page.locator("#effectMute")).to_have_attribute("aria-pressed","true")
            page.goto(url)
            page.get_by_role("button",name="FilmMaker AI",exact=True).click()
            prompt.fill("Gjør klippet kortere")
            preview.click()
            expect(apply).to_be_enabled(timeout=15000)
            expect(page.locator("#time")).to_have_text("0,0 / 8,0 s")
            apply.click()
            expect(page.locator("#time")).to_have_text("0,0 / 7,5 s")
            expect(undo).to_be_enabled()
            undo.click()
            expect(page.locator("#time")).to_have_text("0,0 / 8,0 s")
            prompt.fill("Gjør klippet kortere")
            preview.click()
            expect(apply).to_be_enabled()
            # Create a real saved dialog entry after preview: apply must reject it.
            if engine.name == "chromium":
                page.evaluate("""async()=>{const lib=await import('./filmwork-director-dialogue-library.mjs');const db=await lib.openDialogueLibrary();try{await db.save(lib.dialogueKey(FilmWorkEditorInfo().clips),{A:{blob:new Blob(['test'],{type:'audio/wav'}),name:'Test',offset:0,level:.8,mute:false}});}finally{db.close();}}""")
            else:
                # Ephemeral WebKit rejects Blob persistence. Seed a metadata-only
                # legacy/corrupt record directly; the guard must still fail closed.
                # Real Blob storage is independently tested in Chromium.
                page.evaluate("""async()=>{const lib=await import('./filmwork-director-dialogue-library.mjs');const key=lib.dialogueKey(FilmWorkEditorInfo().clips);const db=await new Promise((ok,fail)=>{const r=indexedDB.open('filmwork-dialogue-library',1);r.onsuccess=()=>ok(r.result);r.onerror=()=>fail(r.error);});try{await new Promise((ok,fail)=>{const tx=db.transaction('projects','readwrite');tx.objectStore('projects').put({A:{name:'Unavailable legacy audio',level:.8,mute:false,offset:0}},key);tx.oncomplete=ok;tx.onabort=()=>fail(tx.error);});}finally{db.close();}}""")
            apply.click()
            expect(dialog.get_by_role("status")).to_contain_text("Dialogbiblioteket")
            expect(page.locator("#time")).to_have_text("0,0 / 8,0 s")
            page.set_viewport_size({"width":390,"height":844})
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+2")
            page.screenshot(path=str(out/f"{engine.name}-mobile.png"))
            assert not errors,errors
            print("PASS room AI sound, editing, undo, saved dialogue guard and mobile",engine.name,flush=True)
