import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import * as T from 'three';
import {HumanAvatar, loadHumanPackage} from './vendor/human/runtime';
import {Cloth} from './cloth.mjs';
import {makeDress,dresses} from './dresses';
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
  const damage=cloth.damage;
  assert(cloth.undo());assert.equal(cloth.damage,damage-1);
  session.paused=true;
  const before=cloth.pos.slice();
  assert.equal(session.tick(.05,()=>{}),false);assert.deepEqual(cloth.pos,before);
  cloth.reset();session.sync();assert.deepEqual(cloth.faces,cloth.pattern);assert.deepEqual(cloth.pos,cloth.initial);
  session.dispose();assert.equal(avatar.bodySurface.mesh.geometry.index,mask);assert(session.original.visible);
  console.log('PASS',outfit.id);
}
for(const gender of [0,1]){
  await avatar.setConfig({gender,clothes:['shoes01']});
  for(const style of Object.values(dresses)){
    const dress=makeDress(avatar,style);
    avatar.group.add(dress);
    const session=new FabricSession(avatar,scene);
    for(let i=0;i<60;i++)session.cloth.step();
    assert(session.cloth.pos.every(Number.isFinite));
    assert.equal(session.cloth.damage,0);
    session.dispose();dress.removeFromParent();dress.geometry.dispose();dress.material.dispose();
  }
}
avatar.dispose();

// Two panels meet at particle 2. Splitting the last stitch frees the lower panel.
const sample=new Cloth([-.1,1,0,.1,1,0,0,.8,0,-.1,.6,0,.1,.6,0],
  [0,1,2,2,4,3],{sample:()=>1});
sample.settings.wind=0;
assert(sample.split(2,3));
for(let i=0;i<180;i++)sample.step();
assert(sample.pos[3*3+1]<.02,'Detached hem must reach the floor');
assert.equal(sample.pos[1],1,'Upper panel stays pinned');
assert(sample.undo());assert(sample.support.every(Boolean));
console.log('PASS fitted dresses and detached-panel gravity');
