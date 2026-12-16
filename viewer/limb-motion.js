import { Quaternion, Vector3, MathUtils } from 'three';

import {chairDepths, limitBodyContact, limitChairPose} from './pose-contact';

const down = new Vector3(0,-1,0);
const xAxis = new Vector3(1,0,0);
const zAxis = new Vector3(0,0,1);
const radians = Math.PI/180;
const worldQ = bone => bone.getWorldQuaternion(new Quaternion());
const worldP = bone => bone.getWorldPosition(new Vector3());
const rotation = (axis, degrees) => new Quaternion().setFromAxisAngle(axis,degrees*radians);

// Calibrate motion axes to each fitted skeleton while it is still in bind pose.
// +Z faces forward. Elbows flex forward and knees flex backward in this frame.
export function fitLimb(upper,lower,end,shoulder,side) {
  const arm = !!shoulder;
  const base = arm ? shoulder.parent : upper.parent;
  const reference = worldQ(base);
  const neutral = (bone,child) => new Quaternion().setFromUnitVectors(
    worldP(child).sub(worldP(bone)).normalize(), down
  ).multiply(worldQ(bone));
  return {upper,lower,end,shoulder,base,reference,arm,side,
    upperNeutral:neutral(upper,lower),lowerNeutral:neutral(lower,end),
    footRest:arm ? null : worldQ(end),
    shoulderRest:shoulder?.quaternion.clone(),
    lengths:[worldP(upper).distanceTo(worldP(lower)),worldP(lower).distanceTo(worldP(end))],
    angles:arm ? [0,16,0,12] : [0,0,0,1]};
}

function orientation(limb,[forward,outward,twist]) {
  const axis = new Vector3(-forward,0,limb.side*outward);
  const elevation = axis.length();
  return rotation(axis.normalize(),elevation).multiply(rotation(down,limb.side*twist));
}

function bounded(limb,input) {
  let [f,a,t,b] = input;
  // Elliptical envelope across combined directions. Backward elevation and
  // cross-body reach have smaller ranges than forward or outward elevation.
  b = MathUtils.clamp(b,0,limb.arm?150:141.9);
  const hipFlexion = 90 + 40 * MathUtils.smoothstep(b,0,90);
  const spanF = limb.arm ? (f<0?42:172) : (f<0?18:hipFlexion);
  const spanA = limb.arm ? (a<0?30:168) : (a<0?20:45);
  const factor = Math.max(1,Math.hypot(f/spanF,a/spanA));
  return [f/factor,a/factor,MathUtils.clamp(t,-45,45),b];
}

export function applyLimb(limb, angles) {
  limb.angles = bounded(limb,angles);
  const frame = worldQ(limb.base).multiply(limb.reference.clone().invert());
  const swing = orientation(limb,limb.angles);
  if(limb.shoulder) {
    // The rig has a clavicle and no independently articulated scapula.
    const lift = Math.min(18,Math.max(0,Math.hypot(...limb.angles.slice(0,2))-30)*.14);
    const shrug = limb.reference.clone().invert().multiply(rotation(zAxis,limb.side*lift)).multiply(limb.reference);
    limb.shoulder.quaternion.copy(shrug.multiply(limb.shoulderRest));
  }
  const upperWorld = frame.multiply(swing);
  limb.upper.quaternion.copy(worldQ(limb.upper.parent).invert().multiply(upperWorld).multiply(limb.upperNeutral));
  const bend = rotation(xAxis,(limb.arm?-1:1)*limb.angles[3]);
  limb.lower.quaternion.copy(limb.upperNeutral.clone().invert().multiply(bend).multiply(limb.lowerNeutral));
}

// Solve only permitted angles. Each event starts at the last feasible solution,
// so re-grabbing cannot ratchet a joint beyond its anatomical envelope.
export function reachLimb(limb,destination,upperOnly=false) {
  if(limb.seated){
    const from=limb.angles.slice();
    const target=from.slice();
    const axis=worldQ(limb.upper).multiply(limb.upperNeutral.clone().invert());
    if(upperOnly){
      const direction=destination.clone().sub(worldP(limb.upper));
      target[0]=MathUtils.clamp(Math.atan2(direction.z,-direction.y)/radians,87,107);
      target[1]=MathUtils.clamp(limb.side*Math.asin(MathUtils.clamp(direction.normalize().x,-1,1))/radians,2,15);
    }else{
      const direction=destination.clone().sub(worldP(limb.lower)).applyQuaternion(axis.invert());
      target[3]=MathUtils.clamp(Math.atan2(-direction.z,-direction.y)/radians,4,85);
    }
    const apply=fraction=>{
      applyLimb(limb,from.map((angle,i)=>MathUtils.lerp(angle,target[i],fraction)));
      // Keep the sole level as the foot lifts from and returns to the floor.
      limb.end.quaternion.copy(worldQ(limb.lower).invert()).multiply(limb.footRest);
    };
    const floor=limb.seated.ankleY;
    const measure=()=>[...chairDepths(limb.chairSupports,[limb]),floor-worldP(limb.end).y];
    limitChairPose(apply,measure,Math.max(1,Math.ceil(Math.max(...target.map((angle,i)=>Math.abs(angle-from[i])))/4)));
    return;
  }
  const frame = worldQ(limb.base).multiply(limb.reference.clone().invert());
  const target = destination.clone().sub(worldP(limb.upper)).applyQuaternion(frame.invert());
  const [a,b] = limb.lengths;
  let best = limb.angles.slice();
  if(!upperOnly) best[3] = Math.acos(MathUtils.clamp((target.lengthSq()-a*a-b*b)/(2*a*b),-1,1))/radians;
  best = bounded(limb,best);
  const direction = down.clone().multiplyScalar(a);
  if(!upperOnly) direction.add(down.clone().applyQuaternion(rotation(xAxis,(limb.arm?-1:1)*best[3])).multiplyScalar(b));
  const error = angles => direction.clone().applyQuaternion(orientation(limb,angles)).distanceToSquared(target);
  let cost = error(best);
  for(const step of [36,24,16,10,6,3,1,.4]) {
    for(let axis=0;axis<(upperOnly?2:3);axis++) {
      const center=best;
      for(const sign of [-1,1]) {
        const candidate=center.slice();
        candidate[axis]+=sign*step;
        const within=bounded(limb,candidate), score=error(within);
        if(score<cost-1e-10){cost=score;best=within;}
      }
    }
  }
  if(limb.obstacles)limitBodyContact(limb,limb.angles,best,applyLimb);
  else applyLimb(limb,best);
}
