// Yuna's head: an original adult face built in three layers.
//  1. Head-only population blend from the authored MakeHuman targets, with
//     the targets' stature offset removed; the mask stops at the neck so
//     body proportions stay exactly as before.
//  2. Anatomical sculpt in a local facial frame (millimetres).
//  3. Render refinement in pelvic-mesh.js (face subdivision + fairing).
// Coordinates: x lateral (+ = model's left), y up, z forward.

const smooth=(x,lo,hi)=>{const t=Math.max(0,Math.min(1,(x-lo)/(hi-lo)));return t*t*(3-2*t);};
const bell=x=>Math.exp(-x*x);

export const yunaHeadMix={asian:.80,caucasian:.20,african:0};

const MENTON=787, CROWN=881;

function addMorph(pkg,D,name,weight){
  const m=pkg.morphs.get(name);
  if(!m||!weight)return;
  const s=m.scale*weight;
  for(let i=0;i<m.idx.length;i++){
    const o=m.idx[i]*3;
    D[o]+=m.d[i*3]*s;D[o+1]+=m.d[i*3+1]*s;D[o+2]+=m.d[i*3+2]*s;
  }
}

export function headMask(P){
  const n=P.length/3, mask=new Float32Array(n);
  const chinY=P[MENTON*3+1], span=P[CROWN*3+1]-chinY;
  for(let v=0;v<n;v++){
    const y=P[v*3+1], x=Math.abs(P[v*3]);
    mask[v]=smooth(y,chinY-.30*span,chinY-.08*span)*(1-smooth(x,.12,.16));
  }
  return mask;
}

/** Facial frame: millimetres, origin at the menton on the midline, z from the nose tip. */
export function faceFrame(P){
  const my=P[MENTON*3+1], span=P[CROWN*3+1]-my;
  let tip=-1, best=-1e9;
  for(let v=0;v<P.length/3;v++){
    const o=v*3;
    if(Math.abs(P[o])>.004||P[o+1]<my+.03||P[o+1]>my+.12)continue;
    if(P[o+2]>best){best=P[o+2];tip=v;}
  }
  // The reference face is 206 mm menton-to-vertex.
  return {my, tz:best, tipY:P[tip*3+1], scale:span/.206};
}

export function shapeYunaHead(pkg,P){
  const mask=headMask(P);
  const third=1/3, D=new Float32Array(P.length);
  for(const r of ['asian','caucasian','african'])
    addMorph(pkg,D,`macro/${r}F`,yunaHeadMix[r]-third);
  // The population targets are whole-body: at head height they also carry the
  // stature difference between populations (several cm). Keep only the shape
  // change by removing the mean offset at the jaw-neck junction, so the head
  // stays seated on the unchanged neck.
  const chinY=P[MENTON*3+1], span=P[CROWN*3+1]-chinY, offset=[0,0,0];
  let n=0;
  for(let v=0;v<P.length/3;v++){
    const o=v*3, y=P[o+1];
    if(y<chinY-.08*span||y>chinY+.04*span||Math.abs(P[o])>.12)continue;
    offset[0]+=D[o];offset[1]+=D[o+1];offset[2]+=D[o+2];n++;
  }
  if(n)for(let k=0;k<3;k++)offset[k]/=n;
  for(let v=0;v<P.length/3;v++){
    const w=mask[v];
    if(!w)continue;
    const o=v*3;
    for(let k=0;k<3;k++)P[o+k]+=(D[o+k]-offset[k])*w;
  }
  sculptYunaFace(P);
}

// Eyeball helper landmarks: lateral/medial and upper/lower extremes per eye.
const EYE_IDS={left:[14664,14628,14646,14610],right:[14700,14736,14718,14682]};
export function eyeCenter(P,side){
  const [a,b,c,d]=EYE_IDS[side];
  return [(P[a*3]+P[b*3])/2,(P[c*3+1]+P[d*3+1])/2,(P[a*3+2]+P[b*3+2])/2];
}
const BODY_VERTICES=13380;

// Lower lid: rotate lid tissue upward about the globe's horizontal axis so
// the margin rests at the lower limbus (a 25-30 year old has no scleral
// show) while keeping its distance to the eyeball.
function sculptLids(P,k){
  for(const side of ['left','right']){
    const [cx,cy,cz]=eyeCenter(P,side);
    for(let i=0;i<BODY_VERTICES*3;i+=3){
      const ex=(P[i]-cx)/k*(side==='left'?1:-1), ey=(P[i+1]-cy)/k, ez=(P[i+2]-cz)/k;
      if(Math.abs(ex)>17||ey>2||ey<-24||ez<-2)continue;
      const r=Math.hypot(ey,ez);
      if(r<11.5)continue;                       // globe itself
      const across=bell(ex/10.5)*(1-smooth(Math.abs(ex),12,16));
      const along=smooth(ey,-22,-12)*(1-smooth(ey,-4.5,-1.5));
      const depth=smooth(r,11.5,13)*(1-smooth(r,18,24));
      const a=.30*across*along*Math.max(depth,smooth(ey,-14,-9));
      if(!a)continue;
      const c=Math.cos(a), sn=Math.sin(a);
      P[i+1]=cy+(ey*c+ez*sn)*k;
      P[i+2]=cz+(ez*c-ey*sn)*k;
    }
  }
}

export function sculptYunaFace(P){
  const f=faceFrame(P), k=.001*f.scale;
  sculptLids(P,k);
  for(let i=0;i<P.length;i+=3){
    const x=P[i]/k, u=Math.abs(x), s=Math.sign(x);
    const v=(P[i+1]-f.my)/k, w=(P[i+2]-f.tz)/k;
    if(v<-45||v>230||u>95)continue;
    let dx=0,dy=0,dz=0;
    // 1. Oval taper of the lower face. Narrow the mandible body and gonial
    //    region; fade toward the ear and the neck so the contour stays soft.
    const lateral=smooth(u,14,46);
    const level=bell((v-30)/34)*(1-smooth(v,72,96));
    const depth=smooth(w,-125,-80);
    dx-=s*.12*(u-10)*lateral*level*depth;
    // 2. Slightly longer, rounded chin.
    const chin=bell(u/26)*bell((v-6)/22)*smooth(w,-75,-45);
    dy-=2.2*chin; dz+=1.0*chin;
    if(dx||dy||dz){P[i]+=dx*k;P[i+1]+=dy*k;P[i+2]+=dz*k;}
  }
}
