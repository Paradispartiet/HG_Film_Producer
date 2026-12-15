import fs from "node:fs";
import {conversationExpression} from "../public/filmwork-actor-conversation.mjs";
import {normalizePhoneTrack,phonePoseAt} from "../public/filmwork-director-phonemes.mjs";
import assert from "node:assert/strict";
import {lipRimMap,LIP_RIMS,guardedLipContact,measureLipContact,refinedLipContact,lipContactMix,createLipPoseGuard,relaxedLipContact,lipContactTransition} from "../public/filmwork-actor-lip-rims.mjs";
import {SPEECH_SUPPORT_CHANNELS,speechSupportFields,speechSupportMix,createSpeechSupportGuard} from "../public/filmwork-actor-speech-support-data.mjs";
import {visemeDeltas,VISEME_CHANNELS,VISEMES} from "../public/filmwork-actor-viseme-data.mjs";
import {detailGarment} from "../public/filmwork-actor-garment-detail.mjs";
import {independentCollar,collarPaths} from "../public/filmwork-actor-collar.mjs";
import {garmentAppearance,garmentTexture,fabricLightResponse,GARMENT_COLORS,GARMENT_MATERIALS} from "../public/filmwork-actor-garment-appearance.mjs";
import {garmentMesh,tailoredOffset,upperCoverage,TOP_STYLES,lowerGarmentMesh,TROUSER_STYLES,SHOE_STYLES} from "../public/filmwork-actor-garment-data.mjs";
import {beardRegions,beardMesh,beardDetail,stubbleMask,stubbleDensity,stubbleCoverage,layeredStubbleCoverage,STUBBLE_LOOK,BEARD_STYLES} from "../public/filmwork-actor-beard-data.mjs";
import {hairMesh,scalpFit,scalpContour,sourceScalp,sourceFittedHair,layeredHair,featheredHair,sculptedHair,crownRelief,hairEdgeCoverage,HAIR_EDGE,HAIR_STYLES,HAIR_COLORS,hairStyle,hairColor} from "../public/filmwork-actor-hair-data.mjs";
import {expressionDeltas,expressionNormalDeltas,expressionWeights,EXPRESSIONS,directedExpression,cornerArticulation,cornerMix,CORNER_CHANNELS,smileCheekArticulation,smileCheekMix,SMILE_CHEEK_CHANNEL,speechExpressionCorrection,speechCorrectionMix,SPEECH_CORRECTION_CHANNELS} from "../public/filmwork-actor-expression-data.mjs";
import {lidDeltas,eyePerformance,emotionLidMix} from "../public/filmwork-actor-eye-performance.mjs";
import {eyeGeometry} from "../public/filmwork-actor-eye-data.mjs";
import {skinResponse,skinMaterialField} from "../public/filmwork-actor-skin-material-data.mjs";
import {MOUTH_DELTAS,transferredMouth} from "../public/filmwork-actor-mouth-transfer-data.mjs";
import {candidateSurface} from "../public/filmwork-actor-candidate-layers.mjs";
import {partitionSurface,splitTopUnderlay,FABRICS,fabricFor} from "../public/filmwork-actor-wardrobe-data.mjs";
import {readGlbJson} from "../public/filmwork-actor-assets.mjs";
assert.equal(FABRICS.length,5);assert.equal(fabricFor("invalid").id,"charcoal");
for(const id of ["actor-02","actor-03"]){
 const root=new URL("../public/actors/"+id+"/",import.meta.url),m=JSON.parse(fs.readFileSync(new URL("manifest.json",root)));
 const bytes=Buffer.concat(m.parts.map(p=>fs.readFileSync(new URL(p.file,root)))),g=readGlbJson(bytes),bin=28+bytes.readUInt32LE(12);
 const p=g.meshes[0].primitives[0],head=g.skins[0].joints.findIndex(i=>g.nodes[i].name==="head");
 // Body clips must never overwrite independently driven mouth, eyelid or expression weights.
 assert.deepEqual(g.animations.map(a=>a.name).sort(),["idle","run","walk","wave"]);
 for(const clip of g.animations){
  assert.equal(clip.channels.length,159,id+" "+clip.name+" body track count");
  assert(clip.channels.every(c=>["translation","rotation","scale"].includes(c.target.path)),id+" "+clip.name+" writes facial morph weights");
  const headChannels=clip.channels.filter(c=>g.nodes[c.target.node].name==="head").map(c=>c.target.path).sort();
  assert.deepEqual(headChannels,["rotation","scale","translation"],id+" "+clip.name+" head tracks");
 }

 function accessor(i){const a=g.accessors[i],v=g.bufferViews[a.bufferView],o=bin+(v.byteOffset||0)+(a.byteOffset||0),n={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[a.type],size={5121:1,5123:2,5126:4}[a.componentType];return {count:a.count,get:(i,k=0)=>{const at=o+i*(v.byteStride||n*size)+k*size;return a.componentType===5121?bytes.readUInt8(at):a.componentType===5123?bytes.readUInt16LE(at):bytes.readFloatLE(at);}};}
 const pos=accessor(p.attributes.POSITION),j=accessor(p.attributes.JOINTS_0),w=accessor(p.attributes.WEIGHTS_0),idx=accessor(p.indices);
 const result=partitionSurface({vertexCount:pos.count,indexCount:idx.count,positionY:i=>pos.get(i,1),indexAt:i=>idx.get(i),headWeight:i=>{let n=0;for(let k=0;k<4;k++)if(j.get(i,k)===head)n+=w.get(i,k);return n;}});
 assert.equal(result.counts.reduce((a,b)=>a+b),m.triangles);
 const before=[],after=[];for(let i=0;i<idx.count;i+=3)before.push([idx.get(i),idx.get(i+1),idx.get(i+2)].join(","));
 for(const group of result.groups)for(let i=0;i<group.length;i+=3)after.push(group.slice(i,i+3).join(","));
 assert.deepEqual(after.sort(),before.sort());assert(result.counts[0]<m.triangles*.5);
 const clean=candidateSurface({id,vertexCount:pos.count,indexCount:idx.count,indexAt:i=>idx.get(i)});
 assert.deepEqual(clean.info,{sourceTriangles:36972,visibleTriangles:28044,hiddenTriangles:8928,visibleVertices:15316});
 const visible=partitionSurface({vertexCount:pos.count,indexCount:clean.kept.length,positionY:i=>pos.get(i,1),indexAt:i=>clean.kept[i],headWeight:i=>{let n=0;for(let k=0;k<4;k++)if(j.get(i,k)===head)n+=w.get(i,k);return n;}});
 const eyes=eyeGeometry(clean.kept,(i,k)=>pos.get(i,k));assert.deepEqual(eyes.counts,[140,140]);assert.equal(eyes.eyes.length,840);assert.equal(eyes.body.length/3,27764);
 for(const e of eyes.centers){assert(Math.abs(e.center[0])>.028&&Math.abs(e.center[0])<.030);assert(e.radius.every(r=>r>.014&&r<.016));}
 const lid=lidDeltas({count:pos.count,position:(i,k)=>pos.get(i,k),centers:eyes.centers});assert.equal(lid.affected,id==="actor-02"?1060:1058);assert.equal(lid.lash,250);assert(lid.max<=.011);for(let i=17001;i<=17160;i++)assert.equal(lid.position[i*3+1],0);
 const retainedVertices=new Set(clean.kept);
 const skinInput={count:pos.count,position:(i,k)=>pos.get(i,k),indices:eyes.body,mouthAnchors:MOUTH_DELTAS};
 const skinField=skinMaterialField(skinInput);
 assert(skinField.affected>30);assert.equal(skinField.values.length,pos.count*2);
 assert.deepEqual(skinField,skinMaterialField(skinInput));
 const skinRetained=new Set(eyes.body);
 for(let i=0;i<pos.count;i++){const w=skinField.values[2*i],r=skinField.values[2*i+1];assert(Number.isFinite(w)&&w>=0&&w<=.07);assert(Number.isFinite(r)&&r>=.65-1e-6&&r<=.85+1e-6);if(w>0)assert(i<=14516&&skinRetained.has(i));}
 console.log("PASS",id,"regional skin response",skinField.affected,"vertices");

 const skinNormal=accessor(p.attributes.NORMAL);
 const stubbleInput={count:pos.count,position:(i,k)=>pos.get(i,k),normal:(i,k)=>skinNormal.get(i,k),indices:clean.kept};
 const stubble=stubbleMask(stubbleInput);
 assert(stubble.affected>=30&&stubble.max>0&&stubble.max<=1);
 assert.deepEqual(stubble,stubbleMask(stubbleInput));
 for(let i=0;i<pos.count;i++){const d=stubble.values[i];assert(Number.isFinite(d)&&d>=0&&d<=1);if(d>0)assert(i<=14516&&retainedVertices.has(i));}
 console.log("PASS",id,"continuous skin stubble density",stubble.affected,"vertices");

 const speech=visemeDeltas({count:pos.count,position:(i,k)=>pos.get(i,k),retained:retainedVertices});assert.equal(speech.values.length,3);for(let k=0;k<3;k++){assert(speech.affected[k]>0&&speech.max[k]<.006);for(let i=0;i<pos.count;i++){const a=speech.values[k].subarray(i*3,i*3+3);assert(a.every(Number.isFinite));if(a.some(v=>v!==0))assert(i<=14516&&retainedVertices.has(i));}}console.log("PASS",id,"viseme geometry",speech.affected);
 const norm=accessor(p.attributes.NORMAL),regions=beardRegions({count:pos.count,position:(i,k)=>pos.get(i,k),normal:(i,k)=>norm.get(i,k),indices:clean.kept});assert.equal(beardMesh(regions,"none"),null);for(const style of BEARD_STYLES.slice(1)){const d=beardMesh(regions,style.id);assert(d.indices.length>0);assert(d.vertices.every(v=>v<=14516&&retainedVertices.has(v)));assert(d.indices.every(i=>Number.isInteger(i)&&i>=0&&i<d.vertices.length));assert.deepEqual(d,beardMesh(regions,style.id));const detail=beardDetail(d);assert.deepEqual(detail,beardDetail(d));assert.equal(detail.lengths.length,d.vertices.length);assert.equal(detail.shades.length,d.vertices.length);assert(detail.boundary>0&&detail.boundary<=d.vertices.length);assert(detail.lengths.every(v=>v>=d.length*.35&&v<=d.length*1.15+1e-12));assert(detail.shades.every(v=>v>=.65&&v<=1+1e-12));assert.equal(detail.lengths.filter(v=>v<d.length*.71).length,detail.boundary);}
 function verifyDetails(d,kind){const a=detailGarment(d,kind);assert.deepEqual(a,detailGarment(d,kind));assert(a.detail.detailTriangles>0);assert.equal(a.detail.baseTriangles,d.indices.length/3);assert.deepEqual(a.indices.slice(0,d.indices.length),d.indices);assert.deepEqual(a.vertices.slice(0,d.vertices.length),d.vertices);assert(a.vertices.every(v=>retainedVertices.has(v)));assert(a.positions.every(Number.isFinite));assert(a.indices.every(i=>Number.isInteger(i)&&i>=0&&i<a.vertices.length));assert.equal(a.positions.length,a.vertices.length*3);assert.equal(a.detail.detailTriangles,2*Object.values(a.detail.bands).reduce((x,y)=>x+y,0));assert.equal(a.detail.collarReturns.length,a.detail.bands.collarReturn);if(kind==="top"){assert(a.detail.bands.collar>=20);assert.equal(a.detail.bands.collar,a.detail.bands.collarReturn);assert.equal(a.detail.method,"connected-rounded-collar-v3");assert.equal(a.detail.bands.collarBridge,a.detail.bands.collar);assert.equal(a.detail.collarSeams.length,a.detail.bands.collar);assert(a.detail.roundedNodes>0&&a.detail.roundedNodes<=a.detail.collarNodes);let moved=0;for(const seam of a.detail.collarSeams){assert(seam.shiftA<=.0022+1e-9&&seam.shiftB<=.0022+1e-9);if(seam.shiftA>1e-6||seam.shiftB>1e-6)moved++;assert.equal(a.vertices[seam.bridge],d.vertices[seam.a]);assert.equal(a.vertices[seam.bridge+1],d.vertices[seam.b]);assert.equal(a.vertices[seam.bridge+2],d.vertices[seam.a]);assert.equal(a.vertices[seam.bridge+3],d.vertices[seam.b]);}assert(moved>0);const bindings={joint:(i,k)=>j.get(i,k),weight:(i,k)=>w.get(i,k)},collar=independentCollar(a,bindings),ci=collar.info;assert.deepEqual(collar,independentCollar(a,bindings));assert.equal(ci.replacedEdges+ci.fallbackEdges,a.detail.collarSeams.length);assert(ci.replacedEdges>0&&ci.triangles>0,{id,style:d.style,ci});assert.equal(a.indices.length-collar.baseIndices.length,ci.replacedEdges*6);assert.deepEqual(collar.baseIndices.slice(0,d.indices.length),d.indices);assert(collar.positions.every(Number.isFinite));assert.equal(collar.attachments.length,collar.positions.length/12);for(const {start,a:ia,b:ib,t} of collar.attachments){assert(start%4===0&&start+3<collar.positions.length/3);assert(ia>=0&&ia<a.vertices.length&&ib>=0&&ib<a.vertices.length&&t>=0&&t<=1);const expected=a.positions.slice(ia*3,ia*3+3).map((v,k)=>v+(a.positions[ib*3+k]-v)*t);assert(Math.hypot(...expected.map((v,k)=>v-collar.positions[start*3+k]))<1e-9);}assert.equal(collar.skinWeight.length,collar.positions.length/3*4);assert.equal(collar.uv.length,collar.positions.length/3*2);assert(collar.skinIndex.every(v=>Number.isInteger(v)&&v>=0&&v<53));for(let i=0;i<collar.skinWeight.length;i+=4){const ws=collar.skinWeight.slice(i,i+4);assert(ws.every(x=>x>=0));assert(Math.abs(ws.reduce((x,y)=>x+y,0)-1)<1e-9);}for(const path of ci.paths){assert.equal(path.rows,4);assert(path.largestShift<=.0025+1e-12);assert.equal(path.triangles,(path.closed?path.samples:path.samples-1)*6);}assert(collar.indices.every(v=>Number.isInteger(v)&&v>=0&&v<collar.positions.length/3));console.log("PASS",id,d.style,"independent collar",ci);const point=i=>a.positions.slice(i*3,i*3+3);for(const {start,depthA,depthB} of a.detail.collarReturns){assert.equal(a.vertices[start],a.vertices[start+2]);assert.equal(a.vertices[start+1],a.vertices[start+3]);for(const [outer,inner,depth] of [[start,start+2,depthA],[start+1,start+3,depthB]]){assert(depth>=.001&&depth<=.018);const v=a.vertices[inner],source=Array.from({length:3},(_,k)=>pos.get(v,k)),normal=Array.from({length:3},(_,k)=>norm.get(v,k));const clearance=point(inner).reduce((sum,x,k)=>sum+(x-source[k])*normal[k],0);assert(clearance>.0005&&clearance<.008,{id,style:d.style,clearance});assert(Math.hypot(...point(outer).map((x,k)=>x-point(inner)[k]))>depth);}}}else {assert.equal(a.detail.bands.collarReturn,0);assert.equal(a.detail.bands.collarBridge,0);assert.equal(a.detail.collarSeams.length,0);}for(let i=d.indices.length;i<a.indices.length;i+=3){const [p,q,r]=a.indices.slice(i,i+3).map(v=>a.positions.slice(3*v,3*v+3));const u=q.map((v,k)=>v-p[k]),v=r.map((v,k)=>v-p[k]);assert(Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])>0);}console.log("PASS",id,kind,d.style,a.detail);}
 const garmentInput={count:pos.count,position:(i,k)=>pos.get(i,k),normal:(i,k)=>norm.get(i,k),joint:(i,k)=>j.get(i,k),weight:(i,k)=>w.get(i,k),bones:g.skins[0].joints.map(i=>g.nodes[i].name),indices:[...visible.groups[1],...visible.groups[2]]};const underlay=splitTopUnderlay({...garmentInput,vertexCount:pos.count,indices:visible.groups[1]});assert(underlay.core.length>300&&underlay.exposed.length>300);assert(underlay.waistband.length>0&&underlay.recovered>0&&underlay.recovered<=underlay.waistband.length/3);assert.equal(underlay.core.length+underlay.waistband.length+underlay.exposed.length,visible.groups[1].length);const triangles=a=>Array.from({length:a.length/3},(_,i)=>a.slice(i*3,i*3+3).join(",")).sort();assert.deepEqual(triangles([...underlay.core,...underlay.waistband,...underlay.exposed]),triangles(visible.groups[1]));assert.deepEqual(underlay,splitTopUnderlay({...garmentInput,vertexCount:pos.count,indices:visible.groups[1]}));let minY=Infinity,maxY=-Infinity;for(let i=0;i<pos.count;i++){minY=Math.min(minY,pos.get(i,1));maxY=Math.max(maxY,pos.get(i,1));}const height=maxY-minY;const oldEligible=i=>{const y=(pos.get(i,1)-minY)/height;let torso=0;for(let k=0;k<4;k++)if(/^(pelvis|spine_|clavicle_)/.test(garmentInput.bones[j.get(i,k)]))torso+=w.get(i,k);return i<=14516&&y>=.49&&y<=.82&&Math.abs(pos.get(i,0))<=.18&&torso>=.5;};let recovered=0;for(let k=0;k<underlay.waistband.length;k+=3){const tri=underlay.waistband.slice(k,k+3);if(!tri.every(oldEligible))recovered++;for(const i of tri){assert(i<=14516&&Math.abs(pos.get(i,0))<=.26);const y=(pos.get(i,1)-minY)/height;assert(y>=.39&&y<=.57);let pelvis=0,limb=0;for(let b=0;b<4;b++){const name=garmentInput.bones[j.get(i,b)];if(/^(pelvis$|thigh_|spine_01$)/.test(name))pelvis+=w.get(i,b);if(/^(upperarm_|lowerarm_|hand_|head$|neck)/.test(name))limb+=w.get(i,b);}assert(pelvis>=.48&&limb<=.12);}}assert.equal(recovered,underlay.recovered);let shoulderRecovered=0;for(let k=0;k<underlay.core.length;k+=3){const tri=underlay.core.slice(k,k+3);if(tri.every(oldEligible))continue;shoulderRecovered++;for(const i of tri){if(oldEligible(i))continue;const y=(pos.get(i,1)-minY)/height,x=Math.abs(pos.get(i,0));assert(i<=14516&&y>=.79&&y<=.86&&x>=.065&&x<=.19);let support=0,neck=0;for(let b=0;b<4;b++){const name=garmentInput.bones[j.get(i,b)];if(/^(spine_03$|clavicle_|upperarm_)/.test(name))support+=w.get(i,b);if(/^(head$|neck)/.test(name))neck+=w.get(i,b);}assert(support>=.65&&neck<=.12);}}assert.equal(shoulderRecovered,underlay.recoveredShoulder);assert(shoulderRecovered>0,"Shoulder underlay must recover actual triangles");console.log("PASS",id,"recovered shoulder triangles",shoulderRecovered);console.log("PASS",id,"waistband",underlay.waistband.length/3,"previously exposed",recovered,"torso",underlay.core.length/3,"exposed",underlay.exposed.length/3);assert.equal(garmentMesh(garmentInput,"surface"),null);for(const style of TOP_STYLES.slice(1)){const d=garmentMesh(garmentInput,style.id);assert(d.positions.every(Number.isFinite));assert(d.vertices.every(v=>retainedVertices.has(v)));assert(d.indices.every(i=>i>=0&&i<d.vertices.length));assert.deepEqual(d,garmentMesh(garmentInput,style.id));verifyDetails(d,"top");}
 for(const [kind,styles,indices] of [["trousers",TROUSER_STYLES,[...visible.groups[1],...visible.groups[2]]],["shoes",SHOE_STYLES,[...visible.groups[2],...visible.groups[3]]]])for(const style of styles.slice(1)){const input={...garmentInput,indices},d=lowerGarmentMesh(input,kind,style.id);assert(d.positions.every(Number.isFinite));assert(d.vertices.every(v=>retainedVertices.has(v)));assert(d.indices.every(i=>i>=0&&i<d.vertices.length));assert.deepEqual(d,lowerGarmentMesh(input,kind,style.id));verifyDetails(d,kind);}
 const fit=scalpFit({count:pos.count,position:(i,k)=>pos.get(i,k)});assert.equal(fit.profile.length,16);assert(fit.profile.every(v=>Number.isFinite(v)&&v>=.88-1e-12&&v<=1.14+1e-12));assert.deepEqual(fit,scalpFit({count:pos.count,position:(i,k)=>pos.get(i,k)}));assert(Math.max(...fit.profile)-Math.min(...fit.profile)>.001);for(let i=0;i<=720;i++){const a=i*Math.PI/360,d=scalpContour(fit.profile,a);assert(d>=.88-1e-12&&d<=1.14+1e-12);assert(Math.abs(d-scalpContour(fit.profile,a+Math.PI*2))<1e-10);assert(Math.abs(d-scalpContour(fit.profile,a-.001))<.002);}console.log("PASS",id,"16 measured scalp sectors and 721 contour samples");const scalp=sourceScalp({count:pos.count,position:(i,k)=>pos.get(i,k),indices:clean.kept},fit);assert(scalp.triangleCount>=100);assert.equal(sourceFittedHair(fit,"none",scalp),null);for(const style of HAIR_STYLES.slice(1)){const baseHair=hairMesh(fit,style.id),h=sourceFittedHair(fit,style.id,scalp);assert.equal(h.sourceFit.fitted+h.sourceFit.fallback,h.positions.length/3);assert(h.sourceFit.fitted>h.positions.length/3*.75,{id,style:style.id,fit:h.sourceFit});assert(h.positions.some((v,i)=>Math.abs(v-baseHair.positions[i])>1e-5));for(let i=0;i<h.positions.length;i+=3)assert(Math.hypot(...h.positions.slice(i,i+3).map((v,k)=>v-baseHair.positions[i+k]))<=.018+1e-9);console.log("PASS",id,style.id,"source scalp fit",h.sourceFit);assert.equal(h.capTriangles,2496);assert.equal(h.locks,style.id==="buzz"?96:128);assert.equal(h.detailTriangles,h.locks*16);assert.equal(h.positions.length,(1281+h.locks*18)*3);assert.equal(h.indices.length,(2496+h.detailTriangles)*3);assert(h.positions.every(Number.isFinite));assert(h.indices.every(i=>Number.isInteger(i)&&i>=0&&i<h.positions.length/3));assert.deepEqual(h,sourceFittedHair(fit,style.id,scalp));assert.equal(h.colors.length,h.positions.length);assert(h.colors.every(v=>Number.isFinite(v)&&v>=0&&v<=1.03));for(let i=0;i<h.indices.length;i+=3){const [p,q,r]=h.indices.slice(i,i+3).map(v=>h.positions.slice(3*v,3*v+3));const u=q.map((v,k)=>v-p[k]),w=r.map((v,k)=>v-p[k]);assert(Math.hypot(u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0])>1e-12);}}assert.equal(HAIR_COLORS.length,5);assert.equal(hairStyle("invalid").id,"none");assert.equal(hairColor("invalid").id,"brown");
 assert.equal(layeredHair(fit,"none",scalp),null);
 for(const style of HAIR_STYLES.slice(1)){
  const base=sourceFittedHair(fit,style.id,scalp),h=layeredHair(fit,style.id,scalp),n=base.positions.length/3,layer=h.layer;
  assert.equal(layer.rootVertices,n);assert.equal(layer.rootTriangles,base.indices.length/3);
  assert.equal(layer.strands,base.locks*(style.id==="buzz"?4:6));
  assert.equal(layer.strandTriangles,layer.strands*16);
  assert.equal(h.positions.length,(n+layer.strands*18)*3);
  assert.equal(h.indices.length,base.indices.length+layer.strandTriangles*3);
  assert.deepEqual(h.positions.slice(0,n*3),base.positions);
  assert.deepEqual(h.indices.slice(0,base.indices.length),base.indices);
  assert.deepEqual(h,layeredHair(fit,style.id,scalp));
  assert(h.positions.every(Number.isFinite));assert(h.colors.every(v=>Number.isFinite(v)&&v>=0&&v<=1.03));
  assert(h.indices.every(i=>Number.isInteger(i)&&i>=0&&i<h.positions.length/3));
  const point=i=>h.positions.slice(i*3,i*3+3),distance=(a,b)=>Math.hypot(...a.map((v,k)=>v-b[k]));
  for(const {start,width,tipWidth} of h.strands){
   assert(start>=n&&start+17<h.positions.length/3);
   assert(Math.abs(distance(point(start+16),point(start+17))-2*tipWidth)<1e-9);
   assert(distance(point(start+6),point(start+7))>2*tipWidth);
   assert(width>0&&width<.0003);
  }
  for(let i=base.indices.length;i<h.indices.length;i+=3){
   const [p,q,r]=h.indices.slice(i,i+3).map(point),u=q.map((v,k)=>v-p[k]),v=r.map((v,k)=>v-p[k]);
   assert(Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])>1e-12);
  }
  const feather=featheredHair(fit,style.id,scalp);
  assert.deepEqual(feather,featheredHair(fit,style.id,scalp));
  assert.deepEqual(feather.indices,h.indices);
  assert.equal(feather.opacity.length,h.positions.length/3);
  assert.equal(feather.hairline.masked,256);assert.equal(feather.hairline.feathered,128);assert.equal(feather.hairline.coverageRings,2);assert(feather.opacity.slice(0,1153).every(v=>v===1));assert(feather.opacity.slice(1153,1281).every(v=>v<1));
  assert.equal(feather.hairline.moved+feather.hairline.fallback,256);
  assert(feather.hairline.moved>=192);
  for(let i=0;i<feather.opacity.length;i++){
   const v=feather.opacity[i];
   assert(v>=.1199&&v<=1&&Number.isFinite(v));
   if(i<1025||i>=1281){assert.equal(v,1);assert.deepEqual(feather.positions.slice(i*3,i*3+3),h.positions.slice(i*3,i*3+3));}
   else assert(Math.hypot(...feather.positions.slice(i*3,i*3+3).map((v,k)=>v-h.positions[i*3+k]))<=.01008+1e-9);
  }
  assert(Math.max(...feather.opacity.slice(1217,1281))<.34);
  const sculpt=sculptedHair(fit,style.id,scalp),s=sculpt.silhouette;
  assert.deepEqual(sculpt,sculptedHair(fit,style.id,scalp));
  assert.equal(s.rootVertices,feather.positions.length/3);assert.equal(s.rootTriangles,feather.indices.length/3);
  assert.equal(s.bundles,style.id==="buzz"?0:style.id==="curly"?64:48);
  assert.equal(s.bundleTriangles,s.bundles*96);
  assert.equal(sculpt.positions.length/3,s.rootVertices+s.bundles*54);
  assert.equal(sculpt.indices.length/3,s.rootTriangles+s.bundleTriangles);
  assert.deepEqual(sculpt.indices.slice(0,feather.indices.length),feather.indices);
  assert.deepEqual(sculpt.opacity.slice(0,feather.opacity.length),feather.opacity);
  assert(s.profile==="restrained-volume-v2"&&s.maxRelief>0&&s.maxRelief<=.006001);
  assert(sculpt.bundles.every(b=>b.height<=.005251));
  assert(sculpt.positions.every(Number.isFinite));assert.equal(sculpt.colors.length,sculpt.positions.length);
  assert.equal(sculpt.opacity.length,sculpt.positions.length/3);
  for(let i=0;i<s.rootVertices;i++){
   const d=Math.hypot(...sculpt.positions.slice(i*3,i*3+3).map((v,k)=>v-feather.positions[i*3+k]));
   assert(d<=.006001);
   if(i>=1025&&i<1281)assert.equal(d,0);
  }
  for(let i=feather.indices.length;i<sculpt.indices.length;i+=3){
   const [p,q,r]=sculpt.indices.slice(i,i+3).map(v=>sculpt.positions.slice(v*3,v*3+3)),u=q.map((v,k)=>v-p[k]),w=r.map((v,k)=>v-p[k]);
   assert(Math.hypot(u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0])>1e-12);
  }
  console.log("PASS",id,style.id,"sculpted crown",s);
  console.log("PASS",id,style.id,"feathered hairline",feather.hairline);
  console.log("PASS",id,style.id,"tapered strand layers",layer);
 }
 const expression=expressionDeltas({count:pos.count,position:(i,k)=>pos.get(i,k),centers:eyes.centers,retained:retainedVertices});
 assert.equal(expression.values.length,4);for(let k=0;k<4;k++){assert(expression.affected[k]>0);assert(expression.max[k]<=.0085+1e-9);for(let i=0;i<pos.count;i++){const a=expression.values[k].subarray(i*3,i*3+3);assert(a.every(Number.isFinite));if(a.some(v=>v!==0))assert(i<=14516&&retainedVertices.has(i));}}
 const baselineExpression=expressionDeltas({count:pos.count,position:(i,k)=>pos.get(i,k),centers:eyes.centers,retained:retainedVertices,enhanced:false});
 for(const [i] of MOUTH_DELTAS)for(let k=0;k<4;k++)assert.deepEqual(expression.values[k].slice(i*3,i*3+3),baselineExpression.values[k].slice(i*3,i*3+3),"Speech anchor delta must remain unchanged");
 for(let k=0;k<4;k++){
  const energy=a=>a.reduce((s,v)=>s+v*v,0);
  assert(energy(expression.values[k])>energy(baselineExpression.values[k]),{id,k});
  assert(expression.affected[k]>=baselineExpression.affected[k],{id,k});
 }
 console.log("PASS",id,"expanded expression fields with preserved speech anchors",expression.affected,baselineExpression.affected);
 const normalInput={count:pos.count,position:(i,k)=>pos.get(i,k),indices:clean.kept};
 const neutralNormals=expressionNormalDeltas({...normalInput,values:new Float32Array(pos.count*3)});
 assert.equal(neutralNormals.affected,0);assert(neutralNormals.values.every(v=>v===0));
 const normalCounts=[];
 for(const values of expression.values){const n=expressionNormalDeltas({...normalInput,values});assert(n.affected>0&&n.max<=.4+1e-9);assert.deepEqual(n,expressionNormalDeltas({...normalInput,values}));for(let i=0;i<pos.count;i++){const v=n.values.subarray(i*3,i*3+3);assert(v.every(Number.isFinite)&&Math.hypot(...v)<=.400001);if(v.some(x=>x!==0))assert(i<=14516&&retainedVertices.has(i));}normalCounts.push(n.affected);}
 assert(expression.values[0].some((v,i)=>i%3===2&&v>0.0001),"Cheek lift requires depth response");
 const lipUV=accessor(p.attributes.TEXCOORD_0);
 const lipMap=lipRimMap({count:pos.count,position:(i,k)=>pos.get(i,k),uv:(i,k)=>lipUV.get(i,k),indices:clean.kept});
 assert.equal(lipMap.method,"verified-source-uv-rims-v1");
 assert.equal(lipMap.rims.upper.length,25);assert.equal(lipMap.rims.lower.length,15);
 assert.equal(lipMap.uniqueVertices,38);
 assert(lipMap.width>.040&&lipMap.width<.05);
 assert(lipMap.center.distance>0&&lipMap.center.distance<.003);
 assert(lipMap.maxDistance<.01);
 assert(lipMap.pairs.every(p=>p.upper.t>=0&&p.upper.t<=1&&p.lower.t>=0&&p.lower.t<=1&&Math.abs(p.upper.p[0]-p.lower.p[0])<1e-7));
 for(const rim of Object.values(lipMap.rims))for(const point of rim)assert(point.aliases.every(i=>retainedVertices.has(i)));
 console.log("PASS",id,"verified lip UV rims",JSON.stringify({upper:lipMap.rims.upper.length,lower:lipMap.rims.lower.length,unique:lipMap.uniqueVertices,samples:lipMap.pairs.length,width:lipMap.width,center:lipMap.center.distance,max:lipMap.maxDistance}));
 const contact=guardedLipContact({count:pos.count,position:(i,k)=>pos.get(i,k),retained:retainedVertices,map:lipMap,indices:clean.kept});
 assert.equal(contact.method,"orientation-guarded-contact-v1");
 assert.equal(contact.aliases,77);
 assert(contact.weight>0&&contact.weight<=1&&contact.checkedTriangles>500);
 assert(contact.guarded.rejected===0&&contact.guarded.minCos>=.05&&contact.guarded.minAreaRatio>=.10);
 assert(contact.candidate.maxDistance<contact.before.maxDistance*.15);
 assert(contact.after.maxDistance<contact.before.maxDistance);
 assert(contact.max<=.005&&contact.values.every(Number.isFinite));
 for(let i=0;i<pos.count;i++){
  assert(contact.values[i*3]===0);
  if(contact.values[i*3+1]||contact.values[i*3+2])assert(i<=14516&&retainedVertices.has(i));
 }
 for(const rim of Object.values(lipMap.rims))for(const p of rim)for(const alias of p.aliases)
  assert.deepEqual(contact.values.slice(alias*3,alias*3+3),contact.values.slice(p.i*3,p.i*3+3));
 assert.deepEqual(measureLipContact(lipMap,(i,k)=>pos.get(i,k),contact.values,0),contact.before);
 console.log("PASS",id,"guarded lip contact",JSON.stringify({weight:contact.weight,affected:contact.affected,checkedTriangles:contact.checkedTriangles,unguarded:contact.unguarded,guarded:contact.guarded,before:contact.before,candidate:contact.candidate,after:contact.after}));
 const refined=refinedLipContact({count:pos.count,position:(i,k)=>pos.get(i,k),retained:retainedVertices,map:lipMap,indices:clean.kept});
 assert.equal(refined.method,"local-contact-smile-v1");
 assert.equal(refined.profilesTested,12);
 assert(refined.smileLift>=.0008&&refined.smileLift<=.0016);
 assert(refined.transition.samples===65&&refined.transition.checkedTriangles>0&&refined.transition.rejected===0&&refined.transition.minCos>=.05&&refined.transition.minAreaRatio>=.10);
 for(const shape of [refined.neutral,refined.smile]){
  assert(shape.after.maxDistance<contact.after.maxDistance*.99&&shape.after.meanDistance<contact.after.meanDistance);
  assert(shape.restPath.samples===65&&shape.restPath.checkedTriangles>0&&shape.restPath.rejected===0);
  assert(shape.restPath.minCos>=.05&&shape.restPath.minAreaRatio>=.10);
  assert(shape.values.length===pos.count*3&&shape.values.every(Number.isFinite)&&shape.max<=.005);
  for(let i=0;i<pos.count;i++){assert.equal(shape.values[i*3],0);if(shape.values[i*3+1]||shape.values[i*3+2])assert(i<=14516&&retainedVertices.has(i));}
  for(const rim of Object.values(lipMap.rims))for(const p of rim)for(const alias of p.aliases)assert.deepEqual(shape.values.slice(alias*3,alias*3+3),shape.values.slice(p.i*3,p.i*3+3));
  assert.deepEqual(measureLipContact(lipMap,(i,k)=>pos.get(i,k),shape.values),shape.after);
 }
 console.log("PASS",id,"local lip contact and smile transition",JSON.stringify({neutral:refined.neutral.after,smile:refined.smile.after,neutralProfile:refined.neutral.profile,smileProfile:refined.smile.profile,smileLift:refined.smileLift,transition:refined.transition}));
 const relaxed=relaxedLipContact({count:pos.count,position:(i,k)=>pos.get(i,k),retained:retainedVertices,map:lipMap,indices:clean.kept});
 assert.equal(relaxed.method,"projected-lip-surface-v1");
 assert(relaxed.smileLift>=.0008&&relaxed.smileLift<=.0016&&relaxed.transition.samples===65&&relaxed.transition.rejected===0);
 const weldGroups=new Map();
 for(let i=0;i<=14516;i++)if(retainedVertices.has(i)){
  const key=[0,1,2].map(k=>Math.round(pos.get(i,k)*1e5)).join(",");
  if(!weldGroups.has(key))weldGroups.set(key,[]);weldGroups.get(key).push(i);
 }
 for(const [shape,previous] of [[relaxed.neutral,refined.neutral],[relaxed.smile,refined.smile]]){
  assert(shape.weight===1&&shape.unguarded.rejected===0&&shape.restPath.rejected===0&&shape.restPath.samples===65);
  assert(shape.after.maxDistance<.0004&&shape.after.centerDistance<=1e-6&&shape.after.meanDistance<previous.after.meanDistance);
  assert(shape.surface>100&&shape.max<=.004001&&shape.values.every(Number.isFinite));
  assert(shape.guarded.minCos>=.08&&shape.guarded.minAreaRatio>=.12);
  for(let i=0;i<pos.count;i++){assert.equal(shape.values[i*3],0);if(shape.values[i*3+1]||shape.values[i*3+2])assert(i<=14516&&retainedVertices.has(i));}
  for(const group of weldGroups.values())for(const i of group)assert.deepEqual(shape.values.slice(i*3,i*3+3),shape.values.slice(group[0]*3,group[0]*3+3));
  const normals=expressionNormalDeltas({...normalInput,values:shape.values});assert(normals.affected>0&&normals.max<=.400001&&normals.values.every(Number.isFinite));
 }
 console.log("PASS",id,"projected lip surface",JSON.stringify({neutral:relaxed.neutral.after,smile:relaxed.smile.after,neutralSurface:relaxed.neutral.surface,smileSurface:relaxed.smile.surface,smileLift:relaxed.smileLift,transition:relaxed.transition}));
 const cornerInput={count:pos.count,position:(i,k)=>pos.get(i,k),retained:retainedVertices};
 const corners=cornerArticulation(cornerInput);
 assert.equal(corners.values.length,2);assert.deepEqual(corners,cornerArticulation(cornerInput));
 assert.equal(corners.landmarks.length,2);
 assert.equal(corners.profile,"active-anterior-anchors-v2");
 assert.equal(corners.lipLandmarks.length,2);
 for(const [k,l] of corners.lipLandmarks.entries()){
  assert(l.anchors.length===5&&l.center[0]*l.sign>0);
  assert(l.center[2]>corners.landmarks[k].center[2]+.005);
  for(const i of l.anchors){
   const a=MOUTH_DELTAS.find(row=>row[0]===i);
   assert(a&&Math.hypot(...a.slice(1,4))>=.0005&&retainedVertices.has(i));
  }
  assert(l.anchors.reduce((n,i)=>n+corners.values[0][i*3+1],0)/5>.002);
  assert(l.anchors.reduce((n,i)=>n-corners.values[1][i*3+1],0)/5>.0015);
 }
 console.log("PASS",id,"active anterior lip landmarks",corners.lipLandmarks);
 for(const l of corners.landmarks){
  assert(l.center[0]*l.sign>0&&l.anchors.length>=4);
  assert(l.anchors.every(i=>retainedVertices.has(i)));
  for(const [k,direction] of [[0,1],[1,-1]]){
   const mean=l.anchors.reduce((n,i)=>n+direction*corners.values[k][i*3+1],0)/l.anchors.length;
   assert(mean>.0005,{id,k,l,mean});
  }
 }
 for(let k=0;k<2;k++){
  const v=corners.values[k];assert(corners.affected[k]>0&&corners.max[k]<=.0065+1e-9);
  const normals=expressionNormalDeltas({...normalInput,values:v});assert(normals.affected>0&&normals.max<=.4+1e-9);
  for(let i=0;i<pos.count;i++){
   const d=v.subarray(i*3,i*3+3);assert(d.every(Number.isFinite)&&Math.hypot(...d)<=.006501);
   if(d.some(x=>x!==0))assert(i<=14516&&retainedVertices.has(i));
   const x=pos.get(i,0),l=corners.landmarks[x<0?0:1];
   if(Math.abs(x)<=Math.abs(l.center[0])*.36)assert(d.every(x=>x===0),"Central lip must remain unmodified");
  }
 }
 const cheekInput={...cornerInput,centers:eyes.centers,landmarks:corners.landmarks};
 const smileCheek=smileCheekArticulation(cheekInput);
 assert.deepEqual(smileCheek,smileCheekArticulation(cheekInput));
 assert(smileCheek.sides.every(n=>n>0)&&smileCheek.sideLift.every(n=>n>0));
 assert.equal(smileCheek.affected,smileCheek.sides.reduce((a,b)=>a+b,0));
 assert(smileCheek.max>0&&smileCheek.max<=.0055);
 const speechAnchors=new Set(MOUTH_DELTAS.map(([i])=>i));
 for(let i=0;i<pos.count;i++){
  const d=smileCheek.values.subarray(i*3,i*3+3);
  assert(d.every(Number.isFinite)&&Math.hypot(...d)<=.005501);
  if(d.some(x=>x!==0)){
   assert(i<=14516&&retainedVertices.has(i)&&!speechAnchors.has(i));
   const sign=pos.get(i,0)<0?-1:1,cy=corners.landmarks[sign<0?0:1].center[1],ey=eyes.centers[sign>0?0:1].center[1];
   assert(pos.get(i,1)>cy+.006&&pos.get(i,1)<ey-.006);
   assert(d[1]>0&&d[2]>0);
  }
 }
 const cheekNormals=expressionNormalDeltas({...normalInput,values:smileCheek.values});
 assert(cheekNormals.affected>0&&cheekNormals.max<=.4+1e-9);
 const releaseInput={...cornerInput,fields:expression.values,landmarks:corners.landmarks};
 const release=speechExpressionCorrection(releaseInput);
 assert.deepEqual(release,speechExpressionCorrection(releaseInput));
 for(let k=0;k<2;k++){
  assert(release.affected[k]>0&&release.max[k]<=expression.max[k]+1e-8);
  const normal=expressionNormalDeltas({...normalInput,values:release.values[k]});
  assert(normal.affected>0&&normal.max<=.4+1e-9);
  let before=0,after=0,anchorReduction=0;
  for(let i=0;i<pos.count;i++){
   const d=release.values[k].subarray(i*3,i*3+3),base=expression.values[k].subarray(i*3,i*3+3);
   assert(d.every(Number.isFinite));
   if(d.some(x=>x!==0))assert(i<=14516&&retainedVertices.has(i));
   for(let j=0;j<3;j++){
    assert(d[j]*base[j]<=1e-12&&Math.abs(d[j])<=Math.abs(base[j])+1e-9);
    const v=base[j]+.78*d[j];assert(Math.abs(v)<=Math.abs(base[j])+1e-9);
    before+=base[j]**2;after+=v*v;
    if(speechAnchors.has(i))anchorReduction+=base[j]**2-v*v;
   }
  }
  assert(after<before&&anchorReduction>0,{id,k,before,after,anchorReduction});
  console.log("PASS",id,"local speech release",k,"field energy ratio",after/before,"affected",release.affected[k]);
 }
 // Use the real native mouth accessor for actor-02 and the transferred field for actor-03.
 const nativeJaw=id==="actor-02"?accessor(p.targets[0].POSITION):null;
 const jawField=nativeJaw?Float32Array.from({length:pos.count*3},(_,i)=>nativeJaw.get(Math.floor(i/3),i%3)):transferredMouth(pos.count).position;
 const poseGuard=createLipPoseGuard({...cornerInput,indices:clean.kept,map:lipMap,neutral:refined.neutral.values,smile:refined.smile.values});
 const poseFields=[jawField,lid.position,lid.position,Float32Array.from(lid.position,x=>-.55*x),...expression.values,...corners.values,smileCheek.values,...release.values,...speech.values];
 const relaxedGuard=createLipPoseGuard({...cornerInput,indices:clean.kept,map:lipMap,neutral:relaxed.neutral.values,smile:relaxed.smile.values});
 function checkContact(pose,smile,blinking=0,guard=poseGuard){
  const [jaw,round,spread,press]=pose,ew=[smile,0,.18*smile,0],s={jaw,round,spread,press};
  const weights=[jaw,blinking,...emotionLidMix(ew,blinking),...ew,...cornerMix(ew,s),smileCheekMix(ew,s),...speechCorrectionMix(ew,s),round,spread,press];
  const q=guard.evaluate({fields:poseFields,weights,jaw,round,press,smile});
  assert(q.weights.every(w=>Number.isFinite(w)&&w>=0)&&q.weights[0]+q.weights[1]<=q.requested+1e-8);
  if(q.after){assert(q.after.maxDistance<=q.before.maxDistance&&q.after.meanDistance<=q.before.meanDistance);}
  if(!q.requested)assert.deepEqual(q.weights,[0,0]);
  return q;
 }
 let poseChecks=0,closures=0,transitionChecks=0;
 for(const smile of [0,.25,.5,.75,1])for(const [name,pose] of Object.entries(VISEMES)){
  const q=checkContact(pose,smile);poseChecks++;
  if(name==="closed"){assert(q.weights[0]+q.weights[1]>.001&&q.after.maxDistance<q.before.maxDistance);closures++;}
  else assert.deepEqual(q.weights,[0,0]);
 }
 for(const smile of [0,.5,1])for(const name of ["open","round","spread","contact","rest","other"])for(let step=0;step<=16;step++){
  const t=step/16,pose=VISEMES[name].map((v,i)=>v+(VISEMES.closed[i]-v)*t);checkContact(pose,smile,.5);transitionChecks++;
 }
 assert.equal(poseChecks,35);assert.equal(closures,5);assert.equal(transitionChecks,306);
 assert.equal(lipContactMix({press:.8}).requested,1);
 assert.equal(lipContactMix({press:.35}).requested,0);
 console.log("PASS",id,"pose-guarded phoneme contact",JSON.stringify({poseChecks,closures,transitionChecks,triangles:poseGuard.checkedTriangles}));
 let relaxedPoses=0,relaxedClosures=0,relaxedTransitions=0;
 const closedMetrics=[];
 for(const smile of [0,.25,.5,.75,1])for(const [name,pose] of Object.entries(VISEMES)){
  const q=checkContact(pose,smile,0,relaxedGuard);relaxedPoses++;
  if(name==="closed"){
   const old=checkContact(pose,smile);
   assert(q.weights[0]+q.weights[1]>.001&&q.after.maxDistance<old.after.maxDistance&&q.after.meanDistance<old.after.meanDistance,{id,smile,q,old});
   closedMetrics.push({smile,before:old.after,after:q.after,weight:q.weights.reduce((s,v)=>s+v,0)});relaxedClosures++;
  }else assert.deepEqual(q.weights,[0,0]);
 }
 for(const smile of [0,.5,1])for(const name of ["open","round","spread","contact","rest","other"])for(let step=0;step<=16;step++){
  const t=step/16,pose=VISEMES[name].map((v,i)=>v+(VISEMES.closed[i]-v)*t);checkContact(pose,smile,.5,relaxedGuard);relaxedTransitions++;
 }
 assert.equal(relaxedPoses,35);assert.equal(relaxedClosures,5);assert.equal(relaxedTransitions,306);
 console.log("PASS",id,"projected surface phoneme comparison",JSON.stringify({relaxedPoses,relaxedClosures,relaxedTransitions,closedMetrics}));
 const support=speechSupportFields({...cornerInput,map:lipMap});
 assert.equal(support.method,"rim-protected-speech-support-v1");
 assert.deepEqual(SPEECH_SUPPORT_CHANNELS,["jawSkinFollow","cheekRoundFollow","cheekSpreadFollow"]);
 assert.deepEqual(support,speechSupportFields({...cornerInput,map:lipMap}));
 const supportGuard=createSpeechSupportGuard({...cornerInput,indices:clean.kept,support:support.values});
 const zeroSupport=new Float32Array(pos.count*3);
 for(const [k,values] of support.values.entries()){
  assert(support.affected[k]>200&&support.sides[k].every(v=>v>90)&&support.max[k]>.001&&support.max[k]<=.003);
  assert(values.every(Number.isFinite));
  for(let i=0;i<pos.count;i++)if(values[i*3]||values[i*3+1]||values[i*3+2])assert(i<=14516&&retainedVertices.has(i));
  for(const group of weldGroups.values())for(const i of group)assert.deepEqual(values.slice(i*3,i*3+3),values.slice(group[0]*3,group[0]*3+3));
  for(const rim of Object.values(lipMap.rims))for(const point of rim)for(const i of point.aliases)assert.deepEqual(Array.from(values.slice(i*3,i*3+3)),[0,0,0]);
  const path=lipContactTransition({...cornerInput,indices:clean.kept},zeroSupport,values);
  assert(path.samples===65&&path.rejected===0&&path.minAreaRatio>.65&&path.minCos>.9,path);
  const normals=expressionNormalDeltas({...normalInput,values});assert(normals.affected>0&&normals.max<=.400001&&normals.values.every(Number.isFinite));
 }
 assert.deepEqual(speechSupportMix({jaw:1,round:1,spread:1,press:.8}),[0,0,0]);
 assert.deepEqual(speechSupportMix({jaw:.8}),[.8,0,0]);
 assert.deepEqual(speechSupportMix({round:.85}),[0,.85,0]);
 assert.deepEqual(speechSupportMix({spread:.85}),[0,0,.85]);
 let supportPoses=0,supportMixed=0,supportActive=0,supportLimited=0,closedSupport=0;
 function checkSupport(pose,ew,blinking=0,record=true){
  const [jaw,round,spread,press]=pose,s={jaw,round,spread,press};
  const weights=[jaw,blinking,...emotionLidMix(ew,blinking),...ew,...cornerMix(ew,s),smileCheekMix(ew,s),...speechCorrectionMix(ew,s),round,spread,press];
  const q=supportGuard.evaluate({fields:poseFields,weights,...s});
  assert(q.weights.every((w,k)=>Number.isFinite(w)&&w>=0&&w<=q.requested[k]+1e-8),q);
  if(q.requested.some(w=>w>1e-8)){assert(q.scale>.99&&!q.limited,q);if(record)supportActive++;}
  else assert.deepEqual(q.weights,[0,0,0]);
  if(record&&q.limited)supportLimited++;
  const c=relaxedGuard.evaluate({fields:[...poseFields,...support.values],weights:[...weights,...q.weights],jaw,round,press,smile:ew[0]});
  if(c.after)assert(c.after.maxDistance<=c.before.maxDistance&&c.after.meanDistance<=c.before.meanDistance,c);
  return {q,c};
 }
 for(const ew of Object.values(EXPRESSIONS))for(const [name,pose] of Object.entries(VISEMES)){
  const {q,c}=checkSupport(pose,ew);supportPoses++;
  if(name==="closed"){assert.deepEqual(q.weights,[0,0,0]);assert(c.weights.some(w=>w>0)&&c.after.maxDistance<.0004,c);closedSupport++;}
 }
 for(const en of ["neutral","smile","fear"])for(const name of ["open","round","spread","contact","rest","other"])for(let step=0;step<=16;step++){
  const t=step/16,pose=VISEMES[name].map((v,i)=>v+(VISEMES.closed[i]-v)*t);checkSupport(pose,EXPRESSIONS[en],.5);supportMixed++;
 }
 assert.equal(supportPoses,49);assert.equal(supportMixed,306);assert.equal(closedSupport,7);assert.equal(supportLimited,0);assert.equal(supportActive,260);
 console.log("PASS",id,"guarded jaw and cheek speech support",JSON.stringify({supportPoses,supportMixed,supportActive,supportLimited,closedSupport,affected:support.affected,max:support.max,triangles:supportGuard.checkedTriangles}));
 // RC25.3: combined, deterministic scene with authored emotion changes and
 // controlled phoneme cues. This fixture is synthetic, not a Piper recording.
 const sceneRole=id==="actor-02"?"B":"A";
 const actSlot=(i,role,direction,gestureA,gestureB)=>({start:i*2,end:i*2+2,duration:2,role,text:"Test",speechStart:i*2+.2,speechEnd:i*2+1.6,direction,gestureA,gestureB,gestureIntensity:.9});
 const project={scene:{A:{direction:"uneasy"},B:{direction:"curious"}},slots:[actSlot(0,"A","guarded","anger","listen"),actSlot(1,"B","curious","uncertain","calm"),actSlot(2,"A","uneasy","nervous","emphasis"),actSlot(3,"B","resolved","calm","guarded")],duration:8};
 const phones=["a","p","o","m","i","b","f","s"];
 const track=normalizePhoneTrack({version:1,unit:"seconds",method:"script-estimate-v1",cues:project.slots.filter(x=>x.role===sceneRole).flatMap(slot=>phones.map((phoneme,i)=>({start:slot.speechStart+i*.175,end:slot.speechStart+(i+1)*.175,phoneme})))},8);
 function evaluateScene(t){
  const p=conversationExpression(project,t,sceneRole),v=phonePoseAt(track,t);
  const b=eyePerformance({seconds:t,role:sceneRole,id,attention:p.attention,embodiment:p.embodiment,speaking:p.activity==="speaking"}).blink;
  const {q,c}=checkSupport([v.jaw,...v.weights],p.weights,b,false);
  assert(c.weights.every(x=>Number.isFinite(x)&&x>=0));
  if(p.activity!=="speaking"){assert.deepEqual(q.weights,[0,0,0]);assert.deepEqual(c.weights,[0,0]);}
  assert(!q.limited&&!c.limited,{id,t,q,c});
  return {p,v,q,c};
 }
 let frames=0,activeSupport=0,activeContact=0,inactive=0,midpoints=0,peakGap=0,maxStep=0,previous=null;
 const snapshots=[];
 for(let j=0;j<=192;j++){
  const t=j/24,x=evaluateScene(t);frames++;
  if(x.q.weights.some(v=>v>0))activeSupport++;
  if(x.c.weights.some(v=>v>0))activeContact++;
  if(x.p.activity!=="speaking")inactive++;
  if(previous)maxStep=Math.max(maxStep,...x.p.weights.map((v,k)=>Math.abs(v-previous[k])));
  previous=x.p.weights;
  if(j%24===0)snapshots.push([t,x]);
 }
 for(const cue of track.cues.filter(c=>["p","m","b"].includes(c.phoneme))){
  const x=evaluateScene((cue.start+cue.end)/2);
  assert.equal(x.v.id,"closed");assert(x.c.weights.some(v=>v>0));assert.deepEqual(x.q.weights,[0,0,0]);
  assert(x.c.after.maxDistance<.0004,x.c);peakGap=Math.max(peakGap,x.c.after.maxDistance);midpoints++;
 }
 for(const [t,x] of snapshots.reverse())assert.deepEqual(x,evaluateScene(t));
 assert.equal(frames,193);assert.equal(activeSupport,52);assert.equal(activeContact,26);assert.equal(inactive,125);assert.equal(midpoints,6);assert.equal(snapshots.length,9);assert(maxStep<.08);
 console.log("PASS",id,"combined retimed dialogue geometry",JSON.stringify({frames,activeSupport,activeContact,inactive,midpoints,peakGap,maxStep,reverseSeeks:snapshots.length}));

 console.log("PASS",id,"smile cheek",smileCheek.sides,smileCheek.sideLift,smileCheek.max);
 console.log("PASS",id,"independent mouth corner articulation",corners.affected,corners.landmarks);
 console.log("PASS",id,"expression normal vertices",normalCounts);
 console.log("PASS",id,"expression vertices",expression.affected);for(let i=0;i<pos.count;i++)if(lid.position[i*3+1])assert(retainedVertices.has(i));
 assert.equal(MOUTH_DELTAS.length,104);for(const [i] of MOUTH_DELTAS)assert(retainedVertices.has(i),id+" missing morph vertex "+i);
 assert.equal(visible.counts.reduce((a,b)=>a+b),28044);assert.equal(clean.hidden.length,8928*3);
 // Every retained triangle preserves original indices, winding and morph correspondence.
 const keys=[];for(let i=0;i<clean.kept.length;i+=3)keys.push(clean.kept.slice(i,i+3).join(","));for(let i=0;i<clean.hidden.length;i+=3)keys.push(clean.hidden.slice(i,i+3).join(","));assert.deepEqual(keys.sort(),before.sort());
 console.log("PASS",id,"skin/top/trousers/shoes",visible.counts,"hidden helper triangles",clean.info.hiddenTriangles);
}

