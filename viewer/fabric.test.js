import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import * as T from 'three';
import {HumanAvatar, loadHumanPackage} from './vendor/human/runtime';
import {Cloth} from './cloth.mjs';
import {makeDress,dresses} from './dresses';
import {wardrobe} from './wardrobe-catalog';
import {fitWardrobe} from './wardrobe-fit';
import {fabricUV} from './wardrobe-fabric';
import {FittingChair} from './chair';
import {FittingInteraction} from './interaction';
import {reachLimb} from './limb-motion';
import {FabricSession} from './fabric-session';

// Use the production loader and fitted outfits. Only texture decoding needs a browser.
const pkg=await loadHumanPackage('app/src/main/assets/human',{
  fetch:async url=>Uint8Array.from(await fs.readFile(url)).buffer,
  loadTexture:async()=>new T.Texture()
});
const avatar=new HumanAvatar(pkg),scene=new T.Scene();
scene.add(avatar.group);
for(const outfit of pkg.manifest.proxies.filter(m=>m.kind==='clothes' && m.id!=='shoes01')){
  await avatar.setConfig({gender:outfit.id.startsWith('female')?0:1,clothes:[outfit.id,'shoes01']});
  const mask=avatar.bodySurface.mesh.geometry.index;
  const session=new FabricSession(avatar,scene),cloth=session.cloth;
  for(let i=0;i<60;i++)cloth.step();
  assert(cloth.pos.every(Number.isFinite));assert.equal(cloth.damage,0,'Default load tore '+outfit.id);
  const id=cloth.free.findIndex((movable,i)=>movable && cloth.rest[i*3+1]>.5);
  const corner=cloth.faces.indexOf(id), weights=[0,0,0];
  weights[corner%3]=1;
  const target=[cloth.pos[id*3]+.42,cloth.pos[id*3+1],cloth.pos[id*3+2]+.24];
  cloth.handles.set(1,{id,face:Math.floor(corner/3),weights,target});
  for(let i=0;i<12;i++)cloth.step();
  assert(cloth.damage>0);assert(cloth.lips.length>0);
  assert.equal(cloth.faces.length,cloth.pattern.length,'A tear removed triangles');
  session.sync();
  assert(session.threads.length>0,'Open edges should have strands');
  assert(session.fray.geometry.attributes.position.array.every(Number.isFinite));
  const threadPositions=session.fray.geometry.attributes.position.array.slice();
  session.sync();
  assert.deepEqual(session.fray.geometry.attributes.position.array,threadPositions);
  const normals=session.mesh.geometry.attributes.normal;
  const islands=new Map();
  session.particles.forEach((id,i)=>{
    const v=new T.Vector3().fromBufferAttribute(normals,i);
    if(islands.has(id))assert.deepEqual(v,islands.get(id),'UV seam separated the shading');
    islands.set(id,v);
  });
  const damage=cloth.damage;
  assert(cloth.undo());assert.equal(cloth.damage,damage-1);
  session.paused=true;
  const before=cloth.pos.slice();
  assert.equal(session.tick(.05,()=>{}),false);assert.deepEqual(cloth.pos,before);
  cloth.reset();session.sync();assert.deepEqual(cloth.faces,cloth.pattern);assert.deepEqual(cloth.pos,cloth.initial);
  assert.equal(session.threads.length,0);
  assert.equal(cloth.contactEdges.length,0);
  session.dispose();assert.equal(avatar.bodySurface.mesh.geometry.index,mask);assert(session.original.visible);
  console.log('PASS',outfit.id);
}
// A pose or shape refit must carry torn particles and their undo positions
// into the new garment frame without resetting the edit.
await avatar.setConfig({gender:0,clothes:['female_casualsuit01']});
const edited=new FabricSession(avatar,scene);
const cloth=edited.cloth;
const seam=cloth.a.findIndex((id,i)=>cloth.free[id] && cloth.split(id,cloth.b[i]));
assert(seam>=0);
const slitPanel=cloth.panel[cloth.origin[cloth.lips[0]]];
assert(cloth.support.some((s,i)=>s===1 && cloth.panel[cloth.origin[i]]===slitPanel),
  'One split must not release the whole shirt');
