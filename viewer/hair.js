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
    const a=((angle/tau%1+1)%1)*64, b=T.MathUtils.clamp(polar,0,2.55)*12;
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

function fineShadowDepth(map){
  const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map,alphaTest:.27,side:T.DoubleSide});
  depth.onBeforeCompile=shader=>{
    shader.vertexShader='attribute float castShade;\nvarying float vCastShade;\n'+
      shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvCastShade=castShade;');
    shader.fragmentShader='varying float vCastShade;\n'+
      shader.fragmentShader.replace('void main() {','void main() {\nif(vCastShade<.5)discard;');
  };
  depth.customProgramCacheKey=()=>'forma-fine-shadow';
  return depth;
}

// Hair-coloured scalp under the groom: per-vertex coverage on the body that
// fades across the hairline and thins along the part, so gaps between cards
// read as dense roots instead of a bare skin band. Returns a reset function.
function scalpCover(avatar,center,unit,edge,partX,color){
  const body=avatar.bodySurface.mesh, geo=body.geometry, p=geo.attributes.position;
  let attr=geo.getAttribute('hairCover');
  if(!attr||attr.count!==p.count){attr=new T.Float32BufferAttribute(new Float32Array(p.count),1);geo.setAttribute('hairCover',attr);}
  const d=new T.Vector3(), sm=T.MathUtils.smoothstep;
  for(let i=0;i<p.count;i++){
    d.fromBufferAttribute(p,i).sub(center).divideScalar(unit);
    const r=d.length();
    if(r>2.1||d.y<-1.2){attr.setX(i,0);continue;}
    d.divideScalar(r);
    const a=Math.atan2(d.x,d.z), phi=Math.acos(T.MathUtils.clamp(d.y,-1,1)), e=edge(a);
    let c=1-sm(phi,e-.13,e+.01);
    const part=(1-sm(Math.abs(d.x-partX(d.z)),.004,.03))*sm(d.z,-.4,.05)*sm(d.y,.3,.6);
    c*=1-.55*part;
    attr.setX(i,c);
  }
  attr.needsUpdate=true;
  const tint=body.material.userData.hairTint;
  tint?.value.copy(color).multiplyScalar(.62);
  return ()=>{attr.array.fill(0);attr.needsUpdate=true;};
}

