import {Box3, Vector3, Matrix4} from 'three';

// Fit three inexpensive collision volumes to the unposed, shaped skin.
// Keep their transforms on the central skeleton so a torso lean or head turn
// carries its obstacle along. Limb vertices must not enlarge these volumes.
export function fitBodyObstacles(avatar) {
  const groups=[
    {bone:'Head',match:/Head|Neck/},
    {bone:'Spine2',match:/Spine1|Spine2/},
    {bone:'Hips',match:/Hips|Spine$/}
  ];
  for(const g of groups)g.box=new Box3();
  const {position,skinIndex,skinWeight}=avatar.bodySurface.mesh.geometry.attributes;
  const p=new Vector3();
  for(let i=0;i<position.count;i++){
    let strongest=0;
    for(let k=1;k<4;k++)if(skinWeight.getComponent(i,k)>skinWeight.getComponent(i,strongest))strongest=k;
    const name=avatar.bones[skinIndex.getComponent(i,strongest)].name.split(':').pop();
    groups.find(g=>g.match.test(name))?.box.expandByPoint(p.fromBufferAttribute(position,i));
  }
  return groups.filter(g=>!g.box.isEmpty()).map(g=>{
    const bone=avatar.bones.find(b=>b.name.endsWith(':'+g.bone));
    bone.updateWorldMatrix(true,false);
    const inverseSize=g.box.getSize(new Vector3()).multiplyScalar(.49);
    inverseSize.set(1/inverseSize.x,1/inverseSize.y,1/inverseSize.z);
    const center=g.box.getCenter(new Vector3());
    const bindToSphere=new Matrix4().makeScale(...inverseSize.toArray())
      .multiply(new Matrix4().makeTranslation(-center.x,-center.y,-center.z)).multiply(bone.matrixWorld);
    return {bone,bindToSphere};
  });
}

// Continuous segment vs. ellipsoid in unit-sphere coordinates.
function depth(a,b,transform) {
  const start=a.clone().applyMatrix4(transform);
  const segment=b.clone().applyMatrix4(transform).sub(start);
  const fraction=Math.max(0,Math.min(1,-start.dot(segment)/Math.max(1e-10,segment.lengthSq())));
  return Math.max(0,1-start.addScaledVector(segment,fraction).length());
}

// Closest points on two finite segments, including parallel segments.
function capsuleDepth(a,b,c,d,radius){
  const u=b.clone().sub(a),v=d.clone().sub(c),w=a.clone().sub(c);
  const uu=u.lengthSq(),vv=v.lengthSq(),uv=u.dot(v),uw=u.dot(w),vw=v.dot(w);
  const clamp=t=>Math.max(0,Math.min(1,t));
  const determinant=uu*vv-uv*uv;
  let s=determinant>1e-10?clamp((uv*vw-vv*uw)/determinant):0;
  const t=clamp((uv*s+vw)/Math.max(1e-10,vv));
  s=clamp((uv*t-uw)/Math.max(1e-10,uu));
  return Math.max(0,1-w.addScaledVector(u,s).addScaledVector(v,-t).length()/radius);
}
function limbSegments(limb){
  const points=[limb.upper,limb.lower,limb.end,limb.end.children.find(b=>/Middle1|ToeBase/.test(b.name))]
    .filter(Boolean).map(b=>b.getWorldPosition(new Vector3()));
  const radii=limb.arm?[.13,.10,.09]:[.19,.12,.10];
  return radii.slice(0,points.length-1).map((r,i)=>[points[i],points[i+1],r*limb.lengths[0]]);
}

export function chairDepths(supports, limbs, points=[]) {
  const segments=limbs.flatMap(limbSegments);
  const sample=new Vector3();
  return supports.map(box=>{
    let penetration=0;
    for(const [a,b,radius] of segments){
      const steps=Math.max(1,Math.ceil(a.distanceTo(b)/radius));
      for(let j=0;j<=steps;j++){
        sample.lerpVectors(a,b,j/steps);
        penetration=Math.max(penetration,radius-box.distanceToPoint(sample));
      }
    }
    for(const point of points)penetration=Math.max(penetration,.008-box.distanceToPoint(point));
    return penetration;
  });
}

export function clearsChair(depths, limits){
  return depths.every((depth,i)=>depth<=Math.max(.004,limits[i]+.001));
}

export function limitChairPose(apply, measure, steps){
  const limits=measure();
  for(let step=1;step<=steps;step++){
    apply(step/steps);
    if(!clearsChair(measure(),limits)){
      apply((step-1)/steps);
      break;
    }
  }
}

export function limitBodyContact(limb,from,to,apply) {
  const volumes=limb.obstacles.map(({bone,bindToSphere})=>{
    bone.updateWorldMatrix(true,false);
    return bindToSphere.clone().multiply(bone.matrixWorld.clone().invert());
  });
  const root=new Vector3(),joint=new Vector3(),tip=new Vector3(),distal=new Vector3();
  const peers=(limb.peers??[]).flatMap(limbSegments);
  const depthAt=angles=>{
    apply(limb,angles);
    limb.upper.getWorldPosition(root);limb.lower.getWorldPosition(joint);limb.end.getWorldPosition(tip);
    // The wrist/ankle joint alone understates the reach of the hand/foot.
    const child=limb.end.children.find(b=>/Middle1|ToeBase/.test(b.name));
    if(child)child.getWorldPosition(distal);else distal.copy(tip);
    const chain=[[root,joint],[joint,tip],[tip,distal]];
    const radii=limb.arm?[.13,.10,.09]:[.19,.12,.10];
    let result=Math.max(0,-Math.min(joint.y,tip.y,distal.y)/limb.lengths[0]);
    for(let i=0;i<chain.length;i++){
      for(const [a,b,r] of peers){
        result=Math.max(result,capsuleDepth(...chain[i],a,b,r+radii[i]*limb.lengths[0]));
      }
    }
    root.lerp(joint,limb.arm?.3:.48);
    for(const v of volumes)result=Math.max(result,depth(root,joint,v),depth(joint,tip,v),depth(tip,distal,v));
    return result;
  };
  const tolerance=.012;
  let previous=depthAt(from),last=from;
  const chair=limb.chairSupports;
  const supportLimits=chair && chairDepths(chair,[limb]);
  const steps=Math.max(1,Math.ceil(Math.max(...to.map((v,i)=>Math.abs(v-from[i])))/5));
  for(let i=1;i<=steps;i++){
    const pose=from.map((v,k)=>v+(to[k]-v)*i/steps);
    const penetration=depthAt(pose);
    if(penetration>Math.max(tolerance,previous+.00001) ||
       (chair && !clearsChair(chairDepths(chair,[limb]),supportLimits))){
      apply(limb,last);break;
    }
    last=pose;previous=penetration;
  }
}
