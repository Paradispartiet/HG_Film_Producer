"""Render independent WebGL contact sheets and report actual pixel/timing measurements.
Run before UI tests so graphics evidence survives unrelated navigation failures.
Timing is software-renderer timing, not an iPad performance benchmark.
"""
import json
from base64 import b64decode
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
out=Path("lighting-game-browser-artifacts")/"visual-qa"
out.mkdir(parents=True,exist_ok=True)
url=(root/"public"/"lighting-game.html").as_uri()
with sync_playwright() as p:
    with p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as browser:
        page=browser.new_page(viewport={"width":1194,"height":834})
        page.goto(url)
        page.evaluate("""()=>{
          const canvas=document.createElement('canvas');
          window.qaCanvas=canvas;
          window.qaRenderer=FilmWorkScene3D.create(canvas);
        }""")
        results=[]
        for environment in range(3):
            for shot in range(3):
                for softness in (0,1):
                    state=dict(environment=environment,shot=shot,softness=softness,direction=1,
                               fillLight=.65,power=.75,composition=0,movement=0,acting=0,time=0)
                    frame=page.evaluate("""state=>{
                      const c=window.qaCanvas,engine=window.qaRenderer;
                      const gl=c.getContext('webgl');
                      const t=performance.now();engine.draw(state);gl.finish();
                      const elapsed=performance.now()-t;
                      const pixels=new Uint8Array(c.width*c.height*4);
                      gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
                      let lo=255,hi=0,sum=0,opaque=0;
                      for(let i=0;i<pixels.length;i+=4){
                        const lum=.2126*pixels[i]+.7152*pixels[i+1]+.0722*pixels[i+2];
                        lo=Math.min(lo,lum);hi=Math.max(hi,lum);sum+=lum;opaque+=pixels[i+3]===255?1:0;
                      }
                      const width=c.width,height=c.height,png=c.toDataURL(),error=gl.getError();
                      const start=performance.now();engine.draw(state,{playback:true});gl.finish();
                      const playbackMs=performance.now()-start;
                      return {width,height,png,mean:sum/(pixels.length/4),range:hi-lo,opaque,
                              stillMs:elapsed,playbackMs,playbackWidth:c.width,playbackHeight:c.height,error};
                    }""",state)
                    name=f"env-{environment}-shot-{shot}-soft-{softness}"
                    png=frame.pop("png")
                    (out/(name+".png")).write_bytes(b64decode(png.split(",",1)[1]))
                    row=dict(name=name,**frame)
                    results.append(row)
                    (out/"measurements.json").write_text(json.dumps(results,indent=2))
                    assert frame["error"]==0,(name,frame)
                    assert (frame["width"],frame["height"])==(480,270),(name,frame)
                    assert (frame["playbackWidth"],frame["playbackHeight"])==(320,180),(name,frame)
                    assert frame["opaque"]==480*270,(name,frame)
                    assert frame["range"]>10,(name,frame)
                    print("PASS visual sample",name,"luminance range",round(frame["range"],1),
                          "still ms",round(frame["stillMs"],1),"playback ms",round(frame["playbackMs"],1),flush=True)
        # Detect identical images for different environments or framing, not aesthetic merit.
        for shot in range(3):
            assert len({(out/f"env-{e}-shot-{shot}-soft-0.png").read_bytes() for e in range(3)})==3
        for environment in range(3):
            assert len({(out/f"env-{environment}-shot-{s}-soft-0.png").read_bytes() for s in range(3)})==3
        print("PASS 18 independent visual samples; aesthetic review still required",flush=True)
