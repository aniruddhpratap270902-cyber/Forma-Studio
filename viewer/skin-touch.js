import {DataTexture, FloatType, Matrix3, Matrix4, RGBAFormat, Vector3, Vector4} from 'three';
import {regions} from './touch-reaction';

const newSite=()=>({
  center:new Vector4(0,0,0,0), visual:new Vector4(0,0,0,0), load:0, pinch:0,
  wound:0, blood:0, wetAge:0, flow:new Vector4(0,0,0,0),contact:null
});

// Artistic response parameters, in seconds and model-space metres.
export class SkinTouch {
  constructor() {
    this.sites = Array.from({length:8},newSite);
    this.texture={value:null};
    this.rows={value:0};
    this.count={value:0};
    this.allocate(this.sites.length);
    this.fatigue = new Map();
  }
  allocate(rows){
    this.texture.value?.dispose();
    this.texture.value=new DataTexture(new Float32Array(rows*12),3,rows,RGBAFormat,FloatType);
    this.texture.value.needsUpdate=true;
    this.rows.value=rows;
  }
  upload(){
    if(this.sites.length>this.rows.value)this.allocate(Math.max(this.sites.length,this.rows.value*2));
    const data=this.texture.value.image.data;
    let offset=0;
    for(const site of this.sites){
      if(!site.visual.lengthSq())continue;
      site.center.toArray(data,offset);
      site.visual.toArray(data,offset+4);
      site.flow.toArray(data,offset+8);
      offset+=12;
    }
    this.count.value=offset/12;
    this.texture.value.needsUpdate=true;
  }
  dispose(){this.texture.value.dispose();}
  clear() {
    this.sites=Array.from({length:8},newSite);
    this.count.value=0;
    this.fatigue.clear();
  }
  release(point,mode,strength,region='abdomen',covered=false,contact=null) {
    const radius = {press:.030,slap:.053,pinch:.019}[mode];
    const distance = s => Math.hypot(point.x-s.center.x,point.y-s.center.y,point.z-s.center.z);
    let site = covered ? null : this.sites.filter(s=>(s.load>.001 || s.blood) && distance(s)<Math.min(radius,s.center.w)*.65)
      .sort((a,b)=>distance(a)-distance(b))[0];
    if(!covered && !site) {
      // Reclaim a fading mark first. Grow the pool when every site has bled.
      for(const candidate of this.sites){
        if(!candidate.blood && (!site || candidate.load<site.load))site=candidate;
      }
      if(!site){site=newSite();this.sites.push(site);}
      site.center.set(point.x,point.y,point.z,radius);
      site.load=site.pinch=0;site.visual.set(0,0,0,0);
    }
    const side=Math.sign(point.x), preset=regions[region];
    const key=region+'/'+side;
    const previous=this.fatigue.get(key)??0;
    const load=Math.min(2.3,previous+strength*preset.weight*({press:.08,slap:.31,pinch:.26}[mode]));
    this.fatigue.set(key,load);
    const intensity=Math.min(1,.23*strength*preset.weight+(site?.load??0)*.38+previous*.46);
    const expression=load>.91 || intensity>.72 ? 'pain' :
      preset.reaction==='smirk' && (mode!=='slap' || load>.52) ? 'guard' : preset.reaction;
    if(site){
      site.load=Math.min(1.7,site.load+strength*({press:.12,slap:.29,pinch:.22}[mode]));
      if(mode==='pinch'){
        site.pinch=Math.min(1.5,site.pinch+strength*.27);
        // Only traction on exposed skin can produce an abrasion. Ordinary
        // pinching produces redness and a small subcutaneous bruise.
        const traction=Math.max(0,Math.min(1,((contact?.travel??0)-.012)/.045));
        if(traction>0 && strength>.9 && site.pinch>.65){
          site.wound=Math.min(1,site.wound+traction*(strength-.8)*.55);
          site.blood=Math.max(site.blood,.006);
          site.wetAge=0;site.contact=contact;
        }
      }
    }
    return {mode,region,intensity,side,expression};
  }
  tick(dt) {
    let redraw=false;
    for(const [key,value] of this.fatigue){
      const load=value*Math.exp(-dt/39);
      if(load<.009)this.fatigue.delete(key);
      else this.fatigue.set(key,load);
    }
    for(const s of this.sites) {
      if(!s.load && !s.pinch && !s.blood && !s.visual.x)continue;
      if(!s.blood){
        s.load*=Math.exp(-dt/36);s.pinch*=Math.exp(-dt/45);
        if(s.load<.003)s.load=0;
        if(s.pinch<.003)s.pinch=0;
      }
      const redness=s.visual.x+(Math.min(1,s.load)-s.visual.x)*(1-Math.exp(-dt*2.8));
      if(s.wound){
        // Stop adding to the trail once the blood dries. Its accumulated
        // color and length stay on the surface until the avatar is reset.
        s.wetAge+=dt;
        s.blood=Math.min(.12,s.blood+dt*s.wound*.012*Math.exp(-s.wetAge/8));
        const {bone,inverse,normal}=s.contact;
        bone.updateWorldMatrix(true,false);
        const transform=new Matrix3().setFromMatrix4(new Matrix4().multiplyMatrices(bone.matrixWorld,inverse));
        const n=normal.clone().applyMatrix3(transform.clone().invert().transpose()).normalize();
        const gravity=new Vector3(0,-1,0).addScaledVector(n,n.y);
        const slope=gravity.length();
        gravity.applyMatrix3(transform.invert()).normalize();
        const length=Math.min(.035,Math.sqrt(s.blood)*.10)*slope;
        s.flow.set(gravity.x,gravity.y,gravity.z,length);
        redraw=true;
        if(s.wetAge>=16){s.wound=0;s.contact=null;}
      }
      const red=redness<.001?0:redness;
      const bruise=Math.min(1,Math.max(0,(s.pinch-.55)*1.6));
      if(Math.abs(red-s.visual.x)>.000001 || bruise!==s.visual.z)redraw=true;
      s.visual.set(red,0,bruise,Math.min(1,s.blood/.035));
    }
    if(redraw)this.upload();
    return redraw;
  }
}