assert(cloth.lips.every(id=>cloth.support[id]===0));
assert(cloth.contactEdges.length>0);
cloth.pos[cloth.pos.length-1]+=.018;
const faces=cloth.faces.slice(), offsets=cloth.pos.map((v,i)=>v-cloth.rest[i]);
edited.dispose();
await avatar.setConfig({height:.72,weight:.65});
const restored=new FabricSession(avatar,scene,{cloth,paused:true});
assert(restored.paused);
assert.deepEqual(cloth.faces,faces);
assert(cloth.pos.every(Number.isFinite));
assert.ok(cloth.pos.every((v,i)=>Math.abs((v-cloth.rest[i])-offsets[i])<.08),
  'Resizing preserves fabric offsets with bounded collision corrections');
assert(cloth.undo());
assert.equal(cloth.damage,0);
// Pull the real shirt at its remaining shoulder attachments after the first cut.
assert(cloth.split(cloth.a[seam],cloth.b[seam]));
const highest=cloth.free.reduce((best,free,i)=>!free && (best<0 || cloth.pos[3*i+1]>cloth.pos[3*best+1])?i:best,-1);
const shirt=cloth.panel[highest];
let pulls=0;
while(true){
  const pin=cloth.free.findIndex((free,i)=>!free && cloth.panel[cloth.origin[i]]===shirt);
  if(pin<0)break;
  pullPin(cloth,pin);
  assert(++pulls<=cloth.initialFree.length);
}
assert(pulls>=2,'Shoulders release locally in separate pulls');
assert(cloth.attached.every((attached,i)=>cloth.panel[cloth.origin[i]]!==shirt || !attached));
for(let i=0;i<360;i++)cloth.step();
let totalHeight=0,shirtParticles=0;
cloth.origin.forEach((origin,i)=>{
  if(cloth.panel[origin]===shirt){totalHeight+=cloth.pos[3*i+1];shirtParticles++;}
});
assert(totalHeight/shirtParticles<.04,'Released shirt must settle on the floor around the fitted model');
const dropped=cloth.pos.slice();
avatar.bones[0].position.x+=.2;avatar.group.updateMatrixWorld(true);
restored.followPose();
assert(cloth.pos.every((v,i)=>cloth.attached[Math.floor(i/3)] || v===dropped[i]));
console.log('PASS released the fitted shirt in',pulls,'shoulder pulls');
const interaction=new FittingInteraction(avatar,new T.PerspectiveCamera(),new EventTarget(),{},()=>{});
interaction.refit(false);
restored.followPose();
const chair=new FittingChair(scene);
const shape=avatar.bodySurface.mesh.geometry.attributes;
const skinBefore=shape.position.array.slice(),normalsBefore=shape.normal.array.slice();
const damageBefore=cloth.damage,historyBefore=cloth.history.length,restBefore=cloth.rest.slice();
const facesBeforeSit=cloth.faces.slice();
const hipsBefore=interaction.named.Hips.position.clone();
chair.sit(interaction);
assert.ok(chair.seat.y>.2 && chair.seat.y<.65);
assert.ok(shape.position.array.every(Number.isFinite));
assert.ok(shape.position.array.some((v,i)=>v!==skinBefore[i]),'Sitting compresses supported skin');
restored.followPose();
assert.equal(cloth.damage,damageBefore);
assert.equal(cloth.history.length,historyBefore);
assert.deepEqual(cloth.faces,facesBeforeSit);
const detached=(v,i)=>cloth.attached[Math.floor(i/3)] || v===restBefore[i];
assert.ok(cloth.rest.every(detached),'Loose panels keep their spring lengths');
assert.ok(cloth.pos.every((v,i)=>cloth.attached[Math.floor(i/3)] || v===dropped[i]));
const leg=interaction.limbs.LeftLeg;
const knee=leg.lower.getWorldPosition(new T.Vector3());
reachLimb(leg,knee.clone().add(new T.Vector3(0,0,1)));
assert.ok(leg.angles[3]<10 && leg.lower.getWorldPosition(new T.Vector3()).distanceTo(knee)<1e-6);
chair.stand(interaction);
assert.deepEqual(shape.position.array,skinBefore);assert.deepEqual(shape.normal.array,normalsBefore);
assert.deepEqual(interaction.named.Hips.position,hipsBefore);
assert.deepEqual(leg.angles,leg.restAngles);
chair.dispose();interaction.dispose();
console.log('PASS seated knee movement, contact deformation, torn fabric and standing restoration');
restored.dispose();

