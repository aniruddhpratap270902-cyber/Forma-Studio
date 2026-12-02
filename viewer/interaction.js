import * as T from 'three';

const vector = () => new T.Vector3();
const world = bone => bone.getWorldPosition(vector());
const clamp = T.MathUtils.clamp;

// Rotate the joint in its parent's frame, leaving bone lengths and skin weights intact.
function aim(joint, child, destination) {
  const origin = world(joint);
  const parentInverse = joint.parent.getWorldQuaternion(new T.Quaternion()).invert();
  const from = world(child).sub(origin).normalize().applyQuaternion(parentInverse);
  const to = destination.clone().sub(origin).normalize().applyQuaternion(parentInverse);
  joint.quaternion.premultiply(new T.Quaternion().setFromUnitVectors(from, to));
}

function solveLimb(grab, delta) {
  const { upper, lower, end, tip, pole, rotations } = grab;
  upper.quaternion.copy(rotations[0]);
  lower.quaternion.copy(rotations[1]);
  const root = world(upper), middle = world(lower);
  const a = root.distanceTo(middle), b = middle.distanceTo(world(end));
  const axis = tip.clone().add(delta).sub(root);
  // Keep a small bend at extension and leave clearance at full flexion.
  const reach = clamp(axis.length(), Math.sqrt(a*a + b*b + 2*a*b*Math.cos(2.55)), (a+b)*0.9999);
  if (axis.lengthSq() < 1e-10) axis.copy(tip).sub(root);
  axis.normalize();
  const along = (reach*reach + a*a - b*b) / (2*reach);
  const bend = pole.clone().addScaledVector(axis, -pole.dot(axis));
  if (bend.lengthSq() < 1e-6) bend.crossVectors(axis, Math.abs(axis.y)<.9 ? new T.Vector3(0,1,0) : new T.Vector3(1,0,0));
  const elbow = root.clone().addScaledVector(axis, along)
    .addScaledVector(bend.normalize(), Math.sqrt(Math.max(0,a*a-along*along)));
  aim(upper, lower, elbow);
  aim(lower, end, root.addScaledVector(axis, reach));
}

