import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {Texture,Vector3,Vector4,Matrix4,Object3D} from 'three';
import {DEFAULT_HUMAN, evaluateShape, loadHumanPackage, HumanAvatar} from './vendor/human/runtime';
import {fitLimb,applyLimb,reachLimb} from './limb-motion';
import {limitBodyContact} from './pose-contact';
import {SkinTouch} from './skin-touch';
import {regions, reactionExpression, touchRegion, voiceVariants} from './touch-reaction';
import {TouchVoice,voiceBanks,voiceRecordings} from './touch-voice';
import {updatePelvicPose} from './skin-detail';
import {fitBreathField} from './breath-field';

const pkg=await loadHumanPackage('app/src/main/assets/human',{
  fetch:async url=>Uint8Array.from(await fs.readFile(url)).buffer,
  loadTexture:async()=>new Texture(),
});
const avatar=new HumanAvatar(pkg);
// The underside of the enlarged bust used to fold back and stretch the skin
// texture. Compare corresponding triangles in the actual shipped mesh.
const bodyIds=pkg.body.index.map(i=>pkg.body.attributes._MH.array[i]);
for(const [muscle,weight] of [[.25,.36],[.48,.5],[.88,.46],[.42,.82]]){
  const config={...DEFAULT_HUMAN,gender:0,muscle,weight};
  const neutral=evaluateShape(pkg,config);
  for(const breastSize of [.5,.75,1]){
    const shaped=evaluateShape(pkg,{...config,detail:{breastSize}});
    const tip=8489*3+2;
    assert.ok(shaped[tip]-neutral[tip]>.035*breastSize,'Breast size must retain visible growth');
    const span=(neutral[tip-2]-neutral[1817*3])*.5;
    let inner=0,outer=0;
    for(const id of bodyIds){
      const i=id*3;
      const x=(neutral[i]-neutral[tip-2])/span;
      const y=(neutral[i+1]-neutral[tip-1])/span;
      const z=(neutral[i+2]-neutral[tip])/span;
      if(Math.abs(y)<.28 && z>-.4){
        if(x<-.2 && x>-.55)inner=Math.min(inner,shaped[i]-neutral[i]);
        if(x>.2 && x<.55)outer=Math.max(outer,shaped[i]-neutral[i]);
      }
      if(y<-.6 && z<-.25)assert.ok(shaped[i+2]-neutral[i+2]<.035*span*breastSize,
        'Growth should taper back into the rib cage');
      const sternum=Math.abs(neutral[i])<=.22*span;
      const outsideHeight=Math.abs(neutral[i+1]-neutral[tip-1]-.13*span)>=.98*span;
      const behindBreast=neutral[i+2]<=neutral[tip]-1.05*span;
      if(sternum || outsideHeight || behindBreast){
        for(let k=0;k<3;k++) assert.equal(shaped[i+k],neutral[i+k],
          'Breast size must leave the surrounding body fixed');
      }
    }
    assert.ok(inner<0 && outer>.06*span*breastSize,'Growth should widen both sides');
    for(let t=0;t<bodyIds.length;t+=3){
      const edges=positions=>{
        const [a,b,c]=Array.from(bodyIds.subarray(t,t+3),id=>new Vector3().fromArray(positions,id*3));
        return [b.sub(a),c.sub(a)];
      };
      const [u,v]=edges(neutral),[s,r]=edges(shaped);
      assert.ok(s.lengthSq()<=4*u.lengthSq() && r.lengthSq()<=4*v.lengthSq());
      assert.ok(s.clone().sub(r).lengthSq()<=4*u.clone().sub(v).lengthSq());
      assert.ok(u.cross(v).dot(s.cross(r))>=0,'Breast enlargement reversed a triangle');
    }
  }
}
function surfaceVolume(scale) {
  const {mesh,indices}=avatar.bodySurface;
  const {position,breathField}=mesh.geometry.attributes;
  const vertices=Array.from({length:position.count},(_,i)=>new Vector3().fromBufferAttribute(position,i)
    .addScaledVector(new Vector3().fromBufferAttribute(breathField,i),scale));
  const cross=new Vector3();
  let volume=0;
  for(let i=0;i<indices.length;i+=3){
    const [a,b,c]=[vertices[indices[i]],vertices[indices[i+1]],vertices[indices[i+2]]];
    volume+=a.dot(cross.crossVectors(b,c))/6;
  }
  return volume;
}
for(const weight of [.25,.5,.82]){
  await avatar.setConfig({gender:0,weight,clothes:['female_casualsuit01']});
  const scale=fitBreathField(avatar), rest=surfaceVolume(0);
  for(const target of [.7,1.9]){
    const actual=1000*(surfaceVolume(scale*target)-rest);
    console.log('Body weight slider',weight,'target L',target,'surface change L',actual.toFixed(4));
    assert.ok(Math.abs(actual-target)/target<.05);
  }
}
for(const [chain,limit] of [[['Arm','ForeArm','Hand'],150],[['UpLeg','Leg','Foot'],141.9]]){
  const [upper,lower,end]=chain.map(n=>avatar.bones.find(b=>b.name==='mixamorig:Left'+n));
  const position=b=>b.getWorldPosition(new Vector3());
  const root=position(upper),tip=position(end);
  const lengths=[root.distanceTo(position(lower)),tip.distanceTo(position(lower))];
  const maxFlexion=limit*Math.PI/180;
  const limb=fitLimb(upper,lower,end,chain[0]==='Arm'?avatar.bones.find(b=>b.name==='mixamorig:LeftShoulder'):null,1);
  applyLimb(limb,[0,0,0,0]);
  reachLimb(limb,position(upper));
  const middle=position(lower);
  const flexion=middle.clone().sub(position(upper)).angleTo(position(end).sub(middle));
  assert.ok(Math.abs(flexion-maxFlexion)<1e-5);
  assert.ok(Math.abs(position(upper).distanceTo(middle)-lengths[0])<1e-6);
  assert.ok(Math.abs(position(end).distanceTo(middle)-lengths[1])<1e-6);
  for(const signs of [-1,1]){
    applyLimb(limb,[signs*240,signs*210,signs*150,signs*210]);
    const [f,ab,twist,hinge]=limb.angles;
    assert.ok(Math.abs(twist)<=45 && hinge>=0 && hinge<=limit);
    assert.ok(Math.hypot(f/(f<0?(limb.arm?42:18):(limb.arm?172:130)),
      ab/(ab<0?(limb.arm?30:20):(limb.arm?168:45)))<=1.00001);
    const local=lower.quaternion.clone();
    applyLimb(limb,[12,11,-19,hinge]);
    assert.ok(lower.quaternion.angleTo(local)<1e-6,'Hinge axis must follow its parent');
  }
  const from=[0,15,0,12],to=[50,30,0,65];
  applyLimb(limb,to);
  const obstacle=new Object3D();
  obstacle.position.copy(position(end));obstacle.updateMatrixWorld(true);
  limb.obstacles=[{bone:obstacle,bindToSphere:new Matrix4().makeScale(20,20,20)}];
  limitBodyContact(limb,from,to,applyLimb);
  assert.ok(position(end).distanceTo(obstacle.position)>=.049,
    'A drag crossing a fitted obstacle must stop at its surface');
  assert.notDeepEqual(limb.angles,from,'A clear portion of the drag must remain available');

}
const touch=new SkinTouch(),point=new Vector3();
for(let i=0;i<8;i++){touch.release(point,'pinch',1);touch.tick(.1);}
const site=touch.sites.find(s=>s.load>0);
assert.ok(site.visual.x>.4 && site.visual.z>0);
touch.tick(15);
assert.ok(site.visual.x>.52 && site.visual.z>0,'A strong mark should still be visible after 15 seconds');
touch.release(new Vector3(1,0,0),'slap',1);touch.tick(.05);
assert.equal(touch.sites.filter(s=>s.load>0).length,2);
for(let i=0;i<3000;i++)touch.tick(.1);
assert.ok(touch.sites.every(s=>!s.visual.lengthSq()));

