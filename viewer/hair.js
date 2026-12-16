import * as T from 'three';
import { hairMaterial } from './hair-material';
import { fibreAtlas } from './hair-atlas';
import { guideMotion } from './hair-motion';

const tau = Math.PI * 2, sin = Math.sin, cos = Math.cos, mix = T.MathUtils.lerp;
const vec = (x,y,z) => new T.Vector3(x,y,z);

// Fit a sampling surface to the reshaped skull. Sample the actual skin from outside
// so changes to the crown and forehead carry through to the hairline.
const scalpSamples=new WeakMap();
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
  // Bounds belong to the indexed triangles in each cell. Using the full body
  // position attribute for bounds makes every radial query visit the entire head.
  const cells=new Map(), full=avatar.bodySurface.indices,cellSize=unit*.40;
  for(let i=0;i<full.length;i+=3){
    const a=full[i],b=full[i+1],c=full[i+2];
    if(Math.max(p.getY(a),p.getY(b),p.getY(c))<=top-depth*.9)continue;
    const col=Math.floor((p.getX(a)+p.getX(b)+p.getX(c))/(3*cellSize));
    const row=Math.floor((p.getZ(a)+p.getZ(b)+p.getZ(c))/(3*cellSize));
    const key=col+1024*row;
    if(!cells.has(key))cells.set(key,{indices:[],bounds:new T.Box3()});
    const cell=cells.get(key);
    cell.indices.push(a,b,c);
    cell.bounds.expandByPoint(point.fromBufferAttribute(p,a));
    cell.bounds.expandByPoint(point.fromBufferAttribute(p,b));
    cell.bounds.expandByPoint(point.fromBufferAttribute(p,c));
  }
  const material=new T.MeshBasicMaterial({side:T.DoubleSide});
  const skin=Array.from(cells.values(),cell=>{
    const geo=new T.BufferGeometry();geo.setAttribute('position',p);geo.setIndex(cell.indices);
    geo.boundingBox=cell.bounds;geo.boundingSphere=cell.bounds.getBoundingSphere(new T.Sphere());
    return new T.Mesh(geo,material);
  });
  const ray=new T.Raycaster(),hits=[];
  let saved=scalpSamples.get(p);
  if(saved?.version!==p.version){
    saved={version:p.version,radii:new Map()};scalpSamples.set(p,saved);
  }
  const cache=saved.radii;
  function intersection(){
    hits.length=0;
    return ray.intersectObjects(skin,false,hits)[0];
  }
  function surface(angle,polar) {
    // Look up a regular grid, interpolating between samples for fine strands.
    const a=((angle/tau%1+1)%1)*64, b=T.MathUtils.clamp(polar,0,2.34)*12;
    function sample(i,j) {
      i%=64;
      const key=i*32+j;
      if(cache.has(key))return cache.get(key);
      const d=vec(sin(i*tau/64)*sin(j/12),cos(j/12),cos(i*tau/64)*sin(j/12));
      ray.set(center.clone().addScaledVector(d,unit*3),d.clone().negate());
      const hit=intersection();
      const r=hit?hit.point.distanceTo(center)/unit:1;
      cache.set(key,r);return r;
    }
    const i=Math.floor(a),j=Math.floor(b);
    const radius=mix(mix(sample(i,j),sample(i+1,j),a-i),mix(sample(i,j+1),sample(i+1,j+1),a-i),b-j);
    return vec(sin(angle)*sin(polar),cos(polar),cos(angle)*sin(polar)).multiplyScalar(radius+.006);
  }
  function bind(local) {
    const direction=local.clone().normalize();
    ray.set(center.clone().addScaledVector(direction,unit*3), direction.clone().negate());
    const hit=intersection();
    if(!hit) return null;
    const {a,b,c}=hit.face;
    return {indices:[a,b,c], weights:hit.barycoord.toArray(),
      rest:hit.point.clone().sub(center).divideScalar(unit)};
  }
  return {head,center,unit,surface,bind,dispose(){for(const patch of skin)patch.geometry.dispose();material.dispose();}};
}

