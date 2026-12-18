import * as T from 'three';
import {fitLimb,applyLimb,reachLimb} from './limb-motion';
import {chairDepths, clearsChair, fitBodyObstacles, limitChairPose} from './pose-contact';
import {SkinTouch} from './skin-touch';
import {applySkinLighting} from './character-lighting';
import {applySkinDetail, updatePelvicPose} from './skin-detail';
import {touchRegion} from './touch-reaction';
import {fitTissue, TissueMotion} from './tissue-motion';
import {TouchVoice} from './touch-voice';

const vector = () => new T.Vector3();
const world = bone => bone.getWorldPosition(vector());
const clamp = T.MathUtils.clamp;

function describeHit(hit, bones) {
  const {a,b,c}=hit.face, weights=hit.barycoord.toArray();
  const vertices=[a,b,c], attrs=hit.object.geometry.attributes;
  const local=vector(), influence=new Map();
  vertices.forEach((index,i)=>{
    local.addScaledVector(vector().fromBufferAttribute(attrs.position,index),weights[i]);
    for(let j=0;j<4;j++){
      const id=attrs.skinIndex.getComponent(index,j);
      influence.set(id,(influence.get(id)||0)+weights[i]*attrs.skinWeight.getComponent(index,j));
    }
  });
  const dominant=[...influence].sort((x,y)=>y[1]-x[1])[0][0];
  return {local, attrs, vertices, weights, name:bones[dominant].name.split(':').pop()};
}

