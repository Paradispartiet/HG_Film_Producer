"""Expanded casting pilot, deliberately separate from legacy actor tests."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
out=Path("lighting-game-browser-artifacts")/"expanded-cast"
out.mkdir(parents=True,exist_ok=True)
base="http://127.0.0.1:4173/HG_Film_Producer/"
with sync_playwright() as p:
    with p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as browser:
        page=browser.new_page(viewport={"width":1194,"height":834},has_touch=True)
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(base+"lighting-game.html?renderer=actor&casting=expanded&from=hub")
        expect(page.locator("#game")).to_have_attribute("data-renderer","actor",timeout=120000)
        page.wait_for_function("window.FilmWorkActorInfo?.()?.expandedCasting===true",timeout=120000)
        page.locator("#actorDirection summary").click()
        page.locator("#actorDuet").select_option("duet")
        assert page.locator("#actorCast option").count()==5
        assert page.locator("#partnerCast option").count()==5
        frames=set()
        for a in ["actor-01","actor-02","actor-03"]:
            for b in ["actor-01","actor-02","actor-03"]:
                page.locator("#actorCast").select_option(a)
                page.locator("#partnerCast").select_option(b)
                info=page.evaluate("FilmWorkActorInfo().last")
                assert info["model"]==a and info["partner"]["model"]==b and info["partner"]["independentRig"],info
                frames.add(page.locator("#scene3d").evaluate("(c)=>c.toDataURL()"))
                page.screenshot(path=str(out/f"{a}-{b}.png"))
        assert len(frames)==9,"Each ordered pair must render differently"
        page.locator("#actorCast").select_option("actor-02")
        page.locator("#partnerCast").select_option("actor-02")
        page.locator("#actorCostume").select_option("olive")
        page.locator("#partnerCostume").select_option("navy")
        info=page.evaluate("FilmWorkActorInfo().last")
        assert info["costume"]=="olive" and info["partner"]["costume"]=="navy"
        assert info["nativeMouth"] and info["partner"]["nativeMouth"]
        result=page.evaluate("""async()=>{
          const m=await import('./filmwork-actor3d.mjs'),canvas=document.createElement('canvas'),engine=await m.create(canvas,{expanded:true});
          try{
           const s={environment:0,direction:1,softness:1,fillLight:.65,power:.75,shot:1,duet:true,cast:"actor-02",partnerCast:"actor-02",lineId:"who",partnerLine:"leave",dialogAnimate:true};
           return [.1,.6,.1].map(time=>{engine.draw({...s,time});return {info:engine.info().last,png:canvas.toDataURL()};});
          }finally{engine.dispose();}
        }""")
        a,b,c=[x["info"] for x in result]
        assert a["face"][0]>0 and a["partner"]["face"][0]==0,a
        assert b["face"][0]==0 and b["partner"]["face"][0]>0,b
        assert result[0]["png"]==result[2]["png"],"Expanded duet must seek deterministically"
        page.locator("#actorCast").select_option("actor-03")
        page.locator("#partnerCast").select_option("actor-03")
        info=page.evaluate("FilmWorkActorInfo().last")
        assert info["mouthRig"]=="transferred" and info["partner"]["mouthRig"]=="transferred"
        assert not info["nativeMouth"] and not info["partner"]["nativeMouth"]
        page.locator("#actorDuet").select_option("solo")
        assert page.evaluate("FilmWorkActorInfo().last.actorCount")==1
        assert not errors,errors
        print("PASS nine ordered actor pairs, independent rigs and native mouth dialogue cues",flush=True)