for(const gender of [0,1]){
  await avatar.setConfig({gender,clothes:['shoes01'],detail:{breastSize:gender===0?1:0}});
  for(const style of Object.values(dresses)){
    const dress=makeDress(avatar,style);
    if(gender===0){
      const {position,uv}=dress.geometry.attributes;
      const front=new Map();
      for(let i=0;i<position.count;i++){
        const v=uv.getY(i);
        front.set(v,Math.max(front.get(v)??-Infinity,position.getZ(i)));
      }
      const depths=[...front.values()].slice(-dress.geometry.userData.normalSeams.length/2+24);
      const step=Math.max(...depths.slice(1).map((z,i)=>z-depths[i]));
      console.log(style.name,'maximum forward step (mm)',(1000*step).toFixed(1));
      assert.ok(step<.016,'Bodice should bridge the fold below the bust');
    }
    avatar.group.add(dress);
    const session=new FabricSession(avatar,scene);
    for(let i=0;i<60;i++)session.cloth.step();
    assert(session.cloth.pos.every(Number.isFinite));
    assert.equal(session.cloth.damage,0);
    session.dispose();dress.removeFromParent();dress.geometry.dispose();dress.material.dispose();
  }
}
for(const shape of [{height:.32,weight:.82,detail:{shoulders:-1}}, {height:.83,weight:.24,detail:{shoulders:1}}]){
  await avatar.setConfig({gender:0,clothes:[],...shape});
  for(const [id,style] of Object.entries(wardrobe)){
    const mesh=fitWardrobe(avatar,style);
    assert(mesh.geometry.attributes.position.array.every(Number.isFinite),id+' has invalid fitted positions');
    assert(mesh.geometry.attributes.skinWeight.array.every(Number.isFinite),id+' has invalid skin weights');
    avatar.group.add(mesh);
    const session=new FabricSession(avatar,scene);
    assert.equal(session.original,mesh);
    assert.equal(session.material.map,mesh.material.map);
    if(style.tailoring){
      const {uv}=mesh.geometry.attributes;
      const {panel,sourceVertex}=session.cloth, bodice=new Set();
      const bands=['top','sleeve'].map(tile=>[0,1].map(v=>fabricUV(tile,0,v,style.tailoring)[1]));
      for(let i=0;i<sourceVertex.length;i++){
        const v=uv.getY(sourceVertex[i]);
        if(bands.some(([lo,hi])=>v>=lo-1e-7 && v<=hi+1e-7))bodice.add(panel[i]);
      }
      assert.equal(bodice.size,1,id+' has a disconnected blouse panel or sleeve');
    }
    for(let i=0;i<20;i++)session.cloth.step();
    assert(session.cloth.pos.every(Number.isFinite),id+' has invalid cloth positions');
    assert.equal(session.cloth.damage,0,id+' tore without a pull');
    session.dispose();
    mesh.removeFromParent();mesh.geometry.dispose();mesh.material.map.dispose();mesh.material.dispose();
  }
}
// A clipped blouse changes triangle identities at large body sizes. Preserve
// the edited fabric's material coordinates, tear topology and undo state.
for(const [id,style] of Object.entries(wardrobe).filter(([,style])=>style.tailoring)){
  await avatar.setConfig({gender:0,clothes:[],detail:{breastSize:0,hips:0}});
  const old=fitWardrobe(avatar,style);avatar.group.add(old);
  const edited=new FabricSession(avatar,scene);
  const cloth=edited.cloth;
  assert.ok(cloth.a.some((v,i)=>cloth.free[v]&&cloth.split(v,cloth.b[i])));
  const expected=cloth.faces.slice(),damage=cloth.damage,history=cloth.history.length;
  const saved={cloth,paused:true,template:edited.original.geometry.clone()};
  edited.dispose();old.removeFromParent();old.geometry.dispose();old.material.map.dispose();old.material.dispose();
  await avatar.setConfig({detail:{breastSize:1,hips:1}});
  const next=fitWardrobe(avatar,style);avatar.group.add(next);
  const resized=new FabricSession(avatar,scene,saved);
  assert.deepEqual(cloth.faces,expected,id+' changed tear topology');
  assert.equal(cloth.damage,damage);assert.equal(cloth.history.length,history);
  assert.ok(cloth.pos.every(Number.isFinite),id+' invalid refitted particles');
  assert.equal(resized.pattern.length,cloth.faces.length);
  assert.equal(resized.uv.count,resized.original.geometry.attributes.position.count);
  for(let i=0;i<120;i++)cloth.step();
  assert.equal(cloth.damage,damage,id+' tears spontaneously after resize');
  assert.ok(cloth.undo());
  resized.dispose();next.removeFromParent();next.geometry.dispose();next.material.map.dispose();next.material.dispose();
}
console.log('PASS preserved edited blouses at maximum breast and hip size');
console.log('PASS fitted wardrobe and Fabric Lab on two body shapes');
avatar.dispose();

