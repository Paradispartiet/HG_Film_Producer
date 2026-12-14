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
    control=page.locator("#panel-setup #bodyPerformance")
    expect(control).to_be_visible()
    control.select_option(value)
    expect(control).to_have_value(value)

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
        # Use actual editor cues, not an injected renderer state. A role's
        # authored expression must persist while its partner speaks.
        transitions=[]
        for sample,index,role,direction in [(1,0,"A","uneasy"),(1,1,"B","resolved"),(2,1,"A","curious")]:
            page.goto(base+"?sample="+str(sample))
            expect(page.locator("#play")).to_be_enabled(timeout=120000)
            page.locator('[data-panel="script"]').click()
            page.locator("#timeline button").nth(index).click()
            row=page.locator(f'#lines .line[data-index="{index}"]')
            row.locator("label").filter(has_text="Instruksjon").locator("select").select_option(direction)
            authored=current(page)["scene"]
            start=sum(l["duration"] for l in authored["lines"][:index])
            end=start+authored["lines"][index]["duration"]
            baseline=authored[role]["direction"]
            original=seek(page,start+.3)
            set_body(page,"natural")
            mixed=seek(page,start+.3)
            cue=mixed["render"]["emotion"+role]
            assert cue["from"]==baseline and cue["to"]==direction and 0<cue["weight"]<1,cue
            assert mixed["render"]["mouthInput"]==original["render"]["mouthInput"]
            assert mixed["scene"]["lines"]==authored["lines"]
            full=seek(page,start+1)
            assert full["render"]["emotion"+role]["weight"]==1
            def expression(r):
                render=r["render"]
                return render if role=="A" else render["partner"]
            m=expression(mixed); q=expression(full)
            if m["model"]=="actor-01":
                assert m["face"][2:5]!=q["face"][2:5]
            else:
                assert m["expression"]["id"]=="transition",m["expression"]
                assert m["expression"]["weights"]!=q["expression"]["weights"]
            later=seek(page,end+.25)
            assert later["frame"]["speaking"]!=role
            assert later["render"]["emotion"+role]==full["render"]["emotion"+role]
            assert seek(page,start+.3)["render"]["emotion"+role]==cue
            page.locator("#preview").screenshot(path=str(out/f"emotion-{sample}-{index}.png"))
            transitions.append({"model":m["model"],"role":role,"cue":cue,"retained":later["render"]["emotion"+role]})
            print("PASS authored emotion continuity",m["model"],role,flush=True)
        assert {t["model"] for t in transitions}=={"actor-01","actor-02","actor-03"}
        assert not errors,errors
        (out/"render-evidence.json").write_text(json.dumps(evidence,indent=2))
        (out/"emotion-evidence.json").write_text(json.dumps(transitions,indent=2))