const taps=new SkinTouch(), contact=new Vector3(1,0,0);
const first=taps.release(contact,'slap',.63,'glutes');
assert.equal(first.expression,'smirk');
assert.equal(taps.release(point,'slap',.63,'face').expression,'angry');
for(let i=0;i<6;i++)taps.release(contact,'slap',.72,'glutes');
const repeated=taps.release(contact,'pinch',.64,'glutes');
assert.equal(repeated.expression,'pain');
assert.equal(reactionExpression(first,.8),null,'A light reaction should clear quickly');
assert.ok(reactionExpression(repeated,.22).frown>reactionExpression(first,.22).frown);
const covered=new SkinTouch();
covered.release(contact,'slap',.72,'thigh',true);
assert.ok(covered.sites.every(s=>!s.load),'Contact through clothing should not paint a skin mark');
const landmarks={height:1.60,hipY:.89,hipZ:.02,headZ:.02,chestZ:.02,neckY:1.34};
assert.equal(touchRegion('Head',new Vector3(0,1.5,.08),landmarks),'face');
assert.equal(touchRegion('LeftUpLeg',new Vector3(.10,.86,-.07),landmarks),'glutes');
assert.equal(touchRegion('LeftUpLeg',new Vector3(.10,.62,.07),landmarks),'thigh');
assert.equal(touchRegion('LeftHand',new Vector3(.22,.76,.02),landmarks),'hand');
const checkedFiles=new Set();
for(const [id,voice] of Object.entries(voiceBanks)){
  const assigned=new Set();
  const decks=new Set();
  for(const region of Object.keys(regions)){
    for(const mode of ['slap','pinch','press']){
      const files=voiceRecordings(id,region,mode);
      assert.equal(files.length,voiceVariants,id+'/'+region+'/'+mode);
      assert.equal(new Set(files).size,voiceVariants);
      decks.add(files.slice().sort().join(','));
      files.forEach(file=>assigned.add(file));
    }
  }
  assert.equal(decks.size,Object.keys(regions).length*3,'Each region and gesture needs its own clip selection');
  assert.ok(assigned.size>decks.size*voiceVariants/2,'Most slots should have a distinct recording');
  assert.ok(voice.files.every(file=>assigned.has(file)),'Every original recording must remain playable');
  for(const file of assigned){
    if(checkedFiles.has(file))continue;
    const wav=await fs.readFile('app/src/main/assets/voice/recorded/'+file);
    assert.equal(wav.toString('ascii',0,4),'RIFF');
    assert.equal(wav.toString('ascii',8,12),'WAVE');
    assert.ok(wav.length>4500);
    checkedFiles.add(file);
  }
}
const playback=new TouchVoice();
const played=[];
const context={
  state:'running',resume:async()=>{},destination:{},
  createGain:()=>({gain:{value:0,setTargetAtTime(){}},connect(){},disconnect(){}}),
  createBufferSource:()=>({connect(gain){this.gain=gain;return gain;},disconnect(){},
    start(){played.push([this.buffer,this.gain.gain.value]);},stop(){this.onended();}})
};
playback.context=context;
playback.load=async file=>file;
const AudioContextBeforeTest=globalThis.AudioContext;
globalThis.AudioContext=function(){};
try{
  for(const mode of ['press','pinch','slap'])await playback.play({mode,region:'face',variant:0,intensity:.5});
  ['press','pinch','slap'].forEach((mode,i)=>assert.ok(voiceRecordings('aura','face',mode).includes(played[i][0])));
  assert.ok(played[0][1]<played[1][1] && played[1][1]<played[2][1]);
  const previous=played.length;
  await Promise.all(Array.from({length:voiceVariants-1},()=>playback.play({mode:'slap',region:'face',intensity:.5})));
  assert.equal(played.length,previous+voiceVariants-1,'Rapid touches must not cancel pending decodes');
  assert.equal(new Set(played.slice(previous-1).map(([file])=>file)).size,voiceVariants);
  let complete;
  playback.load=()=>new Promise(resolve=>{complete=resolve;});
  const pending=playback.play({mode:'press',region:'face',variant:1,intensity:.5});
  playback.select('ciciMature');
  complete('stale');
  await pending;
  assert.equal(played.length,previous+voiceVariants-1,'A previous voice should not play after switching voices');
}finally{
  playback.pause();
  if(AudioContextBeforeTest)globalThis.AudioContext=AudioContextBeforeTest;
  else delete globalThis.AudioContext;
}
const wound=new SkinTouch(),woundPoint=new Vector3(0,1,0);
const woundContact={bone:new Object3D(),inverse:new Matrix4(),normal:new Vector3(0,0,1),travel:.06};
for(let i=0;i<8;i++)wound.release(woundPoint,'pinch',1.2,'forearm',false,{...woundContact,travel:0});
wound.tick(.1);
assert.ok(wound.sites.every(s=>s.blood===0),'Intact skin must retain blood beneath the surface');
for(let i=0;i<3;i++)wound.release(woundPoint,'pinch',1.2,'forearm',false,woundContact);
for(let i=0;i<120;i++)wound.tick(1/60);
const injury=wound.sites.find(s=>s.blood>0);
assert.ok(injury && injury.flow.y<0 && injury.flow.w>0);
assert.ok(injury.blood<=.12 && injury.flow.w<=.035);
const previousFlow=injury.flow.w;
for(let i=0;i<120;i++)wound.tick(1/60);
assert.ok(injury.flow.w>previousFlow,'A small exposed abrasion oozes over time');
wound.tick(18);
const dried=injury.visual.clone();
for(let i=1;i<=wound.sites.length*2;i++)wound.release(new Vector3(i,1,0),'slap',1);
for(let i=0;i<720;i++)wound.tick(1);
assert.ok(injury.visual.clone().sub(dried).length()<.00001,'A bleeding mark must survive time and later touches');
for(let i=1;i<12;i++){
  const next=new Vector3(i,1,0);
  for(let j=0;j<3;j++)wound.release(next,'pinch',1.2,'forearm',false,woundContact);
}
wound.tick(.05);
assert.equal(wound.sites.filter(s=>s.blood).length,12,'New wounds must not erase earlier ones');
assert.equal(wound.count.value,12,'The shader must receive every wound after the texture grows');
wound.clear();assert.ok(wound.sites.every(s=>!s.blood && !s.wound));
const pelvis=new Vector4(), legs={
  LeftLeg:{angles:[0,0],restAngles:[0,0]},
  RightLeg:{angles:[0,0],restAngles:[0,0]}
};
updatePelvicPose(pelvis,legs);
assert.deepEqual(pelvis.toArray(),[0,0,0,0]);
legs.LeftLeg.angles=[45,30];
updatePelvicPose(pelvis,legs);
assert.deepEqual(pelvis.toArray(),[.75,0,.5,0]);
const coords=avatar.bodySurface.mesh.geometry.getAttribute('skinDetailCoord');
const mapping=pkg.body.attributes._MH.array;
assert.ok(Math.abs(coords.getZ(mapping.indexOf(4259)))<1e-4,'Rear detail follows the lower perineal landmark');
assert.ok(coords.getW(mapping.indexOf(4223))>.97,'The baked-in spot has its own correction mask');
await avatar.setConfig({gender:0,clothes:[],height:.5,weight:.5});
const pelvisMesh=avatar.bodySurface.mesh, pelvisIndices=avatar.bodySurface.indices;
assert.ok(pelvisMesh.geometry.attributes.position.count>mapping.length+500);
const points=Array.from({length:pelvisMesh.geometry.attributes.position.count},(_,i)=>
  pelvisMesh.getVertexPosition(i,new Vector3()));
