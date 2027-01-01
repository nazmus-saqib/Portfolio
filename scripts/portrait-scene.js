// Offline artwork for the introduction. The browser loads only the final WebP.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createCharacter } from '../src/character.js';

const scene = new T.Scene();
const camera = new T.OrthographicCamera(-1.79,1.79,1.48,-1.48,.1,30);
camera.position.set(0,3.17,9);
camera.lookAt(0,.74,0);
const renderer = new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
renderer.setSize(860,712);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.toneMapping=T.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.15;
scene.add(new T.HemisphereLight(0xffffff,0xc2d1f1,1.68));
function light(x,y,z,color,intensity) {
  const l=new T.DirectionalLight(color,intensity);
  l.position.set(x,y,z);
  scene.add(l);
  return l;
}
const key=light(-3,6,4,0xfff9ee,3.2);
key.castShadow=true;
key.shadow.mapSize.set(2048,2048);
Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,far:20});
key.shadow.bias=-.0002;
key.shadow.normalBias=.009;
light(3,4,-4,0xa8e5ff,3.8);
light(4,1,3,0xaeccff,1);
function put(parent,geometry,point,color) {
  const m=new T.Mesh(geometry,new T.MeshStandardMaterial({color,roughness:.64}));
  m.position.set(...point);
  m.castShadow=m.receiveShadow=true;
  parent.add(m);
  return m;
}
const box=(parent,dims,point,color,r=.018)=>put(parent,new RoundedBoxGeometry(...dims,3,r),point,color);
function group(x,y,z,yaw) {
  const g=new T.Group();
  g.position.set(x,y,z);g.rotation.y=yaw;scene.add(g);
  return g;
}
const disk=(r,h,y,c)=>put(scene,new T.CylinderGeometry(r,r,h,96),[0,y,0],c);
disk(1.43,.15,-.123,0x1a6396);
disk(1.49,.11,-.05,0x8fc5e5);
disk(1.49,.03,.016,0xd3eaf5);
const {person,leftArm,rightArm,personBody}=createCharacter();
person.position.set(-.05,-.067,.39);
person.rotation.y=-.21;
leftArm.rotation.z=-.11;
rightArm.rotation.z=.10;
personBody.rotation.x=-.065;
scene.add(person);
// Network cabinet with three switches, link lights and patch leads.
const rack=group(-.91,.036,-.11,.51);
box(rack,[.74,1.17,.65],[0,.59,0],0x102e51,.055);
box(rack,[.78,.08,.7],[0,1.165,0],0x254667);
box(rack,[.65,1.05,.035],[0,.585,.325],0x061e39);
for(let i=0;i<3;i++) {
 const y=.955-i*.243;
 box(rack,[.6,.194,.072],[0,y,.35],0x3181b4);
 box(rack,[.56,.148,.055],[0,y,.373],0x102341);
 for(let j=0;j<5;j++){
   box(rack,[.057,.051,.017],[j*.078-.085,y,.41],0x8ca8ba,.005);
   box(rack,[.034,.028,.012],[j*.078-.085,y,.42],0x091f36,.002);
 }
 box(rack,[.09,.033,.018],[-.195,y,.414],0x18e7b0,.003);
}
for(let i=0;i<4;i++)box(rack,[.48,.018,.014],[0,.14+i*.049,.35],0x5780a1);
for (let i=0;i<2;i++) {
 const x=.069+i*.078;
 const path=new T.CatmullRomCurve3([[x,.95,.42],[x,.91,.58],[x-.035,.72,.61],[x-.155,.485,.54],[x-.155,.471,.42]].map(v=>new T.Vector3(...v)));
 put(rack,new T.TubeGeometry(path,28,.015,12),[0,0,0],i?0x0996dc:0x16c8af);
}
// Packing tape, shipping label and barcode.
function parcel(x,y,z,scale,angle) {
 const g=group(x,y,z,angle); g.scale.setScalar(scale);
 box(g,[.73,.58,.64],[0,.29,0],0xc58349,.027);
 box(g,[.14,.26,.65],[0,.458,0],0xf9c57d,.004);
 box(g,[.28,.16,.012],[-.135,.205,.325],0xf9f4e9,.005);
 for(let i=0;i<7;i++) box(g,[i%3?.012:.024,.079,.005],[i*.031-.222,.205,.333],0x17324e,.002);
 box(g,[.25,.008,.18],[.196,.584,-.08],0xfffaf3,.002);
}
parcel(.88,.035,-.03,1.18,-.58);
parcel(.9,.722,-.08,.84,-.30);
parcel(.61,.036,.81,.71,.32);
// A raised completion mark.
const badge=group(1.02,1.62,-.15,-.25);
const plate=put(badge,new T.CylinderGeometry(.245,.245,.085,64),[0,0,0],0x009e92);
plate.rotation.x=Math.PI/2;
badge.rotation.x=-.19;
const stroke = new T.CurvePath();
const points=[[-.116,0],[-.028,-.084],[.121,.085]].map(([x,y])=>new T.Vector3(x,y,.058));
for(let i=0;i<2;i++) stroke.add(new T.LineCurve3(points[i],points[i+1]));
put(badge,new T.TubeGeometry(stroke,32,.03,16),[0,0,0],0xffffff);
for(const p of points) put(badge,new T.SphereGeometry(.03,16,12),p.toArray(),0xffffff);
renderer.render(scene,camera);
document.body.append(renderer.domElement);