for(let i=0;i<1200;i++){const a=eyePerformance({seconds:i/24,role:"A"}),b=eyePerformance({seconds:i/24,role:"B"});assert(a.blink>=0&&a.blink<=1&&Math.abs(a.yaw)<=.19&&Math.abs(a.pitch)<=.13);assert.deepEqual(a,eyePerformance({seconds:i/24,role:"A"}));assert(Number.isFinite(b.blink));}
assert.deepEqual(eyePerformance({seconds:1.5,animate:false}),{yaw:0,pitch:0,blink:0});assert(eyePerformance({seconds:1.54}).blink>.99);assert.notDeepEqual(eyePerformance({seconds:1.5,role:"B"}),eyePerformance({seconds:1.5}));console.log("PASS deterministic independent gaze and blink scheduling");

assert.equal(Object.keys(EXPRESSIONS).length,7);
for(const name of Object.keys(EXPRESSIONS)){assert.deepEqual(expressionWeights(name,0),[0,0,0,0]);assert.deepEqual(expressionWeights(name,.5),expressionWeights(name,1).map(v=>v*.5));}
assert.deepEqual(expressionWeights("unknown",1),[0,0,0,0]);assert.deepEqual(expressionWeights("smile",2),expressionWeights("smile",1));assert.deepEqual(expressionWeights("fear",NaN),[0,0,0,0]);assert.deepEqual(directedExpression("uneasy"),["fear",.55]);console.log("PASS independent bounded expression presets");

