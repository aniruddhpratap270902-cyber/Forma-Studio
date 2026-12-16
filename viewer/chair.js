import {Box3, Group, Matrix3, Matrix4, Mesh, MeshStandardMaterial, Quaternion, Vector3} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {applyLimb} from './limb-motion';
import {chairDepths} from './pose-contact';

const lapAngles=[8,14,25,42];
const point=()=>new Vector3();
const world=bone=>bone.getWorldPosition(point());

// Apply a soft vertical compression in the contact patch. Convert each
// displacement through that vertex's own blended skinning transform so CPU
// picking, garment fitting and rendering all sample the same shaped surface.
function compressSeat(mesh,vertices,surface){
  const {position,normal,skinIndex,skinWeight}=mesh.geometry.attributes;
  const transforms=mesh.skeleton.bones.map((bone,i)=>new Matrix3().setFromMatrix4(
    new Matrix4().multiplyMatrices(bone.matrixWorld,mesh.skeleton.boneInverses[i]).multiply(mesh.bindMatrix)));
  const original=[], blend=new Matrix3(), delta=point(),n=point();
  for(const [i,y] of vertices){
    const depth=surface+.014-y;
    if(depth<=0)continue;
    blend.elements.fill(0);
    for(let j=0;j<4;j++){
      const w=skinWeight.getComponent(i,j),m=transforms[skinIndex.getComponent(i,j)];
      for(let k=0;k<9;k++)blend.elements[k]+=w*m.elements[k];
    }
    if(Math.abs(blend.determinant())<1e-5)continue;
    const p=point().fromBufferAttribute(position,i);
    n.fromBufferAttribute(normal,i);
    original.push([i,p.clone(),n.clone()]);
    // Smooth onset at the edge and retain local relief in deep contact.
    const strain=.78*(1-Math.exp(-depth/.009));
    const lift=.78*(depth-.009*(1-Math.exp(-depth/.009)));
    const inverse=blend.clone().invert();
    p.add(delta.set(0,lift,0).applyMatrix3(inverse));
    n.applyMatrix3(inverse.transpose());
    n.y/=1-strain;
    n.applyMatrix3(blend.transpose()).normalize();
    position.setXYZ(i,p.x,p.y,p.z);
    normal.setXYZ(i,n.x,n.y,n.z);
  }
  position.needsUpdate=normal.needsUpdate=true;
  return ()=>{
    for(const [i,p,n] of original){
      position.setXYZ(i,p.x,p.y,p.z);
      normal.setXYZ(i,n.x,n.y,n.z);
    }
    position.needsUpdate=normal.needsUpdate=true;
  };
}

