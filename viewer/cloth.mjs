export const defaults = {denier:60, elasticity:.42, resistance:.72, stiffness:.36, damping:.32,
  friction:.55, density:180, wind:.8, direction:35, gravity:9.81};
export const timestep=1/60;

export class Cloth {
  constructor(vertices, indices, field) {
    this.field=field;
    const unique=new Map(), points=[], source=[];
    for(let i=0;i<vertices.length;i+=3){
      const key=[0,1,2].map(k=>Math.round(vertices[i+k]*1e5)).join('/');
      if(!unique.has(key)){unique.set(key,points.length/3);points.push(vertices[i],vertices[i+1],vertices[i+2]);}
      source.push(unique.get(key));
    }
    this.initial=Float32Array.from(points);
    this.pattern=Uint32Array.from(indices,i=>source[i]);
    this.settings={...defaults};
    this.handles=new Map(); this.history=[]; this.gradient=new Float32Array(3);
    this.reset();
  }
  reset(){
    this.handles.clear(); this.history.length=0;
    this.rest=this.initial.slice(); this.pos=this.rest.slice(); this.prev=this.rest.slice();
    this.origin=Uint32Array.from({length:this.rest.length/3},(_,i)=>i);
    this.faces=this.pattern.slice(); this.time=0; this.damage=0; this.cooldown=0;
    this.rebuild();
    // Support the top band of each connected garment (waist, straps or collar).
    const n=this.pos.length/3, parent=Int32Array.from({length:n},(_,i)=>i);
    const root=i=>{while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i];}return i;};
    for(let i=0;i<this.structural;i++){parent[root(this.a[i])]=root(this.b[i]);}
    const tops=new Float32Array(n).fill(-Infinity);
    for(let i=0;i<n;i++){const r=root(i);tops[r]=Math.max(tops[r],this.rest[3*i+1]);}
    this.panel=parent.map((_,i)=>root(i));
    this.free=Float32Array.from(parent,(_,i)=>this.rest[3*i+1]>tops[root(i)]-.022?0:1);
    this.updateSupport();
    this.tension=0;
  }
  rebuild(){
    const edges=new Map(), boundaries=new Set(), a=[],b=[],length=[], bends=[];
    const add=(x,y)=>{
      a.push(x);b.push(y);
      length.push(Math.max(.0001,Math.hypot(...[0,1,2].map(k=>this.rest[3*x+k]-this.rest[3*y+k]))));
    };
    for(let i=0;i<this.faces.length;i+=3){
      for(let t=0;t<3;t++){
        const x=this.faces[i+t], y=this.faces[i+(t+1)%3], other=this.faces[i+(t+2)%3];
        if(x===y) continue;
        const key=Math.min(x,y)*this.rest.length+Math.max(x,y);
        if(edges.has(key)){
          boundaries.delete(key);
          const opposite=edges.get(key);
          if(opposite!==other) bends.push(opposite,other);
        }else{edges.set(key,other);boundaries.add(key);add(x,y);}
      }
    }
    this.structural=a.length;
    this.lips=[];
    if(!this.damage)this.originalBoundary=boundaries;
    else for(let i=0;i<this.structural;i++){
      const x=a[i],y=b[i],ox=this.origin[x],oy=this.origin[y];
      if(boundaries.has(Math.min(x,y)*this.rest.length+Math.max(x,y)) &&
        !this.originalBoundary.has(Math.min(ox,oy)*this.initial.length+Math.max(ox,oy)))this.lips.push(x,y);
    }
    for(let i=0;i<bends.length;i+=2) add(bends[i],bends[i+1]);
    this.a=Uint32Array.from(a); this.b=Uint32Array.from(b); this.length=Float32Array.from(length);
    this.heat=new Float32Array(this.rest.length/3);
    this.clearance=this.heat.map((_,i)=>Math.min(0,this.field.sample(this.rest[3*i],this.rest[3*i+1],this.rest[3*i+2],this.gradient)-.002));
    this.contact=new Float32Array(this.heat.length);
    this.revision=(this.revision||0)+1;
  }
  updateSupport(){
    // Once a panel is torn, only its pins, surviving seams and contact
    // support it. A dangling flap can swing and a severed piece can fall.
    const torn=new Set();
    for(let i=this.initial.length/3;i<this.origin.length;i++)
      torn.add(this.panel[this.origin[i]]);
    this.support=Float32Array.from(this.origin,id=>torn.has(this.panel[id])?0:1);
  }
  snapshot(){
    return {pos:this.pos.slice(),prev:this.prev.slice(),rest:this.rest.slice(),free:this.free.slice(),
      faces:this.faces.slice(),origin:this.origin.slice(),damage:this.damage};
  }
  undo(){
    if(!this.history.length) return false;
    this.handles.clear(); Object.assign(this,this.history.pop()); this.rebuild();this.updateSupport();this.cooldown=.35;this.tension=0;
    return true;
  }
  // Split the incident triangle fan across a plane through the strained node.
  // Both lips keep their UVs and faces, but own separate particles and springs.
  split(id,edge){
    const p=3*id,j=3*edge,r=this.rest, offsets=[];
    const dx=r[j]-r[p],dy=r[j+1]-r[p+1],dz=r[j+2]-r[p+2];
    let total=0;
    for(let i=0;i<this.faces.length;i+=3){
      for(let k=0;k<3;k++){
        if(this.faces[i+k]!==id) continue;
        total++;
        const a=3*this.faces[i+(k+1)%3],b=3*this.faces[i+(k+2)%3];
        if((r[a]+r[b]-2*r[p])*dx+(r[a+1]+r[b+1]-2*r[p+1])*dy+(r[a+2]+r[b+2]-2*r[p+2])*dz>0) offsets.push(i+k);
      }
    }
    if(!offsets.length||offsets.length===total) return false;
    this.history.push(this.snapshot()); if(this.history.length>8)this.history.shift();
    const copy=this.free.length;
    const lineage=new Uint32Array(copy+1);
    lineage.set(this.origin);lineage[copy]=this.origin[id];this.origin=lineage;
    for(const key of ['rest','pos','prev','free']){
      const old=this[key],stride=key==='free'?1:3,expanded=new Float32Array(old.length+stride);
      expanded.set(old);expanded.set(old.subarray(id*stride,(id+1)*stride),old.length);this[key]=expanded;
    }
    this.free[copy]=1;
    for(const offset of offsets)this.faces[offset]=copy;
    this.damage++;this.rebuild();this.updateSupport();return true;
  }
  step(){
    const s=this.settings,h=timestep,p=this.pos,last=this.prev,n=this.free.length;
    this.time+=h;this.cooldown-=h;
    const drag=Math.exp(-h*(.7+8*s.damping)),angle=s.direction*Math.PI/180;
    const air=s.wind*s.wind*90/s.density,wx=Math.cos(angle)*air,wz=Math.sin(angle)*air;
    const thickness=.0008+s.denier*.000025;
    for(let i=0;i<n;i++){
      if(!this.free[i]){
        for(let k=3*i;k<3*i+3;k++){p[k]+=(this.rest[k]-p[k])*.28;last[k]=p[k];}
        continue;
      }
      const j=i*3, gust=.7+.3*Math.sin(this.time*2.3+5*p[j+1]+2*p[j]);
      for(let k=0;k<3;k++){
        const a=k===1?-s.gravity:k===0?wx*gust:wz*gust;
        const x=p[j+k];
        // Distributed support from the fitted garment (lining and seams).
        const support=this.support[i]*(this.rest[j+k]-x)*(100+220*s.resistance)*180/s.density;
        p[j+k]+=drag*(x-last[j+k])+(a+support)*h*h;last[j+k]=x;
      }
    }
    const stretch=.16+.81*s.resistance*(1-.65*s.elasticity);
    const bend=.002+.18*s.stiffness**2*(.6+s.denier/120);
    const limit=.36+.85*s.elasticity+.002*s.denier;
    this.heat.fill(0);let worst=0,broken=-1;
    for(let pass=0;pass<3;pass++){
      for(const g of this.handles.values()){
        const f=3*g.face,weights=g.weights;
        const a=3*this.faces[f],b=3*this.faces[f+1],c=3*this.faces[f+2];
        const [u,v,w]=weights,scale=.74/(u*u+v*v+w*w);
        for(let k=0;k<3;k++){
          const correction=(g.target[k]-u*p[a+k]-v*p[b+k]-w*p[c+k])*scale;
          p[a+k]+=u*correction;p[b+k]+=v*correction;p[c+k]+=w*correction;
        }
      }
      for(let i=0;i<this.a.length;i++){
        const a=this.a[i],b=this.b[i],x=3*a,y=3*b;
        const wa=this.free[a],wb=this.free[b],w=wa+wb;
        if(!w) continue;
        const dx=p[y]-p[x],dy=p[y+1]-p[x+1],dz=p[y+2]-p[x+2];
        const d=Math.sqrt(dx*dx+dy*dy+dz*dz);
        if(d<1e-7)continue;
        const structural=i<this.structural;
        if(structural && pass===0){
          const load=Math.max(0,(d-this.length[i])/(Math.max(.055,this.length[i])*limit));
          this.heat[a]=Math.max(this.heat[a],load);this.heat[b]=Math.max(this.heat[b],load);
          if(load>worst){worst=load;broken=i;}
        }
        const correction=(1-this.length[i]/d)*(structural?stretch:bend)/w;
        const ca=wa*correction,cb=wb*correction;
        p[x]+=dx*ca;p[x+1]+=dy*ca;p[x+2]+=dz*ca;
        p[y]-=dx*cb;p[y+1]-=dy*cb;p[y+2]-=dz*cb;
      }
      for(let i=0;i<n;i++){
        if(!this.free[i])continue;
        const j=i*3,g=this.gradient,d=this.field.sample(p[j],p[j+1],p[j+2],g);
        this.contact[i]=Math.max(0,1-Math.abs(d)/.045);
        const boundary=thickness+this.clearance[i];
        if(d<boundary){
          const norm=g[0]*g[0]+g[1]*g[1]+g[2]*g[2];
          const scale=Math.min(.012,(boundary-d)/Math.max(.25,norm));
          for(let k=0;k<3;k++){
            p[j+k]+=g[k]*scale;
            last[j+k]+=(p[j+k]-last[j+k])*s.friction*.24;
          }
        }
        if(p[j+1]<thickness){p[j+1]=thickness;last[j+1]=thickness;}
      }
    }
    this.tension=worst;
    if(worst>1 && this.cooldown<=0 && this.damage<128){
      const a=this.a[broken],b=this.b[broken];
      this.cooldown=.16;
      return (this.free[a] && this.split(a,b)) || (this.free[b] && this.split(b,a));
    }
    return false;
  }
}