// Ray fitting uses the shaped body in bind space. Preserve the current gesture
// across a hair-only change and restore it before the next rendered frame.
export function fitPosedHair(avatar,style,color){
  if(!Object.keys(style).length)return null;
  const transforms=avatar.bones.map(b=>[b.position.clone(),b.quaternion.clone(),b.scale.clone()]);
  try{
    avatar.bodySurface.mesh.skeleton.pose();
    avatar.group.updateMatrixWorld(true);
    return fitHair(avatar,style,color);
  }finally{
    avatar.bones.forEach((b,i)=>{
      const [p,q,s]=transforms[i];
      b.position.copy(p);b.quaternion.copy(q);b.scale.copy(s);
    });
    avatar.group.updateMatrixWorld(true);
  }
}

export function fitHair(avatar,s,color,recordGuide) {
  if(!s || s.proxy || !Object.keys(s).length)return null;
  const fit=scalp(avatar), {unit,center,head,surface}=fit;
  const pos=[], shades=[], faces=[], uv=[], coarseFaces=[], guides=[], bindings=[], ornaments=[];
  const base=new T.Color(color);
  const jitter=i=>{
    const n=sin(i*78.233+1.24)*43758.5453;
    return n-Math.floor(n);
  };
  // Fibre cards and accessories share an indexed batch and depth-tested coverage.
  function grid(cols,rows,sample,tint=base,lane=-1) {
    const start=pos.length/3;
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
      const [p,light=1]=sample(i/cols,j/rows);
      if(lane<0)uv.push(.5/256,.5/128);
      else uv.push((lane+.015+.97*i/cols)/4,.005+.99*j/rows);
      pos.push(p.x,p.y,p.z);shades.push(tint.r*light,tint.g*light,tint.b*light);
      const n=start+j*(cols+1)+i;
      if(i&&j)faces.push(n-cols-2,n-1,n,n-cols-2,n,n-cols-1);
    }
    for(let j=0;j<rows;j+=2)for(let i=0;i<cols;i++){
      const a=start+j*(cols+1)+i,b=a+1,c=start+Math.min(rows,j+2)*(cols+1)+i;
      coarseFaces.push(a,c,c+1,a,c+1,b);
    }
  }
  let lockId=0;
  function lock(path,radius,{steps=24,tint=base,free=false,bind=false,pin=0,roll=0}={}) {
    const id=lockId++, start=pos.length/3;
    const centers=Array.from({length:steps+1},(_,i)=>path(i/steps));
    const binding=bind && fit.bind(centers[0]);
    if(binding){
      const correction=binding.rest.clone().sub(centers[0]);
      for(let j=0;j<=steps;j++)centers[j].addScaledVector(correction,Math.exp(-j*.7));
      bindings.push({...binding,start,count:(steps+1)*3});
    }
    const tan=vec(), side=vec(), previous=vec(), outward=vec();
    grid(2,steps,(u,t)=>{
      const j=Math.round(t*steps), center=centers[j];
      if(u===0){
        tan.subVectors(centers[Math.min(steps,j+1)],centers[Math.max(0,j-1)]).normalize();
        outward.set(center.x,Math.max(0,center.y)*.6,center.z).normalize();
        side.crossVectors(tan,outward);
        if(side.lengthSq()<1e-6)side.copy(previous);
        side.normalize();
        if(roll)side.applyAxisAngle(tan,roll);
        if(side.dot(previous)<0)side.negate();
        previous.copy(side);
      }
      const w=radius(t), x=2*u-1;
      const p=center.clone().addScaledVector(side,x*w).addScaledVector(outward,(1-x*x)*w*.21*Math.min(1,t*steps));
      return [p,(.8+.28*jitter(id))*(.9+.1*t)];
    },tint,id%4);
    recordGuide?.({start,centers,unit,center,binding,pin,free,widths:centers.map((_,i)=>radius(i/steps)*unit)});
    if(free)guides.push({start,steps,centers,pin});
  }
  function bead(p,rx,ry,rz,tint,weight=0) {
    if(weight>0 && guides.length){
      let closest, distance=Infinity, row=0;
      for(const g of guides)for(let j=0;j<g.centers.length;j++){
        const d=g.centers[j].distanceToSquared(p);
        if(d<distance){distance=d;closest=g;row=j;}
      }
      ornaments.push({guide:closest,row,start:pos.length/3,count:99});
    }
    grid(10,8,(u,v)=>[p.clone().add(vec(rx*sin(Math.PI*v)*sin(tau*u),ry*cos(Math.PI*v),rz*sin(Math.PI*v)*cos(tau*u))),1,weight],tint);
  }
  const edge=a=>{
    const front=cos(a), side=sin(a)**2;
    // Bring the frontal edge down onto the forehead, rounding into the temples
    // and tapering the adjustment out before the hair reaches the ears.
    const forehead=(.17+.10*side)*T.MathUtils.smoothstep(front,0,.8);
    return 1.62-.34*front+.43*Math.max(0,-front)**2+.29*side+forehead
      +.16*side*Math.max(0,front)+.09*Math.max(0,front)**2;
  };
  const cap=(a,t)=>{
    const part=s.part??0, angle=a+part*(1-t);
    const p=surface(angle,.009+edge(angle)*t);
    const volume=(s.volume||0)+(s.puff ? .29*Math.max(0,cos(angle)):0);
    return p.multiplyScalar(1+volume*(1-t*.7));
  };
  // A continuous bed of roots underneath the translucent locks closes the
  // crown at both detail levels. Taper it back under the fine hairline cards.
  grid(96,32,(u,t)=>{
    const a=tau*u, phi=t*(edge(a)-.032+.009*sin(17*a));
    const depth=.021+.004*sin(29*a+2*phi)*sin(phi);
    const shade=.54+.09*sin(39*a+3*phi)*sin(phi);
    return [surface(a,phi).multiplyScalar(1+depth),shade];
  });
  for(let i=0;i<172;i++){
    const a=tau*(i+.42*jitter(i))/172;
    const side=sin(a)>=0?1:-1;
    const crown=s.part??0;
    const end=.962+.039*jitter(i+19);
    const path=t=>{
      if(s.tie && !s.length){
        const target=vec(...tiesFor(s.tie,side)).normalize();
        // Stereographic coordinates give the entire dome one continuous chart.
        // Straight paths from its perimeter converge at the fastening point.
        const r=Math.tan(edge(a)*end*.5);
        const x=mix(r*sin(a),target.x/(1+target.y),t);
        const z=mix(r*cos(a),target.z/(1+target.y),t);
        const q=x*x+z*z;
        const d=vec(2*x,1-q,2*z).divideScalar(1+q);
        return surface(Math.atan2(d.x,d.z),Math.acos(T.MathUtils.clamp(d.y,-1,1))).multiplyScalar(1+.035*sin(Math.PI*t));
      }
      const phi=mix(.035+.48*Math.abs(cos(a)),edge(a)*end,t);
      const origin=(cos(a)>0?0:Math.PI)+crown+side*.025;
      const angle=origin+Math.atan2(sin(a-origin),cos(a-origin))*t**.68;
      return surface(angle,phi).multiplyScalar(1+(.035+(s.volume||0))*sin(Math.PI*t));
    };
    lock(path,t=>(.062+.015*jitter(i+3))*(s.tie&&!s.length?.86:.22+.78*sin(Math.PI*.85*t))*(1-.64*t**5),{steps:16,bind:true});
  }
  for(let i=0;i<106;i++){
    const a=tau*(i+jitter(i)*.8)/106;
    const end=edge(a)*(.921+.062*jitter(i+11));
    lock(t=>surface(a+.038*sin(a)*t,end-.09+.126*t).multiplyScalar(1+(.011+.032*jitter(i+31))*sin(Math.PI*t)),
      t=>.012*(1-.93*t),{steps:6,bind:true,free:i%8===0,pin:.56});
  }
  function tiesFor(name,side){
    const coords={high:[0,.82,-.76],low:[0,-.48,-1.02],mid:[0,.18,-1.13],side:[.91,-.41,-.51],
      pair:[side*.85,-.24,-.71],space:[side*.79,.77,-.34],top:[0,1.08,-.14]};
    return coords[name];
  }

  if(s.length){
    const start=s.sweep??.86, locks=88;
    function fall(a,t,i) {
      const side=Math.abs(Math.PI-a)/Math.PI;
      // A tuck bends the temple locks toward the nape after they leave their
      // roots. Keep the full hairline populated on both sides of the part.
      const tucked=(s.tuck||0)*T.MathUtils.smoothstep(a,Math.PI,tau-start);
      const bend=tucked*T.MathUtils.smoothstep(t,.22,.62);
      const sa=sin(a-bend),ca=cos(a-bend);
      // Start each lock on the crown and blend its width into the cap.
      if(t<.27)return cap(a,mix(.25,1,t/.27)).multiplyScalar(1.008);
      t=(t-.27)/.73;
      const root=cap(a-bend,1).multiplyScalar(1.008);
      let length=s.length-(s.layers||0)*jitter(i)-(s.taper||0)*side-(s.point||0)*side*1.5+(s.asym||0)*sa;
      if(s.step)length-=Math.floor(side*4)*.28;
      if(s.hime&&side>.58)length=1;
      if(s.shelf && i%4!==0)length=s.shelf;
      const drop=Math.max(.15,length)*(1-.065*jitter(i+4))*t, flare=1-Math.exp(-6*drop);
      const wave=(s.wave||0)*sin(drop*5+i*.24)*flare;
      const clump=Math.floor(i/4);
      const phase=t*tau*(s.turns||3.5)*(.86+.28*jitter(clump))+tau*jitter(clump+11)+.07*(i%4);
      const curl=(s.curl||0)*flare*(.83+.32*jitter(clump));
      const p=root.clone();p.y-=drop;
      // Over the ears, widen to the outer helix before dropping behind the shoulders.
      p.x+=sa*(.24*flare+wave)+curl*cos(phase);
      p.z+=ca*(.12*flare+wave)+curl*sin(phase)-Math.max(0,drop-.95)*.22 - (s.backSweep||0)*T.MathUtils.smoothstep(drop,.3,1.55);
      if(s.blunt)p.y=mix(p.y,-s.length,t);
      return p;
    }
    for(let i=0;i<locks;i++){
      const a=mix(start,tau-start,i/(locks-1));
      const width=(s.curl ? .125:.102)*(1+.15*jitter(i));
      lock(t=>fall(a,t,i),t=>width*(.05+.95*Math.min(1,t/.32))*(1-(s.blunt ? .15 : .88)*t**3),{steps:s.curl?52:25,free:true,bind:true,pin:.27});
    }
  }

  // Sweep a layered section in front of the shoulder. Neighboring cards
  // share a wave phase within each lock, then separate near their tips.
  if(s.drape)for(const sign of [-1,1]){
    const count=sign<0?48:34;
    for(let i=0;i<count;i++){
      const f=i/count, seed=jitter(i+387), phase=2.1*f+.22*Math.floor(i/6)+.41*seed+(sign<0?.86:0);
      const part=s.part??0, angle=sign*(.91+.68*f);
      const length=s.drape*(.74+.21*seed+.1*f)*(sign<0?1:.82);
      const path=new T.CatmullRomCurve3([
        surface(part,.5+.4*f),
        surface(mix(part,angle,.49),1.02+.19*f).multiplyScalar(1.18),
        surface(angle,1.49).multiplyScalar(1.19),
        vec(sign*(1.03+.41*f),-1,.86-.49*f),
        vec(sign*(1.02+.55*f),-1.76,1.14-.33*f),
        vec(sign*(1.08+.65*f),-2.53,1.62-.24*f),
        vec(sign*(1.02+.78*f),-length,1.94-.32*f)
      ]);
      lock(t=>{
        const p=path.getPoint(t), amp=(.045+.11*t)*sin(t*Math.PI*.81);
        p.x+=amp*sin(17*t+phase);
        p.z+=amp*cos(12*t+phase)+.055*seed;
        return p;
      },t=>.126*(.32+.68*sin(Math.PI*t))*(1-.87*t**7),{steps:30,bind:true,free:true,pin:.69});
    }
  }

  // Overlapping tapered locks follow the part to the temples. Keep the
  // roots on the fitted scalp and simulate only the loose ends.
  if(s.fringe)for(const sign of [-1,1])for(let i=0;i<20;i++){
    const spread=i/19, a=sign*(.78+.56*spread);
    const length=s.fringe*(.63+.37*spread+.14*jitter(i));
    const root=surface(a,1.7).multiplyScalar(1.09);
    lock(t=>{
      if(t<.6){
        const u=t/.6;
        const angle=mix(s.part??0,a,u**.82);
        return surface(angle,mix(.9,1.7,u)).multiplyScalar(1.025+.065*u+.09*sin(Math.PI*u));
      }
      const u=(t-.6)/.4;
      return root.clone().add(vec(sign*(.11*sin(3.3*u)+.045*u),-length*u,-.24*u+.035*sin(6*u)));
    },t=>.068*(1-.96*t**4),{steps:20,bind:true,free:true,pin:.64});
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
    lock(t=>surface(a+(s.bangs==='side'?.68*(t-1):0),mix(.58,end+.21,t)).multiplyScalar(1.045),
      t=>(s.bangs==='sheer'?.024:s.bangs==='wispy'?.037:.069)*(1-.88*t**3),{steps:14,bind:true,free:true,pin:.7});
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
  if(s.tie && !s.box)for(const sign of ['pair','space'].includes(s.tie)?[-1,1]:[1]){
    const direction=vec(...tiesFor(s.tie,sign)).normalize();
    const root=surface(Math.atan2(direction.x,direction.z),Math.acos(direction.y));
    const x=root.x;
    if(s.coil){
      const wide=s.flat?.53:s.slim?.31:.43, tall=s.upright?.70:s.flat?.29:.40;
      const c=root.clone().addScaledVector(direction,s.tie==='top'?.20:.14);
      for(let k=0;k<36;k++)lock(t=>{
        const v=.035+t*(Math.PI-.07),a=t*tau*.78+k*tau/36;
        return c.clone().add(vec(wide*sin(v)*cos(a),tall*cos(v),(.36-(s.flat?.1:0))*sin(v)*sin(a)));
      },t=>.09*(.25+.75*sin(Math.PI*t)),{steps:28});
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
      const path=t=>root.clone().add(vec(x*.30*t,-length*t+.22*sin(Math.PI*t),
        -.48*(1-Math.exp(-6*t))-.48*t));
      if(['braid','fishtail','rope'].includes(s.tail))plait(path,s.tail==='fishtail'?.22:.16,s.tail==='rope'?2:3,s.tail==='fishtail'?13:7,true);
      else for(let k=0;k<16;k++)lock(t=>{
        const p=path(t*(1-.12*jitter(k+7))),a=k*tau/16+.25*t;
        const r=(s.slim?.11:.19)*(1-.7*t)*(s.tail==='bubble'?.25+.95*Math.abs(sin(t*Math.PI*5)):1);
        return p.add(vec(r*cos(a),0,r*sin(a)));
      },t=>.07*(1-.83*t),{steps:32,free:true,roll:k*2.4});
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
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setIndex(faces);geometry.computeVertexNormals();
  const fullIndex=geometry.index;
  const fullFaces=fullIndex.array.slice();
  let near=true;
  const atlas=fibreAtlas();
  const material=hairMaterial(atlas);
  const mesh=new T.Mesh(geometry,material);
  mesh.castShadow=true;mesh.receiveShadow=true;
  mesh.position.copy(center);mesh.scale.setScalar(unit);
  avatar.group.add(mesh);head.attach(mesh);
  mesh.name='Active scalp groom';
  const tick=guideMotion(mesh,avatar,guides,bindings,s,ornaments);
  return {tick,setClose(close){
    if(near===close)return;
    near=close;
    const indices=near?fullFaces:coarseFaces;
    fullIndex.array.set(indices);fullIndex.needsUpdate=true;geometry.setDrawRange(0,indices.length);
  },dispose(){mesh.removeFromParent();geometry.dispose();material.dispose();atlas.dispose();}};
}
