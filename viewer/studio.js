import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { HumanAvatar, loadHumanPackage } from './vendor/human/runtime';

import { FittingInteraction } from './interaction';
import { dresses, makeDress } from './dresses';
import { DETAIL_SLIDERS } from './vendor/human/sliders';
import { FabricLab } from './fabric-lab';

import { hairGroups, hairStyles } from './hair-catalog';
import { fitHair } from './hair';

const el = id => document.getElementById(id);
const outfits = {
  female: [['Everyday','female_casualsuit01'],['Layers','female_casualsuit02'],['Evening','female_elegantsuit01'],['Sport','female_sportsuit01']],
  male: [['Everyday','male_casualsuit01'],['Weekend','male_casualsuit02'],['Tailored','male_elegantsuit01'],['Workwear','male_worksuit01']]
};
const collection=[
  ['Lace ruffle dress','toigo_bodice_dress_with_lace_ruffle_skirt'],
  ['Full-skirt camisole','toigo_camisole_dress_with_full_skirt'],
  ['Cutout dress','toigo_cut_out_dress'],
  ['Tiered dress','toigo_dress_with_tiered_skirt'],
  ['Fluted halter gown','toigo_halter_dress_with_fluted_skirt'],
  ['Keyhole dress','toigo_keyhole_neck_dress']
];
for(const wardrobe of Object.values(outfits))
  wardrobe.push(...Object.entries(dresses).map(([id,style])=>[style.name,id]),...collection);
const models = {
  female:{name:'Female model',sex:'female'},
  mira:{name:'Mira',sex:'female',height:.32,weight:.62,tone:3,outfit:4,hair:'Long bob (Lob)'},
  ada:{name:'Ada',sex:'female',height:.76,muscle:.73,tone:4,outfit:6,hair:'Pixie cut'},
};
// Signed offsets use the authored MakeHuman targets. Keep every field explicit
// on model changes because the runtime merges partial detail configurations.
const anatomyGroups={
  'Face and neck':['cheekBones','jaw','eyeOpening','eyeFold','noseBridge','upperLip','cupidsBow','earLobe','neckWidth'],
  'Chest and back':['pectoral','dorsi','chest','hips'],
  'Arms and hands':['deltoid','upperArm','forearm','wrist','fingers'],
  'Legs and feet':['thigh','knee','calf','ankle','footWidth']
};
const sculptLabels=Object.fromEntries(DETAIL_SLIDERS.map(s=>[s.id,s.label]));
const anatomyPresets={
  female:{cheekBones:.16,eyeFold:.12,upperLip:.09,earLobe:.12,pectoral:.08,dorsi:.12,forearm:.16,thigh:.17,calf:.19,fingers:.07},
  male:{jaw:.22,noseBridge:.12,neckWidth:.11,deltoid:.21,forearm:.24,dorsi:.18,thigh:.21,calf:.22,wrist:.08},
  mira:{jaw:-.13,cupidsBow:.22,upperLip:.17,hips:.16,deltoid:.09,calf:.12,footWidth:.1},
  ada:{cheekBones:.29,noseBridge:.19,earLobe:-.12,pectoral:.24,dorsi:.28,deltoid:.34,thigh:.27,calf:.26},
  kai:{eyeFold:.23,eyeOpening:-.11,neckWidth:-.1,forearm:.16,knee:-.09,fingers:.21,ankle:-.13},
  ellis:{jaw:.18,earLobe:.21,upperLip:.14,chest:.14,dorsi:.21,upperArm:.28,wrist:.15,footWidth:.17}
};
function anatomy(id,p){
  return Object.fromEntries(Object.values(anatomyGroups).flat().map(key=>
    [key,p.sculpt?.[key]??anatomyPresets[id][key]??0]));
}
const legacyHair={bob:'Bob cut',lob:'Long bob (Lob)',crop:'Pixie cut',shaved:'Shaved'};
let fittedHair;
let storedProfiles={};
const tones = [
  ['Porcelain','caucasian','#ffffff','#eec6af'],['Peach','caucasian','#f2d5bf','#dbaa8c'],
  ['Golden','asian','#ffffff','#d0a078'],['Bronze','asian','#d8b090','#ad7952'],
  ['Umber','african','#ffffff','#895e48'],['Espresso','african','#b79785','#614338']
];
const presets = {Lean:[.25,.36],Balanced:[.48,.5],Athletic:[.88,.46],Full:[.42,.82]};
const initial = {outfit:0,tone:2,muscle:.48,weight:.5,waist:.5,shoulders:.5,height:.5};
const profiles=Object.fromEntries(Object.entries(models).map(([id,{name,sex,...values}])=>
  [id,{...initial,hair:'Bob cut',hairColor:'#4e362c',...values}]));
