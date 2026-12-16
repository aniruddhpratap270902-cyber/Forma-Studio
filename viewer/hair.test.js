import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import * as T from 'three';
import { HumanAvatar, loadHumanPackage } from '../viewer/vendor/human/runtime';
import { fitHair } from '../viewer/hair';
import { hairStyles } from '../viewer/hair-catalog';

const pkg = await loadHumanPackage('app/src/main/assets/human', {
  fetch: async url => Uint8Array.from(await fs.readFile(url)).buffer,
  loadTexture: async () => new T.Texture()
});
const avatar = new HumanAvatar(pkg);
await avatar.setConfig({gender:0,hair:null});
// Refinement appends vertices after the original MakeHuman UV vertices.
// Confirm that they participate in the same expression channels as the rig.
const faceMesh=avatar.bodySurface.mesh;
const firstSplit=avatar.mh.length;
for(const channel of ['eye-left-closure','eye-right-closure','mouth-corner-puller']){
  avatar.setExpression(channel,1);
  const index=faceMesh.morphTargetInfluences.indexOf(1);
  assert.ok(index>=0,channel);
  const delta=faceMesh.geometry.morphAttributes.position[index];
  let moving=0;
  for(let i=firstSplit;i<delta.count;i++){
    const d=Math.hypot(delta.getX(i),delta.getY(i),delta.getZ(i));
    assert.ok(Number.isFinite(d));
    if(d>1e-5)moving++;
  }
  assert.ok(moving>0,channel+' missing on refined mesh');
  console.log(channel,moving,'moving split vertices');
  avatar.setExpression(channel,0);
}
const head = avatar.bones.find(b => /Head$/.test(b.name));
const headRest = head.quaternion.clone();
const entries = Object.entries(hairStyles);
let min = Infinity, max = 0, maxRootError=0, posedRootError=0, roots=0;
for(let i=0;i<100;i++){
  const [name,style] = entries[i % entries.length];
  const bindings=[];
  const groom = fitHair(avatar,style,'#4e362c',({start,binding,center,unit,centers})=>{
    if(binding){
      bindings.push({start,binding});
      const p=new T.Vector3();
      binding.indices.forEach((index,k)=>p.addScaledVector(avatar.bodySurface.mesh.getVertexPosition(index,new T.Vector3()),binding.weights[k]));
      const error=p.distanceTo(centers[0].clone().multiplyScalar(unit).add(center));
      maxRootError=Math.max(maxRootError,error);roots++;
      assert.ok(error<.00001,name+' rest root');
    }
  });
  assert.ok(groom,name);
  const [mesh] = head.children.filter(o => o.name === 'Active scalp groom');
  assert.ok(mesh,name);
  const triangles = mesh.geometry.index.count/3;
  min=Math.min(min,triangles);max=Math.max(max,triangles);
  for(const dt of [1/120,1/60,1/30]){
    head.rotation.z+=.03;
    avatar.group.updateMatrixWorld(true);
    groom.tick(dt);
    const actual=new T.Vector3(), expected=new T.Vector3(), vertex=new T.Vector3();
    for(const {start,binding} of bindings){
      expected.set(0,0,0);
      binding.indices.forEach((index,k)=>expected.addScaledVector(avatar.bodySurface.mesh.getVertexPosition(index,vertex),binding.weights[k]));
      actual.fromBufferAttribute(mesh.geometry.attributes.position,start+1).applyMatrix4(mesh.matrixWorld);
      posedRootError=Math.max(posedRootError,expected.distanceTo(actual));
    }
    assert.ok(posedRootError<.001,name+' posed root displacement');
    assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite),name);
  }
  groom.setClose(false);
  assert.ok(mesh.geometry.drawRange.count<mesh.geometry.index.count);
  groom.setClose(true);
  assert.equal(mesh.geometry.drawRange.count,mesh.geometry.index.count);
  let disposed = 0;
  for(const object of [mesh.geometry,mesh.material,mesh.material.map])
    object.addEventListener('dispose',()=>disposed++);
  groom.dispose();
  assert.equal(disposed,3);
  assert.ok(!head.children.some(o=>o.name==='Active scalp groom'));
  head.quaternion.copy(headRest);
  avatar.group.updateMatrixWorld(true);
}
console.log(entries.length+' catalogue entries, 100 switches, triangle range '+min+' to '+max);
console.log(roots+' bound rest roots, maximum residual '+(1000*maxRootError)+' mm');
console.log('Maximum posed root residual '+(1000*posedRootError)+' mm');
avatar.dispose();
