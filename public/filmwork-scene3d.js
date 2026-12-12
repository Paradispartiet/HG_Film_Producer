/* Experimental, dependency-free WebGL scene renderer. SVG remains the fallback. */
(function(){
"use strict";
const vertex=`
attribute vec2 a;
void main(){gl_Position=vec4(a,0.,1.);}
`;
const fragment=`
precision highp float;
uniform vec2 resolution;
uniform float direction, softness, fillLight, power, shot, composition, movement, time;
uniform float headTurn, headTilt, breath, blink, recoil, eyeLook, browLift, environment;
uniform float manualSet, cameraX, cameraZ, cameraY, lampX, lampZ, lampY;
vec2 rot2(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x-s*p.y,s*p.x+c*p.y);}
// A tighter ellipsoid distance estimate improves convergence at oblique surfaces.
float ell(vec3 p,vec3 r){
 float k0=length(p/r),k1=length(p/(r*r));
 return k0<.00001?-min(min(r.x,r.y),r.z):k0*(k0-1.)/max(k1,.00001);
}
float capsule(vec3 p,vec3 a,vec3 b,float r){vec3 ab=b-a;return length(p-a-ab*clamp(dot(p-a,ab)/dot(ab,ab),0.,1.))-r;}
float boxS(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
vec2 nearer(vec2 a,vec2 b){return a.x<b.x?a:b;}
float blendS(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float hash3(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float noise3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hash3(i),hash3(i+vec3(1.,0.,0.)),f.x),mix(hash3(i+vec3(0.,1.,0.)),hash3(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(hash3(i+vec3(0.,0.,1.)),hash3(i+vec3(1.,0.,1.)),f.x),mix(hash3(i+vec3(0.,1.,1.)),hash3(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}
vec2 scene(vec3 p){
 vec2 hit=vec2(p.y,1.);
 if(environment<.5){
 hit=vec2(p.y,1.);
 hit=nearer(hit,vec2(3.7-abs(p.x),2.));
 hit=nearer(hit,vec2(p.z+4.5,2.));
 hit=nearer(hit,vec2(3.6-p.y,2.));
 // Receding steel columns, overhead beams and background window panels.
 vec3 q=p; q.z=mod(p.z+4.5,2.)-1.;
 hit=nearer(hit,vec2(boxS(vec3(abs(q.x)-3.35,q.y-1.8,q.z),vec3(.15,1.8,.15)),3.));
 hit=nearer(hit,vec2(boxS(vec3(q.x,q.y-3.25,q.z),vec3(3.4,.13,.17)),3.));
 hit=nearer(hit,vec2(boxS(p-vec3(-1.9,2.,-4.32),vec3(1.15,.82,.06)),4.));
 hit=nearer(hit,vec2(boxS(p-vec3(-1.9,2.,-4.23),vec3(.035,.85,.035)),3.));
 hit=nearer(hit,vec2(boxS(p-vec3(-1.9,2.,-4.23),vec3(1.17,.035,.035)),3.));
 // Recessed steel cabinet and individual window panes.
 hit=nearer(hit,vec2(boxS(p-vec3(2.15,1.0,-3.85),vec3(.62,1.,.26)),12.));
 hit=nearer(hit,vec2(boxS(p-vec3(2.15,1.53,-3.56),vec3(.48,.025,.035)),3.));
 hit=nearer(hit,vec2(boxS(p-vec3(-2.48,2.,-4.22),vec3(.025,.85,.035)),3.));
 hit=nearer(hit,vec2(boxS(p-vec3(-1.32,2.,-4.22),vec3(.025,.85,.035)),3.));

 }else if(environment<1.5){
  // Apartment: plaster walls, timber floor, window, curtain and furniture.
  hit=nearer(hit,vec2(2.65-abs(p.x),15.));
  hit=nearer(hit,vec2(p.z+3.2,15.));
  hit=nearer(hit,vec2(2.8-p.y,15.));
  hit=nearer(hit,vec2(boxS(p-vec3(-1.45,1.65,-3.11),vec3(.82,.77,.06)),16.));
  hit=nearer(hit,vec2(boxS(p-vec3(-1.45,1.65,-3.02),vec3(.035,.79,.035)),17.));
  hit=nearer(hit,vec2(boxS(p-vec3(-1.45,1.65,-3.02),vec3(.84,.035,.035)),17.));
  float fold=.035*sin(p.x*48.);
  hit=nearer(hit,vec2(boxS(p-vec3(-2.37,1.56,-2.93+fold),vec3(.25,1.19,.065)),18.));
  hit=nearer(hit,vec2(boxS(p-vec3(-.53,1.56,-2.93+fold),vec3(.25,1.19,.065)),18.));
  hit=nearer(hit,vec2(boxS(p-vec3(1.45,.62,-2.63),vec3(.91,.34,.38)),19.));
  hit=nearer(hit,vec2(boxS(p-vec3(1.45,.99,-2.94),vec3(.91,.43,.15)),19.));
  hit=nearer(hit,vec2(boxS(p-vec3(2.3,.78,-2.62),vec3(.13,.24,.39)),19.));
  hit=nearer(hit,vec2(boxS(p-vec3(.60,.78,-2.62),vec3(.13,.24,.39)),19.));
  hit=nearer(hit,vec2(boxS(p-vec3(-1.5,.64,-2.30),vec3(.42,.035,.36)),17.));
  hit=nearer(hit,vec2(boxS(p-vec3(-1.5,.32,-2.30),vec3(.035,.32,.035)),17.));
  hit=nearer(hit,vec2(ell(p-vec3(-1.5,1.13,-2.30),vec3(.20,.18,.20)),20.));
  hit=nearer(hit,vec2(boxS(p-vec3(-1.5,.87,-2.30),vec3(.025,.22,.025)),17.));
  if(hit.y<1.5)hit.y=21.;
 }else{
  // Narrow night corridor: repeating doorways, wall lamps and tiled floor.
  hit=nearer(hit,vec2(1.65-abs(p.x),22.));
  hit=nearer(hit,vec2(p.z+8.5,22.));
  hit=nearer(hit,vec2(2.75-p.y,22.));
  vec3 q=p;q.z=mod(p.z+8.5,2.4)-1.2;
  hit=nearer(hit,vec2(boxS(vec3(abs(q.x)-1.54,q.y-1.02,q.z),vec3(.04,1.02,.43)),23.));
  hit=nearer(hit,vec2(boxS(vec3(abs(q.x)-1.47,q.y-1.02,q.z-.47),vec3(.045,1.05,.04)),24.));
  hit=nearer(hit,vec2(boxS(vec3(abs(q.x)-1.47,q.y-1.02,q.z+.47),vec3(.045,1.05,.04)),24.));
  hit=nearer(hit,vec2(boxS(vec3(q.x,q.y-2.65,q.z),vec3(.42,.045,.10)),25.));
  hit=nearer(hit,vec2(boxS(p-vec3(0.,1.07,-8.40),vec3(.58,1.07,.05)),23.));
  if(hit.y<1.5)hit.y=26.;
 }
 // Character: articulated head and torso, not a screen-space sprite.
 vec3 a=p;
 float weight=smoothstep(.40,1.45,p.y);
 a.x+=recoil*.07*weight;
 a.z+=recoil*.11*weight;
 a.xy=rot2(a.xy-vec2(0.,.42),-recoil*.035*weight)+vec2(0.,.42);
 // Conservative actor bounds: avoid evaluating fine facial geometry on distant rays.
 float bound=boxS(a-vec3(0.,1.,0.),vec3(.74,1.08,.48));
 if(bound>.16)return nearer(hit,vec2(bound,5.));
 vec3 torso=a;torso.y-=breath*.008;torso.z-=breath*.012;
 float jacket=ell(torso-vec3(0.,.98,0.),vec3(.34,.52,.205));
 jacket=blendS(jacket,ell(torso-vec3(0.,1.23,-.025),vec3(.36,.17,.185)),.09);
 for(int j=0;j<2;j++){
  float sx=float(j)*2.-1.;
  vec3 arm=torso;
  float sleeve=capsule(arm,vec3(sx*.30,1.22,-.025),vec3(sx*.37,.91,.005),.115);
  sleeve=blendS(sleeve,capsule(arm,vec3(sx*.37,.91,.005),vec3(sx*.34,.62,.055),.09),.045);
  jacket=blendS(jacket,sleeve,.065);
  hit=nearer(hit,vec2(ell(a-vec3(sx*.34,.56,.055),vec3(.067,.105,.055)),6.));
 }
 hit=nearer(hit,vec2(jacket,5.));
 hit=nearer(hit,vec2(ell(a-vec3(-.14,.33,0.),vec3(.16,.35,.17)),13.));
 hit=nearer(hit,vec2(ell(a-vec3(.14,.33,0.),vec3(.16,.35,.17)),13.));
 // Rotate the face around the neck; keep torso and feet planted.
 vec3 head=a-vec3(0.,1.42,0.);
 head.xz=rot2(head.xz,-headTurn);
 head.xy=rot2(head.xy,-headTilt);
 head+=vec3(0.,1.42,0.);
 float skin=ell(a-vec3(0.,1.38,.01),vec3(.115,.20,.115));
 skin=blendS(skin,ell(head-vec3(0.,1.67,.018),vec3(.179,.235,.178)),.045);
 skin=blendS(skin,ell(head-vec3(0.,1.50,.075),vec3(.135,.13,.137)),.055);
 skin=blendS(skin,ell(head-vec3(0.,1.65,.171),vec3(.026,.061,.050)),.035);
 skin=blendS(skin,ell(head-vec3(0.,1.612,.198),vec3(.034,.026,.032)),.029);
 for(int i=0;i<2;i++){
  float signX=float(i)*2.-1.;
  skin=blendS(skin,ell(head-vec3(signX*.118,1.615,.091),vec3(.052,.068,.085)),.048);
  skin=blendS(skin,ell(head-vec3(signX*.181,1.655,.005),vec3(.029,.063,.037)),.019);
 }
 hit=nearer(hit,vec2(skin,6.));
 // Hair cap and brows.
 hit=nearer(hit,vec2(ell(head-vec3(0.,1.824,-.024),vec3(.188,.104,.176)),7.));
 for(int i=0;i<2;i++){
  float x=float(i)*.136-.068;
  float opening=max(.09,1.-blink);
  hit=nearer(hit,vec2(ell(head-vec3(x,1.712,.162),vec3(.039,.012*opening,.013)),8.));
  if(blink<.72)hit=nearer(hit,vec2(ell(head-vec3(x+eyeLook*.009,1.712,.174),vec3(.011,.011*opening,.007)),9.));
  hit=nearer(hit,vec2(ell(head-vec3(x,1.743+browLift*.012,.163),vec3(.041,.007,.009)),7.));
 }
 hit=nearer(hit,vec2(ell(head-vec3(0.,1.548-browLift*.006,.198),vec3(.045,.006+browLift*.003,.007)),10.));
 // Shirt and collar follow the torso curvature; avoid a floating rectangular bib.
 float shirt=ell(torso-vec3(0.,1.19,.115),vec3(.107,.19,.095));
 hit=nearer(hit,vec2(shirt,11.));
 for(int j=0;j<2;j++){
  float sx=float(j)*2.-1.;
  vec3 lapel=torso-vec3(sx*.108,1.21,.173);
  lapel.xy=rot2(lapel.xy,-sx*.35);
  hit=nearer(hit,vec2(ell(lapel,vec3(.041,.18,.035)),14.));
 }
 return hit;
}
vec3 normalAt(vec3 p){
 // Tetrahedral finite differences; four distance evaluations instead of six.
 vec3 a=vec3(1.,-1.,-1.),b=vec3(-1.,-1.,1.),c=vec3(-1.,1.,-1.),d=vec3(1.,1.,1.);
 float e=.0018;
 vec3 n=a*scene(p+e*a).x+b*scene(p+e*b).x+c*scene(p+e*c).x+d*scene(p+e*d).x;
 return n/max(length(n),.000001);
}
float traceLight(vec3 origin,vec3 lamp,float soft){
 vec3 delta=lamp-origin;
 float limit=length(delta);
 vec3 ray=delta/max(limit,.001);
 float t=.045,clearance=1.;
 for(int i=0;i<48;i++){
  if(t>=limit-.025)break;
  float h=scene(origin+ray*t).x;
  // A hit has one consistent result. Do not return a different shade depending
  // on the iteration at which the marcher encountered the same surface.
  if(h<.0008)return .08;
  if(soft>.5&&t>.085)clearance=min(clearance,clamp(12.*h/t,0.,1.));
  t+=clamp(h*.85,.012,.40);
 }
 return soft>.5?mix(.08,1.,smoothstep(0.,1.,clearance)):1.;
}
float shadowAt(vec3 origin,vec3 lamp){
 if(softness<.5)return traceLight(origin,lamp,0.);
 // Approximate an extended emitter with symmetric samples. No random noise
 // or previous-step penumbra calculation, so motion remains deterministic.
 vec3 axis=normalize(lamp-origin);
 vec3 tangent=normalize(cross(axis,abs(axis.y)>.95?vec3(1.,0.,0.):vec3(0.,1.,0.)));
 vec3 bitangent=cross(axis,tangent);
 float radius=.17;
 float visibility=traceLight(origin,lamp,1.)*.40;
 visibility+=traceLight(origin,lamp+tangent*radius,1.)*.15;
 visibility+=traceLight(origin,lamp-tangent*radius,1.)*.15;
 visibility+=traceLight(origin,lamp+bitangent*radius,1.)*.15;
 visibility+=traceLight(origin,lamp-bitangent*radius,1.)*.15;
 return clamp(visibility,.08,1.);
}
float contactOcclusion(vec3 p,vec3 n){
 float occ=0.,weight=1.;
 for(int i=0;i<3;i++){
  float reach=.025+float(i)*.045;
  occ+=max(0.,reach-scene(p+n*reach).x)*weight;
  weight*=.62;
 }
 return clamp(1.-2.5*occ,.60,1.);
}
// Local studio lamps: illumination depends on distance and angle, rather than a flat direction.
vec3 keyPosition(){
 if(manualSet>.5)return vec3(lampX,lampY,lampZ);
 if(direction<.5)return environment>1.5?vec3(-1.25,2.32,1.25):vec3(-2.25,2.65,1.45);
 if(direction<1.5)return vec3(.08,environment>.5?2.45:2.72,2.45);
 return vec3(1.25,environment>.5?2.40:2.65,-1.95);
}
float lampFalloff(float d){return 1./(1.+.19*d*d);}
float beamDensity(vec3 p,vec3 lamp){
 vec3 axis=vec3(0.,1.42,0.)-lamp;
 float u=dot(p-lamp,axis)/max(dot(axis,axis),.0001);
 if(u<0.||u>1.15)return 0.;
 float radial=length(p-lamp-u*axis);
 float radius=mix(.16,.75,u);
 return (1.-smoothstep(radius*.35,radius,radial))*smoothstep(0.,.16,u)*(1.-smoothstep(.88,1.15,u));
}
vec3 atmosphere(vec3 ro,vec3 rd,float distanceTravelled,vec3 lamp,float strength){
 float extent=min(distanceTravelled,12.);
 float fog=0.,beam=0.;
 for(int i=0;i<8;i++){
  vec3 p=ro+rd*(extent*(float(i)+.5)/8.);
  float haze=.6+.4*noise3(p*.65);
  fog+=haze;beam+=beamDensity(p,lamp)*haze;
 }
 return vec3(.075,.095,.12)*(1.-exp(-extent*.026*fog/8.))
       +vec3(.95,.73,.48)*beam/8.*extent*.018*strength;
}
vec3 colorAt(float id,vec3 p){
 if(id<1.5){float grid=step(.96,abs(sin(p.x*2.2)))*.05+step(.97,abs(sin(p.z*2.2)))*.04;return vec3(.15,.16,.17)-grid;}
 if(id<2.5){float stains=noise3(p*1.8)*.7+noise3(p*14.)*.3;return vec3(.14,.16,.18)+stains*.10;}
 if(id<3.5)return vec3(.075,.09,.105)+noise3(p*32.)*.045;
 if(id<4.5)return vec3(.42,.49,.53);
 if(id<5.5){float weave=noise3(p*65.)*.005;return vec3(.075,.095,.12)+noise3(p*9.)*.018+weave;}
 if(id<6.5){float tone=(noise3(p*13.)-.5)*.025;return vec3(.40,.255,.185)+tone*vec3(1.,.65,.5);}
 if(id<7.5)return vec3(.035,.028,.022)+noise3(p*vec3(75.,18.,75.))*.015;
 if(id<8.5)return vec3(.43,.40,.37);
 if(id<9.5)return vec3(.055,.072,.08);
 if(id<10.5)return vec3(.27,.15,.12);
 if(id<11.5)return vec3(.14,.145,.15)+noise3(p*35.)*.012;
 if(id<12.5)return vec3(.18,.20,.19)+noise3(p*18.)*.035;
 if(id<13.5)return vec3(.07,.075,.085);
 if(id<14.5)return vec3(.11,.13,.15);
 if(id<15.5)return vec3(.47,.40,.31)+noise3(p*17.)*.035;
 if(id<16.5)return vec3(.32,.48,.60);
 if(id<17.5)return vec3(.22,.12,.065)+noise3(p*vec3(5.,40.,5.))*.07;
 if(id<18.5)return vec3(.28,.12,.10)+noise3(p*30.)*.035;
 if(id<19.5)return vec3(.22,.28,.21)+noise3(p*45.)*.04;
 if(id<20.5)return vec3(.65,.49,.24);
 if(id<21.5){float grain=noise3(p*vec3(8.,3.,65.));float seam=step(.95,fract(p.x*4.));return vec3(.27,.15,.085)+grain*.08-seam*.05;}
 if(id<22.5)return vec3(.23,.31,.31)+noise3(p*12.)*.025;
 if(id<23.5)return vec3(.16,.20,.22);
 if(id<24.5)return vec3(.085,.12,.14);
 if(id<25.5)return vec3(.56,.72,.80);
 float joint=step(.95,fract(p.x*2.))+step(.95,fract(p.z*2.));return vec3(.22,.27,.29)-joint*.045;
}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*resolution)/resolution.y;
 float dist=shot<.5?3.2:shot<1.5?1.9:.86;
 float zoom=movement<.5?1.:movement<1.5?mix(1.,.84,time):mix(.84,1.,time);
 dist*=zoom;
 float height=shot<.5?1.27:shot<1.5?1.58:1.72;
 vec3 target=vec3(composition*.17*dist,height,0.);
 vec3 ro=vec3(target.x,height+.03,dist);
 vec3 rd=normalize(vec3(uv.x,uv.y,-1.35));
 if(manualSet>.5){
  ro=vec3(cameraX*zoom,cameraY,cameraZ*zoom);
  vec3 aim=vec3(0.,height,0.);
  vec3 forward=normalize(aim-ro);
  vec3 right=normalize(cross(forward,vec3(0.,1.,0.)));
  vec3 up=cross(right,forward);
  rd=normalize(forward*1.35+right*uv.x+up*uv.y);
 }
 float t=.01;vec2 h=vec2(0.);
 for(int i=0;i<112;i++){h=scene(ro+rd*t);if(h.x<.0008||t>15.)break;t+=max(.0005,h.x*.70);}
 vec3 col=vec3(.04,.047,.06);
 if(t<15.&&h.x<.0015){
  vec3 p=ro+rd*t,n=normalAt(p);
  vec3 lamp=keyPosition(),delta=lamp-p;
  float distanceToLight=max(.1,length(delta));
  vec3 light=delta/distanceToLight;
  float ndl=clamp(dot(n,light),-1.,1.);
  float wrap=.24*softness;
  float diffuse=clamp((ndl+wrap)/(1.+wrap),0.,1.);
  float sh=diffuse>.005?shadowAt(p+n*.025,lamp):1.;
  vec3 base=colorAt(h.y,p);
  vec3 lightColor=environment<.5?vec3(1.,.79,.58):environment<1.5?vec3(1.,.72,.42):vec3(.64,.83,1.);
  float strength=(.15+2.2*power)*lampFalloff(distanceToLight);
  // A cool fill lamp and a weak ceiling bounce keep the shadows independently controllable.
  vec3 fillPosition=environment>1.5?vec3(1.25,2.1,1.7):vec3(2.4,2.1,1.7);
  vec3 fillDirection=normalize(fillPosition-p);
  float fillDiffuse=max(dot(n,fillDirection),0.);
  vec3 bounce=vec3(.075,.095,.13)+vec3(.04,.05,.065)*max(n.y,0.);
  vec3 fill=vec3(.56,.72,1.)*fillLight*(.10+.30*fillDiffuse);
  float ao=contactOcclusion(p,n);
  col=base*((bounce+fill)*ao+diffuse*sh*strength*lightColor);
  float rough=h.y>5.5&&h.y<6.5?32.:h.y<3.5?22.:48.;
  float spec=pow(max(dot(n,normalize(light-rd)),0.),rough)*(h.y>5.5&&h.y<6.5?.018:.025);
  col+=spec*sh*strength*lightColor;
  if(h.y>3.5&&h.y<4.5)col+=vec3(.24,.31,.37)*(1.+.1*noise3(p*5.));
  if(h.y>15.5&&h.y<16.5)col+=vec3(.30,.42,.56);
  if(h.y>19.5&&h.y<20.5)col+=vec3(.42,.21,.06);
  if(h.y>24.5&&h.y<25.5)col+=vec3(.38,.54,.68);
  if(environment>1.5){float pool=pow(.5+.5*cos((p.z+8.5)*2.618),4.);col+=base*vec3(.08,.15,.21)*pool;}
  if(environment>.5&&environment<1.5){float lampGlow=1./(1.+4.*dot(p-vec3(-1.5,1.13,-2.30),p-vec3(-1.5,1.13,-2.30)));col+=base*vec3(.20,.10,.035)*lampGlow;}
  col*=exp(-t*.026);
  col+=atmosphere(ro,rd,t,lamp,.15+1.2*power);
 }
 // Filmic shoulder and toe: compress bright highlights before display conversion.
 col=max(col,vec3(0.));
 col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);
 col=pow(clamp(col,0.,1.),vec3(.85));
 col*=1.-.23*clamp(length(uv)*1.25,0.,1.);
 float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
 col+=(grain-.5)*.015;
 gl_FragColor=vec4(col,1.);
}
`;
function poseAt(time,acting){
 const t=Math.max(0,Math.min(1,Number.isFinite(time)?time:0));
 const smooth=(a,b)=>{const x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x);};
 const pulse=(a,b,c,d)=>smooth(a,b)*(1-smooth(c,d));
 const glance=acting===1?smooth(.23,.43)*(1-.58*smooth(.74,.98)):0;
 const recoil=acting===2?smooth(.25,.34)*(1-.62*smooth(.43,.86)):0;
 const blink=Math.max(pulse(.11,.125,.137,.158),pulse(.61,.625,.637,.655),acting===2?pulse(.25,.263,.28,.31):0);
 return {headTurn:glance*.24,headTilt:-recoil*.09,breath:Math.sin(t*Math.PI*4)*.6,blink,recoil,eyeLook:glance,browLift:recoil*.9+glance*.18};
}
function create(canvas){
 const gl=canvas.getContext("webgl",{alpha:false,antialias:false,preserveDrawingBuffer:true});
 if(!gl)throw Error("WebGL unavailable");
 function compile(kind,source){const sh=gl.createShader(kind);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh;}
 const program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(program,"a");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 const keys=["direction","softness","fillLight","power","shot","composition","movement","time","headTurn","headTilt","breath","blink","recoil","eyeLook","browLift","environment","manualSet","cameraX","cameraZ","cameraY","lampX","lampZ","lampY"];const loc=Object.fromEntries(keys.map(k=>[k,gl.getUniformLocation(program,k)]));
 const res=gl.getUniformLocation(program,"resolution");
 function draw(state,options={}){if(gl.isContextLost())throw Error("WebGL context lost");const w=options.exportHD?1280:options.playback?320:480,h=options.exportHD?720:options.playback?180:270;if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}gl.viewport(0,0,w,h);gl.uniform2f(res,w,h);const frame={...state,...poseAt(state.time,state.acting)};for(const k of keys)gl.uniform1f(loc[k],Number.isFinite(frame[k])?frame[k]:0);gl.drawArrays(gl.TRIANGLES,0,3);}
 return {draw};
}
window.FilmWorkScene3D={create,poseAt};
})();
