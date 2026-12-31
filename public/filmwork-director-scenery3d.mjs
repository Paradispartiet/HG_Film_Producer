import * as THREE from "three";
import {normalizeProps} from "./filmwork-director-scenery.mjs";
function box(g,x,y,z,w,h,d,color,options={}){
 const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color,roughness:.82,...options}));
 m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;
}
function cylinder(g,x,y,z,r1,r2,h,color,options={}){
 const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,16),new THREE.MeshStandardMaterial({color,roughness:.8,...options}));
 m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;
}
function ball(g,x,y,z,rx,ry,rz,color){
 const m=new THREE.Mesh(new THREE.SphereGeometry(1,16,10),new THREE.MeshStandardMaterial({color,roughness:.92}));
 m.position.set(x,y,z);m.scale.set(rx,ry,rz);m.castShadow=true;m.receiveShadow=true;g.add(m);
}
function model(p,lightAllowed){
 const g=new THREE.Group(),c=p.color,dark=0x34312d,metal=0x54585b;
 const legs=(w,d,h)=>{for(const x of [-w,w])for(const z of [-d,d])box(g,x,h/2,z,.045,h,.045,c);};
 switch(p.type){
 case "chair":legs(.215,.215,.44);box(g,0,.47,0,.55,.07,.55,c);box(g,0,.77,-.24,.55,.55,.07,c);break;
 case "table":legs(.45,.25,.72);box(g,0,.76,0,1.05,.075,.65,c);break;
 case "sofa":for(const x of [-.6,.6])for(const z of [-.23,.23])box(g,x,.075,z,.08,.15,.08,dark);box(g,0,.35,0,1.45,.4,.65,c);box(g,0,.68,-.265,1.45,.55,.12,c);for(const x of [-.65,.65])box(g,x,.62,0,.15,.43,.65,c);for(const x of [-.31,.31])box(g,x,.57,.045,.60,.10,.48,c);break;
 case "crate":box(g,0,.29,0,.58,.58,.55,c);for(const z of [-.279,.279])for(const x of [-.23,.23])box(g,x,.29,z,.065,.58,.025,dark);for(const y of [.12,.46])box(g,0,y,.282,.58,.06,.035,dark);break;
 case "lamp":cylinder(g,0,.035,0,.2,.21,.07,metal);cylinder(g,0,.75,0,.023,.023,1.45,metal);cylinder(g,0,1.48,0,.11,.21,.28,c,{emissive:p.lit?0xf6c579:0x000000,emissiveIntensity:p.lit?.6:0});if(p.lit&&lightAllowed){const light=new THREE.PointLight(0xffca86,4,4,2);light.position.set(0,1.35,0);g.add(light);}break;
 case "door":box(g,0,1.03,0,.76,2.06,.09,c);for(const x of [-.41,.41]){box(g,x,1.08,0,.065,2.16,.12,dark);box(g,x,.04,0,.1,.08,.32,dark);}box(g,0,2.14,0,.88,.07,.12,dark);ball(g,.26,1.02,.065,.035,.035,.035,0xc9a35f);break;
 case "window":for(const x of [-.43,.43]){box(g,x,.86,0,.055,1.72,.07,c);box(g,x,.045,0,.1,.09,.28,dark);}box(g,0,1.42,0,.92,.61,.035,0x91b4ca,{emissive:0x557388,emissiveIntensity:.35});for(const y of [1.1,1.42,1.74])box(g,0,y,.025,.92,.045,.07,c);box(g,0,1.42,.025,.045,.64,.07,c);break;
 case "plant":cylinder(g,0,.18,0,.22,.16,.36,0x9a644e);cylinder(g,0,.36,0,.20,.20,.03,0x423b31);for(let i=0;i<7;i++){const a=i*2.4,h=.58+(i%3)*.13;ball(g,Math.cos(a)*.14,h,Math.sin(a)*.14,.11,.25,.095,c);}break;
 }
 g.name=p.id;g.position.set(p.x,0,p.z);g.rotation.y=p.rotation*Math.PI/180;g.scale.setScalar(p.scale);return g;
}
function release(group){group.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose();}if(o.isLight)o.dispose?.();});}
export function createScenery(scene){
 const root=new THREE.Group();root.name="Director set dressing";scene.add(root);let signature="",current=[];
 function sync(input){const props=normalizeProps(input),key=JSON.stringify(props);if(key===signature)return;signature=key;for(const o of [...root.children]){root.remove(o);release(o);}let lights=0;for(const p of props){const allow=p.lit&&lights<3;if(allow)lights++;root.add(model(p,allow));}current=props;}
 function info(){return {props:current.map(p=>({...p})),lights:Math.min(3,current.filter(p=>p.lit).length)};}
 function dispose(){for(const o of [...root.children]){root.remove(o);release(o);}scene.remove(root);signature="";current=[];}
 return {sync,info,dispose};
}
