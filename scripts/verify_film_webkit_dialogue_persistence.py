"""Real WAV persistence and AI edit protection in a persistent WebKit profile.
No live microphone or physical iPad is used; signals are synthetic.
"""
from pathlib import Path
from tempfile import TemporaryDirectory
import io, wave, math, struct, json
from playwright.sync_api import sync_playwright, expect

base="http://127.0.0.1:4173/HG_Film_Producer/editing-room.html"
out=Path("lighting-game-browser-artifacts")/"webkit-dialogue"
out.mkdir(parents=True,exist_ok=True)

def tone(freq):
    b=io.BytesIO()
    with wave.open(b,"wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(16000)
        w.writeframes(b"".join(struct.pack("<h",int(8000*math.sin(2*math.pi*freq*i/16000))) for i in range(16000)))
    return b.getvalue()

def new_page(context):
    page=context.pages[0] if context.pages else context.new_page()
    page.set_default_timeout(20000)
    page.on("pageerror",lambda e: errors.append(str(e)))
    return page

def inspect_library(page):
    return page.evaluate("""async()=>{const lib=await import('./filmwork-director-dialogue-library.mjs');const db=await lib.openDialogueLibrary();try{const r=await db.read(lib.dialogueKey(FilmWorkEditorInfo().clips));if(!r)return null;return Object.fromEntries(await Promise.all(Object.entries(r).map(async ([role,v])=>[role,{name:v.name,offset:v.offset,size:v.blob.size,header:Array.from(new Uint8Array(await v.blob.slice(0,12).arrayBuffer()))}])));}finally{db.close();}}""")

def propose_trim(page):
    page.get_by_role("button",name="FilmMaker AI",exact=True).click()
    dialog=page.get_by_role("dialog")
    dialog.get_by_label("Instruksjon").fill("Gjør klippet kortere")
    dialog.get_by_role("button",name="Foreslå endring",exact=True).click()
    return dialog

errors=[]
with TemporaryDirectory(prefix="filmwork-webkit-") as profile, sync_playwright() as p:
    context=p.webkit.launch_persistent_context(profile,headless=True,viewport={"width":1194,"height":834},has_touch=True)
    try:
        page=new_page(context)
        page.goto(base+"?room=sound")
        page.get_by_role("button",name="FilmMaker AI",exact=True).click()
        dialog=page.get_by_role("dialog")
        dialog.get_by_label("Instruksjon").fill("Demp helt lydeffekten")
        dialog.get_by_role("button",name="Foreslå endring",exact=True).click()
        dialog.get_by_role("button",name="Gjennomfør",exact=True).click()
        expect(dialog.get_by_role("status")).to_contain_text("Endring lagret")
        dialog.get_by_role("button",name="Lukk",exact=True).click()
        page.goto(base+"?room=cinema")
        page.evaluate("localStorage.setItem('filmwork-editing-pilot-v1',JSON.stringify([{id:'x',source:'wide',start:0,end:3}]))")
        page.reload()
        page.locator("#recordDialogue summary").click()
        for role,freq in [("A",440),("B",660)]:
            expect(page.locator("#recordFile"+role)).to_be_enabled()
            # Write a real WAV file to disk so WebKit can use a native file-backed Blob.
            file=out/(role+"-test.wav"); file.write_bytes(tone(freq))
            page.locator("#recordFile"+role).set_input_files(str(file))
            try:
                page.wait_for_function("""r=>{const info=FilmWorkRecordedInfo()[r],status=document.getElementById('recordStatus').textContent;return (info&&Math.abs(info.duration-1)<.025)||status.startsWith('Kunne ikke lese lydfil');}""",arg=role,timeout=30000)
                info=page.evaluate("r=>FilmWorkRecordedInfo()[r]",role)
                assert info and abs(info["duration"]-1)<.025,info
            except Exception:
                diagnostic=page.evaluate("""r=>({status:document.getElementById('recordStatus').textContent,info:FilmWorkRecordedInfo(),inputDisabled:document.getElementById('recordFile'+r).disabled,saveDisabled:document.getElementById('saveDialogue').disabled,hasAudioContext:!!(window.AudioContext||window.webkitAudioContext),userAgent:navigator.userAgent})""",role)
                diagnostic["errors"]=errors
                print("WEBKIT IMPORT DIAGNOSTIC",json.dumps(diagnostic,ensure_ascii=False),flush=True)
                (out/"import-diagnostic.json").write_text(json.dumps(diagnostic,ensure_ascii=False,indent=2))
                page.screenshot(path=str(out/"import-failure.png"))
                raise
            expect(page.locator("#saveDialogue")).to_be_enabled()
        page.locator("#recordOffsetB").fill("1.5")
        page.locator("#saveDialogue").click()
        expect(page.locator("#recordStatus")).to_contain_text("Dialog lagret lokalt")
        evidence=inspect_library(page)
        assert set(evidence)=={"A","B"},evidence
        for role in ["A","B"]:
            assert evidence[role]["size"]==len(tone(440)),evidence
            assert bytes(evidence[role]["header"][:4])==b"RIFF",evidence
        assert evidence["B"]["offset"]==1.5
        (out/"storage-before-restart.json").write_text(json.dumps(evidence,indent=2))
        page.screenshot(path=str(out/"saved.png"))
        print("PASS real two-role WebKit WAV storage",flush=True)
    finally:
        context.close()
    context=p.webkit.launch_persistent_context(profile,headless=True,viewport={"width":1194,"height":834},has_touch=True)
    try:
        page=new_page(context)
        page.goto(base+"?room=cinema")
        page.wait_for_function("Math.abs((FilmWorkRecordedInfo().A?.duration??0)-1)<.025 && FilmWorkRecordedInfo().B?.offset===1.5",timeout=30000)
        assert inspect_library(page)==evidence
        print("PASS audio restored after full browser restart",flush=True)
        page.goto(base)
        before=page.evaluate("FilmWorkEditorInfo().clips")
        d=propose_trim(page)
        expect(d.get_by_role("status")).to_contain_text("Dialogbiblioteket")
        expect(d.get_by_role("button",name="Gjennomfør",exact=True)).to_be_disabled()
        assert page.evaluate("FilmWorkEditorInfo().clips")==before
        page.screenshot(path=str(out/"protected.png"))
        d.get_by_role("button",name="Lukk",exact=True).click()
        page.goto(base+"?room=cinema")
        page.wait_for_function("Math.abs((FilmWorkRecordedInfo().A?.duration??0)-1)<.025")
        page.locator("#recordDialogue summary").click()
        # The headless persistent WebKit process closed on its native confirmation
        # dialog in the prior run. Isolate storage behavior from that UI issue:
        # first reject the real application confirmation call, then explicitly allow it.
        # Native confirmation UI remains a separate manual/device acceptance check.
        expect(page.locator("#deleteDialogue")).to_be_enabled()
        print("PASS saved WAV dialog blocks AI trim without changing clips",flush=True)
        # Invoke the actual DOM click handler synchronously in this storage-only
        # check; native confirmation and touch remain separate acceptance gates.
        result=page.evaluate("""()=>{window.qaConfirmCalls=[];window.qaConfirmAnswer=false;window.confirm=(message)=>{window.qaConfirmCalls.push(message);return window.qaConfirmAnswer;};const b=document.getElementById('deleteDialogue');b.click();return {calls:window.qaConfirmCalls.slice(),disabled:b.disabled,status:document.getElementById('recordStatus').textContent};}""")
        assert len(result["calls"])==1,result
        assert inspect_library(page)==evidence
        result=page.evaluate("""()=>{window.qaConfirmAnswer=true;const b=document.getElementById('deleteDialogue');b.click();return {calls:window.qaConfirmCalls.slice(),disabled:b.disabled,status:document.getElementById('recordStatus').textContent};}""")
        assert len(result["calls"])==2,result
        expect(page.locator("#recordStatus")).to_contain_text("Lagret dialog slettet")
        assert inspect_library(page) is None
        page.reload()
        page.wait_for_function("document.getElementById('saveDialogue').disabled===false")
        assert page.evaluate("FilmWorkRecordedInfo().A")==None
        page.goto(base)
        d=propose_trim(page)
        apply=d.get_by_role("button",name="Gjennomfør",exact=True)
        expect(apply).to_be_enabled()
        apply.click()
        expect(d.get_by_role("status")).to_contain_text("Endring lagret")
        assert page.evaluate("FilmWorkEditorInfo().duration")==2.5
        d.get_by_role("button",name="Angre AI-endring",exact=True).click()
        # Undo performs an asynchronous IndexedDB guard; do not inspect clips
        # until the application confirms the operation has committed.
        expect(d.get_by_role("status")).to_contain_text("Originalen er gjenopprettet.")
        assert page.evaluate("FilmWorkEditorInfo().clips")==before
        page.reload()
        assert page.evaluate("FilmWorkEditorInfo().clips")==before
        assert not errors,errors
        print("PASS saved dialogue blocks trim; deletion unlocks trim and undo",flush=True)
    finally:
        context.close()
