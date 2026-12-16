import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import * as T from 'three';
import { HumanAvatar,loadHumanPackage } from '../viewer/vendor/human/runtime';
import { hairStyles } from '../viewer/hair-catalog';
import { fitHair } from '../viewer/hair';
import { BodyField } from '../viewer/body-field.mjs';

const pkg=await loadHumanPackage('app/src/main/assets/human',{
  fetch:async url=>Uint8Array.from(await fs.readFile(url)).buffer,loadTexture:async()=>new T.Texture()
});
const avatar=new HumanAvatar(pkg);
await avatar.setConfig({gender:0,hair:null});
const head=avatar.bones.find(b=>/Head$/.test(b.name));
const neutral=head.quaternion.clone(), normal=new Float32Array(3);
const body=avatar.bodySurface;
const field=new BodyField(body.mesh.geometry.attributes.position.array,body.indices,.006);
const p=new T.Vector3(),q=new T.Vector3();
for(const name of ['Side-parted hair','Butterfly cut','Long bob (Lob)','Straight hair','Tight curls','Side braid','High ponytail']){
  const rows=[];
  const groom=fitHair(avatar,hairStyles[name],'#4e362c',({start,centers,free,pin})=>{
    if(free)rows.push({start,steps:centers.length-1,pin});
  });
  const mesh=head.children.find(o=>o.name==='Active scalp groom'),buffer=mesh.geometry.attributes.position;
  let endMotion=0;
  for(let frame=0;frame<360;frame++){
    head.quaternion.copy(neutral);
    if(frame<60)head.rotateZ(.27*Math.sin(2*Math.PI*frame/60));
    avatar.group.updateMatrixWorld(true);
    const old=frame===359?buffer.array.slice():null;
    groom.tick(1/60);
    if(old)for(let j=0;j<buffer.count;j++){
      p.fromArray(old,j*3).applyMatrix4(mesh.matrixWorld);
      q.fromBufferAttribute(buffer,j).applyMatrix4(mesh.matrixWorld);
      endMotion=Math.max(endMotion,p.distanceTo(q));
    }
  }
  let depth=0, penetrating=0, count=0;
  for(const row of rows)for(let j=Math.max(2,Math.ceil(row.steps*row.pin)+1);j<=row.steps;j++){
    for(let k=0;k<3;k++){
      p.fromBufferAttribute(buffer,row.start+j*3+k).applyMatrix4(mesh.matrixWorld);
      const d=field.sample(p.x,p.y,p.z,normal);
      depth=Math.max(depth,-d);penetrating+=d<-.006;count++;
    }
  }
  console.log(name,{vertices:count,deeperThan6mm:penetrating,maximumDepthMm:+(1000*depth).toFixed(2),lastFrameDisplacementMm:+(1000*endMotion).toFixed(4)});
  assert.equal(penetrating,0,name+' penetrates reference field by over one voxel');
  assert.ok(endMotion<.0001,name+' failed to settle');
  groom.dispose();
}
avatar.dispose();
