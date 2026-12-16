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
    this.sourceVertex=new Uint32Array(points.length/3);
    source.forEach((particle,vertex)=>{this.sourceVertex[particle]=vertex;});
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
    this.initialFree=this.free.slice();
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
    this.neighbors=Array.from({length:this.origin.length},()=>[]);
    for(let i=0;i<this.structural;i++){
      this.neighbors[a[i]].push(b[i]);this.neighbors[b[i]].push(a[i]);
    }
    this.corners=Array.from({length:this.origin.length},()=>[]);
    this.faces.forEach((id,corner)=>this.corners[id].push(corner));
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
    // Close-fitting regions slide less on the body than loose hems.
    this.fitted=this.heat.map((_,i)=>{
      const j=i*3,d=this.field.sample(this.rest[j],this.rest[j+1],this.rest[j+2],this.gradient);
      return Math.max(0,Math.min(1,1-d/.035));
    });
    this.contact=new Float32Array(this.heat.length);
    this.revision=(this.revision||0)+1;
  }
  updateSupport(){
    // Pose changes carry attached islands only. Released cloth stays in world space.
    this.attached=new Uint8Array(this.origin.length);
    const pending=[];
    for(let i=0;i<this.free.length;i++)if(!this.free[i]){this.attached[i]=1;pending.push(i);}
    while(pending.length){
      for(const next of this.neighbors[pending.pop()]){
        if(!this.attached[next]){this.attached[next]=1;pending.push(next);}
      }
    }
    // A slit releases tension locally. Measure along surviving edges so
    // folds and separate layers cannot transfer support across the gap.
    const reach=.095, distance=new Float32Array(this.origin.length).fill(reach);
    const release=i=>{if(distance[i]>0){distance[i]=0;pending.push(i);}};
    for(const i of this.lips)release(i);
    for(let i=0;i<this.initialFree.length;i++)if(!this.initialFree[i] && this.free[i])release(i);
    const r=this.rest;
    for(let q=0;q<pending.length;q++){
      const i=pending[q],j=3*i;
      for(const v of this.neighbors[i]){
        const k=3*v;
        const d=distance[i]+Math.hypot(r[j]-r[k],r[j+1]-r[k+1],r[j+2]-r[k+2]);
        if(d<distance[v]-1e-6){distance[v]=d;pending.push(v);}
      }
    }
    this.support=distance.map((d,i)=>{
      const t=Math.min(1,d/reach);
      return this.attached[i]*t*t*(3-2*t);
    });
    // Coarse triangles can cross a curved surface even with both endpoints
    // clear. Only the loosened band needs extra contact samples.
    this.contactEdges=[];
    if(this.damage)for(let i=0;i<this.structural;i++){
      const a=this.a[i],b=this.b[i];
      if(!this.attached[a] || (distance[a]>=reach && distance[b]>=reach))continue;
      const x=3*a,y=3*b;
      const clearance=this.field.sample((r[x]+r[y])*.5,(r[x+1]+r[y+1])*.5,(r[x+2]+r[y+2])*.5,this.gradient);
      // Do not pry apart a folded or layered panel on a saved refit.
      if(clearance>0)this.contactEdges.push({i,clearance:Math.min(.008,clearance)});
    }
  }
  remember(){
    this.history.push(this.snapshot());
    if(this.history.length>8)this.history.shift();
  }
  releaseAttachment(handle,limit){
    const {face,weights,target,start}=handle;
    if(!start || Math.hypot(...target.map((v,k)=>v-start[k]))<.12*limit)return false;
    // Walk only the grabbed side of the current mesh. A nearby loose flap
    // cannot undo a pin across an open tear or on a separate garment.
    const id=this.faces[3*face+weights.indexOf(Math.max(...weights))];
    const pending=[id],seen=new Set(pending),pins=[];
    const r=this.rest,j=3*id;
    while(pending.length){
      const current=pending.pop();
      if(!this.free[current])pins.push(current);
      for(const next of this.neighbors[current]){
        if(seen.has(next))continue;
        seen.add(next);
        const k=3*next;
        if(Math.hypot(r[k]-r[j],r[k+1]-r[j+1],r[k+2]-r[j+2])<=.12)pending.push(next);
      }
    }
    if(!pins.length)return false;
    this.remember();
    for(const pin of pins)this.free[pin]=1;
    this.damage++;
    this.updateSupport();
    return true;
  }
  snapshot(){
    return {pos:this.pos.slice(),prev:this.prev.slice(),rest:this.rest.slice(),free:this.free.slice(),
      faces:this.faces.slice(),origin:this.origin.slice(),attached:this.attached.slice(),damage:this.damage};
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
    const corners=this.corners[id];
    for(const corner of corners){
      const k=corner%3,i=corner-k;
      const a=3*this.faces[i+(k+1)%3],b=3*this.faces[i+(k+2)%3];
      if((r[a]+r[b]-2*r[p])*dx+(r[a+1]+r[b+1]-2*r[p+1])*dy+(r[a+2]+r[b+2]-2*r[p+2])*dz>0) offsets.push(corner);
    }
    if(!offsets.length||offsets.length===corners.length) return false;
    this.remember();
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
    const canTear=this.cooldown<=0, strained=[];
    this.heat.fill(0);let worst=0;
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
        // A held target applies external strain even when the elastic
        // projection subsequently pulls the fabric back toward its rest length.
        if(structural && pass===0 && this.handles.size){
          const load=Math.max(0,(d-this.length[i])/(Math.max(.055,this.length[i])*limit));
          worst=Math.max(worst,load);
          this.heat[a]=Math.max(this.heat[a],load);this.heat[b]=Math.max(this.heat[b],load);
          if(canTear && load>1)strained.push({edge:i,load});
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
        const margin=this.attached[i] ? Math.min(.012,.9*(this.field.pitch??0)) : 0;
        const boundary=thickness+Math.max(-.003,this.clearance[i])+margin*(1-this.support[i]);
        if(d<boundary){
          const norm=g[0]*g[0]+g[1]*g[1]+g[2]*g[2];
          const scale=Math.min(.012,(boundary-d)/Math.max(.25,norm));
          for(let k=0;k<3;k++){
            p[j+k]+=g[k]*scale;
            last[j+k]+=(p[j+k]-last[j+k])*s.friction*.24;
          }
        }
        if(this.support[i] && !this.handles.size){
          const fit=this.fitted[i]*.22*this.support[i];
          for(let k=j;k<j+3;k++)p[k]+=(this.rest[k]-p[k])*fit;
        }
        const seat=this.seat;
        if(seat && p[j]>seat.left && p[j]<seat.right && p[j+2]>seat.back && p[j+2]<seat.front &&
           p[j+1]<seat.y+thickness && last[j+1]>=seat.y-.012){
          p[j+1]=last[j+1]=seat.y+thickness;
        }
        if(p[j+1]<thickness){p[j+1]=thickness;last[j+1]=thickness;}
      }
      for(const {i,clearance} of this.contactEdges){
        const a=this.a[i],b=this.b[i],x=3*a,y=3*b,g=this.gradient;
        const count=this.free[a]+this.free[b];
        if(!count)continue;
        const d=this.field.sample((p[x]+p[y])*.5,(p[x+1]+p[y+1])*.5,(p[x+2]+p[y+2])*.5,g);
        const gap=thickness+clearance-d;
        if(gap<=0)continue;
        const scale=2*Math.min(.009,gap)/count/Math.max(.5,Math.hypot(g[0],g[1],g[2]));
        for(let k=0;k<3;k++){
          const delta=g[k]*scale;
          if(this.free[a]){p[x+k]+=delta;last[x+k]+=delta;}
          if(this.free[b]){p[y+k]+=delta;last[y+k]+=delta;}
        }
      }
    }
    // Test the solved strain. Predicted positions include gravity and
    // collision corrections that the constraint passes have not resolved.
    for(let i=0;i<this.structural;i++){
      const a=this.a[i],b=this.b[i],x=3*a,y=3*b;
      const distance=Math.hypot(p[y]-p[x],p[y+1]-p[x+1],p[y+2]-p[x+2]);
      const load=Math.max(0,(distance-this.length[i])/(Math.max(.055,this.length[i])*limit));
      this.heat[a]=Math.max(this.heat[a],load);this.heat[b]=Math.max(this.heat[b],load);
      worst=Math.max(worst,load);
      if(canTear && load>1)strained.push({edge:i,load});
    }
    this.tension=worst;
    if(canTear){
      for(const handle of this.handles.values()){
        if(this.releaseAttachment(handle,limit)){this.cooldown=.16;return true;}
      }
      // A stretched boundary edge can already be fully split. Let the next
      // loaded seam fail instead of retrying the same edge every frame.
      strained.sort((a,b)=>b.load-a.load);
      for(const {edge} of strained){
        const a=this.a[edge],b=this.b[edge];
        if((this.free[a] && this.split(a,b)) || (this.free[b] && this.split(b,a))){
          this.cooldown=.16;return true;
        }
      }
    }
    return false;
  }
}