// Two panels meet at particle 2. Splitting the last stitch frees the lower panel.
const sample=new Cloth([-.1,1,0,.1,1,0,0,.8,0,-.1,.6,0,.1,.6,0],
  [0,1,2,2,4,3],{sample:()=>1});
sample.settings.wind=0;
assert(sample.split(2,3));
assert(sample.support.every((s,i)=>sample.attached[i]||s===0));
for(let i=0;i<180;i++)sample.step();
assert(sample.pos[3*3+1]<.02,'Detached hem must reach the floor');
assert.equal(sample.pos[1],1,'Upper panel stays pinned');
assert(sample.undo());assert(sample.support.every(Boolean));
console.log('PASS fitted dresses and detached-panel gravity');

// Re-grab through the same face/weight/target interface used by Fabric Lab.
function pullPin(cloth,pin){
  const corner=cloth.faces.indexOf(pin),weights=[0,0,0];
  weights[corner%3]=1;
  const start=Array.from(cloth.pos.subarray(3*pin,3*pin+3));
  cloth.handles.set(1,{id:pin,face:Math.floor(corner/3),weights,start,target:[start[0]+.25,start[1]-.1,start[2]]});
  for(let i=0;i<30&&!cloth.free[pin];i++)cloth.step();
  cloth.handles.clear();
  assert(cloth.free[pin],'Pulling the shoulder must release its attachment');
}
const sling=new Cloth([-.18,1,0,.18,1,0,0,.65,.08],[0,1,2],{sample:()=>1});
sling.settings.wind=0;
pullPin(sling,0);
assert.equal(sling.free[1],0);
pullPin(sling,1);
assert(sling.free.every(Boolean));
assert(sling.undo());assert.equal(sling.free[0],1);assert.equal(sling.free[1],0);
pullPin(sling,1);
for(let i=0;i<300;i++)sling.step();
assert(sling.pos.every((v,i)=>i%3!==1 || v<.025),'The whole unpinned garment must reach the floor');
sling.reset();assert.deepEqual(Array.from(sling.free),[0,0,1]);
console.log('PASS final shoulder release, gravity, undo and repair');
