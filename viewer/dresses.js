import * as T from 'three';

export const dresses = {
  sundress: {name:'Marigold sundress', color:'#cd863b', hem:.37, flare:.055, pleat:.005},
  cocktail: {name:'Garnet cocktail dress', color:'#802d49', hem:.44, flare:.015, pleat:0},
  gown: {name:'Midnight gown', color:'#32496c', hem:.12, flare:.11, pleat:.009}
};

// Fit a continuous strapless pattern around horizontal sections of the shaped
// body. Sample support planes so the bodice spans the space between the breasts.
const bodiceRows=28;
export function makeDress(avatar, style){
  const {mesh:body,indices}=avatar.bodySurface;
  const {position:p,skinIndex:joints,skinWeight:weights}=body.geometry.attributes;
  // Keep the same fine sampling over the bust regardless of skirt length.
  const height=avatar.metrics().height, sides=64, lowerRows=24, rows=lowerRows+bodiceRows;
  const positions=[],uv=[],faces=[],skinIndex=[],skinWeight=[];
  const usable=Array.from({length:p.count},(_,i)=>!(/Arm|Hand|Shoulder/.test(avatar.bones[joints.getX(i)].name)));
  const triangles=[];
  for(let i=0;i<indices.length;i+=3){
    const tri=[indices[i],indices[i+1],indices[i+2]];
    if(tri.every(v=>usable[v]))triangles.push(tri);
  }
  const angles=Array.from({length:sides},(_,i)=>2*Math.PI*i/sides);
  const cosine=angles.map(Math.cos),sine=angles.map(Math.sin);
  for(let row=0;row<=rows;row++){
    const level=row<lowerRows ? T.MathUtils.lerp(style.hem,.62,row/lowerRows)
      : T.MathUtils.lerp(.62,.765,(row-lowerRows)/(rows-lowerRows));
    const v=(level-style.hem)/(.765-style.hem),y=height*level;
    const hip=height*.535, sampleY=Math.max(hip,y),section=[];
    for(const tri of triangles){
      for(let k=0;k<3;k++){
        const a=tri[k],b=tri[(k+1)%3],ay=p.getY(a),by=p.getY(b);
        if((ay>sampleY)===(by>sampleY))continue;
        const t=(sampleY-ay)/(by-ay);
        section.push([T.MathUtils.lerp(p.getX(a),p.getX(b),t),T.MathUtils.lerp(p.getZ(a),p.getZ(b),t),t<.5?a:b]);
      }
    }
    const cz=(Math.max(...section.map(q=>q[1]))+Math.min(...section.map(q=>q[1])))/2;
    const support=angles.map((_,k)=>Math.max(...section.map(([x,z])=>x*cosine[k]+(z-cz)*sine[k])));
    const skirt=Math.max(0,(hip-y)/(hip-height*style.hem));
    for(let col=0;col<=sides;col++){
      const k=col%sides,theta=angles[k];
      let radius=Infinity;
      for(let a=0;a<sides;a++){
        const dot=cosine[a]*cosine[k]+sine[a]*sine[k];
        if(dot>.001)radius=Math.min(radius,support[a]/dot);
      }
      radius+=.012+skirt*(style.flare+style.pleat*Math.cos(12*theta));
      const x=radius*cosine[k],z=cz+radius*sine[k];
      positions.push(x,y-.012*Math.pow(v,12)*Math.max(0,Math.sin(theta))**6,z);
      uv.push(col/sides,v);
      let nearest=0,best=Infinity;
      for(const [sx,sz,id] of section){
        const d=(sx-x)**2+(sz-z)**2;
        if(d<best){best=d;nearest=id;}
      }
      for(let c=0;c<4;c++){
        skinIndex.push(joints.getComponent(nearest,c));skinWeight.push(weights.getComponent(nearest,c));
      }
      if(row && col){
        const d=row*(sides+1)+col,a=d-sides-2;
        faces.push(a,d-1,d,a,d,a+1);
      }
    }
  }
  // Tension bridges the fold below the bust. Bound the forward slope,
  // then round the transition without drawing fabric into the body.
  const stride=3*(sides+1);
  for(let pass=0;pass<8;pass++){
    for(let row=rows-1;row>0;row--){
      for(let col=1;col<sides/2;col++){
        const i=row*stride+3*col+2;
        const rise=positions[i+stride-1]-positions[i-1];
        const above=positions[i+stride],below=positions[i-stride];
        positions[i]=Math.max(positions[i],above-.85*rise,
          .5*positions[i]+.25*(above+below));
      }
    }
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(skinIndex,4));
  geometry.setAttribute('skinWeight',new T.Float32BufferAttribute(skinWeight,4));
  geometry.setIndex(faces);
  geometry.userData.normalSeams=Uint32Array.from({length:2*(rows+1)},
    (_,i)=>Math.floor(i/2)*(sides+1)+(i%2===0?sides:0));
  const mesh=new T.SkinnedMesh(geometry,new T.MeshStandardMaterial({color:style.color,roughness:.76,side:T.DoubleSide}));
  mesh.name='clothes-dress';mesh.frustumCulled=false;mesh.castShadow=mesh.receiveShadow=true;
  mesh.bind(body.skeleton,body.bindMatrix);
  avatar.updateGarmentNormals(mesh);
  return mesh;
}

// Contact correction moves individual vertices. Redistribute the slack over
// adjacent rings, keeping the fitted surface clear and the UV seam closed.
export function smoothBodice(mesh,field){
  const {position}=mesh.geometry.attributes, points=position.array;
  const rings=mesh.geometry.userData.normalSeams.length/2;
  const stride=position.count/rings, sides=stride-1;
  const prev=points.slice(),gradient=new Float32Array(3);
  for(let pass=0;pass<12;pass++){
    prev.set(points);
    for(let row=rings-bodiceRows;row<rings;row++){
      for(let col=0;col<sides;col++){
        const i=3*(row*stride+col),l=col?i-3:i+3*(sides-1),r=col===sides-1?i-3*(sides-1):i+3;
        for(let k=i;k<i+3;k++){
          const along=(prev[l+k-i]+prev[r+k-i])*.5;
          const across=row===rings-1?prev[k]:(prev[k-3*stride]+prev[k+3*stride])*.5;
          points[k]=.2*prev[k]+.4*(along+across);
        }
        const distance=field.sample(points[i],points[i+1],points[i+2],gradient);
        if(distance<.016){
          const norm=Math.hypot(...gradient);
          if(norm<.01)points.set(prev.subarray(i,i+3),i);
          else for(let k=0;k<3;k++)points[i+k]+=(.016-distance)*gradient[k]/norm;
        }
      }
      const start=3*row*stride;
      points.copyWithin(start+3*sides,start,start+3);
    }
  }
}
