// Experimental mesh-space controls calibrated to the pinned actor-01 geometry.
export const FACE_NAMES=Object.freeze(["mouthOpen","mouthRound","smile","browRaise","browLower","lidClose"]);
const cap=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=cap(x);return x*x*(3-2*x);};
const bell=(x,c,r)=>smooth(1-Math.abs(x-c)/r);
export function faceOffsets(x,y,z,headWeight){
 const front=smooth((z-.105)/.045)*smooth((headWeight-.15)/.6);
 const mouth=front*bell(x,0,.045)*bell(y,1.742,.026);
 const split=Math.tanh((y-1.742)/.003);
 const brow=front*bell(Math.abs(x),.034,.026)*bell(y,1.834,.022);
 const corner=front*bell(Math.abs(x),.022,.023)*bell(y,1.743,.018);
 const lid=front*bell(Math.abs(x),.034,.022)*bell(y,1.811,.013);
 return [[0,mouth*(split<0?.011:.003)*split,0],[-x*.25*mouth,0,.004*mouth],[Math.sign(x)*.003*corner,.007*corner,0],[0,.007*brow,0],[-Math.sign(x)*.003*brow,-.005*brow,0],[0,-.007*lid*Math.tanh((y-1.811)/.003),0]];
}
// Hand-authored cue timings, not synchronized with synthesized audio.
const CUES={
 who:[[0,0,0],[.20,.42,.65],[.48,.70,.08],[.76,.12,.1],[1.06,.55,.35],[1.38,.12,.05],[1.6,0,0]],
 wait:[[0,0,0],[.18,.38,.12],[.43,.70,.06],[.7,0,0],[1.05,.35,.2],[1.34,.7,.35],[1.65,.15,0],[1.95,.6,.05],[2.3,.25,.02],[2.55,0,0]],
 leave:[[0,0,0],[.18,.35,.05],[.4,.15,.04],[.66,.7,.4],[.9,0,0],[1.15,.35,.68],[1.45,.65,.16],[1.8,.2,.4],[2.05,0,0]]
};
export function facialPose(direction,line,seconds,animate=true){
 let open=0,round=0;
 const cues=Object.hasOwn(CUES,line)?CUES[line]:null;
 if(animate&&cues&&Number.isFinite(seconds)&&seconds>=0&&seconds<cues.at(-1)[0]){
  const i=cues.findIndex(c=>c[0]>seconds);
  if(i>0){const a=cues[i-1],b=cues[i],t=smooth((seconds-a[0])/(b[0]-a[0]));open=a[1]+t*(b[1]-a[1]);round=a[2]+t*(b[2]-a[2]);}
 }
 const expressions={neutral:[0,0,0],guarded:[0,0,.35],curious:[.18,.65,0],uneasy:[0,.35,.25],resolved:[0,0,.6]};
 const [smile,raise,lower]=Object.hasOwn(expressions,direction)?expressions[direction]:expressions.neutral;
 const blink=animate&&Number.isFinite(seconds)?Math.max(bell(seconds,2.12,.13),bell(seconds,4.83,.15)):0;
 return [cap(open),cap(round),smile,raise,lower,blink];
}
