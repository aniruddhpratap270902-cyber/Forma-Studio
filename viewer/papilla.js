import {BufferAttribute, MathUtils, Vector3} from 'three';

// Heights and radii are in metres. Profiles describe external geometry.
export const papillaProfiles = {
  Flat:        {height:.0006,radius:.0068,dimple:0,falloff:.66,fabric:0},
  Protruding:  {height:.0078,radius:.0062,dimple:0,falloff:.49,fabric:1},
  Inverted:    {height:.0018,radius:.0069,dimple:.0054,falloff:.58,fabric:-1},
  Rounded:     {height:.0048,radius:.0075,dimple:0,falloff:.76,fabric:.6},
  Tapered:     {height:.0092,radius:.0068,dimple:0,falloff:.95,fabric:1.2},
  Dimpled:     {height:.0035,radius:.0069,dimple:.0027,falloff:.59,fabric:.35},
};

// Centers of the two papillae in the MakeHuman torso chart. The larger
// breast morph uses lower landmarks to shape the mound independently.
export const papillaLandmarks = [1762,8434];

export function fitPapillae(geometry, groups, rest, base, gender, profile) {
  const {position,normal}=geometry.attributes;
  const attr=geometry.getAttribute('papillaCoord') ??
    new BufferAttribute(new Float32Array(position.count*3),3);
  attr.array.fill(0);
  geometry.setAttribute('papillaCoord',attr);
  attr.needsUpdate=true;
  const strength=1-MathUtils.clamp(gender,0,1);
  const centers=papillaLandmarks.map(id=>new Vector3().fromArray(base,3*id));
  geometry.userData.papillaCenters=strength>.1?centers:[];
  if (!strength) return;

  const point=new Vector3(), delta=new Vector3(), axis=new Vector3(), sample=new Vector3();
  const across=new Vector3(), up=new Vector3();
  for (let side=0;side<centers.length;side++) {
    const center=centers[side], group=groups[side];
    axis.set(0,0,0);
    for(const i of group) {
      const distance=point.fromArray(rest,3*i).distanceTo(center);
      const weight=Math.max(0,1-Math.abs(distance-.022)/.012);
      if(weight)axis.addScaledVector(sample.fromBufferAttribute(normal,i),weight);
    }
    if(axis.lengthSq()<1e-6)axis.set(.18*Math.sign(center.x),0,1);
    axis.normalize();
    across.set(0,1,0).cross(axis).normalize();
    up.crossVectors(axis,across);
    let rim=0, total=0;
    for(const i of group) {
      delta.fromArray(rest,3*i).sub(center);
      const r=Math.hypot(delta.dot(across),delta.dot(up));
      const weight=Math.max(0,1-Math.abs(r-.023)/.007);
      if(!weight || Math.abs(delta.dot(axis))>.021)continue;
      rim+=weight*delta.dot(axis);
      total+=weight;
    }
    rim=total ? rim/total : 0;
    for(const i of group) {
      delta.fromArray(rest,3*i).sub(center);
      if(Math.abs(delta.dot(axis))>.036)continue;
      const x=delta.dot(across), y=delta.dot(up);
      const r=Math.hypot(x,y);
      if(r>=.063)continue;
      attr.setXYZ(i,x,y,strength*(1-MathUtils.smoothstep(r,.051,.063)));
      const blend=1-MathUtils.smoothstep(r,.010,.033);
      if(!blend)continue;
      point.fromBufferAttribute(position,i);
      const current=delta.copy(point).sub(center).dot(axis);
      // Replace the baked tip on the continuous skin, with no insert or seam.
      const oval=Math.hypot(x,y*1.10);
      const cap=Math.max(0,1-(oval/profile.radius)**(2/profile.falloff))**2;
      const pit=Math.exp(-((x/.0024)**2+(y/.00165)**2));
      const relief=profile.height*cap-profile.dimple*pit;
      const target=rim + 7*(.023**2-r*r) + relief;
      point.addScaledVector(axis,strength*blend*(target-current));
      position.setXYZ(i,point.x,point.y,point.z);
    }
  }
}