const region=points.map(p=>Math.abs(p.x)<.12 && p.y>.655 && p.y<.935 && Math.abs(p.z)<.16);
const toKey=p=>p.toArray().map(x=>Math.round(100000*x)).join('/');
function assertPelvisClosed(label) {
  avatar.group.updateMatrixWorld(true);
  const keys=points.map((_,i)=>region[i]?toKey(pelvisMesh.getVertexPosition(i,new Vector3())):null);
  const counts=new Map();
  for(let i=0;i<pelvisIndices.length;i+=3)for(let k=0;k<3;k++){
    const a=keys[pelvisIndices[i+k]],b=keys[pelvisIndices[i+(k+1)%3]];
    if(a===null || b===null)continue;
    const key=a<b?a+'|'+b:b+'|'+a;
    counts.set(key,(counts.get(key)??0)+1);
  }
  assert.ok(counts.size>400);
  assert.ok([...counts.values()].every(count=>count===2),label+' opened a seam across the pelvic surface');
}
const named=Object.fromEntries(avatar.bones.map(b=>[b.name.split(':').at(-1),b]));
const posedLegs=[['Left',1],['Right',-1]].map(([side,sign])=>
  fitLimb(...['UpLeg','Leg','Foot'].map(joint=>named[side+joint]),null,sign));
assertPelvisClosed('Neutral pose');
for(const leg of posedLegs)applyLimb(leg,[8,40,0,10]);
assertPelvisClosed('Wide pose');
applyLimb(posedLegs[0],[62,28,2,52]);
applyLimb(posedLegs[1],[0,17,0,3]);
assertPelvisClosed('Uneven hip lift');
console.log('Verified regional reactions, recorded voice assets, recovery and closed seams in three pelvic poses.');
for(const expr of ['eye-left-closure','eye-right-closure','mouth-corner-puller','mouth-pursing']){
  avatar.setExpression(expr,1);
  for(const mesh of [avatar.bodySurface.mesh,...avatar.group.children.filter(o=>o.name.startsWith('eyelashes-'))]){
    const i=mesh.morphTargetDictionary[expr];
    assert.equal(mesh.morphTargetInfluences[i],1);
    if(mesh===avatar.bodySurface.mesh)assert.ok(mesh.geometry.morphAttributes.position[i].array.some(x=>Math.abs(x)>.0001));
  }
  avatar.setExpression(expr,0);
}
avatar.dispose();
