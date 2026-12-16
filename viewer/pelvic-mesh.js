import { BufferAttribute, MathUtils, Vector3, Vector4 } from 'three';
import { pelvicCoordinates } from './skin-detail';
import { fitPapillae, papillaLandmarks } from './papilla';

// Red-green triangle refinement. Neighbors that share a subdivided edge
// receive the matching midpoint, including at the UV islands.
function splitTriangle(a,b,c,ab,bc,ca) {
  const mask=(ab>=0?1:0)|(bc>=0?2:0)|(ca>=0?4:0);
  switch(mask){
    case 1:return [a,ab,c,ab,b,c];
    case 2:return [b,bc,a,bc,c,a];
    case 4:return [c,ca,b,ca,a,b];
    case 3:return [ab,b,bc,a,ab,c,ab,bc,c];
    case 6:return [bc,c,ca,b,bc,a,bc,ca,a];
    case 5:return [ca,a,ab,c,ca,b,ca,ab,b];
    case 7:return [a,ab,ca,ab,b,bc,ca,bc,c,ab,bc,ca];
    default:return [a,b,c];
  }
}

const edgeKey=(a,b)=>a<b ? a+'/'+b : b+'/'+a;

export function refinePelvicMesh(geometry, source, mapping, base, boneNames) {
  const originalCount=mapping.length, weld=Array.from(mapping);
  const sample=pelvicCoordinates(base,0), p=new Vector3(), q=new Vector3(), coords=new Vector4();
  const positions=weld.map(id=>new Vector3().fromArray(base,id*3));
  const chestCenters=[1817,8489].map(id=>new Vector3().fromArray(base,id*3));
  const papillaCenters=papillaLandmarks.map(id=>new Vector3().fromArray(base,id*3));
  const chestRadius=chestCenters[0].distanceTo(chestCenters[1])*.84;
  const midpoints=[], refined=new Set();
  const edges=new Map(), logicalEdges=new Map();
  let nextWeld=base.length/3;
  let triangles=Array.from({length:source.length/3},(_,i)=>({
    offset:3*i, indices:[source[3*i],source[3*i+1],source[3*i+2]]
  }));
  function midpoint(a,b) {
    const key=edgeKey(a,b);
    if(!edges.has(key)){
      const weldKey=edgeKey(weld[a],weld[b]);
      if(!logicalEdges.has(weldKey))logicalEdges.set(weldKey,nextWeld++);
      const index=weld.length;
      edges.set(key,index);weld.push(logicalEdges.get(weldKey));
      positions.push(positions[a].clone().lerp(positions[b],.5));
      midpoints.push([a,b]);
    }
    return edges.get(key);
  }
  // The main MakeHuman face island is rotated clockwise in UV space.
  // Refine once, including the chin and temples, without changing the base IDs.
  const chart=geometry.getAttribute('uv');
  function onFace(i){
    const u=chart.getX(i), v=chart.getY(i);
    return u>.723 && u<.992 && v>.388 && v<.646;
  }
  for(const [breadth,reach,bustRadius] of [[2.8,2.40,chestRadius],[1.62,1.50,.63*chestRadius],[.94,.98,.053],[0,0,.024],[0,0,.013]]){
    for(const {indices:[a,b,c]} of triangles){
      p.copy(positions[a]).add(positions[b]).add(positions[c]).multiplyScalar(1/3);
      sample(p.x,p.y,p.z,coords);
      const pelvic=breadth>0 && Math.abs(coords.x)<=breadth && (coords.y>-.26 && coords.y<1.23 || Math.abs(coords.z)<reach);
      // Refine the projected breast contour a second time near the apex.
      // The shared edge splits keep the surrounding skin continuous.
      const centers=bustRadius<=.053?papillaCenters:chestCenters;
      const chest=bustRadius>0 && centers.some(center=>center.distanceToSquared(p)<bustRadius**2);
      const facial=bustRadius===chestRadius && onFace(a) && onFace(b) && onFace(c);
      if(!pelvic && !chest && !facial)continue;
      midpoint(a,b);midpoint(b,c);midpoint(c,a);
    }
    triangles=triangles.flatMap(({offset,indices:[a,b,c]})=>{
      const split=(u,v)=>logicalEdges.has(edgeKey(weld[u],weld[v])) ? midpoint(u,v) : -1;
      const ab=split(a,b),bc=split(b,c),ca=split(c,a);
      if(ab<0&&bc<0&&ca<0)return [{offset,indices:[a,b,c]}];
      refined.add(offset);
      const faces=splitTriangle(a,b,c,ab,bc,ca);
      return Array.from({length:faces.length/3},(_,i)=>({offset,indices:faces.slice(3*i,3*i+3)}));
    });
  }
  const indices=Uint32Array.from(triangles.flatMap(t=>t.indices));
  const parents=Uint32Array.from(triangles,t=>t.offset);
  const modified=triangles.filter(t=>refined.has(t.offset)).flatMap(t=>t.indices);
  const affected=new Set(modified);
  for(const [name,attr] of Object.entries(geometry.attributes)){
    const array=new attr.array.constructor(weld.length*attr.itemSize);
    array.set(attr.array);
    geometry.setAttribute(name,new BufferAttribute(array,attr.itemSize,attr.normalized));
  }
  const {uv,skinIndex,skinWeight}=geometry.attributes;
  const canonical=new Map(), weights=[];
  for(let i=0;i<originalCount;i++){
    if(!canonical.has(weld[i])){
      const weightsAt=new Map();
      for(let k=0;k<4;k++)weightsAt.set(skinIndex.getComponent(i,k),
        (weightsAt.get(skinIndex.getComponent(i,k))??0)+skinWeight.getComponent(i,k));
      canonical.set(weld[i],weightsAt);
    }
    weights.push(canonical.get(weld[i]));
  }
  midpoints.forEach(([a,b],i)=>{
    const v=originalCount+i;
    uv.setXY(v,(uv.getX(a)+uv.getX(b))*.5,(uv.getY(a)+uv.getY(b))*.5);
    const weightsAt=new Map();
    for(const j of [a,b])for(const [bone,weight] of weights[j])weightsAt.set(bone,(weightsAt.get(bone)??0)+weight*.5);
    weights.push(weightsAt);
  });
  const hips=boneNames.findIndex(name=>name.endsWith(':Hips'));
  const left=boneNames.findIndex(name=>name.endsWith(':LeftUpLeg'));
  const right=boneNames.findIndex(name=>name.endsWith(':RightUpLeg'));
  const scale=Math.max(.75,(base[4370*3+2]-base[4374*3+2])/.068);
  const crotch=base[4374*3+1];
  const patchWeld=new Set([...affected].map(i=>weld[i]));
  for(let i=0;i<weld.length;i++){
    const point=positions[i], lateral=Math.abs(point.x)/scale, level=(point.y-crotch)/scale;
    // Spread the hip-to-thigh transition over the medial thigh. Starting a
    // strong leg weight at a single row causes a pinched fold on abduction.
    const transition=(1-MathUtils.smoothstep(lateral,.057,.133))*
      MathUtils.smoothstep(level,-.113,-.043)*(1-MathUtils.smoothstep(level,.050,.116));
    const refinedVertex=patchWeld.has(weld[i]);
    if(refinedVertex)affected.add(i);
    const inPatch=refinedVertex && point.y<chestCenters[0].y-chestRadius;
    if(!inPatch && transition<.001 && i<originalCount)continue;
    const weightsAt=new Map(weights[i]);
    sample(point.x,point.y,point.z,coords);
    const center=inPatch ? (1-MathUtils.smoothstep(Math.abs(coords.x),.19,1.53))*
      Math.max(1-MathUtils.smoothstep(Math.abs(coords.y-.53),.45,1.06),
        1-MathUtils.smoothstep(Math.abs(coords.z),.62,1.54)) : 0;
    const leg=(1-MathUtils.smoothstep(level-.60*lateral,-.077,.042))*
      MathUtils.smoothstep(lateral,.008,.073)*(1-.76*center);
    const alter=Math.max(.92*transition,.64*center);
    const thigh=point.x>=0?left:right;
    for(const [bone,weight] of weightsAt)weightsAt.set(bone,weight*(1-alter));
    if(alter>0){
      weightsAt.set(hips,(weightsAt.get(hips)??0)+alter*(1-leg));
      weightsAt.set(thigh,(weightsAt.get(thigh)??0)+alter*leg);
    }
    const chosen=[...weightsAt].sort((a,b)=>b[1]-a[1]||a[0]-b[0]).slice(0,4);
    const total=chosen.reduce((sum,[,weight])=>sum+weight,0);
    for(let k=0;k<4;k++){
      skinIndex.setComponent(i,k,chosen[k]?.[0]??0);
      skinWeight.setComponent(i,k,(chosen[k]?.[1]??0)/total);
    }
  }

  // Include the faces bordering the patch when recomputing shared normals.
  const normalFaces=triangles.filter(t=>t.indices.some(i=>affected.has(i))).flatMap(t=>t.indices);
  const normals=new Float32Array(nextWeld*3);
  const rest=new Float32Array(weld.length*3);
  const papillaGroups=papillaCenters.map(center=>[...affected].filter(i=>positions[i].distanceToSquared(center)<.087**2));
  const breastWelds=new Set([...affected].filter(i=>chestCenters.some(center=>
    positions[i].distanceToSquared(center)<.104**2)).map(i=>weld[i]));
  const chestNeighbors=new Map();
  const representatives=new Map();
  for(const i of affected)if(breastWelds.has(weld[i]))representatives.set(weld[i],i);
  for(let t=0;t<normalFaces.length;t+=3){
    for(let k=0;k<3;k++){
      const id=weld[normalFaces[t+k]];
      if(!breastWelds.has(id))continue;
      if(!chestNeighbors.has(id))chestNeighbors.set(id,new Map());
      const ring=chestNeighbors.get(id);
      for(const j of [normalFaces[t+(k+1)%3],normalFaces[t+(k+2)%3]])ring.set(weld[j],j);
    }
  }
  const correction=new Float32Array(nextWeld*3);
  const chestWeights=new Float32Array(nextWeld);
  for(const [id,i] of representatives){
    const distance=Math.min(...chestCenters.map(center=>center.distanceTo(positions[i])));
    chestWeights[id]=1-MathUtils.smoothstep(distance,.064,.103);
  }
  function fit(basePositions,gender,papilla){
    const {position,normal}=geometry.attributes;
    const mid=new Vector3(), delta=new Vector3(), direction=new Vector3();
    for(let i=0;i<originalCount;i++){
      const j=mapping[i]*3;
      rest[3*i]=basePositions[j];rest[3*i+1]=basePositions[j+1];rest[3*i+2]=basePositions[j+2];
    }
    midpoints.forEach(([a,b],i)=>{
      const v=originalCount+i;
      for(let k=0;k<3;k++)rest[3*v+k]=(rest[3*a+k]+rest[3*b+k])*.5;
      mid.fromBufferAttribute(position,a).lerp(q.fromBufferAttribute(position,b),.5);
      direction.set(0,0,0);
      for(const end of [a,b]){
        p.fromBufferAttribute(normal,end);
        delta.copy(mid).sub(q.fromBufferAttribute(position,end));
        direction.addScaledVector(p,-.35*delta.dot(p));
      }
      // Keep short lid and lip edges close to their expression surfaces.
      mid.add(direction.clampLength(0,onFace(v) ? .00065 : .0028));
      position.setXYZ(v,mid.x,mid.y,mid.z);
      direction.fromBufferAttribute(normal,a).lerp(q.fromBufferAttribute(normal,b),.5).normalize();
      normal.setXYZ(v,direction.x,direction.y,direction.z);
    });
    const coord=geometry.getAttribute('skinDetailCoord') ??
      new BufferAttribute(new Float32Array(weld.length*4),4);
    const detail=pelvicCoordinates(basePositions,gender);
    for(let i=0;i<weld.length;i++){
      detail(rest[3*i],rest[3*i+1],rest[3*i+2],coords);
      coord.setXYZW(i,coords.x,coords.y,coords.z,coords.w);
    }
    for(const i of affected){
      p.fromBufferAttribute(position,i);
      coords.fromBufferAttribute(coord,i);
      p.addScaledVector(q.fromBufferAttribute(normal,i),surfaceRelief(coords));
      position.setXYZ(i,p.x,p.y,p.z);
    }
    // Remove small facet ridges without moving the overall breast contour.
    // Use one correction per welded vertex, including at UV boundaries.
    for(let pass=0;pass<2;pass++){
      for(const [id,ring] of chestNeighbors){
        const i=representatives.get(id);
        p.fromBufferAttribute(position,i);
        direction.set(0,0,0);
        let weight=0;
        for(const j of ring.values()){
          q.fromBufferAttribute(position,j).sub(p);
          const w=1/Math.max(.0007,q.length());
          direction.addScaledVector(q,w);
          weight+=w;
        }
        q.fromBufferAttribute(normal,i);
        q.multiplyScalar(direction.dot(q)*.52*chestWeights[id]/weight).clampLength(0,.00065).toArray(correction,id*3);
      }
      for(const i of affected)if(breastWelds.has(weld[i])){
        p.fromBufferAttribute(position,i).add(q.fromArray(correction,3*weld[i]));
        position.setXYZ(i,p.x,p.y,p.z);
      }
    }
    fitPapillae(geometry,papillaGroups,rest,basePositions,gender,papilla);
    geometry.setAttribute('skinDetailCoord',coord);
    coord.needsUpdate=true;
    normals.fill(0);
    const origin=new Vector3(), cross=new Vector3();
    for(let t=0;t<normalFaces.length;t+=3){
      const a=normalFaces[t],b=normalFaces[t+1],c=normalFaces[t+2];
      origin.fromBufferAttribute(position,a);
      cross.fromBufferAttribute(position,b).sub(origin).cross(q.fromBufferAttribute(position,c).sub(origin));
      for(const i of [a,b,c]){
        const j=weld[i]*3;
        normals[j]+=cross.x;normals[j+1]+=cross.y;normals[j+2]+=cross.z;
      }
    }
    for(const i of affected){
      p.fromArray(normals,weld[i]*3).normalize();
      normal.setXYZ(i,p.x,p.y,p.z);
    }
    // Preserve the small profile while filtering tessellation artifacts in
    // the surrounding skin. Every copy of a welded vertex gets the same normal.
    const detailCoord=geometry.getAttribute('papillaCoord');
    for(let pass=0;pass<2;pass++){
      for(const [id,ring] of chestNeighbors){
        const i=representatives.get(id);
        p.fromBufferAttribute(normal,i);
        const r=Math.hypot(detailCoord.getX(i),detailCoord.getY(i));
        const protect=detailCoord.getZ(i)>0?MathUtils.smoothstep(r,.007,.015):1;
        direction.set(0,0,0);
        for(const j of ring.values())direction.add(q.fromBufferAttribute(normal,j));
        p.lerp(direction.normalize(),.36*protect*chestWeights[id]).normalize().toArray(correction,id*3);
      }
      for(const i of affected)if(breastWelds.has(weld[i])){
        p.fromArray(correction,3*weld[i]);
        normal.setXYZ(i,p.x,p.y,p.z);
      }
    }
    position.needsUpdate=normal.needsUpdate=true;
  }
  function interpolateMorph(array){
    // Ordered by construction so later splits can reuse their parents.
    midpoints.forEach(([a,b],i)=>{
      for(let k=0;k<3;k++) array[3*(originalCount+i)+k]=.5*(array[3*a+k]+array[3*b+k]);
    });
  }
  return {indices,parents,fit,interpolateMorph};
}