// Measure the back of the neck, shoulders and outfit in scalp units.
// Smooth adjacent levels so a seam does not kink an entire layer of hair.
function rearProfile(avatar,center,unit){
  const levels=new Float32Array(34).fill(Infinity);
  const body=avatar.bodySurface.mesh;
  for(const mesh of avatar.group.children){
    if(mesh!==body && !(mesh.isSkinnedMesh && mesh.name.startsWith('clothes-')))continue;
    const v=mesh.geometry.attributes.position;
    for(let i=0;i<v.count;i++){
      if(Math.abs(v.getX(i)-center.x)>1.42*unit)continue;
      const k=Math.round(4*(center.y-v.getY(i))/unit);
      if(k>=0 && k<levels.length)levels[k]=Math.min(levels[k],(v.getZ(i)-center.z)/unit);
    }
  }
  const profile=levels.map((v,i)=>{
    const z=Number.isFinite(v)?v:-1.45;
    const prev=Number.isFinite(levels[i-1])?levels[i-1]:z;
    const next=Number.isFinite(levels[i+1])?levels[i+1]:z;
    return (prev+2*z+next)/4;
  });
  return y=>{
    const t=T.MathUtils.clamp(-4*y,0,profile.length-1);
    return mix(profile[Math.floor(t)],profile[Math.ceil(t)],t%1);
  };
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
  const parted=s.partedPony && avatar.faceProfile==='yuna';
  // Yuna's style 22: sleek sides hugging the skull, soft crown volume.
  if(parted)s={...s,lift:.062,fullness:.032,part:.024,gloss:1.25,pony:3.0};
  const fit=scalp(avatar), {unit,center,head,surface}=fit;
  const pos=[], shades=[], faces=[], uv=[], coarseFaces=[], guides=[], bindings=[], casts=[];
  const base=new T.Color(color);
  if(parted)base.multiplyScalar(1.12);
  const backAt=s.length>3.48?rearProfile(avatar,center,unit):null;
  const jitter=i=>{
    const n=sin(i*78.233+1.24)*43758.5453;
    return n-Math.floor(n);
  };
  // Fibre cards and accessories share an indexed batch and depth-tested coverage.
  let castFlag=1;
  function grid(cols,rows,sample,tint=base,lane=-1) {
    const start=pos.length/3;
    for(let k=(cols+1)*(rows+1);k>0;k--)casts.push(castFlag);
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
  function lock(path,radius,{steps=24,tint=base,free=false,bind=false,pin=0,roll=0,woven=false,fringeContact=false,shadow=true,solid=false}={}) {
    const id=lockId++, start=pos.length/3;
    castFlag=shadow?1:0;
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
      // Collapse the entire first cross section onto the bound skin triangle.
      const w=radius(t)*(binding?smooth(t*steps,0,2.25):1), x=2*u-1;
      const p=center.clone().addScaledVector(side,x*w).addScaledVector(outward,(1-x*x)*w*.21*Math.min(1,t*steps));
      return [p,(.73+.47*jitter(id))*(.68+.32*smooth(t,0,.23))];
    },tint,solid?-1:id%4);
    recordGuide?.({start,centers,unit,center,binding,pin,free,widths:centers.map((_,i)=>radius(i/steps)*unit*(binding?smooth(i,0,2.25):1))});
    if(free)guides.push({start,steps,centers,pin,woven,fringeContact});
    castFlag=1;
  }
  function bead(p,rx,ry,rz,tint) {
    grid(10,8,(u,v)=>[p.clone().add(vec(rx*sin(Math.PI*v)*sin(tau*u),ry*cos(Math.PI*v),rz*sin(Math.PI*v)*cos(tau*u))),1],tint);
  }
  const smooth=T.MathUtils.smoothstep;
  const edge=a=>{
    const front=cos(a), temple=sin(a)**2;
    // Recede at the temples and clear the ear, then descend at the nape.
    const temporal=.18*temple+.16*Math.exp(-((front-.34)**2)/.026)
      +.25*smooth(-front,.08,.57)+.022*sin(9*a)+.013*sin(17*a);
    return Math.min(2.5,1.61-(parted?.39:.29)*front+.49*Math.max(0,-front)**2+.24*temple
      +.09*temple*Math.max(0,front)+.08*Math.max(0,front)**2+temporal
      // Yuna: fuller temples and a short sideburn in front of the ear.
      +(parted?.30*Math.exp(-((front-.42)**2)/.02)+.22*Math.exp(-((front-.6)**2)/.03)+.22*smooth(-front,.15,.6):0));
  };
  const direction=(a,phi)=>vec(sin(a)*sin(phi),cos(phi),cos(a)*sin(phi));
  const polar=d=>Math.acos(T.MathUtils.clamp(d.y,-1,1));
  const angle=d=>Math.atan2(d.x,d.z);
  const partX=z=>s.part*(.75+.25*z);
  const partDepth=s.fringe==='curly'||s.fringe==='blunt'?.3:s.tie==='high'?.39:1;
  function crown(a,phi,detail=0) {
    const d=direction(a,phi);
    // The part is a shallow groove that fades out toward the back of the crown.
    const seam=(1-smooth(Math.abs(d.x-partX(d.z)),.006,.17))*smooth(d.z,-.62,-.09)*
      smooth(d.y,.19,.45)*partDepth;
    const heavy=s.part<-.1 ? .55+.45*smooth(d.x,s.part-.2,.63) : .88+.12*d.z;
    const lift=s.lift*(.25+.75*Math.max(0,d.y))*heavy;
    const texture=(s.onset?0:s.curl||0)*(.25+.25*sin(10*a+5*phi))*sin(phi)**2;
    const feather=s.pixie?.089*sin(9*a+6*phi)*sin(phi)**2:0;
    // Vary lift along the direction of growth, fading it where hair emerges.
    const edgeFade=1-smooth(phi,edge(a)-.31,edge(a)+.03);
    const shape=.007+Math.max(0,feather+lift+s.fullness*.28*sin(phi)**2+texture)*(1-.96*seam);
    return surface(a,phi).multiplyScalar(1+shape*(s.tie?edgeFade:1)+detail);
  }
  function panel(a,t,origin) {
    // Turn downward near the widest part of the skull. Vary the exit
    // height so neighbouring sections do not form a continuous ridge.
    const end=direction(a,s.contoured?Math.min(s.pixie?1.69:1.37+.074*sin(8*a)+.41*origin,edge(a)):edge(a));
    const z=.84*cos(a);
    const side=sin(a)>=0?1:-1;
    const crossing=1-smooth(z,-.77,-.23);
    const x=partX(z)+side*origin*(1-.56*crossing)+.14*crossing*sin(13*a+18*origin);
    const root=vec(x,Math.sqrt(Math.max(.04,1-z*z-x*x)),z).normalize();
    const d=root.lerp(end,t).normalize();
    return crown(angle(d),polar(d),.013*sin(Math.PI*t));
  }
  function gathering(a,t,root,offset=0) {
    // On tied styles the entire scalp flows from the hairline to the tie.
    const r=Math.tan((edge(a)+offset)*.5);
    const x=mix(r*sin(a),root.x/(1+root.y),t);
    const z=mix(r*cos(a),root.z/(1+root.y),t);
    const q=x*x+z*z, d=vec(2*x,1-q,2*z).divideScalar(1+q);
    return crown(angle(d),polar(d),.013*sin(Math.PI*t));
  }

  const tie=s.half?vec(0,.04,-1).normalize():vec(s.braid==='side'?.57:0,s.tie==='low'?(parted?-.98:-.71):s.bun?1.18:.91,-.85).normalize();
  const anchor=crown(angle(tie),polar(tie));

  // Distribute roots over the scalp in projected polar coordinates. Each
  // section has its own skin binding, direction and length. Leave a narrow
  // irregular part between the two sides instead of covering it with a shell.
  const density=420;
  for(let i=0;i<density;i++){
    const a=tau*(i+.68*jitter(i+79))/density-Math.PI;
    const seed=jitter(i+310), side=Math.sign(a), z=.61*cos(a);
    const begin=seed**2*.79, rim=edge(a)-.055+.094*jitter(i+27)-(parted?.03+.08*smooth(cos(a),.2,.8):0);
    const r=Math.tan(rim*.5);
    const px=partX(z)*.55+side*(.004+.011*jitter(i+91));
    const end=.87+.13*jitter(i+111);
    lock(t=>{
      const u=mix(begin,end,t);
      let d;
      if(s.tie){
        d=gathering(a,u,tie,rim-edge(a)).normalize();
      }else{
        const x=mix(px,r*sin(a),u), y=mix(z,r*cos(a),u);
        d=vec(2*x,1-x*x-y*y,2*y).normalize();
      }
      const phi=polar(d), az=angle(d);
      const skin=surface(az,phi);
      return skin.lerp(crown(az,phi),(.27+.43*seed)*smooth(t,0,.36));
    },t=>(.091+.037*seed)*sin(Math.PI*t**.69)**.53,{steps:14,bind:true});
  }

  // Individual tapered hairs break up the contour at the temples and nape.
  for(let i=0;i<300;i++){
    const a=tau*(i+.79*jitter(i+822))/300-Math.PI;
    const seed=jitter(i+256), phi=Math.min(2.54,edge(a)+.15*seed-.075);
    const bend=(.04+.105*seed)*sin(a);
    lock(t=>{
      const az=a+bend*t+.018*sin(Math.PI*t*2);
      const v=phi-(.12+.21*jitter(i+31))*t;
      return surface(az,v).multiplyScalar(1+(.012+.031*seed)*sin(t*2.3));
    },t=>(parted?.0011+.0026*seed:.002+.008*seed)*(1-t*t),{steps:8,bind:true,shadow:!parted});
  }

  // Each loose section starts near the part and continues past the rim into its
  // cut. Vary the roots, length, and phase within each small group of fibres.
  const count=s.tie?212:248;
  for(let i=0;i<count;i++){
    const a=(i+.22+.48*jitter(i))/count*tau-Math.PI;
    const origin=.009+.22*jitter(i+86)**2;
    const width=(s.curl?.114:.097)+.027*jitter(i+42);
    const temple=smooth(Math.abs(a),.52,s.contoured?.89:1.15);
    if(s.half && i%3===0){
      lock(t=>gathering(a,t,tie),t=>width*(.26+.74*sin(Math.PI*t)),{steps:24,bind:true});
      continue;
    }
    if(s.tie || Math.abs(a)<.68){
      lock(t=>s.tie?gathering(a,t,tie,.085*jitter(i+29)-.071-(parted?.06+.06*smooth(cos(a),.2,.8):0)):panel(a,t,origin),
        t=>width*(.23+.77*sin(Math.PI*t*.86))*(1-.79*t**5),
        {steps:20,bind:true});
      continue;
    }

    const top=(s.length>3.7?.31:.44)+.096*jitter(i+9);
    const layer=.62*jitter(Math.floor(i/3)+7)+.38*jitter(i+7), clump=Math.floor(i/3), phase=jitter(clump+153)*tau;
    const side=Math.sign(a), root=panel(a,1,origin);
    const tangent=root.clone().sub(panel(a,.97,origin)).normalize();
    const front=smooth(cos(a),-.13,.63);
    const frontLayer=s.contoured&&s.length<2.6?.12:s.blunt?s.tuck?.19:.1:s.curl?.37:.63;
    // Graduate the nape separately from the face. A pixie clears the ear.
    const crop=s.pixie?.89*smooth(cos(a),-.96,-.03):0;
    const tip=Math.min(root.y-.075,-s.length+s.layers*layer+front*(s.frame??frontLayer)
      +(s.angle||0)*(1-front)+crop+.05*sin(4*a+phase));
    const tucked=s.tuck&&side<0?front:0;
    // Feed long sections down either the chest or the back before they reach
    // the shoulder. Separating the paths here avoids routing through the arm.
    const long=s.length>3.48;
    const overShoulder=long&&Math.abs(a)<1.42;
    const behindShoulder=long&&!overShoulder;
    function fall(t) {
      const wavePhase=s.contoured?1.28*Math.abs(a)+phase*.085:phase*.30+i*.15;
      const wave=s.wave*sin((s.contoured&&long?9.6:6.1)*t+wavePhase)*smooth(t,0,.27);
      const twist=(s.onset?Math.abs(a)*5+.47*phase:phase)+t*tau*(s.turns??(2.15+.48*jitter(clump)));
      const curl=(s.curl||0)*(.68+.43*layer)*smooth(t,s.onset||0,(s.onset||0)+.28)*(1-.2*t);
      const expand=.14*smooth(t,0,.34)+s.fullness*sin(Math.PI*t*.82)+wave;
      const turn=(s.turn??(s.blunt?.17:0))*t**3;
      const roundBack=s.contoured&&!s.pixie?smooth(-cos(a),.15,.95):0;
      const drop=(root.y-tip)*t;
      const shoulderCurve=s.contoured?smooth(drop,1.32,3.34):smooth(t,.045,.51);
      const forward=s.contoured?(.48+.39*layer)*shoulderCurve+.59*smooth(drop,2.9,5):1.36*shoulderCurve+.62*t;
      const backward=s.contoured?.35+.95*smooth(cos(a),-.85,.27):.82+.87*smooth(cos(a),-.72,.28);
      const p=root.clone().add(vec(
        sin(a)*(expand-turn)+side*(overShoulder?.28*t:0)+curl*cos(twist),
        (tip-root.y)*t,
        cos(a)*(expand*.64+wave*.53-turn)+(overShoulder?forward:0)
          -(behindShoulder?backward*shoulderCurve:0)-.41*tucked*sin(t*2.2)+curl*sin(twist)
      ));
      if(s.contoured){
        p.z-=.18*front*smooth(drop,.1,1.28);
        p.y-=roundBack*t*(s.blunt?.035:.24);
        p.x+=side*.11*sin(Math.PI*t)*(1-front);
        // Round the ends under the jaw and allow long front sections to
        // spread across the collarbone instead of converging to a point.
        if(!long){
          const taper=s.pixie?.27:s.curl?.12:.18;
          p.x-=side*taper*t**2;
          p.z+=Math.max(0,-cos(a))*taper*t**2;
        }
        if(overShoulder)p.x-=side*(.14+.45*front)*smooth(drop,1.58,4.18);
        if(behindShoulder){
          const spread=smooth(drop,1.8,4.6);
          p.x=mix(p.x,1.27*sin(a)+.52*wave*side+curl*cos(twist),spread*.8);
          // Maintain clearance over the trapezius even for inward
          // waves; a collider acting only on guide centres misses card edges.
          const clearance=smooth(drop,1.12,2.98);
          const back=backAt(p.y)-.088-.145*layer;
          const drape=back-.1+.8*curl*sin(twist)+.55*wave;
          p.z=mix(p.z,Math.min(back,drape),clearance);
        }
        return p;
      }
      return root.clone().addScaledVector(tangent,(root.y-tip)*t).lerp(p,smooth(t,0,.22));
    }
    // Match both tangents across the crown-to-fall join. A sharp shared
    // crease here used to catch a horizontal strip of specular light.
    const span=.078, entry=panel(a,1-span/top,origin), exit=fall(span/(1-top));
    const before=panel(a,1-(span+.01)/top,origin), after=fall((span+.01)/(1-top));
    const curve=new T.CubicBezierCurve3(entry,
      entry.clone().addScaledVector(entry.clone().sub(before),2*span/.03),
      exit.clone().addScaledVector(exit.clone().sub(after),2*span/.03),exit);
    function section(t){
      if(t<top-span)return panel(a,t/top,origin);
      if(t>top+span)return fall((t-top)/(1-top));
      return curve.getPoint((t-top+span)/(2*span));
    }
    lock(section,
      t=>width*temple*(.24+.76*smooth(t,0,.43))*(1-(s.blunt?.29:.68)*t**7),
      {steps:s.curl?42:28,bind:true,free:true,pin:top+.025,
       tint:s.streak&&jitter(clump+75)<.32?base.clone().lerp(new T.Color(0xd99c62),s.streak):base});
  }

  if(s.curl&&!s.onset)for(let i=0;i<96;i++){
    const a=tau*(i+.42*jitter(i+19))/96-Math.PI;
    const seed=jitter(i+48), phase=tau*jitter(Math.floor(i/3)+57);
    lock(t=>{
      const d=panel(a,t*(.68+.32*seed),.04+.24*seed).normalize();
      const envelope=sin(Math.PI*t*.87);
      return crown(angle(d)+.11*envelope*sin(11*t+phase),polar(d)+.12*envelope*cos(11*t+phase),
        .067*envelope);
    },t=>.079*(.21+.79*sin(Math.PI*t))*(1-.70*t**6),{steps:24,bind:true});
  }

  // Sparse surface fibres lie just above the bulk and merge back into it.
  // Their widths are in metres, independent of skull scale.
  for(let i=0;i<130;i++){
    const a=(i+.57*jitter(i))/130*tau-Math.PI;
    const seed=jitter(i+374), origin=.01+.15*seed;
    const length=.49+.51*jitter(i+612);
    lock(t=>{
      const point=s.tie?gathering(a,t*length,tie,-.08):panel(a,t*length,origin);
      const lift=(.012+.038*seed)*sin(Math.PI*t);
      return point.multiplyScalar(1+lift);
    },t=>(.000045+.000052*seed)*(1-t**4)/unit,{steps:15,bind:true});
  }
  // Sweep the two sides from the centre part across the temples and
  // behind the ears. The finer front section is free below the cheekbone.
  if(parted)for(const sign of [-1,1]){
    for(let i=0;i<86;i++){
      const f=i/85, seed=jitter(i+123);
      const start=.105+1.36*f;
      const end=1.62+.51*f;
      lock(t=>{
        const a=sign*(.01+.045*seed+2.52*t);
        // Stay inside the hairline: the root hairs form the visible edge.
        const phi=Math.min(edge(a)-.02-.075*smooth(cos(a),.25,.85),mix(start,end,smooth(t,0,.72))+.188*f**4*sin(Math.PI*t)+.1*smooth(t,.68,1));
        const drape=(.040+.034*f+.022*seed)*sin(Math.PI*t)**.84;
        return crown(a,phi,drape*(1-.68*smooth(t,.39,.66)));
      },t=>.075*(1-t**4),{steps:26,bind:true});
    }
    // The lower edge of the part breaks up into finer strands at the hairline.
    for(let i=0;i<48;i++){
      const seed=jitter(i+901);
      lock(t=>{
        const a=sign*(.045+.064*seed+t*(1.51+.25*seed));
        const phi=Math.min(edge(a)-.008,1.37+.088*seed+.67*smooth(t,.075,.92));
        return crown(a,phi,(.082+.075*seed)*sin(Math.PI*t));
      },t=>.012*(1-.96*t**3),{steps:22,bind:true,shadow:false});
    }
    for(let i=0;i<64;i++){
      const seed=jitter(i+544), spread=jitter(i+117)*1.6-.3;
      const path=new T.CatmullRomCurve3([
        crown(.065*sign,.89+.28*seed),
        crown(.41*sign,1.48+.1*seed,.168),
        crown(sign*(.65+.11*seed),1.77,.15),
        vec(sign*(.78+.088*spread),-.78,1.07+.091*seed),
        vec(sign*(.87+.067*spread),-1.34,.87+.09*seed),
        vec(sign*(.60+.095*spread),-2.04-.31*seed,.98+.14*seed)
      ]);
      lock(t=>path.getPoint(t),t=>(.0045+.004*seed)*(1-.9*t**2),{steps:30,bind:true,free:true,pin:.49,fringeContact:true,shadow:false,solid:true,roll:sign*(i%2?.63:-.8)});
    }
  }
  if(parted){
    // Baby hairs: fine, short vellus-like hairs along the frontal and temporal
    // hairline, lying close to the skin with individual curl and direction.
    for(let i=0;i<320;i++){
      const seed=jitter(i+1301), a=(i%5<3?(jitter(i+1402)*2-1)*.62:(jitter(i+1402)*2-1)*2.05);
      const curl=(jitter(i+1705)-.5)*.9, width=(.0019+.0012*jitter(i+1806));
      if(Math.abs(a)<.62){
        // Forehead: short hairs lying forward and down onto the skin.
        const phi0=edge(a)+.03-.06*jitter(i+1503), len=.03+.09*seed**1.6;
        const sweep=(.2+.4*jitter(i+1604))*Math.sign(a)*smooth(Math.abs(a),.15,.6);
        lock(t=>{
          const az=a+sweep*len*t+.05*curl*sin(Math.PI*t);
          return surface(az,phi0+len*t).multiplyScalar(1+.003+(.004+.008*seed)*sin(Math.PI*t*.8));
        },t=>width*(1-.85*t*t),{steps:7,bind:true,shadow:false,solid:true});
      }else{
        // Temples: short hairs combed back toward the tie with the rest.
        const start=.015+.035*jitter(i+1503), len=.05+.12*seed**1.4;
        lock(t=>{
          const d=gathering(a,t*len,tie,start*(1-t)).normalize();
          return surface(angle(d)+.03*curl*sin(Math.PI*t),polar(d)).multiplyScalar(1+.003+(.003+.007*seed)*sin(Math.PI*t));
        },t=>width*(1-.85*t*t),{steps:7,bind:true,shadow:false,solid:true});
      }
    }
    // Hairline roots: dense fine hairs emerging from the skin within ~15 mm
    // of the hairline, flowing toward the tie close to the scalp. They hide
    // the edge of the bulk cards and give the hairline a density gradient.
    for(let i=0;i<1100;i++){
      const a=(jitter(i+3101)*2-1)*Math.PI, seed=jitter(i+3202);
      const inset=-.035+.2*seed**1.2, len=.2+.32*jitter(i+3303);
      const frontal=1-smooth(Math.abs(a),.25,1.1), side=Math.sign(a)||1;
      lock(t=>{
        // Follow the lifted crown so the strand emerges from the skin and
        // then lies on top of the bulk instead of vanishing under it.
        const d=gathering(a,t*len,tie,-inset), r=d.length();
        d.divideScalar(r);
        const az=angle(d)+side*frontal*.42*sin(Math.PI*t*.5);
        return surface(az,polar(d)).multiplyScalar(Math.max(1.003,r/surface(az,polar(d)).length()*1.004));
      },t=>(i%4===0?.009+.008*jitter(i+3404):.0042+.0035*jitter(i+3404))*(1-.55*t*t)*(.35+.65*smooth(t,0,.12)),
      {steps:8,bind:true,shadow:false,solid:true,tint:base.clone().multiplyScalar(.82+.3*jitter(i+3505))});
    }
    // Transition: tapered locks rooted on the frontal hairline that start as a
    // few fine hairs at the skin and widen as they merge into the bulk.
    for(let i=0;i<300;i++){
      const seed=jitter(i+5101), a=(jitter(i+5202)*2-1)*1.25;
      const offset=.016-.1*seed**.8, len=.2+.2*jitter(i+5303);
      lock(t=>{
        const d=gathering(a,t*len,tie,offset), r=d.length();
        d.divideScalar(r);
        const sk=surface(angle(d),polar(d)).length();
        return d.multiplyScalar(Math.max(sk*1.003,r*1.002));
      },t=>(.012+.014*jitter(i+5404))*smooth(t,0,.35)*(1-.5*t*t)+.0012,
      {steps:10,bind:true,shadow:i%3===0,tint:base.clone().multiplyScalar(.86+.24*jitter(i+5505))});
    }
    // Temples: flat locks from the temporal hairline swept back above the ear
    // into the tie, so the area in front of the ear is not bare scalp.
    for(const sign of [-1,1])for(let i=0;i<54;i++){
      const seed=jitter(i+4101), a=sign*(.72+.86*jitter(i+4202));
      const inset=-.025+.08*seed;
      lock(t=>{
        const d=gathering(a,t*(.55+.25*jitter(i+4303)),tie,-inset).normalize();
        return surface(angle(d),polar(d)).multiplyScalar(1+.005+.016*smooth(t,.05,1));
      },t=>(.010+.012*jitter(i+4404))*(1-.6*t*t)*(.45+.55*smooth(t,0,.15)),
      {steps:10,bind:true,shadow:i%2===0,tint:base.clone().multiplyScalar(.85+.25*jitter(i+4505))});
    }
    // Flyaways: a few long fine hairs released from the sleek surface.
    for(let i=0;i<34;i++){
      const seed=jitter(i+2101), a=(jitter(i+2202)*2-1)*2.9, phi=.35+1.05*jitter(i+2303);
      const rise=.035+.11*seed, bend=(jitter(i+2404)-.5)*.8;
      lock(t=>{
        const p=crown(a+bend*t,phi+.55*t,0);
        return p.multiplyScalar(1+rise*smooth(t,.22,1)+.02*sin(6*t+seed*9));
      },t=>.0017*(1-.8*t*t),{steps:14,bind:true,shadow:false,solid:true});
    }
  }
  const fringe=s.fringe;
  if(!parted && (s.tie || s.pixie)){
    // Soft, short temporal hairs between the fringe and the ear.
    for(const sign of [-1,1])for(let i=0;i<32;i++){
      const seed=jitter(i+431), a=sign*(1.02+.33*seed);
      const phi=edge(a)-.28*jitter(i+481);
      lock(t=>surface(a+.064*sign*t,phi+.34*t).multiplyScalar(1+.039*sin(2.4*t)),
        t=>.012*(1-.96*t**3),{steps:10,bind:true});
    }
  }
  if(s.pixie){
    // Overlapping, forward-combed crown sections above the close ear taper.
    for(let i=0;i<110;i++){
      const a=tau*i/110, seed=jitter(i+133);
      lock(t=>crown(a-.38*t,(.26+.68*seed)+t*(.66+.14*seed),
        (.09+.095*seed)*sin(Math.PI*t)),t=>.088*(1-.96*t**3),{steps:16,bind:true});
    }
  }
  const fringeCount=parted?0:Math.round((s.bangDensity??1)*(fringe==='loose'?46:fringe==='tendrils'?52:fringe==='wispy'?152:72));
  for(let i=0;i<fringeCount;i++){
    const f=(i+.07+.86*jitter(i+200))/fringeCount*2-1, abs=Math.abs(f), side=Math.sign(f);
    const noise=jitter(i+141), section=Math.floor(i/3), phase=jitter(section+300)*tau;
    let from=f*.76, to=f*.96, end;
    let depth=.08, width=.049, tail=0, curl=0;
    switch(fringe){
      case 'open':
      case 'parted':
      case 'loose': {
        const loose=fringe==='loose', sweep=fringe==='parted';
        from=s.part+side*(.045+.56*abs);
        to=side*((loose?.52:.36)+.56*abs)+s.part*.26;
        end=1.63+.28*abs+.11*noise;
        depth=sweep?.136:.082;
        width=loose?.041:.072;
        tail=(loose?1.53:s.blunt?.29:.86)*(.62+.56*noise);
        if(s.ringlet)curl=.044;
        break;
      }
      case 'crop':
        from=-.27+.69*f;to=f*1.08+.21;end=1.64+.27*abs+.16*noise;
        depth=.097;width=.063;
        break;
      case 'blunt':
        from=f*.67;end=1.96+.115*abs+.07*noise; depth=.069; width=.069;
        break;
      case 'swept':
        from=-.46+f*.54;to=.38+f*.91;end=1.55+.63*smooth(f,-.9,.93)+.072*noise;
        depth=.109;width=.061;tail=.56*smooth(f,.18,.98);
        break;
      case 'curtain':
        from=side*(.017+.61*abs);to=side*(.082+.92*abs+.04*noise);end=1.67+.45*Math.sqrt(abs)+.11*noise;
        tail=.94*smooth(abs,.22,.95);depth=.068;width=.048;
        break;
      case 'curly':
        from=f*.83;end=1.76+.24*abs+.21*noise;
        depth=.10;width=.086;curl=.12;tail=.08+.53*abs;
        break;
      case 'wispy':
        end=1.80+.19*abs+.19*noise;depth=.057;width=.049;tail=.59*smooth(abs,.57,.98);
        break;
      case 'tendrils':
        from=side*(.09+.65*abs);to=side*(.25+.68*abs);end=1.66+.44*abs+.05*noise;
        tail=.84*smooth(abs,.16,.95);depth=.052;width=.041;
        break;
    }
    if(s.contoured){
      if(fringe==='loose'){
        to-=side*.08;
        tail*=(s.tendril??1)*(.64+.27*noise);
        width*=.26;
        to+=.08*sin(phase);
      }
      if(fringe==='wispy'){
        width*=.22+.28*noise;
        to+=.034*sin(phase)+.026*sin(7*f)+.03*side*(1-abs);
        end+=.034*noise+.016;
        if(s.tendril)tail+=s.tendril*smooth(abs,.65,1);
      }
      if(fringe==='curtain')to+=side*.14;
      if(s.sweep){
        from-=s.sweep*(1-abs);
        to+=s.sweep*(1-abs)*(fringe==='parted'?.37:1);
      }
      if(fringe==='parted'||fringe==='open'){
        to+=side*.098;
        tail+=s.blunt?.46:.42;
        // Sweep the parted fringe across the temple before it drops.
        end+=.12*(1-abs);
        depth+=.047*(1-abs);
      }
    }
    const split=tail>0?s.ringlet?.55:.78:1;
    function fringeSurface(t) {
      const phi=mix(.39+.37*abs+.24*noise,end,t);
      const sweep=fringe==='parted'||fringe==='open';
      const a=mix(from,to,sweep?smooth(t,.12,1):sin(t*Math.PI*.5))+
        (fringe==='wispy'?.062*sin(phase)*sin(Math.PI*t):0);
      // Follow the forehead out to the brow before releasing the tips.
      // Sampling the skin here would imprint the eye sockets on the fringe.
      const drop=Math.max(0,phi-1.94);
      const p=crown(a,phi-drop,depth*sin(Math.PI*.72*t)+.01+.031*smooth(phi,1.35,1.88));
      if(drop){
        p.y-=drop*1.43;
        p.z+=drop*(.048-.094*drop);
        p.x+=side*.038*drop;
      }
      const coil=curl*smooth(t,.27,.88);
      p.x+=coil*sin(10*t+phase);
      p.z+=coil*cos(10*t+phase);
      return p;
    }
    const tip=fringeSurface(1);
    lock(t=>{
      if(t<=split)return fringeSurface(t/split);
      const u=(t-split)/(1-split);
      if(s.ringlet)return tip.clone().add(vec(side*(.11*u+.094*sin(10*u)),-tail*u,.09*sin(10*u)));
      return tip.clone().add(vec(side*(.105*u+.102*sin(u*4)+.07*sin(phase)*u),-tail*u,-.09*u+.051*sin(5*u)));
    },t=>width*(.27+.73*smooth(t,0,.34))*(1-.93*t**6),
    {steps:24,bind:true,free:tail>.04,pin:split*.94,fringeContact:true});
  }

  if(s.half){
    // The upper section folds into a small twist, then falls over the loose back.
    for(const side of [-1,1])for(let i=0;i<28;i++){
      const a=tau*i/28;
      lock(t=>{
        const phi=1.19+.33*t+.09*sin(a+10*t);
        return crown(side*mix(1.18,Math.PI, t),phi,.13+.068*cos(a+10*t));
      },t=>.062*(.36+.64*sin(Math.PI*t)),{steps:32,bind:true,roll:a});
    }
    for(let i=0;i<36;i++){
      const a=tau*i/36;
      lock(t=>anchor.clone().add(vec((.09+.57*t)*cos(a+4*t)+.12*sin(14*t),
        -t*(s.length-.35-.74*jitter(i)), -.83*(1-Math.exp(-2.8*t))+.14*sin(a+14*t))),
        t=>.067*(1-.82*t**5),{steps:42,free:true,pin:.11,roll:a});
    }
  }
  if(s.tie){
    const root=anchor;
    if(s.braid){
      // Three bundles trace a figure eight in cross section, alternating above
      // and below their neighbours at each crossing.
      function plait(path,turns,size,moving){
        for(let i=0;i<24;i++){
          const phase=tau*(i%3)/3, strand=tau*Math.floor(i/3)/8;
          lock(t=>{
            const {p,x,z}=path(t), a=phase+turns*tau*t;
            const r=size*(moving?1-.59*t:1);
            return p.addScaledVector(x,r*(sin(a)+.32*cos(strand)))
              .addScaledVector(z,r*(.49*sin(2*a)+.32*sin(strand)));
          },t=>size*.47*(1-.58*t*(moving?1:0)),{steps:60,free:moving,pin:.12,roll:strand,woven:true});
        }
      }
      const side=s.braid==='side';
      if(!side)for(const sign of [-1,1]){
        plait(t=>{
          const a=sign*Math.PI*t, phi=mix(1.24,polar(tie),t**1.55);
          const p=crown(a,phi,.145);
          return {p,x:direction(a,phi+Math.PI/2),z:direction(a,phi)};
        },3,.145,false);
      }
      const curve=new T.CatmullRomCurve3(side?
        [root,vec(1,-1.43,-.62),vec(1.06,-2.34,.58),vec(.93,-3.13,1.01),vec(.82,-4.75,1.43)]:
        [root,vec(0,-1.62,-1.22),vec(.03,-2.84,-1.66),vec(0,-4.86,-1.92)]);
      plait(t=>{
        const tangent=curve.getTangentAt(t);
        const z=vec(1,0,0).cross(tangent).normalize();
        return {p:curve.getPointAt(t),x:tangent.cross(z).normalize(),z};
      },side?2.55:3.65,side?.292:.194,true);
    }else if(s.bun){
      const c=root.clone().addScaledVector(tie,.061);
      for(let i=0;i<72;i++){
        const phase=i*tau/72, fly=i%7===0?s.stray:0;
        lock(t=>{
          const a=phase+tau*t, loop=sin(Math.PI*t);
          const radius=s.bun*loop*(.95+.23*sin(3*a+phase)+fly*.32);
          return c.clone().add(vec(radius*cos(a),radius*sin(a)-fly*.28*t+.16*sin(phase)*loop,
            .17*(cos(tau*t)-1)+.36*sin(2*a+phase)*loop));
        },t=>(fly?.019:.089)*(1-.79*t**6),{steps:32,roll:phase,free:!!fly,pin:.56});
      }
    }else if(s.pony){
      const high=s.tie==='high';
      if(parted)bead(root,.095,.075,.085,new T.Color(0x1d1614));
      else bead(root,.14,.095,.12,new T.Color(0x302024));
      const ponyLocks=parted?150:68;
      for(let i=0;i<ponyLocks;i++){
        const a=tau*i/ponyLocks, seed=jitter(i+117);
        lock(t=>{
          const spread=parted?
            (.06+(.20+.07*seed)*smooth(t,0,.28))*(1-.55*t**4)*Math.sqrt(seed)+.025*sin(5*t+seed*6)*t:
            .085+(.405+.118*seed)*smooth(t,0,.26)*(1-.43*t**3);
          return root.clone().add(vec(spread*cos(a)+.089*sin(6*t)*t,
            (high?.49:.09)*sin(7*t)*Math.exp(-3*t)-(s.pony-.36*seed)*t**1.28,
            -(high?.94:parted?.56:.49)*(1-Math.exp(-6*t))+spread*sin(a)));
        },t=>(parted?.044:.065)*(1-.86*t**5),{steps:42,free:true,pin:.10,roll:a});
      }
    }else if(s.tie==='low'){
      const c=root.clone().add(vec(0,-.065,-.15));
      for(let i=0;i<47;i++){
        const phase=i*tau/47;
        lock(t=>{
          const v=.06+t*(Math.PI-.12), a=phase+t*tau*.94;
          return c.clone().add(vec(.53*sin(v)*cos(a),.35*cos(v),.38*sin(v)*sin(a)));
        },t=>.079*(.26+.74*sin(Math.PI*t)),{steps:28});
      }
    }else{
      const tether=new T.Color(0x372820);
      bead(root,.142,.097,.133,tether);
      for(let i=0;i<52;i++){
        const phase=i*tau/52, seed=jitter(i+110);
        lock(t=>{
          const spread=(.074+.28*smooth(t,0,.27))*(1-.63*t);
          const swish=.24*sin(t*5.4)*t;
          return root.clone().add(vec(spread*cos(phase+.37*t)+swish,
            .39*sin(Math.PI*2.7*t)*Math.exp(-3*t)-(3.33+.44*seed)*t**1.22,
            -.69*(1-Math.exp(-7*t))+.19*t+spread*sin(phase+.37*t)));
        },t=>.058*(.51+.49*sin(Math.PI*t))*(1-.82*t**3),{steps:32,free:true,pin:.15,roll:i*2.4});
      }
    }
  }

  fit.dispose();
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(shades,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setAttribute('castShade',new T.Float32BufferAttribute(casts,1));
  geometry.setIndex(faces);geometry.computeVertexNormals();
  const fullIndex=geometry.index;
  const fullFaces=fullIndex.array.slice();
  let near=true;
  const atlas=fibreAtlas();
  const material=hairMaterial(atlas,s.gloss);
  const mesh=new T.Mesh(geometry,material);
  mesh.castShadow=true;mesh.receiveShadow=true;
  // Fine strands (baby hairs, flyaways, face framing) cast no shadow-map
  // shadow: at this resolution they would print hard lines on the skin.
  mesh.customDepthMaterial=fineShadowDepth(atlas);
  const cover=parted?scalpCover(avatar,center,unit,edge,partX,base):null;
  mesh.position.copy(center);mesh.scale.setScalar(unit);
  avatar.group.add(mesh);head.attach(mesh);
  mesh.name='Active scalp groom';
  const tick=guideMotion(mesh,avatar,guides,bindings,s);
  return {tick,setClose(close){
    if(near===close)return;
    near=close;
    const indices=near?fullFaces:coarseFaces;
    fullIndex.array.set(indices);fullIndex.needsUpdate=true;geometry.setDrawRange(0,indices.length);
  },dispose(){mesh.removeFromParent();geometry.dispose();material.dispose();mesh.customDepthMaterial.dispose();atlas.dispose();cover?.();}};
}
