import * as T from 'three';
import { BodyField } from './body-field.mjs';

const step=1/60, vector=()=>new T.Vector3();

const fields=new WeakMap();
function upperBodyField(avatar){
  const {mesh,indices}=avatar.bodySurface,position=mesh.geometry.attributes.position;
  const cached=fields.get(mesh);
  if(cached?.version===position.version)return cached.field;
  const low=avatar.metrics().height-.78,vertices=[],triangles=[],lookup=new Map();
  for(let i=0;i<indices.length;i+=3){
    const a=indices[i],b=indices[i+1],c=indices[i+2];
    if(Math.max(position.getY(a),position.getY(b),position.getY(c))<low)continue;
    for(const index of [a,b,c]){
      if(!lookup.has(index)){
        lookup.set(index,vertices.length/3);
        vertices.push(position.getX(index),position.getY(index),position.getZ(index));
      }
      triangles.push(lookup.get(index));
    }
  }
  const field=new BodyField(new Float32Array(vertices),triangles,.008);
  fields.set(mesh,{version:position.version,field});
  return field;
}

// Fit inexpensive skeletal collision ellipsoids from the character in bind pose.
function bodyContacts(avatar) {
  const {mesh}=avatar.bodySurface;
  const point=vector(), local=vector(), radius=vector(), gradient=new Float32Array(3);
  const field=upperBodyField(avatar);
  const shapes=avatar.bones.map(bone=>{
    if(!/Head$|Neck|Spine|Shoulder|Arm/.test(bone.name))return null;
    return {bone, bind:bone.matrixWorld.clone(), toRest:new T.Matrix4(), fromRest:new T.Matrix4(), box:new T.Box3(), inverse:bone.matrixWorld.clone().invert(), center:vector(), extent:vector(), worldCenter:vector(), radiusSquared:0};
  });
  const surfaces=avatar.group.children.filter(o=>o===mesh||o.isSkinnedMesh&&o.name.startsWith('clothes-'));
  for(const surface of surfaces){
    const skin=surface.geometry.attributes;
    for(let i=0;i<skin.position.count;i++){
      const shape=shapes[skin.skinIndex.getX(i)];
      if(shape)shape.box.expandByPoint(point.fromBufferAttribute(skin.position,i).applyMatrix4(surface.matrixWorld).applyMatrix4(shape.inverse));
    }
  }
  const active=shapes.filter(shape=>shape && !shape.box.isEmpty());
  for(const shape of active){
    shape.box.getCenter(shape.center);
    shape.box.getSize(shape.extent).multiplyScalar(.5).addScalar(.003);
    shape.radiusSquared=Math.max(shape.extent.x,shape.extent.y,shape.extent.z)**2;
  }
  return {
    update(){for(const shape of active){
      shape.inverse.copy(shape.bone.matrixWorld).invert();
      shape.toRest.multiplyMatrices(shape.bind,shape.inverse);
      shape.fromRest.copy(shape.toRest).invert();
      shape.worldCenter.copy(shape.center).applyMatrix4(shape.bone.matrixWorld);
    }},
    skinContact(p,clearance){
      for(const shape of active){
        if(p.distanceToSquared(shape.worldCenter)>shape.radiusSquared*1.4)continue;
        local.copy(p).applyMatrix4(shape.inverse);
        point.copy(local).sub(shape.center);
        if(Math.abs(point.x)>shape.extent.x+.018||Math.abs(point.y)>shape.extent.y+.018||
          Math.abs(point.z)>shape.extent.z+.018)continue;
        local.copy(p).applyMatrix4(shape.toRest);
        const d=field.sample(local.x,local.y,local.z,gradient);
        if(d>=clearance)continue;
        radius.fromArray(gradient);
        if(radius.lengthSq()<.01)continue;
        local.addScaledVector(radius.normalize(),clearance-d);
        p.copy(local).applyMatrix4(shape.fromRest);
      }
    },
    project(p,previous){
      for(const shape of active){
        if(p.distanceToSquared(shape.worldCenter)>shape.radiusSquared)continue;
        local.copy(p).applyMatrix4(shape.inverse).sub(shape.center);
        radius.copy(local).divide(shape.extent);
        const d=radius.lengthSq();
        if(d<1 && d>1e-10){
          p.copy(local).multiplyScalar(1/Math.sqrt(d)).add(shape.center).applyMatrix4(shape.bone.matrixWorld);
          previous.lerp(p,.09); // dissipate sliding at contacting guides
        }
      }
    }
  };
}

