import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {Texture,Vector3} from 'three';
import {DEFAULT_HUMAN,evaluateShape,loadHumanPackage,HumanAvatar} from './vendor/human/runtime';
import {shapes,cups,profiles,fitDetails,normalizeFit,defaults} from './bust-fit';
import {makeDress,dresses} from './dresses';
import {fitStretchTop} from './stretch-top';
import {TissueMotion} from './tissue-motion';

const pkg=await loadHumanPackage('app/src/main/assets/human',{
  fetch:async url=>Uint8Array.from(await fs.readFile(url)).buffer,
  loadTexture:async()=>new Texture(),
});
for(const [breastSize,cupLabel] of [[-1,'AA'],[0,'C'],[1,'L']]){
  const p={breastSize};normalizeFit(p);
  assert.deepEqual(p,{...defaults,cupLabel});
}
const ids=pkg.body.index.map(i=>pkg.body.attributes._MH.array[i]*3);
const a=new Vector3(),b=new Vector3(),c=new Vector3();
function triangle(pos,i,normal){
  a.fromArray(pos,ids[i]);b.fromArray(pos,ids[i+1]);c.fromArray(pos,ids[i+2]);
  const lengths=[a.distanceToSquared(b),b.distanceToSquared(c),c.distanceToSquared(a)];
  normal.crossVectors(b.sub(a),c.sub(a));
  return lengths;
}
const n=new Vector3(),m=new Vector3();
for(const [muscle,weight] of [[.48,.5],[.25,.36],[.88,.46],[.42,.82]]){
  const config={...DEFAULT_HUMAN,gender:0,muscle,weight};
  const base=evaluateShape(pkg,config);
  const tip=8489*3,span=(base[tip]-base[1817*3])*.5;
  const fixed=[];
  for(let i=0;i<base.length;i+=3){
    const x=Math.abs(base[i])/span,h=(base[i+1]-base[tip+1])/span;
    // The authored cup morph includes the chest attachments below the old
    // local mask. Isolate the head, back, limbs and lower torso here.
    if(x>=2.55 || h<=-2.7 || h>=1.9 || base[i+2]<0)
      fixed.push(i);
  }
  const unique=new Set();
  for(const bustShape of Object.keys(shapes)){
    let last=-Infinity;
    let previous;
    for(const cupLabel of cups){
      const detail=fitDetails({...defaults,bustShape,cupLabel});
      const pos=evaluateShape(pkg,{...config,detail});
      for(const i of fixed){
        if(pos[i]!==base[i]||pos[i+1]!==base[i+1]||pos[i+2]!==base[i+2])
          assert.fail(bustShape+' '+cupLabel+' moved a fixed torso or helper vertex '+i/3);
      }
      const depth=pos[8489*3+2];
      assert.ok(depth>last,bustShape+' '+cupLabel);
      if(bustShape==='Balanced' && cupLabel==='L'){
        for(const tip of [1817*3,8489*3]){
          assert.ok(pos[tip+1]<base[tip+1]-.015,'larger cups should settle below the neutral landmarks');
        }
      }
      last=depth;
      unique.add([depth,pos[8489*3],pos[8489*3+1],pos[1817*3+2],pos[1817*3+1]].join());
      for(let i=0;previous && i<ids.length;i+=3){
        let changed=false;
        for(let k=i;k<i+3;k++){
          const j=ids[k];
          if(pos[j]!==base[j]||pos[j+1]!==base[j+1]||pos[j+2]!==base[j+2])changed=true;
        }
        if(!changed)continue;
        const after=triangle(pos,i,m);
        const area=m.length();
        const prior=triangle(previous,i,n);
        // The lower pole turns under at large sizes. Compare neighboring cup
        // steps so legitimate rotation relative to C does not count as a fold.
        assert.ok(n.dot(m)>0 && area>.55*n.length(),bustShape+' '+cupLabel+' abrupt face turn at '+i);
        assert.ok(after.every((v,k)=>v<2.25*prior[k]),bustShape+' '+cupLabel+' abrupt edge stretch at '+i);
      }
      previous=pos;
    }
  }
  assert.equal(unique.size,Object.keys(shapes).length*cups.length);
  console.log('Landmark combinations',unique.size);
}
const avatar=new HumanAvatar(pkg);
// Measure the full fitted ring, not just the most projecting vertex. These
// are relative changes on a fixed torso, not a band-size prediction.
const girths=[];
for(const cupLabel of cups){
  await avatar.setConfig({gender:0,muscle:.48,weight:.5,detail:fitDetails({...defaults,cupLabel})});
  const dress=makeDress(avatar,dresses.sundress);
  const {position,uv}=dress.geometry.attributes;
  let widest=0,ring=0;
  for(let i=1;i<position.count;i++){
    if(uv.getY(i)!==uv.getY(i-1)){ring=0;continue;}
    ring+=a.fromBufferAttribute(position,i).distanceTo(b.fromBufferAttribute(position,i-1));
    if(uv.getY(i)>.65)widest=Math.max(widest,ring);
  }
  assert.ok(!girths.length || widest>girths.at(-1),cupLabel+' must increase fitted girth');
  girths.push(widest);
  dress.geometry.dispose();dress.material.dispose();
}
const increase=girths.at(-1)-girths[cups.indexOf('C')];
console.log('C to L fitted circumference increase (cm)',(increase*100).toFixed(1));
// Guard the avatar's relative fitting range. A cup label alone cannot
// determine bust circumference without a band size and a sizing system.
assert.ok(increase>.09 && increase<.18);
for(const bustShape of Object.keys(shapes))for(const cupLabel of ['AA','C','L']){
  const fits=new Set();
  const skinFits=new Set();
  for(const nippleType of Object.keys(profiles)){
    const detail=fitDetails({bustShape,cupLabel,nippleType});
    await avatar.setConfig({gender:0,detail});
    const body=avatar.bodySurface.mesh.geometry;
    const {position:skin,papillaCoord}=body.attributes;
    const center=body.userData.papillaCenters[1];
    let apex=-Infinity;
    for(let i=0;i<skin.count;i++){
      if(skin.getX(i)>0 && papillaCoord.getZ(i)>.95 &&
        Math.hypot(papillaCoord.getX(i),papillaCoord.getY(i))<.0015)
        apex=Math.max(apex,skin.getZ(i)-center.z);
    }
    assert.ok(Number.isFinite(apex),bustShape+' '+cupLabel+' '+nippleType+' local coverage');
    skinFits.add(apex.toFixed(5));
    const dress=makeDress(avatar,dresses.sundress);
    avatar.relaxBustFabric(dress);
    avatar.fitClothProfile(dress);
    const pos=dress.geometry.attributes.position;
    assert.ok(pos.array.every(Number.isFinite));
    fits.add(pos.array.reduce((a,x)=>a+x,0));
    dress.geometry.dispose();dress.material.dispose();
  }
  assert.equal(fits.size,Object.keys(profiles).length,bustShape+' '+cupLabel+' fabric profiles');
  assert.equal(skinFits.size,Object.keys(profiles).length,bustShape+' '+cupLabel+' skin profiles');
}