for(const kind of ["top","trousers","shoes"])for(const palette of FABRICS)for(const color of GARMENT_COLORS)for(const material of GARMENT_MATERIALS){const a=garmentAppearance(kind,palette.id,color.id,material.id,.83);assert.equal(a.hex,color.hex??palette[kind]);assert.equal(a.roughness,material.roughness??.83);assert.equal(a.bump,material.bump??0);assert.deepEqual(a,garmentAppearance(kind,palette.id,color.id,material.id,.83));}for(const material of GARMENT_MATERIALS){const t=garmentTexture(material.id);if(material.bump){assert.equal(t.data.length,4096);assert.deepEqual(t,garmentTexture(material.id));}else assert.equal(t,null);}console.log("PASS independent appearance and deterministic texture data");

const styleGroups={top:["shirt","sweater","jacket"],trousers:["straight","denim","wide"],shoes:["trainer","formal","boot"]};
let tailoringSamples=0;
for(const [kind,styles] of Object.entries(styleGroups))for(const style of styles){
 for(let i=0;i<=100;i++)for(const x of [0,.05,.15,.25,.35]){
  const y=i/100,z=.1;
  const d=tailoredOffset(kind,style,{x,y,z});
  assert(Number.isFinite(d)&&d>=.003&&d<=.03,{kind,style,x,y,d});
  assert(Math.abs(d-tailoredOffset(kind,style,{x:-x,y,z}))<.0025);
  if(i>0){
   const prev=tailoredOffset(kind,style,{x,y:(i-1)/100,z});
   assert(Math.abs(d-prev)<.003,{kind,style,x,y,d,prev});
  }
  tailoringSamples++;
 }
}
const offset=(kind,style,y,x=0)=>tailoredOffset(kind,style,{x,y,z:.1});
assert(offset("top","jacket",.80)>offset("top","jacket",.64));
assert(offset("top","jacket",.80)>offset("top","jacket",.80,.35));
assert(offset("top","shirt",.60)<offset("top","shirt",.70));
assert(offset("trousers","wide",.08)>offset("trousers","wide",.40));
assert(offset("trousers","denim",.08)<offset("trousers","denim",.40));
assert(offset("shoes","boot",.10)>offset("shoes","boot",.05));
assert.throws(()=>tailoredOffset("top","jacket",{x:NaN,y:0,z:0}));
assert.throws(()=>tailoredOffset("top","invalid",{x:0,y:0,z:0}));
for(const material of ["cotton","wool","denim","leather"]){
 const t=garmentTexture(material),values=[];
 assert.equal(t.data.length,4096);
 for(let i=0;i<t.data.length;i+=4){assert.equal(t.data[i],t.data[i+1]);assert.equal(t.data[i],t.data[i+2]);assert.equal(t.data[i+3],255);values.push(t.data[i]);}
 assert(Math.max(...values)-Math.min(...values)>10);
}
console.log("PASS "+tailoringSamples+" bounded style-specific tailoring samples and fabric grain checks");