export function guideMotion(mesh,avatar,guides,bindings,style){
  const buffer=mesh.geometry.attributes.position, rest=buffer.array.slice();
  const body=avatar.bodySurface.mesh, inverse=new T.Matrix4(), point=vector(), delta=vector(), target=vector();
  const contacts=guides.length?bodyContacts(avatar):null;
  const drivers=avatar.bones.filter(b=>/Head$|Neck|Spine|Shoulder|Arm/.test(b.name));
  const last=drivers.map(()=>new T.Matrix4());
  const stiffness=style.curl||style.blunt?340:145;
  const rootWeights=Float32Array.from({length:Math.max(0,...bindings.map(b=>b.count))},
    (_,i)=>Math.exp(-Math.floor(i/3)*.7));

  for(const g of guides){
    g.samples=[];
    for(let j=0;j<=g.steps;j+=3)g.samples.push(j);
    if(g.samples.at(-1)!==g.steps)g.samples.push(g.steps);
    g.positions=g.samples.map(j=>g.centers[j].clone().applyMatrix4(mesh.matrixWorld));
    g.old=g.positions.map(p=>p.clone());
    g.lengths=g.positions.map((p,i)=>i?p.distanceTo(g.positions[i-1]):0);
    // Use the free arc length in metres rather than the entire guide.
    // Short fringe recovers faster, while woven lengths move as a stiffer unit.
    let length=0;
    for(let i=1;i<g.samples.length;i++){
      const portion=T.MathUtils.clamp((g.samples[i]-g.pin*g.steps)/(g.samples[i]-g.samples[i-1]),0,1);
      length+=portion*g.lengths[i];
    }
    const short=1-T.MathUtils.smoothstep(length,.045,.28);
    const woven=g.woven;
    g.recovery=stiffness+short*215+(woven?180:0);
    g.damping=Math.exp(-((style.curl?12:9)+3*short+(woven?4:0))*step);
    g.compliance=(woven?.000035:style.curl?.00008:.0004)/(step*step);
    g.bend=g.positions.map((p,i)=>i>1?p.distanceTo(g.positions[i-2]):0);
    g.stretchLambda=new Float64Array(g.samples.length);
    g.bendLambda=new Float64Array(g.samples.length);
    g.shift=g.samples.map(vector);
  }
  const neighbours=[];
  for(let k=1;k<guides.length;k++){
    const g=guides[k],prev=guides[k-1];
    if(prev.samples.length!==g.samples.length)continue;
    for(let i=2;i<g.samples.length;i++){
      if(g.samples[i]<=g.steps*g.pin||prev.samples[i]<=prev.steps*prev.pin)continue;
      const distance=g.positions[i].distanceTo(prev.positions[i]);
      if(distance>.001&&distance<.028)neighbours.push({a:g.positions[i],b:prev.positions[i],distance});
    }
  }
  // XPBD distance and second-neighbour chord constraints in world metres.
  function constrain(g,i,j,restLength,alpha,lambda){
    const p=g.positions, movable=j>=2&&g.samples[j]>g.pin*g.steps?1:0;
    delta.subVectors(p[i],p[j]);
    const length=delta.length();
    if(length<1e-8)return;
    const dl=(-(length-restLength)-alpha*lambda[i])/(1+movable+alpha);
    lambda[i]+=dl;
    delta.multiplyScalar(dl/length);
    p[i].add(delta);
    if(movable)p[j].sub(delta);
  }
  let elapsed=0, first=true, quiet=0;
  const stillAir=vector(), airRelative=vector(), lastWind=vector(), drag=vector();
  return (dt,wind=stillAir)=>{
    mesh.updateWorldMatrix(true,false);
    const moved=drivers.some((b,i)=>!b.matrixWorld.equals(last[i]));
    if(!first&&!moved&&quiet>8&&wind.equals(lastWind))return false;
    if(!lastWind.equals(wind)){quiet=0;lastWind.copy(wind);}
    if(first||moved){
      drivers.forEach((b,i)=>last[i].copy(b.matrixWorld));
      inverse.copy(mesh.matrixWorld).invert();
      contacts?.update();
      for(const binding of bindings){
        target.set(0,0,0);
        binding.indices.forEach((index,k)=>target.addScaledVector(body.getVertexPosition(index,point),binding.weights[k]));
        target.applyMatrix4(body.matrixWorld).applyMatrix4(inverse).sub(binding.rest);
        for(let i=0;i<binding.count;i++){
          const n=binding.start+i;
          point.fromArray(rest,3*n).addScaledVector(target,rootWeights[i]);
          buffer.setXYZ(n,point.x,point.y,point.z);
        }
      }
      if(first)for(const g of guides)for(let i=0;i<g.samples.length;i++){
        g.positions[i].copy(g.centers[g.samples[i]]).applyMatrix4(mesh.matrixWorld);
        g.old[i].copy(g.positions[i]);
      }
      quiet=0;
    }
    elapsed+=Math.min(dt,4*step);
    let maxChange=0, advanced=false;
    while(elapsed>=step){
      advanced=true;elapsed-=step;
      for(const g of guides){
        const p=g.positions;
        for(let i=0;i<p.length;i++){
          const j=g.samples[i];
          target.copy(g.centers[j]).applyMatrix4(mesh.matrixWorld);
          if(i<2||j<=g.pin*g.steps){p[i].copy(target);g.old[i].copy(target);continue;}
          delta.subVectors(p[i],g.old[i]).multiplyScalar(g.damping);
          airRelative.copy(wind).multiplyScalar(step).sub(delta);
          // Limit the acceleration of a guide at strong gusts; roots remain pinned.
          drag.copy(airRelative).multiplyScalar(Math.min(.4,2.5*airRelative.length()));
          delta.add(drag.clampLength(0,24*step*step));
          g.old[i].copy(p[i]);
          p[i].add(delta).addScaledVector(target.sub(p[i]),g.recovery*step*step);
          // The styled rest curve already includes most of its gravitational sag.
          p[i].y-=9.81*.16*step*step;
        }
        g.stretchLambda.fill(0);g.bendLambda.fill(0);
        for(let iter=0;iter<4;iter++)for(let i=2;i<p.length;i++){
          if(g.samples[i]<=g.pin*g.steps)continue;
          constrain(g,i,i-2,g.bend[i],g.compliance,g.bendLambda);
          constrain(g,i,i-1,g.lengths[i],.000001/(step*step),g.stretchLambda);
          // Resolve fringe contact once on the rendered vertices below.
          // Reprojecting short guides in every iteration can inject energy
          // when the head field and bend constraint disagree at the brow.
          if(!g.fringeContact)contacts.project(p[i],g.old[i]);
        }
        for(let i=2;i<p.length;i++)maxChange=Math.max(maxChange,p[i].distanceToSquared(g.old[i]));
      }
      for(const pair of neighbours){
        delta.subVectors(pair.a,pair.b);
        const d=delta.length();
        if(d<1e-7)continue;
        const spacing=T.MathUtils.clamp(d,pair.distance*.66,pair.distance*1.35);
        delta.multiplyScalar((d-spacing)*.22/d);
        pair.a.sub(delta);pair.b.add(delta);
      }
    }
    if(advanced||moved||first){
      for(const g of guides){
        for(let i=0;i<g.samples.length;i++)
          g.shift[i].copy(g.positions[i]).applyMatrix4(inverse).sub(g.centers[g.samples[i]]);
        for(let j=1;j<=g.steps;j++){
          if(j<=g.pin*g.steps)continue;
          const lo=Math.min(Math.floor(j/3),g.samples.length-2);
          delta.lerpVectors(g.shift[lo],g.shift[lo+1],(j-g.samples[lo])/(g.samples[lo+1]-g.samples[lo]));
          for(let k=0;k<3;k++){
            const n=g.start+j*3+k;
            point.fromArray(rest,3*n).add(delta).applyMatrix4(mesh.matrixWorld);
            contacts.skinContact(point,.002);
            point.applyMatrix4(inverse);
            buffer.setXYZ(n,point.x,point.y,point.z);
          }
        }
      }
      buffer.needsUpdate=true;
      mesh.geometry.computeBoundingSphere();
    }
    if(advanced)quiet=maxChange<1e-10?quiet+1:0;
    first=false;
    return advanced||moved;
  };
}
