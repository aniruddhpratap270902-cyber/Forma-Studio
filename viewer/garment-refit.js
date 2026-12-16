import {Vector3,Triangle,SkinnedMesh} from 'three';

// Retain an edited garment's topology when clipping the new blouse produces
// different vertices. Its UV atlas identifies the same material locations.
export function refitEditedGarment(target,template){
  const source=target.geometry;
  const index=source.index.array,uv=source.attributes.uv;
  const bins=new Map(),resolution=40,key=(x,y)=>x+','+y;
  for(let t=0;t<index.length;t+=3){
    const ids=[index[t],index[t+1],index[t+2]];
    const xs=ids.map(i=>uv.getX(i)*resolution),ys=ids.map(i=>uv.getY(i)*resolution);
    for(let x=Math.floor(Math.min(...xs));x<=Math.floor(Math.max(...xs));x++){
      for(let y=Math.floor(Math.min(...ys));y<=Math.floor(Math.max(...ys));y++){
        const k=key(x,y);
        if(!bins.has(k))bins.set(k,[]);
        bins.get(k).push(t);
      }
    }
  }
  const geometry=template.clone(),attrs=geometry.attributes;
  const triangle=new Triangle(),point=new Vector3(),closest=new Vector3(),weights=new Vector3();
  const output=new Vector3();
  for(let i=0;i<attrs.position.count;i++){
    point.set(attrs.uv.getX(i),attrs.uv.getY(i),0);
    const x=Math.floor(point.x*resolution),y=Math.floor(point.y*resolution);
    let candidates=[];
    for(let radius=0;radius<=3 && !candidates.length;radius++){
      for(let a=x-radius;a<=x+radius;a++)for(let b=y-radius;b<=y+radius;b++)
        candidates.push(...(bins.get(key(a,b))??[]));
    }
    if(!candidates.length)throw new Error('Edited garment has incompatible fabric coordinates');
    let distance=Infinity,best,blend;
    for(const t of candidates){
      const ids=[index[t],index[t+1],index[t+2]];
      [triangle.a,triangle.b,triangle.c].forEach((v,j)=>v.set(uv.getX(ids[j]),uv.getY(ids[j]),0));
      if(triangle.getArea()<1e-12)continue;
      triangle.closestPointToPoint(point,closest);
      const error=closest.distanceToSquared(point);
      if(error>=distance)continue;
      triangle.getBarycoord(closest,weights);
      distance=error;best=ids;blend=weights.toArray();
      if(error<1e-14)break;
    }
    if(!best)throw new Error('Edited garment has degenerate fabric coordinates');
    output.set(0,0,0);
    const influences=new Map();
    best.forEach((vertex,j)=>{
      output.addScaledVector(closest.fromBufferAttribute(source.attributes.position,vertex),blend[j]);
      for(let k=0;k<4;k++){
        const bone=source.attributes.skinIndex.getComponent(vertex,k);
        influences.set(bone,(influences.get(bone)??0)+blend[j]*source.attributes.skinWeight.getComponent(vertex,k));
      }
    });
    attrs.position.setXYZ(i,output.x,output.y,output.z);
    const sorted=[...influences].sort((a,b)=>b[1]-a[1]).slice(0,4);
    const total=sorted.reduce((sum,[,weight])=>sum+weight,0);
    for(let k=0;k<4;k++){
      attrs.skinIndex.setComponent(i,k,sorted[k]?.[0]??0);
      attrs.skinWeight.setComponent(i,k,(sorted[k]?.[1]??0)/total);
    }
  }
  geometry.computeVertexNormals();
  const mesh=new SkinnedMesh(geometry,target.material);
  mesh.name=target.name;
  mesh.bind(target.skeleton,target.bindMatrix);
  mesh.matrixWorld.copy(target.matrixWorld);
  return mesh;
}

export function sameTopology(a,b){
  return a.attributes.position.count===b.attributes.position.count &&
    a.index.count===b.index.count && a.index.array.every((v,i)=>v===b.index.array[i]);
}