let stubbleSamples=0;
for(let ix=0;ix<=90;ix++)for(let iy=0;iy<=120;iy++){
 const x=ix/1000,y=(iy-70)/1000,z=-.01;
 const d=stubbleDensity(x,y,z,.8);
 assert(d>=0&&d<=1&&Number.isFinite(d));
 assert.equal(d,stubbleDensity(-x,y,z,.8));
 if(Math.hypot(x/.038,y/.013)<=1||x>=.079||y>=.043||y<=-.058)assert.equal(d,0);
 assert.equal(stubbleDensity(x,y,-.09,.8),0);
 assert.equal(stubbleDensity(x,y,z,-1),0);
 if(ix)assert(Math.abs(d-stubbleDensity(x-.001,y,z,.8))<.16);
 if(iy)assert(Math.abs(d-stubbleDensity(x,y-.001,z,.8))<.16);
 stubbleSamples++;
}
assert(stubbleDensity(.02,-.035,-.01,.8)>.3);
assert(stubbleDensity(.05,.006,-.02,.8)>.3);
assert.equal(stubbleDensity(NaN,0,0,1),0);
console.log("PASS "+stubbleSamples+" smooth stubble density samples, lip clearance and rear-face exclusion");

let skinSamples=0;
for(let i=0;i<=100;i++)for(let j=0;j<=100;j++){
 const x=i/1000,y=(j-50)/500,z=-.01;
 const r=skinResponse(x,y,z);
 assert(r.warmth>=0&&r.warmth<=.07&&r.roughness>=.65&&r.roughness<=.85);
 assert.deepEqual(r,skinResponse(-x,y,z));
 assert.equal(skinResponse(x,y,-.1).warmth,0);
 if(i){const prev=skinResponse(x-.001,y,z);assert(Math.abs(r.warmth-prev.warmth)<.004&&Math.abs(r.roughness-prev.roughness)<.012);}
 if(j){const prev=skinResponse(x,y-.002,z);assert(Math.abs(r.warmth-prev.warmth)<.006&&Math.abs(r.roughness-prev.roughness)<.018);}
 skinSamples++;
}
assert(skinResponse(.045,-.012,-.018).warmth>.04);
assert(skinResponse(0,.023,.006).roughness<skinResponse(.045,-.012,-.018).roughness);
assert.deepEqual(skinResponse(NaN,0,0),{warmth:0,roughness:.76});
console.log("PASS "+skinSamples+" bounded regional skin material samples");

