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

// Fit the mound around the areola and use that curvature inside it. This
// removes the old sculpted tip instead of putting a second contour beside it.
function fitMound(samples) {
  const order=6;
  const system=Array.from({length:order},()=>new Float64Array(order+1));
  for(const {x,y,z,weight} of samples){
    const terms=[1,x,y,x*x,x*y,y*y];
    for(let i=0;i<order;i++){
      const w=weight*terms[i];
      for(let j=0;j<order;j++)system[i][j]+=w*terms[j];
      system[i][order]+=w*z;
    }
  }
  for(let i=0;i<order;i++){
    let best=i;
    for(let j=i+1;j<order;j++)if(Math.abs(system[j][i])>Math.abs(system[best][i]))best=j;
    [system[i],system[best]]=[system[best],system[i]];
    const pivot=system[i][i];
    if(Math.abs(pivot)<1e-7)return null;
    for(let j=i;j<=order;j++)system[i][j]/=pivot;
    for(let k=0;k<order;k++){
      if(k===i)continue;
      const factor=system[k][i];
      for(let j=i;j<=order;j++)system[k][j]-=factor*system[i][j];
    }
  }
  return system.map(row=>row[order]);
}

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
    const samples=[];
    for(const i of group) {
      delta.fromBufferAttribute(position,i).sub(center);
      const x=delta.dot(across), y=delta.dot(up), z=delta.dot(axis);
      const r=Math.hypot(x,y);
      const weight=Math.max(0,1-Math.abs(r-.052)/.018);
      if(!weight || Math.abs(z)>.045)continue;
      samples.push({x:x/.052,y:y/.052,z,weight});
      rim+=weight*z;
      total+=weight;
    }
    rim=total ? rim/total : 0;
    const mound=fitMound(samples)??[rim+.0189,0,0,-.0189,0,-.0189];
    for(const i of group) {
      delta.fromArray(rest,3*i).sub(center);
      const x=delta.dot(across), y=delta.dot(up);
      const r=Math.hypot(x,y);
      const front=1-MathUtils.smoothstep(Math.abs(delta.dot(axis)),.026,.049);
      // Write coordinates through the full transition, even where pigment
      // weight is already zero. Interpolating to a zero UV created ridges.
      attr.setXYZ(i,x,y,front*strength*(1-MathUtils.smoothstep(r,.054,.079)));
      const blend=front*(1-MathUtils.smoothstep(r,.029,.054));
      if(!blend)continue;
      point.fromBufferAttribute(position,i);
      const current=delta.copy(point).sub(center).dot(axis);
      const oval=Math.hypot(x-.092*y,y*1.10);
      const cap=Math.max(0,1-(oval/profile.radius)**(2/profile.falloff))**2;
      const pit=Math.exp(-((x/.0024)**2+(y/.00165)**2));
      const collar=.0008*(1-MathUtils.smoothstep(r,.0045,.014));
      const relief=profile.height*cap-profile.dimple*pit+collar;
      const u=x/.052, v=y/.052;
      const surface=mound[0]+mound[1]*u+mound[2]*v+mound[3]*u*u+mound[4]*u*v+mound[5]*v*v;
      const target=current+MathUtils.clamp(surface-current,-.021,.021)+relief;
      point.addScaledVector(axis,strength*blend*(target-current));
      position.setXYZ(i,point.x,point.y,point.z);
    }
  }
}