let model='female', tab='wardrobe', dress;
function removeDress(){
  if(!dress)return;
  dress.removeFromParent();dress.geometry.dispose();dress.material.dispose();dress=null;
}
try {
  const saved=JSON.parse(localStorage.getItem('forma-v1'));
  if(saved){
    storedProfiles=saved.profiles??{};
    if(Object.hasOwn(models,saved.model))model=saved.model;
    for(const id of Object.keys(models)) Object.assign(profiles[id],saved.profiles?.[id]);
  }
} catch {}
for(const p of Object.values(profiles)){
  p.hair=legacyHair[p.hair]??p.hair;
  if(!Object.hasOwn(hairStyles,p.hair))p.hair='Bob cut';
}
const profile=()=>profiles[model];
let interaction, fittedModel, lab;
let avatar, camera, controls, renderer, scene, busy=false, pending=false, close=false, first=true, dirty=true;
function choose(label, selected, cls, click){
  const b=document.createElement('button');
  b.className=cls; b.textContent=label;
  b.setAttribute('aria-pressed',String(selected)); b.onclick=click;
  return b;
}
function change(values,refresh=true){
  Object.assign(profile(),values);
  localStorage.setItem('forma-v1',JSON.stringify({model,profiles:{...storedProfiles,...profiles}}));
  if(refresh) drawPanel();
  update();
}
function drawPanel(){
  el('model').value=model;
  document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===tab));
  const panel=el('options'), p=profile(); panel.replaceChildren();
  el('look').textContent=outfits[models[model].sex][p.outfit][0];
  const fabric=tab==='fabric';
  panel.hidden=fabric;el('fabric').hidden=!fabric;el('rest').hidden=fabric;
  el('mode-label').textContent=fabric?'FABRIC LAB':'FITTING ROOM';
  el('gesture').innerHTML=fabric?'Drag the fabric to pull<br>Drag the background to orbit':'Drag the model to pose<br>Drag the background to orbit';
  if(fabric)return;
  const row=document.createElement('div'); panel.append(row); row.className=tab==='wardrobe'?'cards':'row';
  if(tab==='wardrobe'){
    outfits[models[model].sex].forEach(([name,id],i)=>{
      const b=choose(name,p.outfit===i,'card',()=>change({outfit:i}));
      const img=new Image();img.alt='';img.src='human/previews/clothes-'+id+'.webp';
      b.prepend(img);row.append(b);
    });
  } else if(tab==='hair'){
    const select=document.createElement('select');
    select.setAttribute('aria-label','Hairstyle');
    for(const [category,styles] of Object.entries(hairGroups)){
      const group=document.createElement('optgroup');group.label=category;
      for(const name of Object.keys(styles))group.append(new Option(name,name));
      select.append(group);
    }
    select.append(new Option('Shaved','Shaved'));select.value=p.hair;
    select.onchange=()=>change({hair:select.value});
    row.append(select);
    if(p.hair!=='Shaved'){
      const label=document.createElement('label'), color=document.createElement('input');
      color.type='color';color.value=p.hairColor;color.onchange=()=>change({hairColor:color.value});
      label.append('Hair color ',color);panel.append(label);
    }
  } else if(tab==='skin'){
    tones.forEach(([name,,,color],i)=>{
      const b=choose(name,p.tone===i,'tone',()=>change({tone:i}));
      b.style.setProperty('--swatch',color);b.prepend(document.createElement('i'));row.append(b);
    });
  } else {
    for(const [name,[muscle,weight]] of Object.entries(presets)){
      row.append(choose(name,p.muscle===muscle && p.weight===weight,'pill',()=>change({muscle,weight})));
    }
    for(const [key,label] of Object.entries({muscle:'Muscle',weight:'Body mass',waist:'Waist',shoulders:'Shoulders',height:'Height'})){
      const line=document.createElement('label');line.className='slider';line.append(label);
      const slider=document.createElement('input');slider.type='range';slider.min=0;slider.max=100;slider.value=Math.round(p[key]*100);
      const output=document.createElement('output');output.textContent=slider.value;
      slider.oninput=()=>{output.textContent=slider.value;change({[key]:slider.value/100},false);
        if(key==='muscle'||key==='weight') row.querySelectorAll('button').forEach(b=>{
          const [m,w]=presets[b.textContent];b.setAttribute('aria-pressed',p.muscle===m&&p.weight===w);
        });
      };
      line.append(slider,output);panel.append(line);
    }
    const values=anatomy(model,p);
    for(const [title,keys] of Object.entries(anatomyGroups)){
      const group=document.createElement('details'),summary=document.createElement('summary');
      summary.textContent=title;group.append(summary);
      for(const key of keys){
        const line=document.createElement('label'),slider=document.createElement('input'),out=document.createElement('output');
        line.className='slider';slider.type='range';slider.min=-100;slider.max=100;
        slider.value=Math.round(values[key]*100);out.value=slider.value;
        slider.oninput=()=>{out.value=slider.value;change({sculpt:{...p.sculpt,[key]:Number(slider.value)/100}},false);};
        line.append(sculptLabels[key],slider,out);group.append(line);
      }
      if(title==='Legs and feet'){
        const label=document.createElement('label'), shoes=document.createElement('input');
        shoes.type='checkbox';shoes.checked=p.shoes!==false;shoes.onchange=()=>change({shoes:shoes.checked},false);
        label.append(shoes,' Wear shoes');group.append(label);
      }
      panel.append(group);
    }
  }
}
function frame(){
  if(!avatar || first) return;
  const {height,headY}=avatar.metrics();
  const h=close?height*.32:height*1.23;
  const distance=h/(2*Math.tan(T.MathUtils.degToRad(camera.fov/2)))/Math.min(1,camera.aspect*1.7);
  controls.target.set(0,close?headY-.09:height*.47,0);
  camera.position.copy(controls.target).add(new T.Vector3(.12,.045,1).normalize().multiplyScalar(distance));
  controls.update();dirty=true;
}
async function update(){
  pending=true;
  if(!avatar||busy)return;
  busy=true;
  try{
    while(pending){
      pending=false;
      const p={...profile()}, current=model, sex=models[current].sex, [,skin,tint]=tones[p.tone];
      interaction.capturePose();
      interaction.suspend();
      lab.detach();
      removeDress();
      const outfit=outfits[sex][p.outfit][1],style=dresses[outfit];
      const haircut=hairStyles[p.hair];
      fittedHair?.dispose();fittedHair=null;
      await avatar.setConfig({gender:0,hair:haircut.proxy??null,longBob:!!haircut.lob,
        hairColor:p.hairColor,skin:'young_'+skin+'_'+sex,skinTint:tint,
        clothes:[...(style?[]:[outfit]),...(p.shoes===false?[]:['shoes01'])],muscle:p.muscle,weight:p.weight,height:p.height,
        detail:{...anatomy(current,p),waist:p.waist*2-1,shoulders:p.shoulders*2-1}});
      fittedHair=fitHair(avatar,haircut,p.hairColor);
      if(style){dress=makeDress(avatar,style);avatar.group.add(dress);}
      interaction.refit(fittedModel===current);
      fittedModel=current;
      if(first){first=false;frame();}
      dirty=true;el('status').textContent='';
      await new Promise(requestAnimationFrame);
    }
    if(tab==='fabric')lab.attach();
  }catch(e){failure(e);}finally{busy=false;}
}
function failure(error){
  console.error(error);
  el('status').textContent=/webgl|graphics context/i.test(String(error))?
    'The studio needs WebGL 2. Check graphics acceleration or update your browser or Android WebView. ':'The 3D view could not load. ';
  const retry=document.createElement('button');retry.textContent='Retry';retry.onclick=()=>location.reload();el('status').append(retry);
}
async function start(){
  el('model').replaceChildren(...Object.entries(models).map(([id,m])=>new Option(m.name,id)));
  drawPanel();
  const drawer=document.querySelector('.drawer');
  function fold(value){
    drawer.classList.toggle('folded',value);el('collapse').textContent=value?'+':'−';
    el('collapse').setAttribute('aria-expanded',String(!value));
    el('collapse').setAttribute('aria-label',(value?'Expand':'Collapse')+' customization panel');
  }
  el('collapse').onclick=()=>fold(!drawer.classList.contains('folded'));
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{
    fold(false);
    if(tab===b.dataset.tab)return;
    tab=b.dataset.tab;drawPanel();
    if(!lab)return;
    interaction.release();interaction.fabricMode=tab==='fabric';
    if(tab==='fabric'&&!busy)lab.attach();else lab.detach();
    dirty=true;
  });
  el('model').onchange=e=>{model=e.target.value;change({});};
  const mount=el('mount');
  renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));renderer.toneMapping=T.ACESFilmicToneMapping;
  mount.append(renderer.domElement);
  renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label','Interactive model viewport');
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();renderer.setAnimationLoop(null);failure(new Error('Graphics context lost'));});
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
  scene=new T.Scene();camera=new T.PerspectiveCamera(29,1,.035,40);
  const gen=new T.PMREMGenerator(renderer), room=new RoomEnvironment();
  const environment=gen.fromScene(room,.04);
  scene.environment=environment.texture;gen.dispose();room.dispose();scene.environmentIntensity=.46;
  for(const [color,power,xyz] of [[0xffead3,2.15,[3.2,3.8,2.6]],[0xddeaff,1.45,[-2,3,-2]]]){
    const light=new T.DirectionalLight(color,power);light.position.set(...xyz);scene.add(light);
    if(power>2){
      light.castShadow=true;light.target.position.y=.85;scene.add(light.target);
      Object.assign(light.shadow.camera,{left:-1.25,right:1.25,top:1.25,bottom:-1.25,near:.1,far:8});
      light.shadow.camera.updateProjectionMatrix();light.shadow.mapSize.set(1024,1024);light.shadow.normalBias=.002;
    }
  }
  scene.add(new T.HemisphereLight(0xfff8eb,0xa69c8c,.48));
  const base=new T.Mesh(new T.CylinderGeometry(.68,.70,.035,96),new T.MeshStandardMaterial({color:0xc4bfad,roughness:.88}));
  base.position.y=-.032;base.receiveShadow=true;scene.add(base);
  controls=new OrbitControls(camera,renderer.domElement);
  controls.minDistance=.28;controls.maxDistance=8;controls.maxPolarAngle=Math.PI*.56;controls.minPolarAngle=Math.PI*.17;
  controls.autoRotateSpeed=1.3;controls.addEventListener('change',()=>dirty=true);
  el('spin').onclick=()=>{controls.autoRotate=!controls.autoRotate;el('spin').setAttribute('aria-pressed',controls.autoRotate);};
  el('rest').onclick=()=>{interaction?.reset();dirty=true;};
  el('focus').onclick=()=>{close=!close;el('focus').textContent=close?'⊙ Full body':'⊙ Close-up';frame();};
  el('reset').onclick=()=>{close=false;controls.autoRotate=false;el('spin').setAttribute('aria-pressed','false');el('focus').textContent='⊙ Close-up';frame();};
  const observer=new ResizeObserver(()=>{
    renderer.setSize(mount.clientWidth,mount.clientHeight);camera.aspect=mount.clientWidth/mount.clientHeight;camera.updateProjectionMatrix();frame();dirty=true;
  });observer.observe(mount);
  let last=0, slowFrames=0;
  renderer.setAnimationLoop(time=>{
    const elapsed=(time-last)/1000,dt=Math.min(.05,elapsed);last=time;
    if(lab?.session&&!lab.session.paused&&!document.hidden){
      slowFrames=elapsed>.036?slowFrames+1:Math.max(0,slowFrames-2);
      if(slowFrames>=24 && renderer.getPixelRatio()>1){
        renderer.setPixelRatio(Math.max(1,renderer.getPixelRatio()-.25));slowFrames=0;dirty=true;
      }
    }
    controls.update(dt);
    if(interaction?.tick(dt)) dirty=true;
    if(fittedHair?.tick(dt))dirty=true;
    if(lab?.tick(dt,time))dirty=true;
    if(dirty){renderer.render(scene,camera);dirty=false;}
  });
  const pkg=await loadHumanPackage('human');
  avatar=new HumanAvatar(pkg);scene.add(avatar.group);
  interaction=new FittingInteraction(avatar,camera,renderer.domElement,controls,()=>{
    controls.autoRotate=false;el('spin').setAttribute('aria-pressed','false');
  });
  avatar.bodySurface.mesh.castShadow=true;avatar.bodySurface.mesh.receiveShadow=true;
  lab=new FabricLab(avatar,scene,camera,controls,renderer.domElement,()=>dirty=true,()=>el('reset').click());
  interaction.fabricMode=tab==='fabric';
  window.addEventListener('pagehide',e=>{
    if(e.persisted)return;
    renderer.setAnimationLoop(null);observer.disconnect();lab.dispose();interaction.dispose();controls.dispose();
    fittedHair?.dispose();removeDress();avatar.dispose();base.geometry.dispose();base.material.dispose();environment.dispose();
    for(const texture of pkg.textureCache.values())texture.then(t=>t.dispose(),()=>{});
    scene.traverse(o=>o.shadow?.dispose());renderer.dispose();
  });
  await update();
}
start().catch(failure);
