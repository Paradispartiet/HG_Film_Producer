"""Real textured actor pilot: inspect actual mesh and animation pixels in Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
base="http://127.0.0.1:4173/HG_Film_Producer/"
out=Path("lighting-game-browser-artifacts")/"actor-pilot"
out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
    with p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as browser:
        page=browser.new_page(viewport={"width":1194,"height":834},has_touch=True)
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(base+"lighting-game.html?renderer=actor&from=hub")
        expect(page.locator("#game")).to_have_attribute("data-renderer","actor",timeout=120000)
        expect(page.locator("#actorStatus")).to_have_text("Ny skuespiller · pilot")
        info=page.evaluate("FilmWorkActorInfo()")
        assert info["joints"]==53 and info["meshes"]==3 and info["images"]==5,info
        assert info["clips"]==["idle","glance","recoil"],info
        def pixels():return page.locator("#scene3d").evaluate("(c)=>c.toDataURL()")
        frames=[]
        for env in range(3):
            page.locator("#environment").select_option(str(env))
            frames.append(pixels())
            page.screenshot(path=str(out/f"environment-{env}.png"))
        assert len(set(frames))==3,"Environment images must differ"
        page.locator("#environment").select_option("0")
        before=pixels()
        page.locator("#choices button").nth(1).click()
        assert pixels()!=before,"Light direction must change the image"
        for step in range(9):
            if step==3:
                page.locator("#intensity").fill("65")
            elif step!=0:
                page.locator("#choices button").last.click()
            page.locator("#next").click()
        expect(page.locator("#openSet")).to_be_visible()
        expect(page.locator("#saveTake")).not_to_be_visible()
        assert page.evaluate("localStorage.getItem('filmwork-takes-v1')") is None
        page.screenshot(path=str(out/"guided-result.png"))
        page.locator("#openSet").click()
        expect(page.locator("#saveSetTake")).not_to_be_visible()
        page.locator("#closeSet").click()
        # Test actual skeletal animation and rendering independently of UI timing.
        results=page.evaluate("""async()=>{
          const module=await import('./filmwork-actor3d.mjs'),canvas=document.createElement('canvas');
          const engine=await module.create(canvas);
          const state={environment:0,direction:1,softness:1,fillLight:.65,power:.75,shot:1,composition:0,movement:0};
          const result=[];
          for(const acting of [0,1,2]){
            const frames=[];
            for(const time of [0,.35,.65,1,0]){
              engine.draw({...state,acting,time});
              frames.push({pose:engine.info().last.head,png:canvas.toDataURL()});
            }
            result.push(frames);
          }
          engine.draw({...state,acting:1,time:.35},{playback:true});
          const size=[canvas.width,canvas.height];
          engine.dispose();
          return {result,size};
        }""")
        from base64 import b64decode
        for i,frames in enumerate(results["result"]):
            for j,frame in enumerate(frames):
                (out/f"acting-{i}-frame-{j}.png").write_bytes(b64decode(frame["png"].split(",",1)[1]))
            assert frames[0]["png"]==frames[-1]["png"],"Repeat seek must be deterministic"
        assert results["result"][1][1]["pose"]!=results["result"][1][0]["pose"],"Head-turn bone must move"
        assert results["result"][2][1]["pose"]!=results["result"][2][0]["pose"],"Recoil bone must move"
        assert len({frames[1]["png"] for frames in results["result"]})==3,"Three performances must render differently"
        assert results["size"]==[320,180],results["size"]
        # Shared-model casting and direction must change rendered frames.
        page.locator("#actorDirection summary").click()
        page.locator("#actorCast").select_option("actor-01-b")
        assert page.evaluate("FilmWorkActorInfo().last.cast")=="actor-01-b"
        variant_b=pixels()
        page.locator("#actorCast").select_option("actor-01-c")
        assert page.evaluate("FilmWorkActorInfo().last.cast")=="actor-01-c"
        assert pixels()!=variant_b,"Cast variants must render differently"
        face_info=page.evaluate("FilmWorkActorInfo()")
        assert face_info["facialRig"] is True,face_info
        assert face_info["faceVertexCount"]>20,face_info
        assert len(face_info["faceChannels"])==6,face_info
        before=page.evaluate("FilmWorkActorInfo().last.head")
        page.locator("#actorInstruction").select_option("curious")
        assert page.evaluate("FilmWorkActorInfo().last.head")!=before
        page.locator("#actorLine").select_option("who")
        page.locator("#playShot").click()
        expect(page.locator("#actorCaption")).to_have_text("Hvem er der?")
        expect(page.locator("#actorCaption")).to_be_visible()
        page.locator("#playShot").click()
        expect(page.locator("#actorCaption")).to_be_hidden()
        face_results=page.evaluate("""async()=>{
          const m=await import('./filmwork-actor3d.mjs'),canvas=document.createElement('canvas'),engine=await m.create(canvas);
          const s={environment:0,direction:1,softness:1,fillLight:.65,power:.75,shot:2,composition:0,movement:0,acting:0,time:.1};
          const frames=[];
          for(const extra of [{},{directionId:"curious"},{lineId:"who",dialogAnimate:true},{lineId:"who",dialogAnimate:false},{}]){
           engine.draw({...s,...extra});frames.push({face:engine.info().last.face,png:canvas.toDataURL()});
          }
          engine.dispose();return frames;
        }""")
        assert face_results[1]["face"][3]>0
        assert face_results[2]["face"][0]>0
        assert face_results[0]["png"]!=face_results[2]["png"],"Mouth deformation must change rendered pixels"
        assert face_results[0]["png"]==face_results[3]["png"]==face_results[4]["png"],"Face reset must be deterministic"
        page.locator("#actorDuet").select_option("duet")
        expect(page.locator("#actorPartner")).to_be_visible()
        expect(page.locator("#actorVoice")).to_be_disabled()
        page.locator("#actorCostume").select_option("olive")
        page.locator("#partnerCostume").select_option("navy")
        before=page.evaluate("FilmWorkActorInfo().last")
        page.locator("#actorBlocking").select_option("distance")
        pair=page.evaluate("FilmWorkActorInfo().last")
        assert pair["blocking"]=="distance" and pair["position"]!=before["position"]
        assert pair["costume"]==0x95ad74 and pair["partner"]["costume"]==0x7094d0
        assert pair["actorCount"]==2 and pair["partner"]["independentRig"],pair
        page.screenshot(path=str(out/"two-actors.png"))
        page.locator("#actorDuet").select_option("solo")
        assert page.evaluate("FilmWorkActorInfo().last.actorCount")==1
        pair_results=page.evaluate("""async()=>{
          const m=await import('./filmwork-actor3d.mjs'),canvas=document.createElement('canvas'),engine=await m.create(canvas);
          const s={environment:0,direction:1,softness:1,fillLight:.65,power:.75,shot:0,composition:0,movement:0,acting:0,duet:true,lineId:"who",partnerLine:"leave",dialogAnimate:true};
          const frames=[];
          for(const time of [.1,.6,.1]){
           engine.draw({...s,time});frames.push({state:engine.info().last,png:canvas.toDataURL()});
          }
          engine.dispose();return frames;
        }""")
        a,b,c=[f["state"] for f in pair_results]
        assert a["speaking"]=="A" and a["face"][0]>0 and a["partner"]["face"][0]==0
        assert b["speaking"]=="B" and b["face"][0]==0 and b["partner"]["face"][0]>0
        assert pair_results[0]["png"]==pair_results[2]["png"],"Duet seek must be deterministic"
        assert not errors,errors
        print("PASS real textured 53-joint actor, three environments, three performances and deterministic seeking",flush=True)
    with p.chromium.launch(args=["--disable-webgl"]) as browser:
        page=browser.new_page()
        page.goto(base+"lighting-game.html?renderer=actor")
        expect(page.locator("#actorStatus")).to_have_text("Ny skuespiller utilgjengelig · 2D-reserve",timeout=120000)
        expect(page.locator("#cameraImage")).to_be_visible()
        expect(page.locator("#saveTake")).not_to_be_visible()
        print("PASS actor unavailable SVG fallback",flush=True)