const coverageBase={x:0,y:.48,torso:.7,upper:0,lower:0,other:.3,style:"sweater"};
assert(upperCoverage(coverageBase));
assert(!upperCoverage({...coverageBase,y:.46}));
assert(!upperCoverage({...coverageBase,x:.25}));
assert(upperCoverage({...coverageBase,y:.875,torso:.7,other:.3}));
assert(!upperCoverage({...coverageBase,y:.89}));
assert(!upperCoverage({...coverageBase,y:.65,x:.23,torso:.1,upper:.4,lower:.4,other:.1,style:"shirt"}));
console.log("PASS waist and shoulder expansion with neck and short sleeve exclusion");

let pigmentSamples=0;
for(let d=0;d<=20;d++)for(let g=0;g<=20;g++)for(let f=0;f<=20;f++){
 const density=d/20,grain=g/20,footprint=f/5,v=stubbleCoverage(density,grain,footprint);
 assert(v>=0&&v<=density*(STUBBLE_LOOK.base+STUBBLE_LOOK.grain)+1e-12);
 assert.equal(stubbleCoverage(density,grain,footprint,false),0);
 if(d)assert(v>=stubbleCoverage((d-1)/20,grain,footprint));
 if(footprint>=STUBBLE_LOOK.fadeEnd)assert(Math.abs(v-density*(STUBBLE_LOOK.base+STUBBLE_LOOK.grain*STUBBLE_LOOK.average))<1e-12);
 if(f)assert(Math.abs(v-stubbleCoverage(density,grain,(f-1)/5))<.13);
 pigmentSamples++;
}
assert.equal(stubbleCoverage(0,1,0),0);
assert.equal(stubbleCoverage(NaN,1,0),0);
assert(stubbleCoverage(1,.5,4)>.4);
console.log("PASS "+pigmentSamples+" bounded stubble pigment samples with distance-stable coverage");

