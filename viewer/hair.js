import * as T from 'three';

const tau = Math.PI * 2, sin = Math.sin, cos = Math.cos, mix = T.MathUtils.lerp;
const vec = (x,y,z) => new T.Vector3(x,y,z);

// Fit a closed cap to the reshaped skull. Sample the actual skin from outside
// so changes to the crown and forehead carry through to the hairline.
function scalp(avatar) {
  const body = avatar.bodySurface.mesh, p = body.geometry.attributes.position;
  const top = avatar.metrics().height;
  const head = avatar.bones.find(b => /Head$/.test(b.name));
  const box = new T.Box3(), point = new T.Vector3();
  const depth = top - head.getWorldPosition(point).y;
  for(let i=0;i<p.count;i++) {
    point.fromBufferAttribute(p,i);
    if(point.y > top-depth*.44 && point.y < top-depth*.18) box.expandByPoint(point);
  }
  const unit = (box.max.x-box.min.x)/2, center = box.getCenter(new T.Vector3());
  center.y=top-unit;
  const indices=[], full=avatar.bodySurface.indices;
  for(let i=0;i<full.length;i+=3) {
    if(Math.max(p.getY(full[i]),p.getY(full[i+1]),p.getY(full[i+2]))>top-depth*.9)
      indices.push(full[i],full[i+1],full[i+2]);
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',p);geo.setIndex(indices);
  const material=new T.MeshBasicMaterial({side:T.DoubleSide}), skin=new T.Mesh(geo,material);
  const ray=new T.Raycaster(), cache=new Map();
  function surface(angle,polar) {
    // Look up a regular grid, interpolating between samples for fine strands.
    const a=((angle/tau%1+1)%1)*64, b=T.MathUtils.clamp(polar,0,2.34)*12;
    function sample(i,j) {
      i%=64;
      const key=i*32+j;
      if(cache.has(key))return cache.get(key);
      const d=vec(sin(i*tau/64)*sin(j/12),cos(j/12),cos(i*tau/64)*sin(j/12));
      ray.set(center.clone().addScaledVector(d,unit*3),d.clone().negate());
      const hit=ray.intersectObject(skin,false)[0];
      const r=hit?hit.point.distanceTo(center)/unit:1;
      cache.set(key,r);return r;
    }
    const i=Math.floor(a),j=Math.floor(b);
    const radius=mix(mix(sample(i,j),sample(i+1,j),a-i),mix(sample(i,j+1),sample(i+1,j+1),a-i),b-j);
    return vec(sin(angle)*sin(polar),cos(polar),cos(angle)*sin(polar)).multiplyScalar(radius+.045);
  }
  return {head,center,unit,surface,dispose(){geo.dispose();material.dispose();}};
}

export function fitHair(avatar,s,color) {
  if(!s || s.proxy || !Object.keys(s).length)return null;
  const fit=scalp(avatar), {unit,center,head,surface}=fit;
  const pos=[], shades=[], faces=[], weights=[];
  const base=new T.Color(color);
  const jitter=i=>Math.sin(i*78.233+1.24)*.5+.5;
  // Build all locks and ornaments into one opaque, depth-tested draw call.
  function grid(cols,rows,sample,tint=base) {
    const start=pos.length/3;
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
      const [p,light=1,weight=0]=sample(i/cols,j/rows);
      pos.push(p.x,p.y,p.z);shades.push(tint.r*light,tint.g*light,tint.b*light);weights.push(weight);
      const n=start+j*(cols+1)+i;
      if(i&&j)faces.push(n-cols-2,n-1,n,n-cols-2,n,n-cols-1);
    }
  }
  function lock(path,radius,{steps=24,sides=7,tint=base,free=false,flatten=1}={}) {
    const centers=Array.from({length:steps+1},(_,i)=>path(i/steps));
    const curve=new T.CatmullRomCurve3(centers);
    // Parallel-transport the cross section to avoid flips around curled tips.
    const frames=curve.computeFrenetFrames(steps,false);
    grid(sides,steps,(u,t)=>{
      const j=Math.round(t*steps),p=curve.getPointAt(t),r=radius(t);
      p.addScaledVector(frames.normals[j],r*cos(tau*u)).addScaledVector(frames.binormals[j],r*flatten*sin(tau*u));
      return [p,.84+.18*cos(tau*u),free?t*t:0];
    },tint);
  }
  function bead(p,rx,ry,rz,tint,weight=0) {
    grid(10,8,(u,v)=>[p.clone().add(vec(rx*sin(Math.PI*v)*sin(tau*u),ry*cos(Math.PI*v),rz*sin(Math.PI*v)*cos(tau*u))),1,weight],tint);
  }
  const edge=a=>1.53-.32*cos(a)+.51*Math.max(0,-cos(a))**2;
  const cap=(a,t)=>{
    const part=s.part??0, angle=a+part*(1-t);
    const p=surface(angle,.009+edge(angle)*t);
    const volume=(s.volume||0)+(s.puff ? .29*Math.max(0,cos(angle)):0);
    return p.multiplyScalar(1+volume*(1-t*.7));
  };
  grid(96,20,(u,t)=>[cap(u*tau,t),.82+.12*cos(u*tau*34+t*4)]);
  if(!s.buzz)for(let i=0;i<56;i++){
    const a=i*tau/56;
    lock(t=>cap(a+.09*sin(Math.PI*t)*(a<Math.PI?1:-1),.08+.92*t),
      t=>.003+.006*sin(t*Math.PI),{steps:14,sides:4});
  }

  if(s.length){
    const start=s.sweep??.86, locks=54;
    function fall(a,t,i) {
      const side=Math.abs(Math.PI-a)/Math.PI;
      const sa=sin(a),ca=cos(a);
      // Start each lock on the crown and blend its width into the cap.
      if(t<.27)return cap(a,mix(.25,1,t/.27)).multiplyScalar(1.008);
      t=(t-.27)/.73;
      const root=cap(a,1).multiplyScalar(1.008);
      let length=s.length-(s.layers||0)*jitter(i)-(s.taper||0)*side-(s.point||0)*side*1.5+(s.asym||0)*sa;
      if(s.step)length-=Math.floor(side*4)*.28;
      if(s.hime&&side>.58)length=1;
      if(s.shelf && i%4!==0)length=s.shelf;
      const drop=Math.max(.15,length)*t, flare=1-Math.exp(-6*drop);
      const wave=(s.wave||0)*sin(drop*5+i*.24)*flare;
      const phase=t*tau*(s.turns||3.5)+i*.59, curl=(s.curl||0)*flare;
      const p=root.clone();p.y-=drop;
      // Over the ears, widen to the outer helix before dropping behind the shoulders.
      p.x+=sa*(.24*flare+wave)+curl*cos(phase);
      p.z+=ca*(.12*flare+wave)+curl*sin(phase)-Math.max(0,drop-.95)*.22;
      if(s.blunt)p.y=mix(p.y,-s.length,t);
      return p;
    }
    for(let i=0;i<locks;i++){
      const a=mix(start,tau-start-(s.tuck||0),i/(locks-1));
      const width=(s.curl ? .125:.102)*(1+.15*jitter(i));
      lock(t=>fall(a,t,i),t=>width*(.05+.95*Math.min(1,t/.32))*(1-(s.blunt ? .15 : .88)*t**3),{steps:s.curl?52:25,free:true});
    }
  }

  if(s.bangs)for(let i=0;i<31;i++){
    const x=(i-15)/15, ax=Math.abs(x);
    let end=1.29;
    switch(s.bangs){
      case 'baby':end=1.07;break;
      case 'curtain':end=1.02+.7*ax;break;
      case 'bottleneck':end=1.28+.43*ax**2;break;
      case 'side':end=1.22+.36*(x+1)/2;break;
      case 'choppy':end+=.22*jitter(i);break;
      case 'frame':end=1.48+.48*ax;break;
      case 'wispy':case 'sheer':end+=.12*jitter(i);break;
    }
    const spread=s.bangs==='frame'?.54:0;
    const a=x*(1-spread)+Math.sign(x||1)*spread;
    lock(t=>surface(a+(s.bangs==='side'?.68*(t-1):0),mix(.58,end,t)).multiplyScalar(1.045),
      t=>(s.bangs==='sheer'?.024:s.bangs==='wispy'?.037:.069)*(1-.88*t**3),{steps:14});
  }

  const gold=new T.Color(0xd9a64d),white=new T.Color(0xffead7), red=new T.Color(0xae2345);
  function flowers(p) {
    for(let k=0;k<5;k++)bead(p.clone().add(vec(.072*cos(k*tau/5),.072*sin(k*tau/5),-.035)),.063,.059,.052,white);
    bead(p.clone().add(vec(0,0,-.085)),.043,.042,.029,gold);
  }
  function plait(path,r,count=3,turns=5,free=false) {
    for(let k=0;k<count;k++)lock(t=>{
      const p=path(t),phase=t*tau*turns+k*tau/count;
      const width=r*(1-.55*t);
      p.x+=width*cos(phase);p.z+=width*.65*sin(count===2?phase:2*phase);
      return p;
    },t=>r*.67*(1-.66*t),{steps:Math.ceil(turns*12),free,tint:s.ribbon&&k===0?red:base});
  }
  if(s.rows)for(let k=0;k<s.rows;k++){
    const a=s.rows===1?0:(k/(s.rows-1)-.5)*2.5;
    const path=t=>{
      // Follow a meridian from forehead to nape, offset to either side of the part.
      const phi=mix(1,-1.85,t),x=.70*sin(a);
      const d=vec(x,cos(phi),sin(phi)).normalize();
      return surface(Math.atan2(d.x,d.z),Math.acos(d.y)).multiplyScalar(s.raised?1.13:1.075);
    };
    plait(path,s.rows>3?.045:s.raised?.135:.1,3,5);
    if(s.box){const root=path(1);plait(t=>root.clone().add(vec(.25*sin(a)*t,-3*t,-.68*t)),.066,3,8,true);}
  }
  if(s.band){
    for(const sign of [-1,1]){
      const path=t=>surface(sign*mix(.42,Math.PI,t),1.03+.48*t).multiplyScalar(1.10);
      plait(path,.085,s.band==='twist'?2:3,6);
    }
  }
  const ties={high:[0,.82,-.76],low:[0,-.48,-1.02],mid:[0,.18,-1.13],side:[.91,-.41,-.51],
    pair:[.85,-.24,-.71],space:[.79,.77,-.34],top:[0,1.08,-.14]};
  if(s.tie && !s.box)for(const sign of ['pair','space'].includes(s.tie)?[-1,1]:[1]){
    const [x,y,z]=ties[s.tie],root=vec(sign*x,y,z);
    if(s.coil){
      const wide=s.flat?.53:s.slim?.31:.43, tall=s.upright?.70:s.flat?.29:.40;
      const c=root.clone().add(vec(.12*x*sign,s.tie==='top'?.22:0,-.12));
      bead(c,wide,tall,s.flat?.25:.36,base);
      for(let k=0;k<(s.plait?3:1);k++)lock(t=>{
        const v=.06+t*(Math.PI-.12),a=t*tau*4+k*.2;
        return c.clone().add(vec(wide*sin(v)*cos(a),tall*cos(v),.36*sin(v)*sin(a)));
      },()=>s.plait ? .063:.079,{steps:80});
      if(s.flowers)for(let i=0;i<13;i++){
        const a=tau*i/13;flowers(c.clone().add(vec(wide*cos(a),tall*sin(a),-.15)));
      }
      if(s.clip)for(let i=0;i<5;i++)bead(c.clone().add(vec(.05,i*.10-.21,-.34)),.22,.032,.065,gold);
      if(s.jewels)bead(c.clone().add(vec(0,0,-.38)),.115,.12,.04,gold);
    }else{
      const length=s.long?4.2:s.length?1.8:s.tie==='high'?3.55:2.85;
      const path=t=>root.clone().add(vec(sign*x*.30*t,-length*t+.22*sin(Math.PI*t),
        -.48*(1-Math.exp(-6*t))-.48*t));
      if(['braid','fishtail','rope'].includes(s.tail))plait(path,s.tail==='fishtail'?.22:.16,s.tail==='rope'?2:3,s.tail==='fishtail'?13:7,true);
      else for(let k=0;k<16;k++)lock(t=>{
        const p=path(t),a=k*tau/16;
        const r=(s.slim?.11:.19)*(1-.7*t)*(s.tail==='bubble'?.25+.95*Math.abs(sin(t*Math.PI*5)):1);
        return p.add(vec(r*cos(a),0,r*sin(a)));
      },t=>.07*(1-.83*t),{steps:32,free:true});
      bead(root,.19,.09,.16,red);
      if(s.jewels)for(let k=1;k<8;k++){const p=path(k/8);p.z-=.15;bead(p,.084,.09,.035,gold,(k/8)**2);}
      if(s.ribbon)for(let k=0;k<3;k++){const p=path(1);p.x+=.1*(k-1);bead(p,.065,.16,.06,k===1?gold:red,1);}
    }
    if(s.messy)for(let k=0;k<8;k++)lock(t=>root.clone().add(vec(.48*sin(k+4*t)*t,-.66*t,.42*cos(k)*t)),t=>.04*(1-.9*t));
  }
  if(s.flowers&&!s.coil)for(let k=0;k<5;k++)flowers(surface(1.5+.15*k,1.1+.04*k).multiplyScalar(1.13));
  if(s.tikka){
    lock(t=>surface(0,.06+1.16*t).multiplyScalar(1.08),()=>.018,{tint:gold});
    bead(surface(0,1.28).multiplyScalar(1.09),.078,.11,.03,gold);
  }

  fit.dispose();
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(shades,3));
  geometry.setIndex(faces);geometry.computeVertexNormals();
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.58,side:T.DoubleSide});
  const mesh=new T.Mesh(geometry,material);
  mesh.castShadow=true;mesh.receiveShadow=true;
  mesh.position.copy(center);mesh.scale.setScalar(unit);
  avatar.group.add(mesh);head.attach(mesh);
  const tick=weights.some(w=>w>0)?freeMotion(mesh,avatar,weights,unit):()=>false;
  return {tick,dispose(){mesh.removeFromParent();geometry.dispose();material.dispose();}};
}

