import * as T from 'three';
import {FabricSession} from './fabric-session';
import {defaults} from './cloth.mjs';

const byId=id=>document.getElementById(id);
const sliders=[
  ['denier','Yarn size',10,200,5,' D'],['elasticity','Elasticity',0,1,.01,''],
  ['resistance','Stretch resistance',0,1,.01,''],['stiffness','Bend stiffness',0,1,.01,''],
  ['damping','Damping',0,1,.01,''],['friction','Contact friction',0,1,.01,''],
  ['density','Areal density',50,400,5,' g/m²'],['wind','Wind speed',0,8,.1,' m/s'],
  ['direction','Wind direction',-180,180,5,'°'],['gravity','Gravity',0,20,.1,' m/s²']
];

export class FabricLab {
  constructor(avatar,scene,camera,controls,canvas,refresh,resetCamera){
    Object.assign(this,{avatar,scene,camera,controls,canvas,refresh,resetCamera});
    this.saved=new Map();this.settings={...defaults};this.active=false;this.ray=new T.Raycaster();this.orbit=new Set();
    this.events=new AbortController();
    const listen=(target,event,fn,capture=false)=>target.addEventListener(event,fn,{capture,signal:this.events.signal});
    for(const [i,[key,label,min,max,step,unit]] of sliders.entries()){
      const row=document.createElement('label');row.className='lab-slider';
      const input=document.createElement('input'),out=document.createElement('output');
      input.type='range';Object.assign(input,{min,max,step,value:this.settings[key]});
      const paint=()=>out.value=input.value+unit;paint();
      input.oninput=()=>{this.settings[key]=Number(input.value);paint();};
      row.append(label,out,input);byId(i<7?'materials':'weather').append(row);
      input.dataset.property=key;
    }
    this.light=scene.children.find(o=>o.isDirectionalLight);
    byId('light').oninput=e=>{this.light.intensity=+e.target.value;refresh();};
    byId('background').oninput=e=>{byId('stage').style.background=e.target.value;refresh();};
    byId('occlusion').onchange=e=>{if(this.session){this.session.ao=e.target.checked;this.session.sync();refresh();}};
    byId('sound').onchange=e=>{if(e.target.checked)this.unlockAudio();};
    byId('pause').onclick=()=>this.pause();
    byId('repair').onclick=()=>this.restore(false);
    byId('lab-reset').onclick=()=>this.restore(true);
    byId('undo').onclick=()=>this.undo();
    byId('views').onchange=e=>{this.view(e.target.value);};
    for(const [id,factor] of [['near',.8],['far',1.25]])byId(id).onclick=()=>this.zoom(factor);
    listen(canvas,'pointerdown',e=>this.down(e),true);
    listen(canvas,'pointermove',e=>this.move(e),true);
    for(const evt of ['pointerup','pointercancel','lostpointercapture'])listen(canvas,evt,e=>{
      this.orbit.delete(e.pointerId);
      if(this.session?.cloth.handles.delete(e.pointerId)){e.stopImmediatePropagation();this.refresh();}
    },true);
    listen(canvas,'keydown',e=>this.key(e));listen(canvas,'keyup',e=>{
      if(e.code==='Space')this.session?.cloth.handles.delete('key');
    });
    listen(window,'blur',()=>this.release());
    listen(document,'visibilitychange',()=>{if(document.hidden)this.release();});
    this.customView=()=>{byId('views').value='custom';};
    controls.addEventListener('start',this.customView);
  }
  attach(key,active){
    this.active=active;
    if(!this.session && (active || this.saved.has(key))){
      this.session=new FabricSession(this.avatar,this.scene,this.saved.get(key));
      this.saved.delete(key);
      this.keyId=key;
      this.session.cloth.settings=this.settings;
      this.session.ao=byId('occlusion').checked;
    }
    this.status();
  }
  get pulling(){return this.active && byId('fabric-tool').value==='pull';}
  get inspecting(){return this.active && byId('fabric-tool').value==='inspect';}
  release(){
    if(this.session){
      const ids=Array.from(this.session.cloth.handles.keys());
      this.session.cloth.handles.clear();
      for(const id of ids)if(typeof id==='number' && this.canvas.hasPointerCapture(id))this.canvas.releasePointerCapture(id);
    }
    this.orbit.clear();
  }
  detach(){
    this.release();
    if(!this.session)return;
    const {cloth,paused}=this.session;
    this.saved.get(this.keyId)?.template?.dispose();
    this.saved.set(this.keyId,{cloth,paused,template:this.session.original.geometry.clone()});
    this.session.dispose();
    cloth.field=null;
    this.session=null;
  }
  dispose(){this.detach();for(const saved of this.saved.values())saved.template?.dispose();this.saved.clear();this.events.abort();this.controls.removeEventListener('start',this.customView);this.audio?.close().catch(()=>{});}
  restore(all){
    if(!this.session)return;
    this.release();this.session.cloth.reset();this.session.conformBody();this.session.cloth.rebuild();
    if(all){
      Object.assign(this.settings,defaults);
      byId('light').value=2.15;byId('light').oninput({target:byId('light')});
      byId('background').value='#dedcd1';byId('stage').style.background='';
      byId('occlusion').checked=this.session.ao=true;
      document.querySelectorAll('[data-property]').forEach(input=>{
        input.value=defaults[input.dataset.property];input.oninput();
      });
      this.session.paused=false;this.resetCamera();byId('views').value='front';
    }
    this.session.sync();this.status();this.refresh();
  }
  undo(){
    if(!this.session?.cloth.history.length)return;
    this.release();this.session.cloth.undo();this.session.sync();this.status();this.refresh();
  }
  pause(){
    if(!this.session)return;
    this.release();this.session.paused=!this.session.paused;this.session.sync();this.status();this.refresh();
  }
  zoom(factor){
    const d=this.camera.position.clone().sub(this.controls.target);
    d.setLength(T.MathUtils.clamp(d.length()*factor,this.controls.minDistance,this.controls.maxDistance));
    this.camera.position.copy(this.controls.target).add(d);this.controls.update();this.refresh();
  }
  view(name){
    if(name==='custom')return;
    const d=this.camera.position.distanceTo(this.controls.target);
    const dir={front:[0,0,1],back:[0,0,-1],side:[1,0,0]}[name];
    this.camera.position.copy(this.controls.target).addScaledVector(new T.Vector3(...dir),d);
    this.controls.update();this.refresh();
  }
  point(e){
    const r=this.canvas.getBoundingClientRect();
    this.ray.setFromCamera(new T.Vector2((e.clientX-r.left)*2/r.width-1,1-(e.clientY-r.top)*2/r.height),this.camera);
  }
  hit(){
    const targets=[this.session.mesh,...this.avatar.group.children.filter(m=>m.visible&&!m.userData.softPass)];
    return this.ray.intersectObjects(targets,false)[0];
  }
  pick(id){
    const session=this.session,c=session.cloth;
    // Test the visible avatar too, so pulling cannot go through a hand or bare skin.
    const hit=this.hit();
    if(hit?.object!==session.mesh)return false;
    const corners=[hit.face.a,hit.face.b,hit.face.c].map(i=>session.particles[i]);
    const weights=hit.barycoord.toArray();
    const particle=corners[weights.indexOf(Math.max(...weights))];
    if(Array.from(c.handles.values()).some(h=>h.id===particle))return false;
    c.handles.set(id,{id:particle,face:hit.faceIndex,weights,start:hit.point.toArray(),target:hit.point.toArray(),
      plane:new T.Plane().setFromNormalAndCoplanarPoint(this.camera.getWorldDirection(new T.Vector3()),hit.point)});
    this.controls.autoRotate=false;byId('spin').setAttribute('aria-pressed','false');
    this.feedback('grab');return true;
  }
  inspect(){
    const hit=this.hit();
    if(!hit)return false;
    this.controls.autoRotate=false;byId('spin').setAttribute('aria-pressed','false');
    const direction=this.camera.position.clone().sub(this.controls.target).normalize();
    this.controls.target.copy(hit.point);
    this.camera.position.copy(hit.point).addScaledVector(direction,.24);
    this.controls.update();
    byId('views').value='custom';
    this.refresh();
    return true;
  }
  down(e){
    if(!this.session || !this.pulling&&!this.inspecting)return;
    this.canvas.focus({preventScroll:true});
    if(this.inspecting){
      if(e.isPrimary && e.button===0){
        this.point(e);
        if(this.inspect())e.stopImmediatePropagation();
      }
      return;
    }
    if(!this.session.paused && !this.orbit.size && e.button===0 && !e.shiftKey && !e.ctrlKey && !e.altKey && this.session.cloth.handles.size<3){
      this.point(e);
      if(this.pick(e.pointerId)){this.canvas.setPointerCapture(e.pointerId);e.stopImmediatePropagation();return;}
    }
    if(this.session.cloth.handles.size){e.stopImmediatePropagation();return;}
    this.orbit.add(e.pointerId);
  }
  move(e){
    const h=this.session?.cloth.handles.get(e.pointerId);
    if(!h)return;
    this.point(e);const p=this.ray.ray.intersectPlane(h.plane,new T.Vector3());
    if(p)p.toArray(h.target);
    e.stopImmediatePropagation();
  }
  key(e){
    if(this.inspecting && this.session){
      if(e.code==='Space'){
        e.preventDefault();
        if(!e.repeat){
          this.ray.setFromCamera(new T.Vector2(),this.camera);
          this.inspect();
        }
      }else if(e.key==='+'||e.key==='=')this.zoom(.86);
      else if(e.key==='-')this.zoom(1.16);
      else if(e.key==='0')this.resetCamera();
      return;
    }
    if(!this.pulling || !this.session)return;
    const h=this.session.cloth.handles.get('key');
    if(e.code==='Space'){
      e.preventDefault();
      if(!e.repeat&&!this.session.paused){this.ray.setFromCamera(new T.Vector2(0,0),this.camera);this.pick('key');}
    }else if(e.key.startsWith('Arrow')){
      e.preventDefault();const x=Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft');
      const y=Number(e.key==='ArrowUp')-Number(e.key==='ArrowDown');
      if(h){new T.Vector3(x*.018,y*.018,0).applyQuaternion(this.camera.quaternion).add(new T.Vector3().fromArray(h.target)).toArray(h.target);}
      else {
        const d=new T.Spherical().setFromVector3(this.camera.position.clone().sub(this.controls.target));
        d.theta+=x*.12;d.phi=T.MathUtils.clamp(d.phi-y*.12,this.controls.minPolarAngle,this.controls.maxPolarAngle);
        this.camera.position.setFromSpherical(d).add(this.controls.target);this.controls.update();byId('views').value='custom';
      }
    }else if(e.key==='+'||e.key==='=')this.zoom(.86);
    else if(e.key==='-')this.zoom(1.16);
    else if(e.key==='0')this.resetCamera();
    else if(e.key.toLowerCase()==='p'&&!e.repeat)this.pause();
    else if(e.key.toLowerCase()==='z'&&(e.ctrlKey||e.metaKey)){e.preventDefault();this.undo();}
  }
  unlockAudio(){
    try{this.audio??=new AudioContext();this.audio.resume().catch(()=>{});}catch{}
  }
  feedback(kind){
    if(byId('haptics').checked && navigator.vibrate)navigator.vibrate(kind==='tear'?[12,18,17]:6);
    if(!byId('sound').checked)return;
    if(!this.audio || this.audio.state!=='running')this.unlockAudio();
    const ctx=this.audio;if(!ctx||ctx.state!=='running')return;
    const seconds=kind==='tear'?.13:.05;
    const buf=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*seconds),ctx.sampleRate),data=buf.getChannelData(0);
    let noise=0;
    for(let i=0;i<data.length;i++){noise=noise*.65+(Math.random()-.5)*.35;data[i]=noise*(1-i/data.length)**2*(kind==='tear'?.48:.18);}
    const src=ctx.createBufferSource();src.buffer=buf;src.connect(ctx.destination);src.onended=()=>src.disconnect();src.start();
  }
  status(){
    if(!this.session)return;
    const c=this.session.cloth,percent=Math.min(100,Math.round(c.tension*100));
    byId('sim-state').textContent=this.session.paused?'Paused':'Live';
    byId('strain').textContent=percent+'% tension';byId('meter').value=percent;
    byId('damage').textContent=c.damage?c.damage+(c.damage===1?' tear':' tears'):'Intact';
    byId('pause').textContent=this.session.paused?'Resume':'Pause';
    byId('undo').disabled=!c.history.length;
  }
  tick(dt,time,interaction){
    if(!this.session||document.hidden)return false;
    if(this.poseRevision!==interaction.poseRevision){
      this.poseRevision=interaction.poseRevision;
      this.session.followPose();this.session.sync();this.refresh();
    }
    if(!this.active || interaction.grab || this.session.paused)return false;
    this.session.refreshField();
    const changed=this.session.tick(dt,()=>this.feedback('tear'));
    if(time>=(this.nextStatus||0)){
      this.status();this.nextStatus=time+120;
      const c=this.session.cloth;
      if(!this.session.paused && c.handles.size && c.tension>.4 && time>(this.nextSound||0)){
        this.feedback('stretch');this.nextSound=time+350;
      }
    }
    return changed;
  }
}
