"""Render optional natural body motion in all three actor models.
Screenshots are evidence for visual review, not proof of photorealism.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import json

out=Path("lighting-game-browser-artifacts")/"natural-body"
out.mkdir(parents=True,exist_ok=True)
base="http://127.0.0.1:4173/HG_Film_Producer/director-studio.html"

def current(page):
    return page.evaluate("FilmWorkDirectorInfo()")
def seek(page,t):
    page.locator("#seek").fill(str(t))
    return current(page)
def frame_image(page):
    return page.locator("#preview").evaluate("c=>c.toDataURL()")
def set_body(page,value):
    page.locator('[data-panel="setup"]').click()
    page.get_by_label("Kroppsuttrykk",exact=True).select_option(value)

with sync_playwright() as p:
    with p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as browser:
        page=browser.new_page(viewport={"width":1194,"height":834},has_touch=True)
        errors=[]; page.on("pageerror",lambda e: errors.append(str(e)))
        evidence=[]
        for sample in [1,2]:
            page.goto(base+"?sample="+str(sample))
            expect(page.locator("#play")).to_be_enabled(timeout=120000)
            original=seek(page,1.5)
            assert original["render"]["naturalBodyA"]["joints"]==0
            assert original["render"]["partner"]["naturalBody"]["joints"]==0
            image_before=frame_image(page)
            page.locator("#preview").screenshot(path=str(out/f"scene-{sample}-original.png"))
            set_body(page,"natural")
            changed=seek(page,1.5)
            assert changed["scene"]["bodyPerformance"]=="natural"
            assert changed["scene"]["lines"]==original["scene"]["lines"]
            assert changed["render"]["naturalBodyA"]["joints"]==3,changed["render"]
            assert changed["render"]["partner"]["naturalBody"]["joints"]==3
            assert changed["render"]["naturalBodyA"]["offsets"]!=changed["render"]["partner"]["naturalBody"]["offsets"]
            speaking=changed["frame"]["speaking"]
            listener="B" if speaking=="A" else "A"
            assert speaking==("A" if sample==1 else "B")
            assert changed["render"]["listener"+speaking]=={"turn":0,"nod":0,"tilt":0}
            response=changed["render"]["listener"+listener]
            assert 0<abs(response["turn"])<=.17,response
            assert response["turn"]<0 if listener=="B" else response["turn"]>0
            assert frame_image(page)!=image_before, "Pose must alter actual rendered pixels"
            page.locator("#preview").screenshot(path=str(out/f"scene-{sample}-natural.png"))
            earlier=changed["render"]["naturalBodyA"]
            seek(page,1.8)
            same=seek(page,1.5)
            assert same["render"]["naturalBodyA"]==earlier
            assert same["render"]["listener"+listener]==response
            page.emulate_media(reduced_motion="reduce")
            quiet=seek(page,1.6)
            assert quiet["render"]["naturalBodyA"]["joints"]==0
            assert quiet["render"]["listenerA"]==quiet["render"]["listenerB"]=={"turn":0,"nod":0,"tilt":0}
            page.emulate_media(reduced_motion="no-preference")
            set_body(page,"classic")
            reverted=seek(page,1.5)
            assert reverted["scene"]==original["scene"]
            assert reverted["render"]["naturalBodyA"]["joints"]==0
            assert reverted["render"]["partner"]["naturalBody"]["joints"]==0
            set_body(page,"natural")
            page.locator("#save").click()
            saved=current(page)["scene"]
            page.goto(base)
            expect(page.locator("#play")).to_be_enabled(timeout=120000)
            assert current(page)["scene"]==saved
            page.locator("#capture").click()
            taken=page.evaluate("JSON.parse(localStorage.getItem('filmwork-takes-v1')).at(-1)")
            assert taken["director"]["scene"]["bodyPerformance"]=="natural"
            evidence.append({"sample":sample,"models":[changed["render"]["model"],changed["render"]["partner"]["model"]],"A":changed["render"]["naturalBodyA"],"B":changed["render"]["partner"]["naturalBody"],"listener":listener,"reaction":response})
            print("PASS actual actor body rendering, reduced motion, save and capture sample",sample,flush=True)
        assert set(model for e in evidence for model in e["models"])=={"actor-01","actor-02","actor-03"}
        assert not errors,errors
        (out/"render-evidence.json").write_text(json.dumps(evidence,indent=2))