// A damped spring bends the free lengths toward world gravity as the head
// moves. Roots stay pinned. Use the upper body's front/back depth at each
// horizontal section to keep the falling ends outside the torso.
function freeMotion(mesh,avatar,weights,unit){
  const buffer=mesh.geometry.attributes.position, rest=buffer.array.slice();
  const body=avatar.bodySurface.mesh, skin=body.geometry.attributes;
  const contacts=[];
  for(let i=0;i<skin.position.count;i+=3){
    const name=avatar.bones[skin.skinIndex.getX(i)].name;
    if(/Spine|Shoulder|Arm|Neck/.test(name))contacts.push(i);
  }
  const unitCell=.024, bins=new Map(), point=new T.Vector3();
  const frame=new T.Matrix4(),inverse=new T.Matrix4(),prevSpine=new T.Matrix4();
  const center=new T.Vector3(), lastCenter=mesh.getWorldPosition(new T.Vector3());
  const offset=new T.Vector3(),velocity=new T.Vector3(),goal=new T.Vector3();
  const spine=avatar.bones.find(b=>/Spine2$/.test(b.name))??body;
  let first=true;
  function updateContacts(){
    bins.clear();
    for(const i of contacts){
      body.getVertexPosition(i,point).applyMatrix4(body.matrixWorld);
      const col=Math.floor(point.x/unitCell),row=Math.floor(point.y/unitCell);
      const key=row*1024+col,bin=bins.get(key);
      if(bin){bin[0]=Math.min(bin[0],point.z);bin[1]=Math.max(bin[1],point.z);}
      else bins.set(key,[point.z,point.z]);
    }
  }
  return dt=>{
    mesh.updateWorldMatrix(true,false);
    const moved=first||!mesh.matrixWorld.equals(frame)||!prevSpine.equals(spine.matrixWorld);
    if(moved){
      frame.copy(mesh.matrixWorld);inverse.copy(frame).invert();prevSpine.copy(spine.matrixWorld);
      updateContacts();
      center.setFromMatrixPosition(frame);
      if(!first)velocity.addScaledVector(point.copy(lastCenter).sub(center).transformDirection(inverse),
        Math.min(4,lastCenter.distanceTo(center)/unit*8));
      lastCenter.copy(center);
      goal.set(0,-1,0).transformDirection(inverse).sub(point.set(0,-1,0)).multiplyScalar(2.2);
    }
    if(!moved && offset.distanceToSquared(goal)<1e-6 && velocity.lengthSq()<1e-5)return false;
    first=false;
    dt=T.MathUtils.clamp(dt,.001,.035);
    velocity.addScaledVector(point.copy(goal).sub(offset),55*dt).multiplyScalar(Math.exp(-10*dt));
    offset.addScaledVector(velocity,dt);
    for(let i=0;i<weights.length;i++){
      const w=weights[i];if(!w)continue;
      point.fromArray(rest,3*i).addScaledVector(offset,w).applyMatrix4(frame);
      const bin=bins.get(Math.floor(point.y/unitCell)*1024+Math.floor(point.x/unitCell));
      if(bin && bin[1]-bin[0]>.025){
        if(rest[i*3+2]>.35)point.z=Math.max(point.z,bin[1]+.009);
        else point.z=Math.min(point.z,bin[0]-.009);
      }
      point.applyMatrix4(inverse);buffer.setXYZ(i,point.x,point.y,point.z);
    }
    buffer.needsUpdate=true;
    mesh.geometry.computeBoundingSphere();
    return true;
  };
}