const bell=(x,y)=>Math.exp(-(x*x+y*y));

// A closed exterior surface. Ridges, recesses and the lip of each recess are
// in the mesh; the material supplies only the finest shading and pigmentation.
function surfaceRelief({x,y,z}){
  const side=Math.abs(x+.028*Math.sin(y*8));
  const arch=Math.sin(Math.PI*MathUtils.clamp(y,0,1));
  const outer=bell((side-.53*arch)/.245,(y-.47)/.40);
  const inner=bell((side-.25*arch)/.094,(y-.49)/.31);
  const hood=bell(x/.185,(y-.13)/.090);
  const vestibule=bell(x/.275,(y-.50)/.30);
  const entry=bell(x/.145,(y-.74)/.117);
  const frontFalloff=(1-MathUtils.smoothstep(Math.abs(x),.91,1.64))*
    MathUtils.smoothstep(y,-.32,-.07)*(1-MathUtils.smoothstep(y,.98,1.29));
  const r=Math.hypot(x,z*1.18), angle=Math.atan2(z,x);
  const rim=bell((r-.315)/.144,0);
  const aperture=bell(x/.142,z/.218);
  const rearFalloff=1-MathUtils.smoothstep(r,.68,1.25);
  return frontFalloff*(.0051*outer+.0035*inner+.0023*hood-.0019*vestibule-.0043*entry)+
    rearFalloff*(.00175*rim*(.83+.17*Math.cos(6*angle+.6*Math.sin(angle)))-.0035*aperture);
}
