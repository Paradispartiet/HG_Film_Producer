import * as THREE from "three";
import {EXPRESSION_NAMES,expressionDeltas,expressionWeights,expressionNormalDeltas,CORNER_CHANNELS,cornerArticulation,cornerMix,SMILE_CHEEK_CHANNEL,smileCheekArticulation,smileCheekMix,SPEECH_CORRECTION_CHANNELS,speechExpressionCorrection,speechCorrectionMix} from "./filmwork-actor-expression-data.mjs";
export function prepareCandidateExpression(mesh,centers,retained){
 const g=mesh.geometry,p=g.getAttribute("position");
 const d=expressionDeltas({count:p.count,position:(i,k)=>p.getComponent(i,k),centers,retained:new Set(retained)});
 const corners=cornerArticulation({count:p.count,position:(i,k)=>p.getComponent(i,k),retained:new Set(retained)});
 const cheek=smileCheekArticulation({count:p.count,position:(i,k)=>p.getComponent(i,k),retained:new Set(retained),centers,landmarks:corners.landmarks});
 const correction=speechExpressionCorrection({count:p.count,position:(i,k)=>p.getComponent(i,k),retained:new Set(retained),fields:d.values,landmarks:corners.landmarks});
 const before={...mesh.morphTargetDictionary},weights=mesh.morphTargetInfluences.slice();
 if(!g.morphTargetsRelative||before.mouthOpen===undefined||before.lidClose===undefined||g.morphAttributes.position.length!==g.morphAttributes.normal.length)throw Error("Expected independent mouth and eyelid rigs");
 const normalFields=d.values.map(values=>expressionNormalDeltas({count:p.count,position:(i,k)=>p.getComponent(i,k),indices:retained,values}));
 EXPRESSION_NAMES.forEach((name,i)=>{
  const a=new THREE.BufferAttribute(d.values[i],3),n=new THREE.BufferAttribute(normalFields[i].values,3);
  a.name=n.name=name;g.morphAttributes.position.push(a);g.morphAttributes.normal.push(n);
 });
 const cornerNormals=corners.values.map(values=>expressionNormalDeltas({count:p.count,position:(i,k)=>p.getComponent(i,k),indices:retained,values}));
 CORNER_CHANNELS.forEach((name,i)=>{
  const a=new THREE.BufferAttribute(corners.values[i],3),n=new THREE.BufferAttribute(cornerNormals[i].values,3);
  a.name=n.name=name;g.morphAttributes.position.push(a);g.morphAttributes.normal.push(n);
 });
 const cheekNormal=expressionNormalDeltas({count:p.count,position:(i,k)=>p.getComponent(i,k),indices:retained,values:cheek.values});
 const cheekPositionAttribute=new THREE.BufferAttribute(cheek.values,3),cheekNormalAttribute=new THREE.BufferAttribute(cheekNormal.values,3);
 cheekPositionAttribute.name=cheekNormalAttribute.name=SMILE_CHEEK_CHANNEL;
 g.morphAttributes.position.push(cheekPositionAttribute);g.morphAttributes.normal.push(cheekNormalAttribute);
 const correctionNormals=correction.values.map(values=>expressionNormalDeltas({count:p.count,position:(i,k)=>p.getComponent(i,k),indices:retained,values}));
 SPEECH_CORRECTION_CHANNELS.forEach((name,i)=>{
  const a=new THREE.BufferAttribute(correction.values[i],3),n=new THREE.BufferAttribute(correctionNormals[i].values,3);a.name=n.name=name;
  g.morphAttributes.position.push(a);g.morphAttributes.normal.push(n);
 });
 mesh.updateMorphTargets();
 for(const [name,i] of Object.entries(before)){if(mesh.morphTargetDictionary[name]!==i)throw Error("Existing morph remapped");mesh.morphTargetInfluences[i]=weights[i];}
 const indices=EXPRESSION_NAMES.map(name=>mesh.morphTargetDictionary[name]);
 const cornerIndices=CORNER_CHANNELS.map(name=>mesh.morphTargetDictionary[name]);
 const cheekIndex=mesh.morphTargetDictionary[SMILE_CHEEK_CHANNEL];
 const correctionIndices=SPEECH_CORRECTION_CHANNELS.map(name=>mesh.morphTargetDictionary[name]);
 let selected="neutral",strength=0;
 const syncArticulation=()=>{
  const read=name=>mesh.morphTargetInfluences[mesh.morphTargetDictionary[name]]??0;
  const w=cornerMix(indices.map(i=>mesh.morphTargetInfluences[i]),{jaw:read("mouthOpen"),round:read("lipRound"),spread:read("lipSpread"),press:read("lipPress")});
  cornerIndices.forEach((i,k)=>mesh.morphTargetInfluences[i]=w[k]);
  mesh.morphTargetInfluences[cheekIndex]=smileCheekMix(indices.map(i=>mesh.morphTargetInfluences[i]),{jaw:read("mouthOpen")});
  const release=speechCorrectionMix(indices.map(i=>mesh.morphTargetInfluences[i]),{round:read("lipRound"),press:read("lipPress")});
  correctionIndices.forEach((i,k)=>mesh.morphTargetInfluences[i]=release[k]);
 };
 const apply=w=>indices.forEach((i,k)=>mesh.morphTargetInfluences[i]=Number.isFinite(w?.[k])?Math.max(0,Math.min(1,w[k])):0);
 return {syncArticulation,set(id,intensity){selected=id;strength=Number.isFinite(intensity)?Math.max(0,Math.min(1,intensity)):0;apply(expressionWeights(id,strength));syncArticulation();},setTimeline(pose){selected=pose.activity;strength=Math.max(0,...pose.weights.map(v=>Number.isFinite(v)?Math.max(0,Math.min(1,v)):0));apply(pose.weights);syncArticulation();},
 info:()=>({id:selected,intensity:strength,weights:indices.map(i=>mesh.morphTargetInfluences[i]),affected:d.affected,max:d.max,normalAffected:normalFields.map(n=>n.affected),normalMax:normalFields.map(n=>n.max),articulation:{method:"bilateral-corner-morph-v1",weights:cornerIndices.map(i=>mesh.morphTargetInfluences[i]),affected:corners.affected,max:corners.max,landmarks:corners.landmarks,lipLandmarks:corners.lipLandmarks,profile:corners.profile,normalAffected:cornerNormals.map(n=>n.affected)},smileCheek:{method:"orbital-cheek-lift-v1",weight:mesh.morphTargetInfluences[cheekIndex],affected:cheek.affected,sides:cheek.sides,sideLift:cheek.sideLift,max:cheek.max,normalAffected:cheekNormal.affected},speechCorrection:{method:"local-expression-release-v1",weights:correctionIndices.map(i=>mesh.morphTargetInfluences[i]),affected:correction.affected,max:correction.max,normalAffected:correctionNormals.map(n=>n.affected)},method:"candidate-expression-morph"})};
}
