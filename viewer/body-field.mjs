/* Signed distance to the posed body. Rasterize depth crossings, then apply
 * two separable squared-distance transforms. Sampling cost is independent of
 * body triangle count. Coordinates use the avatar's metre scale. */
export class BodyField {
  constructor(vertices, indices, pitch = .012) {
    this.pitch = pitch;
    const lo = [Infinity,Infinity,Infinity], hi = lo.map(() => -Infinity);
    for (let i=0; i<vertices.length; i++) {
      const k=i%3;
      lo[k]=Math.min(lo[k],vertices[i]); hi[k]=Math.max(hi[k],vertices[i]);
    }
    this.origin=lo.map(v=>v-3*pitch);
    const [nx,ny,nz]=this.size=hi.map((v,k)=>Math.ceil((v-lo[k])/pitch)+7);
    const grid=vertices.map((v,i)=>(v-this.origin[i%3])/pitch);
    const columns=new Map();
    for(let i=0;i<indices.length;i+=3){
      const a=3*indices[i], b=3*indices[i+1], c=3*indices[i+2];
      const x=grid[a], y=grid[a+1], bx=grid[b]-x, by=grid[b+1]-y, cx=grid[c]-x, cy=grid[c+1]-y;
      const det=bx*cy-by*cx;
      if(Math.abs(det)<1e-7) continue;
      for(let iy=Math.ceil(Math.min(y,y+by,y+cy));iy<=Math.max(y,y+by,y+cy);iy++){
        for(let ix=Math.ceil(Math.min(x,x+bx,x+cx));ix<=Math.max(x,x+bx,x+cx);ix++){
          const u=((ix-x)*cy-(iy-y)*cx)/det, v=(bx*(iy-y)-by*(ix-x))/det;
          if(u<0 || v<0 || u+v>1) continue;
          const key=iy*nx+ix;
          if(!columns.has(key)) columns.set(key,[]);
          columns.get(key).push(grid[a+2]+u*(grid[b+2]-grid[a+2])+v*(grid[c+2]-grid[a+2]));
        }
      }
    }
    const field=this.values=new Float32Array(nx*ny*nz).fill(1e7);
    const inside=new Uint8Array(field.length);
    for(const [key,hits] of columns){
      hits.sort((a,b)=>a-b);
      const layers=hits.filter((v,i)=>!i || v-hits[i-1]>1e-4);
      let next=0;
      for(let z=0;z<nz;z++){
        while(next<layers.length && layers[next]<z) next++;
        const d=Math.min(z-(layers[next-1]??-1e4),(layers[next]??1e4)-z);
        const i=key+z*nx*ny;
        field[i]=d*d; inside[i]=next%2;
      }
    }
    const length=Math.max(nx,ny), sites=new Int32Array(length), cuts=new Float64Array(length+1), src=new Float32Array(length);
    function transform(start,stride,n){
      let k=0;
      cuts[0]=-Infinity; cuts[1]=Infinity; sites[0]=0;
      for(let q=0;q<n;q++) src[q]=field[start+q*stride];
      for(let q=1;q<n;q++){
        let s;
        do {
          const p=sites[k];
          s=(src[q]+q*q-src[p]-p*p)/(2*(q-p));
          if(s>cuts[k]) break;
          k--;
        } while(k>=0);
        sites[++k]=q; cuts[k]=s; cuts[k+1]=Infinity;
      }
      k=0;
      for(let q=0;q<n;q++){
        while(cuts[k+1]<q) k++;
        field[start+q*stride]=(q-sites[k])**2+src[sites[k]];
      }
    }
    for(let z=0;z<nz;z++){
      for(let y=0;y<ny;y++) transform((z*ny+y)*nx,1,nx);
      for(let x=0;x<nx;x++) transform(z*nx*ny+x,nx,ny);
    }
    for(let i=0;i<field.length;i++) field[i]=Math.sqrt(field[i])*pitch*(inside[i]?-1:1);
  }
  // Trilinear distance and its analytic gradient.
  sample(px,py,pz,n){
    const [nx,ny,nz]=this.size, o=this.origin,h=this.pitch;
    const x=(px-o[0])/h,y=(py-o[1])/h,z=(pz-o[2])/h;
    if(x<0||y<0||z<0||x>=nx-1||y>=ny-1||z>=nz-1) return 1;
    const ix=Math.floor(x),iy=Math.floor(y),iz=Math.floor(z);
    const u=x-ix,v=y-iy,w=z-iz,j=nx*ny,i=ix+nx*iy+j*iz,f=this.values;
    const a=f[i],b=f[i+1],c=f[i+nx],d=f[i+nx+1],e=f[i+j],g=f[i+j+1],k=f[i+j+nx],l=f[i+j+nx+1];
    const ab=a+(b-a)*u,cd=c+(d-c)*u,eg=e+(g-e)*u,kl=k+(l-k)*u;
    const front=ab+(cd-ab)*v, back=eg+(kl-eg)*v;
    n[0]=((1-w)*((1-v)*(b-a)+v*(d-c))+w*((1-v)*(g-e)+v*(l-k)))/h;
    n[1]=((1-w)*(cd-ab)+w*(kl-eg))/h; n[2]=(back-front)/h;
    return front+(back-front)*w;
  }
}
