import {MathUtils, Vector3, Vector4} from 'three';
import {touchRegion} from './touch-reaction';

// Lift, fold width, press depth and rebound in metres. Frequency is in Hz.
// The relative responses are informed by skinfold and motion-capture studies.
// Values are tuned for the avatar mesh and its interaction timescale.
const profiles = {
  face:     [.007,.022,.003,.002,18,25],
  breast:   [.016,.048,.010,.030, 4.2,6.4],
  glutes:   [.013,.037,.008,.012, 7,12],
  calf:     [.009,.030,.006,.008,10,15],
  thigh:    [.011,.033,.007,.009, 8,14],
  abdomen:  [.013,.037,.008,.010, 7,13],
  upperArm: [.009,.029,.006,.006,10,17],
  firm:     [.005,.022,.003,.002,16,23]
};

function tissueRegion(bone, point, landmarks) {
  const region=touchRegion(bone,point,landmarks);
  const {height,calves,breasts}=landmarks;
  const center=breasts[point.x<0?0:1];
  if (/Spine/.test(bone) && center && Math.abs(point.x)>.012*height &&
      point.z>center.z-.035*height && point.distanceToSquared(center)<(.069*height)**2)
    return 'breast';
  if(region==='lowerLeg'){
    const calf=calves[bone.startsWith('Left')?'Left':'Right'];
    const fraction=(calf.knee.y-point.y)/(calf.knee.y-calf.ankle.y);
    if(fraction>.12 && fraction<.74 && point.z<MathUtils.lerp(calf.knee.z,calf.ankle.z,fraction))return 'calf';
  }
  return region;
}

export function fitTissue(avatar, landmarks, limbs) {
  landmarks.calves=Object.fromEntries(['Left','Right'].map(side=>{
    const {lower,end}=limbs[side+'Leg'];
    return [side,{knee:lower.getWorldPosition(new Vector3()),ankle:end.getWorldPosition(new Vector3())}];
  }));
  const {attributes,userData}=avatar.bodySurface.mesh.geometry;
  const {position,skinIndex,skinWeight}=attributes;
  landmarks.breasts=userData.papillaCenters??[];
  const names=avatar.bones.map(bone=>bone.name.split(':').pop());
  const sizes=new Map(), point=new Vector3();
  const sizeKey=(region,point)=>region+'/'+Math.sign(point.x);
  for(let i=0;i<position.count;i++){
    let joint=0;
    for(let j=1;j<4;j++)if(skinWeight.getComponent(i,j)>skinWeight.getComponent(i,joint))joint=j;
    const bone=names[skinIndex.getComponent(i,joint)];
    if(!/Spine|Hips|Leg/.test(bone))continue;
    point.fromBufferAttribute(position,i);
    const region=tissueRegion(bone,point,landmarks), {height,chestZ,hipZ,calves}=landmarks;
    if(region!=='breast' && region!=='glutes' && region!=='calf')continue;
    const calf=calves[point.x>=0?'Left':'Right'];
    const radius=(region==='breast'?point.z-chestZ:region==='glutes'?hipZ-point.z:
      MathUtils.lerp(calf.knee.z,calf.ankle.z,(calf.knee.y-point.y)/(calf.knee.y-calf.ankle.y))-point.z)/height;
    const key=sizeKey(region,point);
    sizes.set(key,Math.max(sizes.get(key)??0,radius));
  }
  return (bone,point)=>{
    const region=tissueRegion(bone,point,landmarks);
    const [lift,width,depth,rebound,frequency,damping]=profiles[region]??profiles.firm;
    const reference={breast:.083,glutes:.073,calf:.035}[region];
    const size=reference ? MathUtils.clamp((sizes.get(sizeKey(region,point))??reference)/reference,.70,1.50) : 1;
    const center=region==='breast'?landmarks.breasts[point.x<0?0:1]:null;
    return {lift:lift*Math.sqrt(size),width:width*Math.sqrt(size),depth:depth*Math.sqrt(size),center,
      rebound:rebound*size,frequency:frequency/Math.sqrt(size),damping};
  };
}

export class TissueMotion {
  constructor(){
    this.waves=Array.from({length:4},()=>({center:new Vector4(), displacement:new Vector4(), age:Infinity}));
    this.centers={value:this.waves.map(wave=>wave.center)};
    this.displacements={value:this.waves.map(wave=>wave.displacement)};
  }
  clear(){
    for(const wave of this.waves){wave.displacement.set(0,0,0,0);wave.age=Infinity;}
  }
  release(point, mode, strength, tissue, normal, tangent, covered, support){
    const wave=this.waves.reduce((a,b)=>a.age>=b.age?a:b);
    const breast=mode==='slap' && tissue.center;
    const radius=tissue.width*(breast?1.58:mode==='slap'?2.05:1.35);
    const center=breast?tissue.center.clone().lerp(point,.26):point;
    wave.center.set(center.x,center.y,center.z,radius);
    wave.axis=normal.clone().multiplyScalar(-1).addScaledVector(tangent,mode==='slap'?.38:.09).normalize();
    wave.amplitude=tissue.rebound*strength*support*(mode==='slap'?1:mode==='press'?.27:.11);
    wave.lifetime=breast?.94:mode==='pinch'?.24:.72;
    wave.frequency=tissue.frequency;
    wave.damping=tissue.damping*(mode==='slap'?1:1.4);
    wave.kind=Number(covered)+2*Number(!!breast);
    wave.age=0;
    wave.displacement.set(0,0,0,0);
  }
  tick(dt){
    let moving=false;
    for(const wave of this.waves){
      if(wave.age>=wave.lifetime || !Number.isFinite(wave.age))continue;
      wave.age+=dt;
      const phase=wave.age*wave.frequency*Math.PI*2;
      const response=wave.age<wave.lifetime ? wave.amplitude*Math.sin(phase)*Math.exp(-wave.damping*wave.age) : 0;
      // Vertical shear lags the push into the chest and settles with it.
      const shear=wave.kind>=2 && response!==0 ?
        -.32*wave.amplitude*(1-Math.cos(phase))*Math.exp(-wave.damping*wave.age) : 0;
      wave.displacement.set(wave.axis.x*response,wave.axis.y*response+shear,wave.axis.z*response,wave.kind);
      moving=true;
    }
    return moving;
  }
}
