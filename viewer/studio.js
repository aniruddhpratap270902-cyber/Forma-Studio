import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { HumanAvatar, loadHumanPackage } from './vendor/human/runtime';

const el = id => document.getElementById(id);
const outfits = {
  female: [['Everyday','female_casualsuit01'],['Layers','female_casualsuit02'],['Evening','female_elegantsuit01'],['Sport','female_sportsuit01']],
  male: [['Everyday','male_casualsuit01'],['Weekend','male_casualsuit02'],['Tailored','male_elegantsuit01'],['Workwear','male_worksuit01']]
};
const tones = [
  ['Porcelain','caucasian','#ffffff','#eec6af'],['Peach','caucasian','#f2d5bf','#dbaa8c'],
  ['Golden','asian','#ffffff','#d0a078'],['Bronze','asian','#d8b090','#ad7952'],
  ['Umber','african','#ffffff','#895e48'],['Espresso','african','#b79785','#614338']
];
const presets = {Lean:[.25,.36],Balanced:[.48,.5],Athletic:[.88,.46],Full:[.42,.82]};
const initial = {outfit:0,tone:2,muscle:.48,weight:.5,waist:.5,shoulders:.5,height:.5};
let profiles = {female:{...initial},male:{...initial}}, model='female', tab='wardrobe';
try {
  const saved=JSON.parse(localStorage.getItem('forma-v1'));
  if(saved && Object.hasOwn(outfits,saved.model)){
    model=saved.model;
    for(const sex of Object.keys(outfits)) Object.assign(profiles[sex],saved.profiles[sex]);
  }
} catch {}
const profile=()=>profiles[model];
let avatar, camera, controls, renderer, scene, busy=false, pending=false, close=false, first=true, dirty=true;
function choose(label, selected, cls, click){
  const b=document.createElement('button');
  b.className=cls; b.textContent=label;
  b.setAttribute('aria-pressed',String(selected)); b.onclick=click;
  return b;
}
function change(values,refresh=true){
  Object.assign(profile(),values);
  localStorage.setItem('forma-v1',JSON.stringify({model,profiles}));
  if(refresh) drawPanel();
  update();
}
function drawPanel(){
  el('model').value=model;
  document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===tab));
  const panel=el('options'), p=profile(); panel.replaceChildren();
  el('look').textContent=outfits[model][p.outfit][0];
  const row=document.createElement('div'); panel.append(row); row.className=tab==='wardrobe'?'cards':'row';
  if(tab==='wardrobe'){
    outfits[model].forEach(([name,id],i)=>{
      const b=choose(name,p.outfit===i,'card',()=>change({outfit:i}));
      const img=new Image();img.alt='';img.src='human/previews/clothes-'+id+'.webp';
      b.prepend(img);row.append(b);
    });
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
      const p={...profile()}, sex=model, [,skin,tint]=tones[p.tone];
      await avatar.setConfig({gender:sex==='female'?0:1,hair:sex==='female'?'bob02':'short02',
        hairColor:'#4e362c',skin:'young_'+skin+'_'+sex,skinTint:tint,
        clothes:[outfits[sex][p.outfit][1],'shoes01'],muscle:p.muscle,weight:p.weight,height:p.height,
        detail:{waist:p.waist*2-1,shoulders:p.shoulders*2-1}});
      if(first){first=false;frame();}
      dirty=true;el('status').textContent='';
      await new Promise(requestAnimationFrame);
    }
  }catch(e){failure(e);}finally{busy=false;}
}
function failure(error){
  console.error(error);
  el('status').textContent='The 3D view could not load. ';
  const retry=document.createElement('button');retry.textContent='Retry';retry.onclick=()=>location.reload();el('status').append(retry);
}
async function start(){
  drawPanel();
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;drawPanel();});
  el('model').onchange=e=>{model=e.target.value;change({});};
  const mount=el('mount');
  renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));renderer.toneMapping=T.ACESFilmicToneMapping;
  mount.append(renderer.domElement);
  scene=new T.Scene();camera=new T.PerspectiveCamera(29,1,.035,40);
  const gen=new T.PMREMGenerator(renderer), room=new RoomEnvironment();
  scene.environment=gen.fromScene(room,.04).texture;gen.dispose();room.dispose();scene.environmentIntensity=.65;
  for(const [color,power,xyz] of [[0xffead3,2.15,[2,4,3]],[0xddeaff,1.45,[-2,3,-2]]]){
    const light=new T.DirectionalLight(color,power);light.position.set(...xyz);scene.add(light);
  }
  scene.add(new T.HemisphereLight(0xfff8eb,0xa69c8c,.8));
  const base=new T.Mesh(new T.CylinderGeometry(.68,.70,.035,96),new T.MeshStandardMaterial({color:0xc4bfad,roughness:.88}));
  base.position.y=-.032;scene.add(base);
  controls=new OrbitControls(camera,renderer.domElement);
  controls.minDistance=.28;controls.maxDistance=8;controls.maxPolarAngle=Math.PI*.56;controls.minPolarAngle=Math.PI*.17;
  controls.autoRotateSpeed=1.3;controls.addEventListener('change',()=>dirty=true);
  el('spin').onclick=()=>{controls.autoRotate=!controls.autoRotate;el('spin').setAttribute('aria-pressed',controls.autoRotate);};
  el('focus').onclick=()=>{close=!close;el('focus').textContent=close?'⊙ Full body':'⊙ Close-up';frame();};
  el('reset').onclick=()=>{close=false;controls.autoRotate=false;el('spin').setAttribute('aria-pressed','false');el('focus').textContent='⊙ Close-up';frame();};
  new ResizeObserver(()=>{
    renderer.setSize(mount.clientWidth,mount.clientHeight);camera.aspect=mount.clientWidth/mount.clientHeight;camera.updateProjectionMatrix();frame();dirty=true;
  }).observe(mount);
  let last=0;
  renderer.setAnimationLoop(time=>{
    controls.update(Math.min(.05,(time-last)/1000));last=time;
    if(dirty){renderer.render(scene,camera);dirty=false;}
  });
  avatar=new HumanAvatar(await loadHumanPackage('human'));scene.add(avatar.group);
  await update();
}
start().catch(failure);
