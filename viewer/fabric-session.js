import * as T from 'three';
import {BodyField} from './body-field.mjs';
import {Cloth, timestep} from './cloth.mjs';

export function posedPositions(mesh){
  const data=new Float32Array(3*mesh.geometry.attributes.position.count),v=new T.Vector3();
  for(let i=0;i<data.length;i+=3)mesh.getVertexPosition(i/3,v).applyMatrix4(mesh.matrixWorld).toArray(data,i);
  return data;
}

export class FabricSession {
  constructor(avatar,scene){
    avatar.group.updateMatrixWorld(true);
    const body=avatar.bodySurface;
    this.body=body.mesh;
    this.original=avatar.group.children.find(m=>m.name.startsWith('clothes-') && m.name!=='clothes-shoes01');
    const geometry=this.original.geometry;
    this.pattern=geometry.index.array;
    this.uv=geometry.attributes.uv;
    const skin=posedPositions(body.mesh);
    this.cloth=new Cloth(posedPositions(this.original),this.pattern,new BodyField(skin,body.indices));
    this.material=this.original.material.clone();
    this.material.vertexColors=true;this.material.side=T.DoubleSide;
    this.mesh=new T.Mesh(new T.BufferGeometry(),this.material);
    this.mesh.castShadow=true;this.mesh.receiveShadow=true;this.mesh.frustumCulled=false;
    this.fray=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:0xc79a72}));
    this.fray.frustumCulled=false;this.mesh.add(this.fray);
    // The wardrobe intentionally intersects the hidden skin at close-fitting
    // seams. Give only that covered skin a little rendering clearance.
    const underlay=new T.BufferGeometry();
    underlay.setAttribute('position',new T.BufferAttribute(skin,3));
    underlay.setAttribute('uv',body.mesh.geometry.attributes.uv.clone());
    underlay.setIndex(new T.BufferAttribute(body.indices.slice(),1));underlay.computeVertexNormals();
    const normals=underlay.attributes.normal.array;
    for(let i=0;i<skin.length;i++)skin[i]-=.004*normals[i];
    underlay.setIndex(avatar.coveredSkin(this.original));
    this.skin=new T.Mesh(underlay,body.mesh.material.clone());
    this.skin.receiveShadow=true;scene.add(this.skin);
    this.original.visible=false;scene.add(this.mesh);
    this.accumulator=0;this.paused=false;this.ao=true;
    this.sync();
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
    const g=new T.BufferGeometry();
    for(const name of ['position','color','normal'])
      g.setAttribute(name,new T.BufferAttribute(new Float32Array(particles.length*3),3).setUsage(T.DynamicDrawUsage));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);
    this.mesh.geometry.dispose();this.mesh.geometry=g;this.revision=c.revision;
    this.fray.geometry.dispose();this.fray.geometry=new T.BufferGeometry();
    this.fray.geometry.setAttribute('position',new T.Float32BufferAttribute(c.lips.length*3,3).setUsage(T.DynamicDrawUsage));
  }
  sync(){
    const c=this.cloth;
    if(this.revision!==c.revision)this.topology();
    const g=this.mesh.geometry,p=g.attributes.position,color=g.attributes.color;
    const held=new Set(Array.from(c.handles.values(),h=>h.id));
    for(let i=0;i<this.particles.length;i++){
      const id=this.particles[i],j=id*3;
      p.setXYZ(i,c.pos[j],c.pos[j+1],c.pos[j+2]);
      const heat=Math.min(1,c.heat[id]),shade=this.ao?1-.16*c.contact[id]:1;
      if(held.has(id))color.setXYZ(i,.3,1,.72);
      else color.setXYZ(i,shade*(1+.75*heat),shade*(1-.7*heat),shade*(1-.92*heat));
    }
    p.needsUpdate=color.needsUpdate=true;
    const lips=this.fray.geometry.attributes.position;
    for(let i=0;i<c.lips.length;i++){
      const j=3*c.lips[i];lips.setXYZ(i,c.pos[j],c.pos[j+1],c.pos[j+2]);
    }
    lips.needsUpdate=true;
    g.computeVertexNormals();g.computeBoundingSphere();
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
    this.skin.removeFromParent();this.skin.geometry.dispose();this.skin.material.dispose();
    this.original.visible=true;this.cloth.handles.clear();
  }
}