for(const density of [0,.2,.5,.8,1])for(const fine of [0,.3,.6,1])for(const coarse of [0,.3,.6,1])for(const footprint of [0,.5,1,2,5,10]){
 const v=layeredStubbleCoverage(density,fine,coarse,footprint);
 assert(v>=0&&v<=density*(STUBBLE_LOOK.base+STUBBLE_LOOK.grain)+1e-12);
 assert.equal(layeredStubbleCoverage(density,fine,coarse,footprint,false),0);
 if(footprint>=5)assert(Math.abs(v-density*(STUBBLE_LOOK.base+STUBBLE_LOOK.grain*STUBBLE_LOOK.average))<1e-12);
}
assert(layeredStubbleCoverage(1,.5,1,.5)>layeredStubbleCoverage(1,.5,0,.5));
console.log("PASS dual-scale stubble coverage and independent cluster filtering");

for(const material of GARMENT_MATERIALS){
 const p=fabricLightResponse(material.id);
 assert.deepEqual(p,fabricLightResponse(material.id));
 assert(p.sheen>=0&&p.sheen<=.4&&p.sheenRoughness>=.3&&p.sheenRoughness<=1&&p.specularIntensity>=0&&p.specularIntensity<=.7);
}
assert(fabricLightResponse("wool").sheen>fabricLightResponse("leather").sheen);
assert(fabricLightResponse("leather").specularIntensity>fabricLightResponse("wool").specularIntensity);
assert(fabricLightResponse("satin").sheenRoughness<fabricLightResponse("cotton").sheenRoughness);
assert.deepEqual(fabricLightResponse("invalid"),fabricLightResponse("inherit"));
console.log("PASS six distinct textile light response profiles and dielectric reflection bounds");

