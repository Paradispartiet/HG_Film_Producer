"""Experimental actor review: load all real GLBs and inspect Chromium output."""
from pathlib import Path
import base64, json
from playwright.sync_api import sync_playwright, expect
out=Path("lighting-game-browser-artifacts")/"actor-review"
out.mkdir(parents=True,exist_ok=True)
base="http://127.0.0.1:4173/HG_Film_Producer/"
with sync_playwright() as p:
    with p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as browser:
        page=browser.new_page(viewport={"width":1194,"height":834},has_touch=True)
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(base+"actor-review.html")
        frames=[]
        def ready(id):
            page.wait_for_function("(id)=>window.FilmWorkActorReviewInfo?.()?.id===id",arg=id,timeout=120000)
            expect(page.locator("#status")).to_have_text("Klar for modellprøve",timeout=120000)
        def pixels():
            return page.locator("#preview").evaluate("(c)=>c.toDataURL()")
        def pixel_contrast(clean,stubble):
            return page.evaluate("""async ([a,b])=>{
              async function read(src){
                const img=new Image();img.src=src;await img.decode();
                const c=document.createElement('canvas');c.width=img.width;c.height=img.height;
                const ctx=c.getContext('2d');ctx.drawImage(img,0,0);
                return {width:c.width,height:c.height,data:ctx.getImageData(0,0,c.width,c.height).data};
              }
              const x=await read(a),y=await read(b);
              if(x.width!==y.width||x.height!==y.height)throw Error('Canvas dimensions differ');
              let changed=0,total=0,at10=0,at20=0,max=0,minX=x.width,minY=x.height,maxX=0,maxY=0;
              for(let i=0;i<x.data.length;i+=4){
                const d=Math.max(...[0,1,2].map(k=>Math.abs(x.data[i+k]-y.data[i+k])));
                if(!d)continue;
                changed++;total+=d;max=Math.max(max,d);if(d>=10)at10++;if(d>=20)at20++;
                const px=(i/4)%x.width,py=Math.floor(i/4/x.width);
                minX=Math.min(minX,px);minY=Math.min(minY,py);maxX=Math.max(maxX,px);maxY=Math.max(maxY,py);
              }
              return {width:x.width,height:x.height,changed,mean:changed?total/changed:0,at10,at20,max,bbox:[minX,minY,maxX,maxY]};
            }""",[clean,stubble])
        for index in range(1,4):
            id=f"actor-0{index}"
            page.locator("#actor").select_option(id)
            ready(id)
            info=page.evaluate("FilmWorkActorReviewInfo()")
            assert info["joints"]==53 and info["meshes"]==(3 if index==1 else 1),info
            assert info["clips"]==(["idle","glance","recoil"] if index==1 else ["idle","run","walk","wave"]),info
            frames.append(pixels())
            page.screenshot(path=str(out/f"{id}-face.png"))
            if index==1:
                expect(page.locator("#contactPreview")).to_be_disabled()
                expect(page.locator("#supportPreview")).to_be_disabled()
            if index!=1:
                assert info["eyes"]["triangles"]==280
                assert info["blink"]["affected"]>1000 and info["blink"]["lash"]==250,info
                page.locator("#gaze").fill("0.3")
                assert abs(page.evaluate("FilmWorkActorReviewInfo().eyes.yaw")-.3)<.001
                assert pixels()!=frames[-1],"Gaze must change rendered pixels"
                page.screenshot(path=str(out/f"{id}-gaze.png"))
                page.locator("#gaze").fill("0")
                assert pixels()==frames[-1]
                page.locator("#blink").fill("1")
                assert page.evaluate("FilmWorkActorReviewInfo().blink.weight")==1
                assert pixels()!=frames[-1],"Lid morph must change rendered pixels"
                page.screenshot(path=str(out/f"{id}-blink.png"))
                page.locator("#mouth").fill("0.8")
                assert abs(page.evaluate("FilmWorkActorReviewInfo().mouth[0]")-.8)<.001
                assert page.evaluate("FilmWorkActorReviewInfo().blink.weight")==1
                page.locator("#mouth").fill("0")
                page.locator("#blink").fill("0")
                assert pixels()==frames[-1],"Independent blink and mouth must reset"
                for form in ["round","spread","closed","contact"]:
                    page.locator("#viseme").select_option(form)
                    assert page.evaluate("FilmWorkActorReviewInfo().viseme.id")==form
                    assert pixels()!=frames[-1],form
                    page.screenshot(path=str(out/f"{id}-viseme-{form}.png"))
                page.locator("#viseme").select_option("rest")
                assert pixels()==frames[-1],"Mouth shapes must reset independently"
                expression_contrast={}
                for expression in ["smile","anger","sadness","fear","surprise","focus"]:
                    page.locator("#expression").select_option(expression)
                    assert page.evaluate("FilmWorkActorReviewInfo().expression.id")==expression
                    normal=page.evaluate("FilmWorkActorReviewInfo().expression")
                    assert len(normal["normalAffected"])==4 and all(n>0 for n in normal["normalAffected"]),normal
                    assert all(0<n<=0.400001 for n in normal["normalMax"]),normal
                    cheek=normal["smileCheek"]
                    assert cheek["method"]=="orbital-cheek-lift-v1" and all(n>0 for n in cheek["sides"]),cheek
                    assert cheek["normalAffected"]>0 and 0<cheek["max"]<=.0055,cheek
                    assert abs(cheek["weight"]-(1 if expression=="smile" else 0))<1e-6,cheek
                    release=normal["speechCorrection"]
                    assert release["method"]=="local-expression-release-v1" and release["weights"]==[0,0],release
                    assert all(n>0 for n in release["affected"]+release["normalAffected"]),release
                    articulation=normal["articulation"]
                    assert articulation["method"]=="bilateral-corner-morph-v1" and len(articulation["landmarks"])==2,articulation
                    assert articulation["profile"]=="active-anterior-anchors-v2" and len(articulation["lipLandmarks"])==2,articulation
                    assert all(n>0 for n in articulation["affected"]+articulation["normalAffected"]),articulation
                    assert all(0<=w<=1 for w in articulation["weights"]),articulation
                    lid=page.evaluate("FilmWorkActorReviewInfo().blink.emotion")
                    assert lid["method"]=="expression-aperture-v1" and 0<=lid["narrow"]<=.30 and 0<=lid["wide"]<=.23,lid
                    if expression=="smile": assert lid["narrow"]>.20,lid
                    if expression=="surprise": assert lid["wide"]>.22,lid
                    rendered=pixels()
                    assert rendered!=frames[-1],expression
                    contrast=pixel_contrast(frames[-1],rendered)
                    # Guard against invisible regressions, not emotion recognition.
                    assert contrast["at10"]>=20 and contrast["max"]>=10,(id,expression,contrast)
                    expression_contrast[expression]=contrast
                    page.screenshot(path=str(out/f"{id}-{expression}.png"))
                (out/f"{id}-expression-contrast.json").write_text(json.dumps(expression_contrast,indent=2))
                print("EXPRESSION CONTRAST",id,expression_contrast,flush=True)
                page.locator("#expression").select_option("smile")
                full=page.evaluate("FilmWorkActorReviewInfo().expression.articulation.weights[0]")
                assert abs(full-1)<1e-6
                page.locator("#viseme").select_option("round")
                rounded=page.evaluate("FilmWorkActorReviewInfo()")
                assert rounded["expression"]["articulation"]["weights"][0]<full*.5,rounded["expression"]
                assert abs(rounded["viseme"]["weights"][0]-.85)<1e-6
                assert rounded["viseme"]["contact"]["weights"]==[0,0],rounded["viseme"]
                assert abs(rounded["expression"]["smileCheek"]["weight"]-1)<1e-6
                assert abs(rounded["expression"]["speechCorrection"]["weights"][0]-.78*.85)<1e-6
                assert rounded["expression"]["weights"][0]==1
                page.screenshot(path=str(out/f"{id}-smile-rounded-speech.png"))
                page.locator("#viseme").select_option("closed")
                closed=page.evaluate("FilmWorkActorReviewInfo()")
                assert abs(closed["viseme"]["weights"][2]-.8)<1e-6
                contact=closed["viseme"]["contact"]
                assert contact["method"]=="pose-guarded-contact-v1" and contact["surfaceMethod"]=="projected-lip-surface-v1" and sum(contact["weights"])>0,contact
                assert contact["after"]["maxDistance"]<contact["before"]["maxDistance"],contact
                assert abs(closed["expression"]["articulation"]["weights"][0]-.0848)<1e-6
                assert closed["expression"]["weights"][0]==1
                assert abs(closed["expression"]["smileCheek"]["weight"]-1)<1e-6
                assert abs(closed["expression"]["speechCorrection"]["weights"][0]-.624)<1e-6
                page.screenshot(path=str(out/f"{id}-smile-pressed-speech.png"))
                page.locator("#viseme").select_option("rest")
                assert abs(page.evaluate("FilmWorkActorReviewInfo().expression.articulation.weights[0]")-full)<1e-6
                assert page.evaluate("FilmWorkActorReviewInfo().viseme.contact.weights")==[0,0]
                assert page.evaluate("FilmWorkActorReviewInfo().expression.speechCorrection.weights")==[0,0]
                page.locator("#expressionIntensity").fill("0.5")
                page.locator("#mouth").fill("0.8")
                page.locator("#blink").fill("1")
                state=page.evaluate("FilmWorkActorReviewInfo()")
                assert state["expression"]["weights"][0]==.5 and state["blink"]["weight"]==1
                assert abs(state["mouth"][0]-.8)<.001
                assert abs(state["expression"]["smileCheek"]["weight"]-.452)<1e-6
                assert state["blink"]["emotion"]["narrow"]==0 and state["blink"]["emotion"]["wide"]==0
                page.locator("#blink").fill("0.5")
                half=page.evaluate("FilmWorkActorReviewInfo().blink")
                assert half["weight"]==.5 and half["emotion"]["narrow"]>0,half
                page.locator("#blink").fill("0")
                opened=page.evaluate("FilmWorkActorReviewInfo().blink")
                assert abs(opened["emotion"]["narrow"]-2*half["emotion"]["narrow"])<1e-6,opened
                page.locator("#blink").fill("1")
                page.screenshot(path=str(out/f"{id}-smile-blink-jaw.png"))
                page.locator("#mouth").fill("0")
                page.locator("#blink").fill("0")
                page.locator("#expression").select_option("neutral")
                page.locator("#expressionIntensity").fill("1")
                assert pixels()==frames[-1],"Expressions must reset independently"
                # RC25: same actor, camera, lighting and existing morphs; only
                # geometric contact is toggled. Capture original canvas pixels
                # instead of the UI so the checkbox itself cannot affect results.
                toggle=page.locator("#contactPreview")
                expect(toggle).to_be_checked()
                comparisons=[]
                def save_canvas(data,name):
                    (out/name).write_bytes(base64.b64decode(data.split(",",1)[1]))
                for expression in ["neutral","smile"]:
                    page.locator("#expression").select_option(expression)
                    for angle in ["-35","0","35"]:
                        page.locator("#angle").fill(angle)
                        page.locator("#viseme").select_option("closed")
                        enabled=page.evaluate("FilmWorkActorReviewInfo()")
                        on=pixels()
                        assert enabled["contactPreview"]["effective"] and sum(enabled["viseme"]["contact"]["weights"])>0,enabled
                        assert enabled["viseme"]["contact"]["surfaceMethod"]=="projected-lip-surface-v1",enabled
                        assert enabled["viseme"]["contact"]["after"]["maxDistance"]<.0004,enabled
                        toggle.uncheck()
                        disabled=page.evaluate("FilmWorkActorReviewInfo()")
                        off=pixels()
                        assert not disabled["contactPreview"]["effective"] and disabled["viseme"]["contact"]["weights"]==[0,0],disabled
                        for key in ("weights","id","source"):
                            assert enabled["viseme"][key]==disabled["viseme"][key],(key,enabled,disabled)
                        assert enabled["mouth"]==disabled["mouth"] and enabled["expression"]==disabled["expression"]
                        contrast=pixel_contrast(off,on)
                        assert contrast["changed"]>0 and contrast["max"]>=10,(id,expression,angle,contrast)
                        toggle.check()
                        assert pixels()==on,"Contact toggle must restore the identical rendered pose"
                        save_canvas(off,f"{id}-contact-ab-{expression}-{angle}-off.png")
                        save_canvas(on,f"{id}-contact-ab-{expression}-{angle}-on.png")
                        comparisons.append({"expression":expression,"angle":int(angle),"contrast":contrast,"contact":enabled["viseme"]["contact"]})
                page.locator("#expression").select_option("neutral")
                page.locator("#angle").fill("0")
                for form in ["rest","round","spread","contact"]:
                    page.locator("#viseme").select_option(form)
                    original=pixels()
                    toggle.uncheck()
                    assert pixels()==original,(id,form,"non-contact pose changed")
                    toggle.check()
                    assert pixels()==original,(id,form,"non-contact pose reset")
                page.locator("#viseme").select_option("closed")
                page.locator("#mouth").fill("0.8")
                original=pixels()
                assert page.evaluate("FilmWorkActorReviewInfo().viseme.contact.weights")==[0,0]
                toggle.uncheck()
                assert pixels()==original,"Open jaw must suppress geometric contact"
                toggle.check()
                assert pixels()==original
                page.locator("#mouth").fill("0")
                page.locator("#viseme").select_option("rest")
                assert pixels()==frames[-1],"Contact A/B review must reset the original actor"
                (out/f"{id}-contact-ab.json").write_text(json.dumps(comparisons,indent=2))
                print("PASS isolated contact A/B rendered poses",id,len(comparisons),"5 unchanged control poses",flush=True)
                follow=page.locator("#supportPreview")
                expect(follow).to_be_checked()
                support_comparisons=[]
                for form,jaw,channel in [("rest","0.8",0),("round","0",1),("spread","0",2)]:
                    page.locator("#viseme").select_option(form)
                    page.locator("#mouth").fill(jaw)
                    enabled=page.evaluate("FilmWorkActorReviewInfo()")
                    on=pixels()
                    q=enabled["viseme"]["support"]
                    assert enabled["supportPreview"]["effective"] and q["method"]=="continuous-signed-area-support-v1" and q["weights"][channel]>0 and q["scale"]>.99,q
                    follow.uncheck()
                    disabled=page.evaluate("FilmWorkActorReviewInfo()")
                    off=pixels()
                    assert not disabled["supportPreview"]["effective"] and disabled["viseme"]["support"]["weights"]==[0,0,0],disabled
                    assert enabled["mouth"]==disabled["mouth"] and enabled["expression"]==disabled["expression"]
                    assert enabled["viseme"]["weights"]==disabled["viseme"]["weights"] and enabled["viseme"]["contact"]==disabled["viseme"]["contact"]
                    contrast=pixel_contrast(off,on)
                    assert contrast["changed"]>0 and contrast["max"]>=10,(id,form,contrast)
                    follow.check()
                    assert pixels()==on,"Speech support must restore the same pixels"
                    save_canvas(off,f"{id}-speech-support-{channel}-off.png")
                    save_canvas(on,f"{id}-speech-support-{channel}-on.png")
                    support_comparisons.append({"form":form,"jaw":float(jaw),"contrast":contrast,"support":q})
                page.locator("#mouth").fill("0")
                page.locator("#viseme").select_option("closed")
                on=pixels()
                state=page.evaluate("FilmWorkActorReviewInfo().viseme")
                assert state["support"]["weights"]==[0,0,0] and sum(state["contact"]["weights"])>0,state
                follow.uncheck()
                assert pixels()==on,"Speech support must not modify closed phonemes"
                follow.check()
                assert pixels()==on
                page.locator("#viseme").select_option("rest")
                assert pixels()==frames[-1]
                (out/f"{id}-speech-support-ab.json").write_text(json.dumps(support_comparisons,indent=2))
                print("PASS isolated jaw/cheek support A/B",id,len(support_comparisons),"closed control unchanged",flush=True)
                for style in ["buzz","part","swept","curly","nape"]:
                    page.locator("#hairStyle").select_option(style)
                    assert page.evaluate("FilmWorkActorReviewInfo().hair.style")==style
                    hair=page.evaluate("FilmWorkActorReviewInfo().hair")
                    assert hair["locks"]==(96 if style=="buzz" else 128)
                    layer=hair["layer"]
                    assert layer["strands"]==hair["locks"]*(4 if style=="buzz" else 6)
                    assert layer["strandTriangles"]==layer["strands"]*16
                    silhouette=hair["silhouette"]
                    assert silhouette["method"]=="sculpted-crown-bundles-v1"
                    assert silhouette["bundles"]==(0 if style=="buzz" else 64 if style=="curly" else 48)
                    assert silhouette["bundleTriangles"]==silhouette["bundles"]*96
                    assert silhouette["profile"]=="restrained-volume-v2"
                    assert 0<silhouette["maxRelief"]<=0.006001
                    assert hair["edgeResponse"]=={"low":0.16,"high":0.48}
                    assert hair["triangles"]==2496+hair["locks"]*16+layer["strandTriangles"]+silhouette["bundleTriangles"]
                    assert hair["method"]=="source-fitted-sculpted-crown-v6"
                    print("SCULPTED CROWN",id,style,silhouette,flush=True)
                    assert hair["lightResponse"]["capRoughnessDelta"]>hair["lightResponse"]["strandRoughnessDelta"]
                    assert 0<hair["lightResponse"]["specularIntensity"]<1
                    edge=hair["hairline"]
                    assert edge["masked"]==256 and edge["moved"]>=192,edge
                    assert edge["feathered"]==128 and edge["coverageRings"]==2,edge
                    assert edge["moved"]+edge["fallback"]==256,edge
                    fit=hair["sourceFit"]
                    assert fit["fitted"]>0.75*(fit["fitted"]+fit["fallback"]),fit
                    assert fit["sourceTriangles"]>=100

                    assert pixels()!=frames[-1],style
                    page.screenshot(path=str(out/f"{id}-hair-{style}.png"))
                    front_hair=pixels()
                    for angle in ["-35","60"]:
                        page.locator("#angle").fill(angle)
                        assert pixels()!=front_hair
                        page.screenshot(path=str(out/f"{id}-hair-{style}-angle-{angle}.png"))
                    page.locator("#angle").fill("0")
                    assert pixels()==front_hair,"Hair camera reset must be deterministic"

                page.locator("#angle").fill("60")
                page.screenshot(path=str(out/f"{id}-hair-nape-side.png"))
                page.locator("#angle").fill("0")
                before_color=pixels()
                page.locator("#hairColor").select_option("blond")
                assert pixels()!=before_color,"Hair color must affect rendered pixels"
                page.locator("#hairStyle").select_option("none")
                page.locator("#hairColor").select_option("brown")
                assert pixels()==frames[-1],"Hair removal must restore unchanged model"
                for style in ["stubble","mustache","goatee","full"]:
                    page.locator("#beardStyle").select_option(style)
                    assert page.evaluate("FilmWorkActorReviewInfo().beard.style")==style
                    beard=page.evaluate("FilmWorkActorReviewInfo().beard")
                    expected_channels={"mouthOpen","lidClose","emotionLidNarrow","emotionLidWide",
                        "cornerLift","cornerDrop","browLift","browKnit","lipCornerUp","lipCornerDown",
                        "smileCheekLift","speechCornerLiftRelease","speechCornerDropRelease",
                        "lipRound","lipSpread","lipPress","geometricLipContact","geometricSmileContact","jawSkinFollow","cheekRoundFollow","cheekSpreadFollow"}
                    assert beard["morphChannels"]==len(expected_channels)==21,beard
                    assert len(beard["morphNames"])==21 and set(beard["morphNames"])==expected_channels,beard
                    if style=="stubble": assert beard["contactWeights"] is None,beard
                    else: assert beard["contactWeights"]==[0,0],beard
                    assert pixels()!=frames[-1],style
                    page.screenshot(path=str(out/f"{id}-beard-{style}.png"))
                    if style in ("mustache","goatee","full"):
                        neutral_beard=pixels()
                        page.locator("#viseme").select_option("closed")
                        closed_beard=page.evaluate("FilmWorkActorReviewInfo()")
                        weights=closed_beard["viseme"]["contact"]["weights"]
                        assert sum(weights)>0 and closed_beard["beard"]["contactWeights"]==weights,closed_beard
                        assert pixels()!=neutral_beard,"Closed phoneme must change the rendered bearded actor"
                        page.screenshot(path=str(out/f"{id}-beard-{style}-closed.png"))
                        page.locator("#viseme").select_option("rest")
                        reset=page.evaluate("FilmWorkActorReviewInfo()")
                        assert reset["beard"]["contactWeights"]==reset["viseme"]["contact"]["weights"]==[0,0],reset
                        assert pixels()==neutral_beard,"Beard and contact fields must reset together"
                    if style=="stubble":
                        state=page.evaluate("FilmWorkActorReviewInfo().beard")
                        assert state["method"]=="skin-attached-stubble-v3" and state["triangles"]==0 and state["surfaceVertices"]>=30,state
                        brown_stubble=pixels()
                        contrast=pixel_contrast(frames[-1],brown_stubble)
                        (out/f"{id}-stubble-contrast.json").write_text(json.dumps(contrast,indent=2))
                        print("STUBBLE CONTRAST",id,contrast,flush=True)
                        assert contrast["at20"]>=100 and contrast["mean"]>=7.5,contrast
                        assert contrast["changed"]<contrast["width"]*contrast["height"]*.1,contrast
                        page.locator("#beardColor").select_option("black")
                        assert pixels()!=brown_stubble,"Black stubble must differ from brown"
                        page.screenshot(path=str(out/f"{id}-stubble-black.png"))
                        black_stubble=pixels()
                        page.locator("#beardColor").select_option("blond")
                        assert pixels()!=black_stubble and pixels()!=frames[-1]
                        page.screenshot(path=str(out/f"{id}-stubble-blond.png"))
                        page.locator("#beardColor").select_option("brown")
                        assert pixels()==brown_stubble,"Stubble color reset must reproduce the same pixels"
                        for angle in ["-35","35","60"]:
                            page.locator("#angle").fill(angle)
                            page.screenshot(path=str(out/f"{id}-stubble-angle-{angle}.png"))
                        page.locator("#angle").fill("0")
                        page.locator("#mouth").fill("0.8")
                        assert abs(page.evaluate("FilmWorkActorReviewInfo().mouth[0]")-.8)<.001
                        page.screenshot(path=str(out/f"{id}-stubble-speaking.png"))
                        page.locator("#mouth").fill("0")
                        page.locator("#beardStyle").select_option("none")
                        assert pixels()==frames[-1],"Skin-attached stubble must restore exact original face"

                page.locator("#mouth").fill("0.8")
                page.locator("#expression").select_option("smile")
                page.screenshot(path=str(out/f"{id}-beard-speaking.png"))
                page.locator("#mouth").fill("0")
                page.locator("#expression").select_option("neutral")
                page.locator("#beardStyle").select_option("none")
                assert pixels()==frames[-1],"Beard removal must restore unchanged face"
                default_eye=info["eyes"]["palette"]
                page.locator("#eyeColor").select_option("blue")
                assert page.evaluate("FilmWorkActorReviewInfo().eyes.palette")=="blue"
                assert pixels()!=frames[-1],"Eye palette must alter visible pixels"
                page.screenshot(path=str(out/f"{id}-blue-eyes.png"))
                page.locator("#eyeColor").select_option(default_eye)
                assert pixels()==frames[-1],"Eye palette reset must be deterministic"
                page.locator("#geometryMode").select_option("source")
                assert page.evaluate("FilmWorkActorReviewInfo().geometry.mode")=="source"
                assert pixels()!=frames[-1],"Removing helper geometry must change rendered pixels"
                page.screenshot(path=str(out/f"{id}-all-source-layers.png"))
                page.locator("#geometryMode").select_option("clean")
                assert pixels()==frames[-1],"Clean geometry must restore exactly"
                assert info["skin"]=={"mode":"depth","transparent":False,"depthWrite":True,"depthTest":True,"alphaTest":.5},info
                page.locator("#skinMode").select_option("source")
                original=page.evaluate("FilmWorkActorReviewInfo().skin")
                assert original["transparent"] and not original["depthWrite"],original
                page.screenshot(path=str(out/f"{id}-source-alpha.png"))
                assert pixels()!=frames[-1],"Depth treatment must change actual pixels"
                page.locator("#skinMode").select_option("depth")
                assert pixels()==frames[-1],"Depth mode must restore exactly"
            for mode in ["texture","clay","normals"]:
                page.locator("#diagnosticMode").select_option(mode)
                assert page.evaluate("FilmWorkActorReviewInfo().diagnostic")==mode
                assert pixels()!=frames[-1],mode
                page.screenshot(path=str(out/f"{id}-{mode}.png"))
            page.locator("#diagnosticMode").select_option("standard")
            assert pixels()==frames[-1],"Diagnostic modes must restore the original materials"
            expect(page.locator("#framing")).to_be_enabled()
            page.locator("#framing").select_option("full")
            before_costume=pixels()
            if index!=1:
                for style in ["shirt","sweater","jacket"]:
                    page.locator("#topStyle").select_option(style)
                    assert page.evaluate("FilmWorkActorReviewInfo().top.style")==style
                    assert page.evaluate("FilmWorkActorReviewInfo().top.triangles")>100
                    assert page.evaluate("FilmWorkActorReviewInfo().top.detail.detailTriangles")>0
                    assert pixels()!=before_costume,style
                    page.screenshot(path=str(out/f"{id}-top-{style}.png"))
                    top=page.evaluate("FilmWorkActorReviewInfo().top")
                    assert top["method"]=="independent-skinned-upper-shell-v3"
                    assert top["underlayTriangles"]>100
                    assert top["waistbandTriangles"]>=top["recoveredWaistTriangles"]>0,top
                    assert top["recoveredShoulderTriangles"]>0,top
                    page.screenshot(path=str(out/f"{id}-top-{style}-waist-front.png"))
                    page.locator("#angle").fill("-35")
                    page.screenshot(path=str(out/f"{id}-top-{style}-waist-left.png"))
                    page.locator("#angle").fill("0")
                    page.locator("#angle").fill("35")
                    page.screenshot(path=str(out/f"{id}-top-{style}-waist-oblique.png"))
                    page.locator("#clip").select_option("wave")
                    page.locator("#phase").fill("0.5")
                    page.screenshot(path=str(out/f"{id}-top-{style}-waist-motion.png"))
                    page.locator("#clip").select_option("idle")
                    page.locator("#phase").fill("0")
                    page.locator("#angle").fill("0")
                    detail=page.evaluate("FilmWorkActorReviewInfo().top.detail")
                    assert detail["bands"]["collarReturn"]==detail["bands"]["collar"]>=20
                    assert detail["method"]=="connected-rounded-collar-v3"
                    assert detail["bands"]["collarBridge"]==detail["bands"]["collar"]
                    independent=detail["independentCollar"]
                    assert independent["method"]=="independent-resampled-collar-v2"
                    assert independent["replacedEdges"]>0 and independent["triangles"]>0,independent
                    assert independent["replacedEdges"]+independent["fallbackEdges"]==detail["bands"]["collar"]
                    print("INDEPENDENT COLLAR",id,style,independent,flush=True)
                    assert 0<detail["roundedNodes"]<=detail["collarNodes"]
                    assert all(max(s["shiftA"],s["shiftB"])<=.0022+1e-9 for s in detail["collarSeams"])
                    page.locator("#framing").select_option("bust")
                    for angle in ["0","-35","35"]:
                        page.locator("#angle").fill(angle)
                        page.screenshot(path=str(out/f"{id}-collar-{style}-{angle}.png"))
                    page.locator("#angle").fill("0")
                    page.locator("#clip").select_option("wave")
                    page.locator("#phase").fill("0.5")
                    fit=page.evaluate("FilmWorkActorReviewInfo().top.collarFit")
                    assert fit["method"]=="pose-space-seam-alignment-v1" and fit["samples"]>=184,fit
                    assert fit["singular"]==0 and fit["limited"]==0,fit
                    assert fit["maxAfter"]<0.00001 and fit["maxAfter"]<=fit["maxBefore"]+0.000001,fit
                    print("COLLAR POSE FIT",id,style,fit,flush=True)
                    page.screenshot(path=str(out/f"{id}-collar-{style}-motion.png"))
                    for phase in ["0.2","0.8","0.5"]:
                        page.locator("#phase").fill(phase)
                        sample=page.evaluate("FilmWorkActorReviewInfo().top.collarFit")
                        assert sample["singular"]==0 and sample["limited"]==0 and sample["maxAfter"]<0.00001,sample
                    assert page.evaluate("FilmWorkActorReviewInfo().top.collarFit")==fit,"Pose fit must reproduce when seeking backwards"
                    page.locator("#clip").select_option("idle")
                    page.locator("#phase").fill("0")
                    page.locator("#framing").select_option("full")

                page.locator("#topStyle").select_option("surface")
                assert pixels()==before_costume,"Garment reset must restore original costume"
                page.locator("#topStyle").select_option("shirt")
                before_appearance=pixels()
                page.locator("#topColor").select_option("red")
                page.locator("#topMaterial").select_option("wool")
                assert page.evaluate("FilmWorkActorReviewInfo().top.appearance.material")=="wool"
                wool=page.evaluate("FilmWorkActorReviewInfo().top.lightResponse")
                wool_pixels=pixels()
                page.screenshot(path=str(out/f"{id}-material-wool.png"))
                page.locator("#topMaterial").select_option("leather")
                leather=page.evaluate("FilmWorkActorReviewInfo().top.lightResponse")
                assert leather["specularIntensity"]>wool["specularIntensity"] and leather["sheen"]<wool["sheen"]
                assert pixels()!=wool_pixels
                page.screenshot(path=str(out/f"{id}-material-leather.png"))
                page.locator("#topMaterial").select_option("satin")
                assert page.evaluate("FilmWorkActorReviewInfo().top.lightResponse.sheenRoughness")<wool["sheenRoughness"]
                assert pixels()!=wool_pixels
                page.screenshot(path=str(out/f"{id}-material-satin.png"))
                page.locator("#topMaterial").select_option("wool")
                assert pixels()==wool_pixels
                assert pixels()!=before_appearance
                page.screenshot(path=str(out/f"{id}-red-wool-shirt.png"))
                page.locator("#topColor").select_option("inherit")
                page.locator("#topMaterial").select_option("inherit")
                assert pixels()==before_appearance,"Appearance reset"
                page.locator("#topStyle").select_option("surface")
                assert pixels()==before_costume
                for control,field,styles in [("trouserStyle","trousers",["straight","denim","wide"]),("shoeStyle","shoes",["trainer","formal","boot"])]:
                    for style in styles:
                        page.locator("#"+control).select_option(style)
                        assert page.evaluate("FilmWorkActorReviewInfo()."+field+".style")==style
                        assert page.evaluate("FilmWorkActorReviewInfo()."+field+".detail.detailTriangles")>0
                        assert pixels()!=before_costume,style
                        page.screenshot(path=str(out/f"{id}-{field}-{style}.png"))
                    page.locator("#"+control).select_option("surface")
                    assert pixels()==before_costume,"Lower garment reset"
            page.screenshot(path=str(out/f"{id}-full.png"))
            page.locator("#costume").select_option("navy")
            assert pixels()!=before_costume,"Costume must change rendered pixels"
            page.screenshot(path=str(out/f"{id}-navy.png"))
            page.locator("#costume").select_option("original" if index==1 else "charcoal")
            assert pixels()==before_costume,"Costume reset must be deterministic"
            if index!=1:
                assert info["wardrobe"]["kind"]=="surface-prototype"
                assert sum(info["wardrobe"]["counts"])==28044
                assert info["geometry"]=={"sourceTriangles":36972,"visibleTriangles":28044,"hiddenTriangles":8928,"visibleVertices":15316,"mode":"clean"},info
            page.locator("#framing").select_option("face")
            if index in (2,3):
                assert info["mouthRig"]==("native" if index==2 else "transferred")
                expect(page.locator("#mouth")).to_be_enabled()
                page.locator("#mouth").fill("0.8")
                assert abs(page.evaluate("FilmWorkActorReviewInfo().mouth[0]")-.8)<.001
                assert pixels()!=frames[-1],"Native mouth morph must change rendered pixels"
                page.screenshot(path=str(out/f"{id}-mouth.png"))
                page.locator("#mouth").fill("0")
                assert pixels()==frames[-1],"Native mouth reset must be deterministic"
            else:
                expect(page.locator("#mouth")).to_be_disabled()
            before=pixels()
            page.locator("#angle").fill("35")
            assert pixels()!=before,"Camera angle must change rendered pixels"
            page.locator("#clip").select_option("glance" if index==1 else "wave")
            page.locator("#phase").fill("0.65")
            page.screenshot(path=str(out/f"{id}-animation.png"))
        page.locator("#profileName").fill("Testskuespiller")
        page.locator("#saveProfile").click()
        assert page.locator("#savedProfile").input_value()=="Testskuespiller"
        page.locator("#actor").select_option("actor-02")
        ready("actor-02")
        page.locator("#loadProfile").click()
        ready("actor-03")
        page.locator("#deleteProfile").click()
        assert page.locator("#savedProfile").input_value()==""
        assert len(set(frames))==3,"Three different actor frames required"
        page.locator("#actor").select_option("actor-01")
        ready("actor-01")
        assert pixels()==frames[0],"Reloading the initial actor must restore the initial frame"
        assert not errors,errors
        print("PASS all three actual actor meshes, camera, native mouth control and actor switching",flush=True)