function surface(mesh, fabric, motion) {
  const center = {value: vector()}, pressure = {value: 0};
  const mat = mesh.material;
  mat.customProgramCacheKey = () => 'forma-contact-' + (fabric ? motion.length : 'skin');
  mat.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, {contactCenter:center, contactPressure:pressure, boneLag:{value:motion}});
    shader.vertexShader = `uniform vec3 contactCenter;
uniform float contactPressure;
varying float contactWeight;
${fabric ? 'uniform vec3 boneLag['+motion.length+'];' : ''}
` + shader.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
      vec3 offset = position - contactCenter;
      float radius = ${fabric ? '0.068' : '0.036'};
      contactWeight = contactPressure * exp(-dot(offset, offset)/(radius*radius));
      float dent = contactWeight * ${fabric ? '0.006' : '0.009'};
      objectNormal = normalize(objectNormal - (offset - normal*dot(normal,offset)) * (2.0*dent/(radius*radius)));`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed -= normal * dent;');
    if (fabric) shader.vertexShader = shader.vertexShader.replace('#include <skinning_vertex>', `#include <skinning_vertex>
      vec3 lag = boneLag[int(skinIndex.x)] * skinWeight.x + boneLag[int(skinIndex.y)] * skinWeight.y
               + boneLag[int(skinIndex.z)] * skinWeight.z + boneLag[int(skinIndex.w)] * skinWeight.w;
      vec3 n = normalize(objectNormal);
      float ripple = sin(position.y*95.0 + position.x*30.0);
      transformed += (lag - n*dot(n,lag))*0.65 + n*(0.35+0.25*ripple)*length(lag);`);
    shader.fragmentShader = 'varying float contactWeight;\n' + shader.fragmentShader.replace('#include <color_fragment>',
      '#include <color_fragment>\n diffuseColor.rgb *= mix(vec3(1.), '+(fabric?'vec3(.93)':'vec3(1.07,.91,.89)')+', contactWeight);');
  };
  mat.needsUpdate = true;
  return {center, pressure};
}

export class FittingInteraction {
  constructor(avatar, camera, canvas, controls, onGrab) {
    Object.assign(this, {avatar, camera, canvas, controls, onGrab});
    this.bones = avatar.bones;
    this.named = Object.fromEntries(this.bones.map(b => [b.name.split(':').pop(), b]));
    this.motion = this.bones.map(vector);
    this.velocity = this.bones.map(vector);
    this.previous = this.bones.map(vector);
    this.surfaces = new WeakMap();
    this.ray = new T.Raycaster();
    this.ready = false;
    this.pointers = new Set();
    this.events=new AbortController();
    const listen = (name, fn) => canvas.addEventListener(name, fn, {capture:true,signal:this.events.signal});
    listen('pointerdown', e => {
      if (this.replay || this.fabricMode) return;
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
      const hit = this.ray.intersectObjects(avatar.group.children, false)[0];
      if (!hit) return;
      const {a,b,c} = hit.face, weights = hit.barycoord.toArray();
      const vertices = [a,b,c], attrs = hit.object.geometry.attributes;
      const local = vector(), influence = new Map();
      vertices.forEach((index,i) => {
        local.addScaledVector(vector().fromBufferAttribute(attrs.position,index),weights[i]);
        for(let j=0;j<4;j++) {
          const id=attrs.skinIndex.getComponent(index,j);
          influence.set(id,(influence.get(id)||0)+weights[i]*attrs.skinWeight.getComponent(index,j));
        }
      });
      const dominant = [...influence].sort((x,y)=>y[1]-x[1])[0][0];
      const name = this.bones[dominant].name.split(':').pop();
      const grab = this.grab = {id:e.pointerId, event:e, start:hit.point, x:e.clientX, y:e.clientY,
        plane:new T.Plane().setFromNormalAndCoplanarPoint(camera.getWorldDirection(vector()),hit.point)};
      const side = name.match(/^(Left|Right)/)?.[1];
      if (side && /Arm|Hand|Leg|Foot|Toe/.test(name)) {
        const arm = /Arm|Hand/.test(name);
        const [upper,lower,end] = (arm?['Arm','ForeArm','Hand']:['UpLeg','Leg','Foot']).map(n=>this.named[side+n]);
        const root=world(upper), tip=world(end), axis=tip.clone().sub(root).normalize();
        const pole=world(lower).sub(root);
        pole.addScaledVector(axis,-pole.dot(axis));
        if(pole.length()<.012) pole.set(arm?(side==='Left'?0.25:-0.25):0,0,arm?-1:1);
        Object.assign(grab,{upper,lower,end,tip,pole:pole.normalize(),rotations:[upper.quaternion.clone(),lower.quaternion.clone()]});
      } else {
        grab.joint = /Head|Neck/.test(name)?this.named.Neck:this.named.Spine;
        grab.base = grab.joint.quaternion.clone();
      }
      this.contact = this.surfaces.get(hit.object);
      if(this.contact) this.contact.center.value.copy(local);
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
      this.pickRay(e);
      const p=this.ray.ray.intersectPlane(g.plane,vector());
      if(!p) return;
      const delta=p.sub(g.start);
      if(g.upper) solveLimb(g,delta);
      else {
        const axis=camera.getWorldDirection(vector()).cross(delta).negate().normalize();
        axis.applyQuaternion(g.joint.parent.getWorldQuaternion(new T.Quaternion()).invert());
        const rotation=g.base.clone().premultiply(new T.Quaternion().setFromAxisAngle(axis,delta.length()*2.2));
        const rest=this.rest[this.bones.indexOf(g.joint)];
        const limit=g.joint===this.named.Neck ? .65 : .48;
        g.joint.quaternion.copy(rest).rotateTowards(rotation,limit);
      }
    });
    const finish=e=>{
      this.pointers.delete(e.pointerId);
      if (this.grab?.id===e.pointerId) {this.release();e.stopImmediatePropagation();}
    };
    for(const name of ['pointerup','pointercancel','lostpointercapture']) listen(name,finish);
  }
  pickRay(e) {
    const r=this.canvas.getBoundingClientRect();
    this.ray.setFromCamera(new T.Vector2(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height),this.camera);
  }
  release() {this.grab=null;this.controls.enabled=true;}
  dispose() {this.release();this.events.abort();}
  suspend() {this.release();this.ready=false;}
  refit(preserve) {
    const old=this.rest;
    // Fit garments in the bind pose first, then lower the arms into a relaxed
    // standing pose. The same baseline is used when restoring a saved gesture.
    for(const [side,sign] of [['Left',1],['Right',-1]]){
      const upper=this.named[side+'Arm'],elbow=this.named[side+'ForeArm'],hand=this.named[side+'Hand'];
      aim(upper,elbow,world(upper).add(new T.Vector3(sign*.36,-1,-.025)));
      aim(elbow,hand,world(elbow).add(new T.Vector3(sign*.11,-1,.20)));
    }
    this.rest=this.bones.map(b=>b.quaternion.clone());
    if(preserve && old && this.pose) this.bones.forEach((b,i)=>b.quaternion.multiply(this.pose[i]));
    this.avatar.group.updateMatrixWorld(true);
    this.bones.forEach((b,i)=>{
      b.getWorldPosition(this.previous[i]);this.motion[i].set(0,0,0);this.velocity[i].set(0,0,0);
    });
    this.activeSurfaces=[];
    for(const mesh of this.avatar.group.children) {
      // Conservative bounds cover posed extremities without a CPU skin pass for every pick.
      mesh.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),3);
      const cloth=mesh.name.startsWith('clothes-') && mesh.name!=='clothes-shoes01';
      if(!cloth && mesh.name!=='body') continue;
      if(!this.surfaces.has(mesh)) this.surfaces.set(mesh,surface(mesh,cloth,this.motion));
      this.activeSurfaces.push(this.surfaces.get(mesh));
    }
    this.ready=true;
    this.awake=true;
  }
  capturePose() {
    if(this.rest) this.pose=this.bones.map((b,i)=>this.rest[i].clone().invert().multiply(b.quaternion));
  }
  reset() {
    this.release();this.contact=null;
    this.pose=null;
    if(this.rest) this.bones.forEach((b,i)=>b.quaternion.copy(this.rest[i]));
    this.awake=true;
  }
  tick(dt) {
    if(!this.ready || (!this.grab && !this.awake)) return false;
    this.avatar.group.updateMatrixWorld(true);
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
      const target=this.grab && this.contact===s?this.strength:0;
      s.pressure.value+=(target-s.pressure.value)*(1-Math.exp(-dt*(target?29:13)));
      if(Math.abs(target-s.pressure.value)<.001) s.pressure.value=target;
      else moving=true;
    }
    this.awake=moving || !!this.grab;
    return true;
  }
}