assert(crownRelief("swept",0,.5)>crownRelief("swept",Math.PI,.5));
assert(crownRelief("part",.65,.5)>crownRelief("part",.65+Math.PI,.5));
for(const style of HAIR_STYLES.slice(1))for(let i=0;i<=360;i++){const a=i*Math.PI/180;assert.equal(crownRelief(style.id,a,1.2),0);assert(Math.abs(crownRelief(style.id,a,.5)-crownRelief(style.id,a+2*Math.PI,.5))<1e-12);}

assert.equal(hairEdgeCoverage(0),0);
assert.equal(hairEdgeCoverage(HAIR_EDGE.low),0);
assert.equal(hairEdgeCoverage(HAIR_EDGE.high),1);
assert.equal(hairEdgeCoverage(1),1);
assert.equal(hairEdgeCoverage(NaN),0);
let previousCoverage=0,partialSamples=0;
for(let i=0;i<=1000;i++){const c=hairEdgeCoverage(i/1000);assert(c>=previousCoverage&&c<=1);if(c>0&&c<1)partialSamples++;previousCoverage=c;}
assert(partialSamples<=320);
console.log("PASS restrained hair volume and "+partialSamples+" partial-coverage samples in narrow edge response");

assert.deepEqual(CORNER_CHANNELS,["lipCornerUp","lipCornerDown"]);
assert.deepEqual(cornerMix([0,0],{}),[0,0]);
assert.deepEqual(cornerMix([1,0],{}),[1,0]);
assert.deepEqual(cornerMix([0,1],{}),[0,1]);
assert(cornerMix([1,0],{round:1,jaw:1})[0]<.14);
assert.deepEqual(cornerMix([1,1],{press:1}),[0,0]);
assert(Math.abs(cornerMix([1,0],{press:.8})[0]-.0848)<1e-12);
assert(Math.abs(cornerMix([1,0],{round:.85})[0]-.388)<1e-12);
let cornerSamples=0;
for(let a=0;a<=10;a++)for(let b=0;b<=10;b++)for(let j=0;j<=10;j++)for(const shape of ["round","press","spread"]){
 const w=[a/10,b/10],speech={jaw:j/10,[shape]:j/10},out=cornerMix(w,speech);
 assert(out.every((v,k)=>Number.isFinite(v)&&v>=0&&v<=w[k]+1e-12));
 if(j){const prev=cornerMix(w,{jaw:(j-1)/10,[shape]:(j-1)/10});assert(out.every((v,k)=>v<=prev[k]+1e-12&&prev[k]-v<=(shape==="press"?.19:.088)));}
 if(shape==="press"){assert(out.every((v,k)=>v<=w[k]*(1-j/10)+1e-12));if(j===10)assert.deepEqual(out,[0,0]);}
 cornerSamples++;
}
console.log("PASS "+cornerSamples+" independent corner and speech mixing states");