const motion=new TissueMotion();
const impact=new Vector3(.10,1.1,.19),axis=new Vector3(0,0,1),swipe=new Vector3(1,0,0);
motion.release(impact,'slap',1,{center:impact,width:.05,rebound:.03,frequency:4,damping:6},axis,swipe,false,1);
const displacement=motion.displacements.value[0];
motion.tick(.05);
assert.ok(displacement.z<-.010 && displacement.y<0,'slap should compress and shear the local surface');
motion.tick(.13);
assert.ok(displacement.z>0,'tissue should rebound past rest');
motion.tick(1);
assert.equal(Math.hypot(displacement.x,displacement.y,displacement.z),0,'tissue should settle');
// Exercise the actual two-panel proxy and switching back to a smaller cup.
let initial;
for(const cupLabel of [...cups,'C']){
  const detail=fitDetails({...defaults,cupLabel});
  await avatar.setConfig({gender:0,detail,clothes:['female_casualsuit01']});
  const shirt=avatar.group.getObjectByName('clothes-female_casualsuit01');
  const {position}=shirt.geometry.attributes,before=position.array.slice();
  fitStretchTop(avatar,shirt,detail.bustExpansion);
  const {topPanel,pattern}=shirt.geometry.userData;
  assert.equal(!!pattern,detail.bustExpansion>0);
  assert.ok(topPanel.includes(0) && topPanel.includes(1));
  assert.ok(position.array.every(Number.isFinite));
  for(let i=0;i<position.count;i++)if(!topPanel[i]){
    for(let k=0;k<3;k++)assert.equal(position.array[3*i+k],before[3*i+k]);
  }
  if(cupLabel==='C'){
    if(initial)assert.deepEqual(position.array,initial);
    initial=position.array.slice();
  }
}
console.log('Passed fit combinations, garment profiles and shirt refitting');
