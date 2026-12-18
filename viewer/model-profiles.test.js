import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import * as T from 'three';
import { HumanAvatar,loadHumanPackage } from './vendor/human/runtime';
import { DETAIL_SLIDERS } from './vendor/human/sliders';
import { restoreProfile,yunaTone,models,anatomy,hairColors,modelVoices } from './model-profiles';
import { koreanStyles } from './hair-catalog';
import { fitHair } from './hair';

const pkg=await loadHumanPackage('app/src/main/assets/human',{
  fetch:async url=>Uint8Array.from(await fs.readFile(url)).buffer,
  loadTexture:async()=>new T.Texture()
});
assert.equal(models.yuna.hair,Object.keys(koreanStyles)[21]);
assert.equal(models.yuna.tone,yunaTone);
const inherited={hair:models.female.hair,tone:7};
const custom={hair:'French bob',tone:1};
assert.deepEqual(restoreProfile('yuna',inherited,4),{hair:models.yuna.hair,tone:yunaTone});
assert.deepEqual(restoreProfile('yuna',custom,4),custom);
assert.deepEqual(restoreProfile('yuna',inherited,5),inherited);
assert.deepEqual(restoreProfile('female',inherited,4),inherited);
assert.equal(modelVoices.yuna,modelVoices.female);
const original=anatomy('female',{}), yuna=anatomy('yuna',{});
for(const key of Object.keys(yuna)){
  if(yuna[key]===original[key])continue;
  const slider=DETAIL_SLIDERS.find(s=>s.id===key);
  assert.ok(['eyes','head','nose','mouth','ears'].includes(slider.group),key);
  for(const target of yuna[key]>0?slider.pos:slider.neg)assert.ok(pkg.morphs.has(target),target);
}
assert.equal(anatomy('yuna',{sculpt:{jaw:.2}}).jaw,.2);
const avatar=new HumanAvatar(pkg);
const positions=()=>avatar.bodySurface.mesh.geometry.attributes.position.array;
await avatar.setConfig({gender:0,hair:null,detail:original});
const base=positions().slice();
await avatar.setConfig({detail:yuna});
const uncorrected=positions().slice();
await avatar.setConfig({faceProfile:'yuna',softIvory:true});
const top=avatar.metrics().height;
let changed=0;
for(let i=0;i<uncorrected.length;i+=3){
  if(positions()[i]===uncorrected[i] && positions()[i+1]===uncorrected[i+1] &&
    positions()[i+2]===uncorrected[i+2])continue;
  // Yuna's rebuild reshapes the whole head (skull, ears) and fades out over the
  // neck; the body below it moves by no more than float rounding.
  const moved=Math.hypot(positions()[i]-uncorrected[i],positions()[i+1]-uncorrected[i+1],positions()[i+2]-uncorrected[i+2]);
  if(uncorrected[i+1]<=top-.30)assert.ok(moved<1e-5,'correction below the neck');
  else if(uncorrected[i+1]<=top-.25)assert.ok(moved<6e-3,'neck blend should fade smoothly');
  else changed++;
  continue;
}
assert.ok(changed>100,'missing local face correction');
const corrected=positions().slice();
await avatar.setConfig({faceProfile:'yuna',softIvory:true});
assert.deepEqual(positions(),corrected,'repeated fits should not accumulate');
assert.ok(positions().some((x,i)=>Math.abs(x-base[i])>.001));
for(const [name,style] of Object.entries(koreanStyles)){
  const groom=fitHair(avatar,style,hairColors.Blonde);
  groom.tick(1/60);
  const mesh=avatar.group.getObjectByName('Active scalp groom');
  assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite),name);
  groom.dispose();
}
assert.equal(avatar.bodySurface.mesh.material.userData.softIvory.value,1);
await avatar.setConfig({detail:original,faceProfile:null,softIvory:false});
assert.equal(avatar.bodySurface.mesh.material.userData.softIvory.value,0);
for(const mesh of avatar.group.children){
  if(/^eyebrows-|^eyelashes-/.test(mesh.name))assert.equal(mesh.material.opacity,1);
}
assert.deepEqual(positions(),base,'Changing models should restore the original mesh');
avatar.dispose();
console.log('Yuna face targets, 28 blonde grooms and model restoration passed');
