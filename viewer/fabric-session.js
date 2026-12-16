import * as T from 'three';
import {BodyField} from './body-field.mjs';
import {refitEditedGarment,sameTopology} from './garment-refit';
import {Cloth, timestep} from './cloth.mjs';

export function posedPositions(mesh){
  const data=new Float32Array(3*mesh.geometry.attributes.position.count),v=new T.Vector3();
  for(let i=0;i<data.length;i+=3)mesh.getVertexPosition(i/3,v).applyMatrix4(mesh.matrixWorld).toArray(data,i);
  return data;
}

export class FabricSession {
  constructor(avatar,scene,saved){
    avatar.group.updateMatrixWorld(true);
    const body=avatar.bodySurface;
    this.body=body.mesh;
    this.original=avatar.group.children.find(m=>m.name.startsWith('clothes-') && m.name!=='clothes-shoes01');
    this.target=this.original;
    if(saved?.template && !sameTopology(this.original.geometry,saved.template))
      this.original=refitEditedGarment(this.target,saved.template);
    saved?.template?.dispose();
    const geometry=this.original.geometry;
    this.pattern=geometry.index.array;
    this.uv=geometry.attributes.uv;
    const skin=posedPositions(body.mesh);
    this.bodyIndices=body.indices;
    const field=new BodyField(skin,body.indices);
    this.cloth=saved?.cloth ?? new Cloth(posedPositions(this.original),this.pattern,field);
    if(saved){this.cloth.field=field;this.followPose();}
    this.conformBody();
    this.cloth.rebuild();this.cloth.updateSupport();this.needsField=false;
    this.material=this.original.material.clone();
    this.material.vertexColors=true;this.material.side=T.DoubleSide;
    this.mesh=new T.Mesh(new T.BufferGeometry(),this.material);
    this.mesh.castShadow=true;this.mesh.receiveShadow=true;this.mesh.frustumCulled=false;
    this.fray=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({
      color:this.material.color,map:this.material.map,transparent:true,opacity:.78,depthWrite:false
    }));
    this.fray.frustumCulled=false;this.mesh.add(this.fray);
    this.target.visible=false;scene.add(this.mesh);
    this.accumulator=0;this.paused=saved?.paused??false;this.ao=true;
    this.sync();
  }
  conformBody(){
    const c=this.cloth,g=new Float32Array(3);
    for(const state of [c,...c.history]){
      for(let i=0;i<state.origin.length;i++){
        if(!state.attached[i])continue;
        const j=3*i;
        for(const key of ['rest','pos']){
          const data=state[key];
          for(let pass=0;pass<12;pass++){
            const distance=c.field.sample(data[j],data[j+1],data[j+2],g);
            if(distance>=.014)break;
            const norm=Math.hypot(...g);
            if(norm<.01)break;
            const amount=Math.min(.025,(.014-distance)/norm);
            for(let k=0;k<3;k++){
              const delta=g[k]*amount/norm;
              data[j+k]+=delta;
              if(key==='pos')state.prev[j+k]+=delta;
            }
          }
        }
      }
    }
  }
  garmentHit(hit){
    const corner=3*hit.faceIndex;
    const c=this.cloth;
    if(!c.attached[c.faces[corner]])return null;
    const [a,b,d]=this.pattern.subarray(corner,corner+3);
    return {...hit,object:this.original,face:{a,b,c:d}};
  }
  followPose(){
    const c=this.cloth, vertex=new T.Vector3(), delta=new Float32Array(c.initial.length);
    for(let i=0;i<c.sourceVertex.length;i++){
      this.original.getVertexPosition(c.sourceVertex[i],vertex).applyMatrix4(this.original.matrixWorld);
      const j=3*i;
      delta[j]=vertex.x-c.initial[j];delta[j+1]=vertex.y-c.initial[j+1];delta[j+2]=vertex.z-c.initial[j+2];
      vertex.toArray(c.initial,j);
    }
    // Tear duplicates and undo snapshots share the original particle lineage.
    for(const state of [c,...c.history]){
      for(let i=0;i<state.origin.length;i++){
        if(!state.attached[i])continue;
        for(let k=0;k<3;k++){
          const j=3*i+k, d=delta[3*state.origin[i]+k];
          state.pos[j]+=d;state.prev[j]+=d;
          state.rest[j]+=d;
        }
      }
    }
    this.needsField=true;
  }
  refreshField(){
    if(!this.needsField)return;
    this.cloth.field=new BodyField(posedPositions(this.body),this.bodyIndices);
    this.cloth.rebuild();
    this.cloth.updateSupport();
    this.needsField=false;
  }
  topology(){
    const c=this.cloth,map=new Map(),particles=[],uv=[],indices=[];
    for(let i=0;i<c.faces.length;i++){
      const id=c.faces[i],v=this.pattern[i],key=id*this.uv.count+v;
      if(!map.has(key)){
        map.set(key,particles.length);particles.push(id);
        uv.push(this.uv.getX(v),this.uv.getY(v));
      }
      indices.push(map.get(key));
    }
    this.particles=Uint32Array.from(particles);
    this.particleNormals=new Float32Array(c.pos.length);
    const g=new T.BufferGeometry();
    for(const name of ['position','color','normal'])
      g.setAttribute(name,new T.BufferAttribute(new Float32Array(particles.length*3),3).setUsage(T.DynamicDrawUsage));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);
    this.mesh.geometry.dispose();this.mesh.geometry=g;this.revision=c.revision;
    this.fray.geometry.dispose();this.fray.geometry=new T.BufferGeometry();
    this.threads=[];
    const threadUV=[],cut=new Set(),count=c.origin.length;
    const key=(a,b)=>Math.min(a,b)*count+Math.max(a,b);
    for(let i=0;i<c.lips.length;i+=2)cut.add(key(c.lips[i],c.lips[i+1]));
    if(cut.size)for(let i=0;i<c.faces.length;i++){
      const j=i-i%3+(i+1)%3,k=i-i%3+(i+2)%3;
      const a=c.faces[i],b=c.faces[j];
      if(!cut.has(key(a,b)))continue;
      const length=Math.hypot(...[0,1,2].map(d=>c.rest[a*3+d]-c.rest[b*3+d]));
      const strands=Math.min(32,Math.ceil(length/.0025));
      // Seed once per edge so threads never flicker or jump after undo.
      let seed=(a*16777619+b)>>>0;
      const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
      for(let s=0;s<strands;s++){
        const t=(s+random())/strands;
        this.threads.push({a:indices[i],b:indices[j],opposite:indices[k],t,
          length:.0008+.0038*random(),lean:(random()-.5)*.004});
        const u=T.MathUtils.lerp(uv[2*indices[i]],uv[2*indices[j]],t);
        const v=T.MathUtils.lerp(uv[2*indices[i]+1],uv[2*indices[j]+1],t);
        threadUV.push(u,v,u,v);
      }
    }
    this.fray.geometry.setAttribute('uv',new T.Float32BufferAttribute(threadUV,2));
    this.fray.geometry.setAttribute('position',new T.Float32BufferAttribute(this.threads.length*6,3).setUsage(T.DynamicDrawUsage));
  }
  updateSurface(){
    const g=this.mesh.geometry,{position:p,normal}=g.attributes;
    const sums=this.particleNormals,faces=this.cloth.faces;
    const a=new T.Vector3(),b=new T.Vector3(),n=new T.Vector3();
    // UV islands share normals until a physical tear separates the particles.
    sums.fill(0);
    const idx=g.index.array;
    for(let i=0;i<idx.length;i+=3){
      a.fromBufferAttribute(p,idx[i]);
      b.fromBufferAttribute(p,idx[i+1]).sub(a);
      n.fromBufferAttribute(p,idx[i+2]).sub(a).cross(b).negate();
      for(let j=i;j<i+3;j++){
        const k=faces[j]*3;
        sums[k]+=n.x;sums[k+1]+=n.y;sums[k+2]+=n.z;
      }
    }
    for(let i=0;i<this.particles.length;i++){
      n.fromArray(sums,this.particles[i]*3).normalize();
      normal.setXYZ(i,n.x,n.y,n.z);
    }
    normal.needsUpdate=true;
    g.computeBoundingSphere();
    const tips=this.fray.geometry.attributes.position;
    let offset=0;
    for(const thread of this.threads){
      a.fromBufferAttribute(p,thread.a);
      b.fromBufferAttribute(p,thread.b).sub(a);
      a.addScaledVector(b,thread.t);
      b.normalize();
      n.fromBufferAttribute(p,thread.opposite).sub(a);
      n.addScaledVector(b,-b.dot(n)).normalize();
      tips.setXYZ(offset++,a.x,a.y,a.z);
      a.addScaledVector(n,-thread.length).addScaledVector(b,thread.lean);
      tips.setXYZ(offset++,a.x,a.y,a.z);
    }
    tips.needsUpdate=true;
  }
  sync(){
    const c=this.cloth;
    if(this.revision!==c.revision)this.topology();
    const g=this.mesh.geometry,p=g.attributes.position,color=g.attributes.color;
    const held=new Set(Array.from(c.handles.values(),h=>h.id));
    for(let i=0;i<this.particles.length;i++){
      const id=this.particles[i],j=id*3;
      p.setXYZ(i,c.pos[j],c.pos[j+1],c.pos[j+2]);
      const heat=held.size?Math.min(1,c.heat[id]):0,shade=this.ao?1-.16*c.contact[id]:1;
      if(held.has(id))color.setXYZ(i,.3,1,.72);
      else color.setXYZ(i,shade*(1+.75*heat),shade*(1-.7*heat),shade*(1-.92*heat));
    }
    p.needsUpdate=color.needsUpdate=true;
    this.updateSurface();
  }
  // Render gait relative to the manual pose where the cloth solver runs.
  // Detached islands retain their world positions, including their torn edges.
  previewWalk(active){
    if(!active&&!this.walkVisible)return;
    this.walkVisible=active;
    const c=this.cloth, v=new T.Vector3();
    this.gaitDelta??=new Float32Array(c.initial.length);
    if(active)for(let i=0;i<c.sourceVertex.length;i++){
      this.original.getVertexPosition(c.sourceVertex[i],v).applyMatrix4(this.original.matrixWorld);
      const j=i*3;
      this.gaitDelta[j]=v.x-c.initial[j];this.gaitDelta[j+1]=v.y-c.initial[j+1];this.gaitDelta[j+2]=v.z-c.initial[j+2];
    }
    const p=this.mesh.geometry.attributes.position;
    for(let i=0;i<this.particles.length;i++){
      const id=this.particles[i],j=id*3,k=c.origin[id]*3,move=active&&c.attached[id];
      p.setXYZ(i,c.pos[j]+(move?this.gaitDelta[k]:0),c.pos[j+1]+(move?this.gaitDelta[k+1]:0),c.pos[j+2]+(move?this.gaitDelta[k+2]:0));
    }
    p.needsUpdate=true;
    this.updateSurface();
  }
  tick(dt,onTear){
    if(this.paused)return false;
    this.accumulator+=Math.min(dt,2*timestep);
    if(this.accumulator<timestep)return false;
    while(this.accumulator>=timestep){
      this.accumulator-=timestep;
      if(this.cloth.step())onTear();
    }
    this.sync();return true;
  }
  dispose(){
    this.mesh.removeFromParent();this.mesh.geometry.dispose();this.material.dispose();
    this.fray.geometry.dispose();this.fray.material.dispose();

    this.target.visible=true;this.cloth.handles.clear();
    if(this.original!==this.target)this.original.geometry.dispose();
  }
}