assert.equal(SMILE_CHEEK_CHANNEL,"smileCheekLift");
assert.equal(smileCheekMix([1,0]),1);
assert.equal(smileCheekMix([0,1]),0);
assert.equal(smileCheekMix([1,0],{jaw:1,round:1}),.88);
let cheekSamples=0;
for(let a=0;a<=20;a++)for(let b=0;b<=20;b++)for(let j=0;j<=20;j++){
 const w=[a/20,b/20],jaw=j/20,v=smileCheekMix(w,{jaw});
 assert(Number.isFinite(v)&&v>=0&&v<=w[0]+1e-12);
 assert.equal(v,smileCheekMix(w,{jaw,round:1,press:1}));
 if(j){const p=smileCheekMix(w,{jaw:(j-1)/20});assert(p>=v-1e-12&&p-v<=.006001);}
 cheekSamples++;
}
console.log("PASS "+cheekSamples+" independent cheek and jaw mixing states");

assert.equal(SPEECH_CORRECTION_CHANNELS.length,2);
assert.deepEqual(speechCorrectionMix([1,1]),[0,0]);
assert.deepEqual(speechCorrectionMix([1,1],{round:1,press:1}),[.78,.78]);
let releaseSamples=0;
for(let a=0;a<=10;a++)for(let b=0;b<=10;b++)for(let r=0;r<=10;r++)for(let p=0;p<=10;p++){
 const w=[a/10,b/10],round=r/10,press=p/10,v=speechCorrectionMix(w,{round,press});
 assert(v.every((x,k)=>Number.isFinite(x)&&x>=0&&x<=w[k]*.78+1e-12));
 assert.deepEqual(v,speechCorrectionMix(w,{round:press,press:round}));
 if(r){const q=speechCorrectionMix(w,{round:(r-1)/10,press});assert(v.every((x,k)=>x>=q[k]-1e-12&&x-q[k]<=.078001));}
 releaseSamples++;
}
console.log("PASS "+releaseSamples+" local speech and expression release combinations");