function surface(mesh, fabric, motion, breath, touch, tissue, lipColor, lipOpacity, pelvicPose) {
  const center = {value: vector()}, pressure = {value: 0};
  const mat = mesh.material;
  const pinch = {value:0};
  const contactShape={value:new T.Vector2(.036,.007)}, lift={value:0};
  const normal={value:vector().set(0,0,1)}, tangent={value:vector().set(1,0,0)}, drag={value:vector()};
  if(!fabric && !mesh.geometry.hasAttribute('touchAnchor'))
    mesh.geometry.setAttribute('touchAnchor',mesh.geometry.attributes.position.clone());
  mat.customProgramCacheKey = () => 'forma-contact-' + (fabric ? motion.length : 'skin-scatter');
  mat.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, {lipColor,lipOpacity,touchMarks:touch.texture,touchRows:touch.rows,
      touchCount:touch.count,pinchGrip:pinch,pinchLift:lift,contactNormal:normal,contactTangent:tangent,
      pinchDrag:drag,contactShape,waveCenters:tissue.centers,waveDisplacements:tissue.displacements,
      breathScale:breath,contactCenter:center,contactPressure:pressure,boneLag:{value:motion}});
    shader.vertexShader = `attribute vec3 breathField;
uniform float pinchGrip;
uniform float pinchLift;
${fabric ? '' : 'attribute vec3 touchAnchor; varying vec3 touchPoint;'}
uniform float breathScale;
uniform vec3 contactCenter;
uniform float contactPressure;
uniform vec2 contactShape;
uniform vec3 contactNormal, contactTangent, pinchDrag;
uniform vec4 waveCenters[4], waveDisplacements[4];
varying float contactWeight;
${fabric ? 'uniform vec3 boneLag['+motion.length+'];' : ''}
` + shader.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
      vec3 offset = position - contactCenter;
      float radius = contactShape.x;
      float falloff = exp(-dot(offset,offset)/(radius*radius));
      contactWeight = contactPressure * falloff;
      float dent = contactWeight * contactShape.y;
      vec3 displacement = -normal * dent;
      vec3 gradient = offset * (2.0*dent/(radius*radius));
      if(pinchGrip>.001){
        vec3 across=contactTangent;
        vec3 along=cross(contactNormal,across);
        float x=dot(offset,across)/radius;
        float y=dot(offset,along)/radius;
        float z=dot(offset,contactNormal)/radius;
        float taper=exp(-1.25*y*y-6.0*z*z);
        float crest=exp(-11.0*x*x);
        float shoulders=exp(-1.8*x*x);
        // A narrow crest draws in both sides. The shallow trough at its
        // shoulders keeps the lifted fold local to the skin under the grip.
        float height=pinchGrip*pinchLift*taper*(1.12*crest-.12*shoulders);
        vec3 gather=-across*(.52*radius*x);
        displacement+=contactNormal*height+pinchGrip*taper*shoulders*(gather+pinchDrag);
        gradient+=across*(pinchGrip*pinchLift*taper*x*(-24.64*crest+.432*shoulders)/radius)
                  -along*(2.5*y*height/radius);
      }
      for(int i=0;i<4;i++){
        vec4 wave=waveDisplacements[i];
        if(dot(wave.xyz,wave.xyz)<.0000000001)continue;
        vec3 d=position-waveCenters[i].xyz;
        float r=waveCenters[i].w*${fabric ? '1.28' : '1.0'};
        bool breast=wave.w>=2.0;
        if(breast)d*=vec3(1.0,.80,1.38);
        float pinned=breast ? smoothstep(.012,.060,sign(waveCenters[i].x)*position.x) *
          smoothstep(-.085,-.031,position.z-waveCenters[i].z) : 1.0;
        float w=exp(-dot(d,d)/(r*r))*pinned*${fabric ? 'mix(.58,.82,mod(wave.w,2.0))' : '1.0'};
        displacement+=wave.xyz*w;
        gradient-=d*(2.0*w*dot(objectNormal,wave.xyz)/(r*r));
      }
      objectNormal=normalize(objectNormal-gradient+normal*dot(normal,gradient));
      ${fabric ? '' : 'touchPoint=touchAnchor;'}`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed += breathField * breathScale + displacement;');
    if (fabric) shader.vertexShader = shader.vertexShader.replace('#include <skinning_vertex>', `#include <skinning_vertex>
      vec3 lag = boneLag[int(skinIndex.x)] * skinWeight.x + boneLag[int(skinIndex.y)] * skinWeight.y
               + boneLag[int(skinIndex.z)] * skinWeight.z + boneLag[int(skinIndex.w)] * skinWeight.w;
      vec3 n = normalize(objectNormal);
      float ripple = sin(position.y*95.0 + position.x*30.0);
      transformed += (lag - n*dot(n,lag))*0.65 + n*(0.35+0.25*ripple)*length(lag);`);
    // Vermilion contour in the common 2048px MakeHuman skin atlas.
    // Pigment modulates the sampled skin so creases and highlights survive expressions.
    const skinColor = `
      vec2 lipUV=vMapUv*2048.;
      float longitudinal=(lipUV.y-1058.3)/47.;
      float edge=sqrt(max(0.,1.-longitudinal*longitudinal));
      float bow=5.*exp(-(longitudinal/.17)*(longitudinal/.17));
      float upper=1858.-edge*(29.-bow);
      float lower=1858.+edge*39.;
      float pigment=lipOpacity*(1.-smoothstep(.92,1.,abs(longitudinal)))
        *smoothstep(upper-1.,upper+2.,lipUV.x)*(1.-smoothstep(lower-2.,lower+1.,lipUV.x));
      float detail=dot(diffuseColor.rgb,vec3(.30,.59,.11));
      diffuseColor.rgb=mix(diffuseColor.rgb,lipColor*(.38+1.9*detail),pigment);

      for(int i=0;i<touchCount;i++){
        float row=(float(i)+.5)/touchRows;
        vec4 center=texture2D(touchMarks,vec2(1./6.,row));
        vec3 d=touchPoint-center.xyz;
        if(dot(d,d)>max(.004,9.*center.w*center.w))continue;
        vec4 mark=texture2D(touchMarks,vec2(.5,row));
        float u=dot(d,d)/max(.00001,center.w*center.w);
        float red=mark.x*exp(-u*1.5);
        diffuseColor.rgb*=mix(vec3(1.),vec3(1.06,.30,.32),red);
        diffuseColor.rgb*=1.-.30*red*red;
        float spot=mark.z*(1.-smoothstep(.012,.075,u));
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.58,.40,.62),spot);
        float blood=mark.w;
        if(blood==0.)continue;
        vec4 trailData=texture2D(touchMarks,vec2(5./6.,row));
        vec3 flow=trailData.xyz;
        float reach=trailData.w;
        float along=clamp(dot(d,flow),0.,reach);
        float width=mix(.00045,.0012,blood);
        float trail=exp(-dot(d-flow*along,d-flow*along)/(width*width));
        float bead=exp(-dot(d-flow*reach,d-flow*reach)/(width*width*2.2));
        float film=blood*max(trail,bead);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.009,.012),film);
      }`;
    shader.fragmentShader = 'varying float contactWeight;\n' +
      (fabric?'':'uniform vec3 lipColor; uniform float lipOpacity; varying vec3 touchPoint; uniform sampler2D touchMarks; uniform float touchRows; uniform int touchCount;\n') +
      shader.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' +
        (fabric?'diffuseColor.rgb*=mix(vec3(1.),vec3(.93),contactWeight);':
          'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.66,.55),contactWeight*.16);'+skinColor));

    if(!fabric){
      // Detail first: the lighting pass extends its relief and roughness.
      applySkinDetail(shader,pelvicPose,mat.userData.yunaSkin);
      applySkinLighting(shader,mat.userData.softIvory,mat.userData.yunaSkin,mat.userData.yunaDetail,mat.userData.hairTint);
    }
  };
  mat.needsUpdate = true;
  return {center,pressure,pinch,contactShape,lift,normal,tangent,drag};
}

export class FittingInteraction {
  constructor(avatar, camera, canvas, controls, onGrab) {
    Object.assign(this, {avatar, camera, canvas, controls, onGrab});
    this.breath = {value:0};
    this.simulation = {value:0};
    this.bones = avatar.bones;
    this.named = Object.fromEntries(this.bones.map(b => [b.name.split(':').pop(), b]));
    this.motion = this.bones.map(vector);
    this.velocity = this.bones.map(vector);
    this.previous = this.bones.map(vector);
    this.surfaces = new WeakMap();
    this.touch = new SkinTouch();
    this.tissue = new TissueMotion();
    this.voice = new TouchVoice();
    this.pelvicPose = {value:new T.Vector4()};
    this.lipColor={value:new T.Color()};
    this.lipOpacity={value:0};
    this.mode = 'pose';
    this.ray = new T.Raycaster();
    this.ready = false;
    this.pointers = new Set();
    this.events=new AbortController();
    const listen = (name, fn) => canvas.addEventListener(name, fn, {capture:true,signal:this.events.signal});
    listen('pointerdown', e => {
      if (this.replay || this.mode==='orbit' || this.blockPose?.()) return;
      this.pointers.add(e.pointerId);
      if (this.grab) {
        // Give OrbitControls both live contacts when a second finger joins a pose.
        const first = this.grab.event;
        this.release();
        this.replay = true;
        try { canvas.dispatchEvent(new PointerEvent('pointerdown', first)); }
        finally { this.replay = false; }
        return;
      }
      if (!this.ready || this.pointers.size !== 1 || e.button !== 0) return;
      this.pickRay(e);
      const touching = ['slap','pinch','press'].includes(this.mode);
      const objects = [];
      avatar.group.traverseVisible(m=>{
        if(!m.isMesh || m.userData.softPass)return;
        if(touching && /^(eyes|eyelashes|eyebrows|teeth|tongue)-/.test(m.name))return;
        objects.push(m);
      });
      if(this.seat)objects.push(...this.seat.pickMeshes);
      const garment=this.clothMesh?.();
      if(garment)objects.push(garment);
      let hit = this.ray.intersectObjects(objects,false)[0];
      if(this.mode==='slap' && garment && hit?.object===garment)return;
      if(garment && hit?.object===garment)hit=this.garmentHit(hit);
      if (!hit || !hit.object.isSkinnedMesh) return;
      if (touching && !this.surfaces.has(hit.object) && !hit.object.name.startsWith('clothes-')) return;
      const sample=describeHit(hit,this.bones), {name,local}=sample;
      if(this.mode==='wrist' && !/^(Left|Right)(Hand|ForeArm)/.test(name))return;
      const grab = this.grab = {id:e.pointerId, event:e, start:hit.point, x:e.clientX, y:e.clientY,
        plane:new T.Plane().setFromNormalAndCoplanarPoint(camera.getWorldDirection(vector()),hit.point)};
      const side = name.match(/^(Left|Right)/)?.[1];
      grab.mode=this.mode;
      if(touching) {
        grab.started=performance.now();
        const body=avatar.bodySurface.mesh;
        const under=hit.object===body ? hit : this.ray.intersectObject(body,false)[0];
        if(under && under.distance>=hit.distance-.008 && under.distance<=hit.distance+.12){
          const skin=under===hit ? sample : describeHit(under,this.bones);
          const anchors=skin.attrs.touchAnchor;
          grab.anchor=vector();
          skin.vertices.forEach((v,i)=>grab.anchor.addScaledVector(vector().fromBufferAttribute(anchors,v),skin.weights[i]));
          grab.region=touchRegion(skin.name,skin.local,this.touchLandmarks);
          grab.tissue=this.tissueAt(skin.name,skin.local);
          grab.skinPoint=skin.local;
          grab.covered=under!==hit;
          grab.force=e.pressure || .5;
          const index=this.bones.indexOf(this.named[skin.name]);
          const normal=vector();
          skin.vertices.forEach((v,i)=>normal.addScaledVector(vector().fromBufferAttribute(skin.attrs.normal,v),skin.weights[i]));
          grab.skinContact={bone:this.bones[index],inverse:body.skeleton.boneInverses[index].clone(),normal:normal.normalize()};
          const deform=new T.Matrix4().multiplyMatrices(this.bones[index].matrixWorld,grab.skinContact.inverse);
          grab.toSkin=new T.Matrix3().setFromMatrix4(deform.invert());
          grab.tangent=vector();
          this.gripDirection(grab,vector().setFromMatrixColumn(camera.matrixWorld,0));
          grab.support=this.seat?.tissueSupport(grab.region,under.point)??1;
        }
      } else if(this.mode==='wrist') {
        const hand=this.named[side+'Hand'];
        const palm=this.named[side+'HandMiddle1'].position.clone().normalize();
        const across=this.named[side+'HandIndex1'].position.clone().sub(this.named[side+'HandPinky1'].position);
        across.addScaledVector(palm,-palm.dot(across)).normalize();
        grab.wrist={hand,across,normal:palm.clone().cross(across).normalize(),side,
          start:this.wrists[side].slice(),rest:this.rest[this.bones.indexOf(hand)]};
      } else if (side && /Arm|Hand|Leg|Foot|Toe|Shoulder/.test(name)) {
        const arm=/Arm|Hand|Shoulder/.test(name);
        grab.limb=this.limbs[side+(arm?'Arm':'Leg')];
        grab.upperOnly=/Shoulder|UpLeg/.test(name) || name===side+'Arm';
        grab.tip=world(grab.upperOnly?grab.limb.lower:grab.limb.end);
      } else {
        grab.joint = /Head|Neck/.test(name)?this.named.Neck:this.named.Spine;
        const neck=grab.joint===this.named.Neck;
        const chain=neck?[this.named.Neck,this.named.Head]:[this.named.Spine,this.named.Spine1,this.named.Spine2];
        const fractions=neck?[.65,.35]:[.4,.35,.25];
        const bind=new T.Quaternion(),current=new T.Quaternion();
        grab.spine=chain.map((bone,i)=>{
          const rest=this.rest[this.bones.indexOf(bone)];
          bind.multiply(rest);current.multiply(bone.quaternion);
          return {bone,rest,basis:bind.clone(),fraction:fractions[i]};
        });
        // Re-grabbing starts at the net bend across the chain.
        grab.base=current.multiply(bind.invert()).multiply(grab.spine[0].rest);
      }
      this.contact = this.surfaces.get(hit.object);
      if(this.contact) {
        this.contact.center.value.copy(local);
        this.contact.pressure.value=this.contact.pinch.value=0;
        this.contact.drag.value.set(0,0,0);
        this.contact.contactShape.value.set(grab.tissue?.width*1.20||.036,grab.tissue?.depth||.006);
        this.contact.lift.value=(grab.tissue?.lift??.006)*(grab.support??1)*(grab.covered?.55:1);
        if(grab.skinContact){
          this.contact.normal.value.copy(grab.skinContact.normal);
          this.contact.tangent.value.copy(grab.tangent);
        }
      }
      this.strength = .55 + .45*(e.pressure || .5);
      controls.enabled=false;
      onGrab();
      canvas.setPointerCapture(e.pointerId);
      e.stopImmediatePropagation();
    });
    listen('pointermove', e => {
      const g=this.grab;
      if (!g || g.id!==e.pointerId) return;
      e.stopImmediatePropagation();
      g.event=e;
      this.strength=.55+.45*(e.pressure||.5);
      if(Math.hypot(e.clientX-g.x,e.clientY-g.y)<2 && !g.moved) return;
      g.moved=true;
      if(g.anchor && ['slap','pinch'].includes(g.mode)){
        this.pickRay(e);
        const point=this.ray.ray.intersectPlane(g.plane,vector());
        if(point){
          const motion=this.gripDirection(g,point.sub(g.start));
          if(g.mode==='pinch' && this.contact){
            this.contact.tangent.value.copy(g.tangent);
            this.contact.drag.value.copy(motion).multiplyScalar(.42)
              .clampLength(0,g.tissue.lift*1.25*g.support);
          }
        }
      }
      if(g.wrist) {
        const w=g.wrist;
        const scale=200/Math.max(1,canvas.clientHeight);
        const f=w.start[0]+(g.y-e.clientY)*scale,d=w.start[1]+(e.clientX-g.x)*scale;
        const envelope=Math.max(1,Math.hypot(f/(f<0?54:60),d/(d<0?40:17)));
        const target=[f/envelope,d/envelope], from=this.wrists[w.side];
        const sign=w.side==='Left'?1:-1;
        const apply=fraction=>{
          const angles=this.wrists[w.side]=from.map((angle,i)=>T.MathUtils.lerp(angle,target[i],fraction));
          w.hand.quaternion.copy(w.rest)
            .multiply(new T.Quaternion().setFromAxisAngle(w.across,sign*T.MathUtils.degToRad(angles[0])))
            .multiply(new T.Quaternion().setFromAxisAngle(w.normal,T.MathUtils.degToRad(angles[1])));
        };
        const arm=this.limbs[w.side+'Arm'];
        if(this.seat)limitChairPose(apply,()=>chairDepths(arm.chairSupports,[arm]),5);
        else apply(1);
        this.poseRevision=(this.poseRevision||0)+1;
        return;
      }
      if(g.mode!=='pose')return;
      this.pickRay(e);
      const p=this.ray.ray.intersectPlane(g.plane,vector());
      if(!p) return;
      const delta=p.sub(g.start);
      if(g.limb) reachLimb(g.limb,g.tip.clone().add(delta),g.upperOnly);
      else {
        const axis=camera.getWorldDirection(vector()).cross(delta).negate().normalize();
        axis.applyQuaternion(g.joint.parent.getWorldQuaternion(new T.Quaternion()).invert());
        const rotation=g.base.clone().premultiply(new T.Quaternion().setFromAxisAngle(axis,delta.length()*2.2));
        const rest=this.rest[this.bones.indexOf(g.joint)];
        const relative=rest.clone().invert().multiply(rotation);
        const angles=new T.Euler().setFromQuaternion(relative,'YXZ');
        const limits=g.joint===this.named.Neck?[.63,1.05,.48]:this.seat?[.30,.23,.19]:[.32,.29,.24];
        const factor=Math.max(1,Math.hypot(angles.x/limits[0],angles.y/limits[1],angles.z/limits[2]));
        angles.set(angles.x/factor,angles.y/factor,angles.z/factor,'YXZ');
        const bend=rest.clone().multiply(new T.Quaternion().setFromEuler(angles)).multiply(rest.clone().invert());
        const target=g.spine.map(({bone,rest,basis,fraction})=>{
          const portion=new T.Quaternion().slerp(bend,fraction);
          return {bone,from:bone.quaternion.clone(),to:rest.clone().multiply(basis.clone().invert()).multiply(portion).multiply(basis)};
        });
        const apply=t=>target.forEach(({bone,from,to})=>bone.quaternion.slerpQuaternions(from,to,t));
        if(this.seat){
          const steps=Math.max(1,Math.ceil(Math.max(...target.map(({from,to})=>from.angleTo(to)))/.06));
          limitChairPose(apply,this.seat.measureUpperBody,steps);
        }else apply(1);
      }
      this.poseRevision=(this.poseRevision||0)+1;
    });
    const finish=e=>{
      this.pointers.delete(e.pointerId);
      if (this.grab?.id===e.pointerId) {
        const g=this.grab;
        if(e.type==='pointerup' && g.anchor) {
          const time=Math.max(.035,(performance.now()-g.started)/1000);
          const travel=Math.hypot(e.clientX-g.x,e.clientY-g.y)/Math.max(canvas.clientHeight,1);
          const strength=g.mode==='slap' ? clamp(.46+.34*g.force+.62*travel/time,.46,1.4) :
            clamp(.44+.40*g.force+time*.35,.44,1.36);
          this.pickRay(e);
          const contactPoint=this.ray.ray.intersectPlane(g.plane,vector());
          const traction=contactPoint?this.gripDirection(g,contactPoint.sub(g.start)).length():0;
          const reaction=this.touch.release(g.anchor,g.mode,strength*(g.covered?.78:1),g.region,g.covered,{...g.skinContact,travel:traction});
          this.tissue.release(g.skinPoint,g.mode,strength,g.tissue,g.skinContact.normal,g.tangent,g.covered,
            g.support*(g.covered?.78:1));
          this.reaction={...reaction,carry:this.faceSquint||0,start:performance.now()};
          if(this.voiceEnabled!==false)this.voice.play(reaction);
        }
        this.release();e.stopImmediatePropagation();
      }
    };
    for(const name of ['pointerup','pointercancel','lostpointercapture']) listen(name,finish);
  }
  pickRay(e) {
    const r=this.canvas.getBoundingClientRect();
    this.ray.setFromCamera(new T.Vector2(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height),this.camera);
  }
  gripDirection(grab, displacement) {
    const {normal}=grab.skinContact;
    const motion=displacement.applyMatrix3(grab.toSkin);
    motion.addScaledVector(normal,-motion.dot(normal));
    if(motion.lengthSq()>1e-8)grab.tangent.copy(motion).normalize();
    else if(!grab.tangent.lengthSq()){
      grab.tangent.set(0,1,0).cross(normal).normalize();
      if(!grab.tangent.lengthSq())grab.tangent.set(1,0,0);
    }
    return motion;
  }
  release() {this.awake=true;this.grab=null;this.controls.enabled=true;}
  dispose() {this.release();this.events.abort();this.voice.dispose();this.touch.dispose();}
  suspend() {this.release();this.ready=false;}
  refit(preserve) {
    const old=this.rest;
    if(!preserve){this.clearTouch();this.wrists={Left:[0,0],Right:[0,0]};}
    const previous=this.limbs;
    this.limbs={};
    const hips=world(this.named.Hips);
    this.touchLandmarks={
      height:this.avatar.metrics().height, headZ:world(this.named.Head).z,
      hipY:hips.y,hipZ:hips.z,neckY:world(this.named.Neck).y,chestZ:world(this.named.Spine2).z
    };
    const obstacles=fitBodyObstacles(this.avatar);
    for(const [side,sign] of [['Left',1],['Right',-1]]) {
      for(const arm of [true,false]) {
        const key=side+(arm?'Arm':'Leg');
        const chain=(arm?['Arm','ForeArm','Hand']:['UpLeg','Leg','Foot']).map(n=>this.named[side+n]);
        const limb=fitLimb(...chain,arm?this.named[side+'Shoulder']:null,sign);
        this.limbs[key]=limb;limb.obstacles=obstacles;
        applyLimb(limb,limb.angles);
        limb.restAngles=limb.angles.slice();
        if(preserve && previous) limb.angles=previous[key].angles.slice();
      }
    }
    for(const limb of Object.values(this.limbs))limb.peers=Object.values(this.limbs).filter(peer=>peer!==limb);
    this.tissueAt=fitTissue(this.avatar,this.touchLandmarks,this.limbs);
    this.tissue.clear();
    this.gaitLimbs=Object.values(this.limbs).map(limb=>({
      limb,bones:[limb.upper,limb.lower,...(limb.shoulder?[limb.shoulder]:[])].map(b=>({b,q:new T.Quaternion()}))
    }));
    this.rest=this.bones.map(b=>b.quaternion.clone());
    if(preserve && old && this.pose) this.bones.forEach((b,i)=>b.quaternion.multiply(this.pose[i]));
    this.avatar.group.updateMatrixWorld(true);
    updatePelvicPose(this.pelvicPose.value,this.limbs);
    this.bones.forEach((b,i)=>{
      b.getWorldPosition(this.previous[i]);this.motion[i].set(0,0,0);this.velocity[i].set(0,0,0);
    });
    this.activeSurfaces=[];
    for(const mesh of this.avatar.group.children) {
      // Conservative bounds cover posed extremities without a CPU skin pass for every pick.
      mesh.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),3);
      const cloth=mesh.name.startsWith('clothes-') && mesh.name!=='clothes-shoes01';
      if(!cloth && mesh.name!=='body') continue;
      if(!this.surfaces.has(mesh)) this.surfaces.set(mesh,surface(mesh,cloth,this.motion,this.breath,this.touch,this.tissue,this.lipColor,this.lipOpacity,this.pelvicPose));
      this.activeSurfaces.push(this.surfaces.get(mesh));
    }
    this.ready=true;
    this.awake=true;
  }
  previewWalk(phase){
    for(const part of this.gaitLimbs){
      const {limb,bones}=part,arm=limb.arm;
      for(const {b,q} of bones)q.copy(b.quaternion);
      part.angles=limb.angles;
      const t=phase+(limb.side<0?Math.PI:0),swing=Math.sin(t);
      const lift=Math.max(0,Math.cos(t));
      applyLimb(limb,arm?[-19*swing,12,0,18-8*swing]:[5+22*swing,2,0,4+42*lift*lift]);
    }
    this.avatar.group.updateMatrixWorld(true);
    updatePelvicPose(this.pelvicPose.value,this.limbs);
  }
  endWalkPreview(){
    for(const {limb,bones,angles} of this.gaitLimbs){
      limb.angles=angles;
      for(const {b,q} of bones)b.quaternion.copy(q);
    }
    this.avatar.group.updateMatrixWorld(true);
    updatePelvicPose(this.pelvicPose.value,this.limbs);
  }
  previewSeat(time){
    if(!this.seat || this.grab)return false;
    const spine=this.named.Spine1;
    const worldAxes=spine.parent.getWorldQuaternion(new T.Quaternion()).invert();
    const pitchAxis=vector().set(1,0,0).applyQuaternion(worldAxes);
    const rollAxis=vector().set(0,0,1).applyQuaternion(worldAxes);
    const original=spine.quaternion.clone();
    const limits=this.seat.measureUpperBody();
    const elapsed=this.reaction?(performance.now()-this.reaction.start)/1000:Infinity;
    const recoil=this.reaction?.mode==='slap' && elapsed<.55
      ? this.reaction.intensity*Math.sin(Math.PI*Math.min(elapsed/.55,1))*Math.exp(-elapsed*3) : 0;
    spine.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(pitchAxis,.008+.007*Math.sin(time*1.35)+.055*recoil))
      .premultiply(new T.Quaternion().setFromAxisAngle(rollAxis,.009*Math.sin(time*.75)+.035*recoil*(this.reaction?.side??0)));
    if(!clearsChair(this.seat.measureUpperBody(),limits)){
      spine.quaternion.copy(original);
      this.avatar.group.updateMatrixWorld(true);
      return false;
    }
    this.seatPreview={spine,original};
    return true;
  }
  endSeatPreview(){
    const {spine,original}=this.seatPreview;
    spine.quaternion.copy(original);
    this.seatPreview=null;
    this.avatar.group.updateMatrixWorld(true);
  }
  capturePose() {
    if(this.rest) this.pose=this.bones.map((b,i)=>this.rest[i].clone().invert().multiply(b.quaternion));
  }
  clearTouch(){
    this.touch.clear();
    this.tissue.clear();
    this.reaction=null;
    this.voice.pause();
    for(const surface of this.activeSurfaces??[]){
      surface.pressure.value=surface.pinch.value=0;
    }
  }
  reset() {
    this.poseRevision=(this.poseRevision||0)+1;
    this.release();this.contact=null;
    this.clearTouch();
    this.pose=null;this.wrists={Left:[0,0],Right:[0,0]};
    for(const limb of Object.values(this.limbs??{}))limb.angles=limb.restAngles.slice();
    if(this.rest) this.bones.forEach((b,i)=>b.quaternion.copy(this.rest[i]));
    this.awake=true;
  }
  tick(dt, elapsed=dt) {
    if(!this.ready)return false;
    const skinMoving=this.touch.tick(elapsed);
    const tissueMoving=this.tissue.tick(dt);
    if(!this.grab && !this.awake)return skinMoving||tissueMoving;
    this.avatar.group.updateMatrixWorld(true);
    updatePelvicPose(this.pelvicPose.value,this.limbs);
    dt=clamp(dt,.001,.033);
    let moving=false;
    const point=vector();
    this.bones.forEach((b,i)=>{
      point.setFromMatrixPosition(b.matrixWorld);
      const x=this.motion[i],v=this.velocity[i];
      x.addScaledVector(this.previous[i].sub(point),.55).clampLength(0,.032);
      this.previous[i].copy(point);
      v.addScaledVector(x,-175*dt).multiplyScalar(Math.exp(-13*dt));
      x.addScaledVector(v,dt);
      if(x.lengthSq()+v.lengthSq()*.01>1e-9) moving=true;
      else {x.set(0,0,0);v.set(0,0,0);}
    });
    for(const s of this.activeSurfaces) {
      const holding=this.contact===s && this.grab;
      const pressure=holding && !['pinch','slap'].includes(holding.mode)?this.strength*(holding.support??1):0;
      const pinch=holding?.mode==='pinch' && holding.anchor?this.strength:0;
      for(const [uniform,target,speed] of [[s.pressure,pressure,pressure?29:17],[s.pinch,pinch,pinch?23:20]]){
        uniform.value+=(target-uniform.value)*(1-Math.exp(-elapsed*speed));
        if(Math.abs(target-uniform.value)<.001)uniform.value=target;
        else moving=true;
      }
    }
    this.awake=moving || !!this.grab;
    return true;
  }
}
