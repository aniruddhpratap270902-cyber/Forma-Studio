import {MathUtils} from 'three';

// The Everyday mesh contains both the jeans and the shirt. Follow the
// connected top panel across UV seams so only the hem overlaps the belt.
function topPanel(geometry){
  const {position}=geometry.attributes;
  const parent=Uint32Array.from({length:position.count},(_,i)=>i);
  function root(i){
    while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i];}
    return i;
  }
  const faces=geometry.index.array,seams=geometry.userData.normalSeams??[];
  for(let i=0;i<faces.length;i+=3){
    parent[root(faces[i])]=root(faces[i+1]);
    parent[root(faces[i+2])]=root(faces[i+1]);
  }
  for(let i=0;i<seams.length;i+=2)parent[root(seams[i])]=root(seams[i+1]);
  let highest=0;
  for(let i=1;i<position.count;i++)if(position.getY(i)>position.getY(highest))highest=i;
  return Uint8Array.from(parent,(_,i)=>Number(root(i)===root(highest)));
}

// A continuous piece of cloth spans the sternum and falls toward the waist.
// Sample torso support in vertical planes and let the pattern slide around
// those sections instead of sticking every vertex to its skin landmark.
export function fitStretchTop(avatar,mesh,fullness){
  if(mesh.name!=='clothes-female_casualsuit01')return;
  const {pattern}=mesh.geometry.userData;
  const {position:p}=mesh.geometry.attributes;
  const height=avatar.metrics().height;
  const panel=mesh.geometry.userData.topPanel??=topPanel(mesh.geometry);
  if(!pattern)return;
  const {position:body,skinIndex}=avatar.bodySurface.mesh.geometry.attributes;
  const step=.005, low=.49*height, rows=Math.ceil(.36*height/step);
  const angles=Array.from({length:41},(_,i)=>{
    const theta=Math.PI*i/40;
    return {x:Math.cos(theta),z:Math.sin(theta),support:new Float32Array(rows)};
  });
  const trunk=avatar.bones.map(b=>!(/Arm|Hand|Shoulder/.test(b.name)));
  for(let i=0;i<body.count;i++){
    const row=Math.round((body.getY(i)-low)/step);
    if(row<0||row>=rows||!trunk[skinIndex.getX(i)])continue;
    for(const a of angles)a.support[row]=Math.max(a.support[row],body.getX(i)*a.x+body.getZ(i)*a.z);
  }
  const ease=MathUtils.smoothstep(fullness,0,.065);
  for(const {z,support:s} of angles){
    // Below the point of support, the loaded front panel hangs towards the
    // waist. Above it, fabric returns sooner to the upper chest and neckline.
    const front=z*z*ease;
    const fall=step*MathUtils.lerp(1.03,.77,front);
    const rise=step*MathUtils.lerp(1.08,1.30,front);
    for(let r=rows-2;r>=0;r--)s[r]=Math.max(s[r],s[r+1]-fall);
    for(let r=1;r<rows;r++)s[r]=Math.max(s[r],s[r-1]-rise);
    const envelope=s.slice();
    for(let pass=0;pass<24;pass++){
      const prev=s.slice();
      for(let r=1;r<rows-1;r++)s[r]=Math.max(envelope[r],(prev[r-1]+2*prev[r]+prev[r+1])/4);
    }
  }
  for(let i=0;i<p.count;i++){
    if(!panel[i])continue;
    const x=pattern[3*i],y=pattern[3*i+1],z=pattern[3*i+2];
    const blend=ease*MathUtils.smoothstep(z,0,.07)*(1-MathUtils.smoothstep(Math.abs(x)/height,.092,.119))*
      MathUtils.smoothstep(y/height,.515,.603)*(1-MathUtils.smoothstep(y/height,.744,.812));
    if(!blend)continue;
    const t=Math.atan2(x,z);
    const theta=t-.64*fullness*Math.sin(2*t);
    const dx=Math.sin(theta),dz=Math.cos(theta);
    const level=y-.07*fullness*MathUtils.smoothstep(y/height,.56,.675);
    const f=(level-low)/step,r=Math.floor(f);
    let radius=Infinity;
    for(const a of angles){
      const dot=dx*a.x+dz*a.z;
      if(dot>.01)radius=Math.min(radius,(MathUtils.lerp(a.support[r],a.support[r+1],f-r)+.018)/dot);
    }
    const bridge=.14*fullness*Math.exp(-((radius*dx/.065)**2));
    p.setXYZ(i,MathUtils.lerp(p.getX(i),radius*dx,blend),MathUtils.lerp(p.getY(i),level,blend),
      MathUtils.lerp(p.getZ(i),radius*dz-bridge,blend));
  }
}