// Fit the support surfaces once per sit or body refit, using posed skin and shoes.
export class FittingChair {
  constructor(scene){
    this.group=new Group();
    scene.add(this.group);
    this.wood=new MeshStandardMaterial({color:0x806043,roughness:.62});
    this.padding=new MeshStandardMaterial({color:0x506966,roughness:.88});
  }
  sit(interaction){
    if(this.standing)return;
    const {avatar,named,limbs}=interaction;
    const legs=[limbs.LeftLeg,limbs.RightLeg];
    const arms=[limbs.LeftArm,limbs.RightArm];
    // Keep an authored arm pose. Bring relaxed forearms forward so the
    // fingers clear the cushion when seating a model from rest.
    const relaxed=arms.filter(arm=>arm.angles.every((angle,i)=>angle===arm.restAngles[i]));
    this.standing={arms:relaxed.map(arm=>({arm,angles:arm.angles.slice()})),hipY:named.Hips.position.y,legs:legs.map(leg=>({
      angles:leg.angles.slice(),foot:leg.end.quaternion.clone()
    }))};
    for(const arm of relaxed)applyLimb(arm,lapAngles);
    for(const leg of legs){
      applyLimb(leg,[87,4,0,85]);
      leg.end.quaternion.copy(leg.end.parent.getWorldQuaternion(new Quaternion()).invert()).multiply(leg.footRest);
    }
    avatar.group.updateMatrixWorld(true);
    const hip=world(named.Hips), knee=world(named.LeftLeg), length=legs[0].lengths[0];
    const pelvis=new Box3(),lumbar=new Box3(),v=point();
    const boneNames=avatar.bones.map(b=>b.name.split(':').pop());
    const supportHeights=[],contact=[],thighTops=new Map(),handVertices=new Map(arms.map(arm=>[arm,[]]));
    const torsoProbes=new Map();
    const cell=.018;
    const column=(x,z)=>Math.floor(x/cell)+','+Math.floor(z/cell);
    let sole=Infinity;
    for(const mesh of [avatar.bodySurface.mesh,...avatar.group.children.filter(m=>m.name==='clothes-shoes01')]){
      for(const i of new Set(mesh.geometry.index.array)){
        mesh.getVertexPosition(i,v).applyMatrix4(mesh.matrixWorld);
        sole=Math.min(sole,v.y);
        if(mesh!==avatar.bodySurface.mesh)continue;
        const attrs=mesh.geometry.attributes;
        let strongest=0;
        for(let k=1;k<4;k++)if(attrs.skinWeight.getComponent(i,k)>attrs.skinWeight.getComponent(i,strongest))strongest=k;
        const bone=boneNames[attrs.skinIndex.getComponent(i,strongest)];
        if(/Spine|Head|Neck/.test(bone) && v.z<hip.z+.024){
          const row=[v.x,v.y,v.z].map(n=>Math.floor(n/.028)).join(',');
          if(!torsoProbes.has(row))torsoProbes.set(row,[i,point()]);
        }
        if(/Hand/.test(bone))handVertices.get(bone.startsWith('Left')?arms[0]:arms[1]).push(i);
        if(/UpLeg/.test(bone)){
          const key=column(v.x,v.z);
          thighTops.set(key,Math.max(thighTops.get(key)??-Infinity,v.y));
        }
        if(!/Hips|UpLeg|Spine/.test(bone) || Math.abs(v.x-hip.x)>length*.7)continue;
        if(v.z<knee.z-.22*length && v.y>hip.y-length*.46 && v.y<hip.y+length*.12){
          pelvis.expandByPoint(v);
          contact.push([i,v.y]);
          if(v.z<hip.z+.35*length)supportHeights.push(v.y);
        }
        if(v.y>hip.y+length*.25 && v.y<hip.y+length*.56)lumbar.expandByPoint(v);
      }
    }
    for(const entry of this.standing.arms){
      const {arm}=entry;
      // Raise the forearm only as far as the fitted thigh requires. Check the
      // fingers as well as the wrist so the hand stays visible on the lap.
      for(let bend=lapAngles[3];bend<=82;bend+=2){
        applyLimb(arm,[...lapAngles.slice(0,3),bend]);
        arm.upper.updateWorldMatrix(true,true);
        const inside=handVertices.get(arm).some(i=>{
          avatar.bodySurface.mesh.getVertexPosition(i,v);
          return v.y<(thighTops.get(column(v.x,v.z))??-Infinity)+.004;
        });
        if(!inside)break;
      }
      entry.seatedAngles=arm.angles.slice();
    }
    named.Hips.position.y-=sole;
    avatar.group.updateMatrixWorld(true);
    supportHeights.sort((a,b)=>a-b);
    const y=(supportHeights[Math.floor(.08*supportHeights.length)]??pelvis.min.y)-sole, back=pelvis.min.z-.02,front=knee.z-length*.16;
    this.restoreSkin=compressSeat(avatar.bodySurface.mesh,contact,y+sole);
    const width=pelvis.max.x-pelvis.min.x+.045,mid=(front+back)/2,thickness=.045;
    const box=(w,h,d,x,y,z,material,radius)=>{
      const part=new Mesh(new RoundedBoxGeometry(w,h,d,3,radius),material);
      part.position.set(x,y,z);
      part.castShadow=part.receiveShadow=true;
      this.group.add(part);
    };
    box(width,thickness,front-back,hip.x,y-thickness/2,mid,this.padding,.018);
    this.seat={left:hip.x-width/2,right:hip.x+width/2,front,back,y};
    const backZ=lumbar.min.z-.024,backHeight=length*.68;
    box(width*.90,backHeight,.044,hip.x,y+length*.57,backZ,this.padding,.02);
    for(const side of [-1,1]){
      const x=hip.x+side*(width*.5-.035);
      for(const z of [back+.036,front-.036])box(.032,y-thickness,.032,x,(y-thickness)/2,z,this.wood,.005);
      box(.03,length*.63,.03,x,y+length*.30,backZ-.021,this.wood,.005);
    }
    const supports=this.group.children.map(mesh=>new Box3().setFromObject(mesh));
    for(const limb of [...arms,...legs])limb.chairSupports=supports;
    for(const leg of legs)leg.seated={ankleY:world(leg.end).y};
    const probes=[...torsoProbes.values()],positions=probes.map(([,position])=>position);
    const skin=avatar.bodySurface.mesh;
    interaction.seat={
      pickMeshes:this.group.children,
      measureUpperBody:()=>{
        avatar.group.updateMatrixWorld(true);
        for(const [i,position] of probes)skin.getVertexPosition(i,position).applyMatrix4(skin.matrixWorld);
        return chairDepths(supports,arms,positions);
      },
      tissueSupport:(region,p)=>region==='glutes' || region==='thigh' ?
        .34+.66*Math.min(1,Math.max(0,(p.y-y)/.085)) : 1
    };
    interaction.release();
    interaction.poseRevision=(interaction.poseRevision||0)+1;
  }
  stand(interaction){
    if(!this.standing)return;
    const {limbs,named}=interaction;
    this.restoreSkin();
    this.restoreSkin=null;
    interaction.seat=null;
    for(const limb of Object.values(limbs))limb.chairSupports=null;
    named.Hips.position.y=this.standing.hipY;
    for(const {arm,angles,seatedAngles} of this.standing.arms){
      if(arm.angles.every((v,i)=>Math.abs(v-seatedAngles[i])<1e-6))applyLimb(arm,angles);
    }
    [limbs.LeftLeg,limbs.RightLeg].forEach((leg,i)=>{
      leg.seated=false;
      applyLimb(leg,this.standing.legs[i].angles);
      leg.end.quaternion.copy(this.standing.legs[i].foot);
    });
    interaction.avatar.group.updateMatrixWorld(true);
    for(const part of this.group.children)part.geometry.dispose();
    this.group.clear();
    this.seat=null;
    this.standing=null;
    interaction.release();
    interaction.poseRevision=(interaction.poseRevision||0)+1;
  }
  dispose(){
    for(const part of this.group.children)part.geometry.dispose();
    this.group.removeFromParent();
    this.wood.dispose();this.padding.dispose();
  }
}
