import {fitStretchTop} from './stretch-top';
import { defaults as fitDefaults, normalizeFit, fitDetails, fitControls } from './bust-fit';
import {BodyField} from './body-field.mjs';
import {voiceBanks} from './touch-voice';
import {FittingChair} from './chair';
import {fitJewelry, shades, styling} from './styling.js';
﻿import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { HumanAvatar, loadHumanPackage } from './vendor/human/runtime';

import { FittingInteraction } from './interaction';
import { dresses, makeDress, smoothBodice } from './dresses';
import { wardrobe, wardrobeGroups } from './wardrobe-catalog';
import { reactionExpression } from './touch-reaction';
import { fitWardrobe } from './wardrobe-fit';
import { restoreProfile, yunaTone, models, modelVoices, anatomy, anatomyGroups, hairColors } from './model-profiles';
import { DETAIL_SLIDERS } from './vendor/human/sliders';
import { fitBreathField } from './breath-field';
import { FabricLab } from './fabric-lab';

import { koreanStyles, hairStyles, resolveHairStyle } from './hair-catalog';
import { fitHair, fitPosedHair } from './hair';
import { YunaEyes } from './yuna-eyes';
import { FaceLife } from './yuna-motion';

const el = id => document.getElementById(id);
const outfits = [['Everyday','female_casualsuit01'],['Layers','female_casualsuit02'],['Evening','female_elegantsuit01'],['Sport','female_sportsuit01']];
const collection=[
  ['Lace ruffle dress','toigo_bodice_dress_with_lace_ruffle_skirt'],
  ['Full-skirt camisole','toigo_camisole_dress_with_full_skirt'],
  ['Cutout dress','toigo_cut_out_dress'],
  ['Tiered dress','toigo_dress_with_tiered_skirt'],
  ['Fluted halter gown','toigo_halter_dress_with_fluted_skirt'],
  ['Keyhole dress','toigo_keyhole_neck_dress']
];
outfits.push(...Object.entries(dresses).map(([id,style])=>[style.name,id]),...collection);
// Saved profiles and Fabric Lab sessions refer to outfit indices.
outfits.push(...Object.entries(wardrobe).map(([id,style])=>[style.name,id,style.group]));
const sculptLabels=Object.fromEntries(DETAIL_SLIDERS.map(s=>[s.id,s.label]));
let fittedHair, hairRevision=0, closed=false, yunaEyes, faceLife;
const tones = [
  ['Porcelain','caucasian','#ffffff','#eec6af'],['Peach','caucasian','#f2d5bf','#dbaa8c'],
  ['Golden','asian','#ffffff','#d0a078'],['Bronze','asian','#d8b090','#ad7952'],
  ['Umber','african','#ffffff','#895e48'],['Espresso','african','#b79785','#614338'],
  ['Freckles','freckles','#ffffff','#e8b69e'],['Honey','honey','#ffffff','#ce976e'],
  ['Warm umber','umberwarm','#ffffff','#a77562'],
  ['Soft ivory','honey','#ffffff','#f5cebb']
];
const presets = {Lean:[.25,.36],Balanced:[.48,.5],Athletic:[.88,.46],Full:[.42,.82]};
const initial = {outfit:0,tone:7,muscle:.48,weight:.5,waist:.5,shoulders:.5,height:.5,...fitDefaults};
const profiles=Object.fromEntries(Object.entries(models).map(([id,{name,sex,...values}])=>
  [id,{...initial,hairColor:hairColors.Brown,...values}]));
let model='female', tab='wardrobe', dress;
let removeJewelry,chair;
function syncChair(){
  if(profile().walk==='sit')chair.sit(interaction);
  else chair.stand(interaction);
  if(lab?.session)lab.session.cloth.seat=chair.seat;
}
function applyStyling(p,refitJewelry=true){
  if(refitJewelry){
    removeJewelry?.();
    removeJewelry=fitJewelry(avatar,p.styling);
  }
  const shade=shades[p.styling?.lipstick];
  interaction.lipColor.value.set(shade??0xffffff);
  interaction.lipOpacity.value=shade ? .85 : 0;
  renderer.shadowMap.needsUpdate=true;dirty=true;
}
function removeDress(){
  if(!dress)return;
  dress.removeFromParent();dress.geometry.dispose();dress.material.map?.dispose();dress.material.dispose();dress=null;
}
try {
  const saved=JSON.parse(localStorage.getItem('forma-v1'));
  if(saved){
    if(Object.hasOwn(models,saved.model))model=saved.model;
    for(const id of Object.keys(models)){
      const prior=saved.profiles?.[id];
      if(!prior)continue;
      Object.assign(profiles[id],restoreProfile(id,prior,saved.version??0));
      // Earlier versions combined breast volume and 22% chest circumference.
      if ((saved.version ?? 1)<3 && Number.isFinite(prior.sculpt?.chest)) {
        profiles[id].breastSize=T.MathUtils.clamp(prior.sculpt.chest,-1,1);
        profiles[id].sculpt={...prior.sculpt,chest:.22*profiles[id].breastSize};
      }
    }
  }
} catch {}
for(const [id,p] of Object.entries(profiles)){
  p.hair=resolveHairStyle(p.hair,models[id].hair);
  normalizeFit(p);
  if(!Number.isInteger(p.outfit) || !outfits[p.outfit])p.outfit=models[id].outfit??initial.outfit;
}
const profile=()=>profiles[model];
let interaction, fittedModel, lab;
let avatar, camera, controls, renderer, scene, busy=false, pending=false, close=false, first=true, dirty=true;
let worker, enabled=false, workload='rest', roomC=25, generation=0, scalePerLitre=0, snapshot, lastReadout=0;
function updateSimulation(reset=false) {
  if (!interaction) return;
  const running=enabled && !document.hidden && interaction.ready && !busy;
  interaction.breath.value=0;
  interaction.simulation.value=running?1:0;
  for(const eye of ['eye-left-closure','eye-right-closure']) avatar.setExpression(eye,0);
  updateExpression(profile().expression);
  dirty=true;
  if (!worker && !enabled) return;
  if (!worker) {
    worker=new Worker('physiology-worker.js');
    worker.onmessage=({data})=>{
      if(data.generation!==generation || !interaction.simulation.value) return;
      if(data.closure || snapshot?.closure){
        avatar.setExpression('eye-left-closure',data.closure);
        avatar.setExpression('eye-right-closure',data.closure);
      }
      snapshot=data;
      interaction.breath.value=data.inspiredLitres*scalePerLitre;
      const output=el('physiology-output');
      if(output && performance.now()-lastReadout>=250) {
        output.textContent=physiologyText(); lastReadout=performance.now();
      }
      dirty=true;
    };
    worker.onerror=()=>{
      worker.terminate(); worker=null; enabled=false; snapshot=null;
      updateSimulation(); drawPanel();
      el('status').textContent='Physiology worker unavailable. Fitting room controls are available.';
    };
  }
  if(reset) snapshot=null;
  worker.postMessage({generation:++generation, running, reset, workload, roomC, time:performance.timeOrigin+performance.now()});
}
function updateExpression(expression,time=0){
  const laugh=expression==='laugh';
  const pulse=.5+.5*Math.sin(time*15+Math.sin(time*3));
  const r=interaction?.reaction;
  let squint=0,jaw=0,tension=0,brow=0,frown=0,smile=0,side=0;
  if(r){
    const pose=reactionExpression(r,(performance.now()-r.start)/1000);
    if(pose)({squint,jaw,tension,brow,frown,smile,side}=pose);
    else interaction.reaction=null;
  }
  const grip=interaction.grab;
  if(grip?.anchor && grip.mode==='pinch'){
    const held=Math.min(1,(performance.now()-grip.started)/650);
    squint=Math.max(squint,held*.48);
    tension=Math.max(tension,held*.55);
    brow=Math.max(brow,held*.29);
    frown=Math.max(frown,held*.21);
    side=Math.sign(grip.anchor.x);
  }
  interaction.faceSquint=squint;
  const base=1-Math.max(squint,tension,brow,frown);
  avatar.setExpression('eyebrows-left-down',brow*(side<0?.59:1));
  avatar.setExpression('eyebrows-right-down',brow*(side>0?.59:1));
  avatar.setExpression('mouth-depression',frown);
  avatar.setExpression('mouth-corner-puller',Math.max(smile,base*(laugh ? .75+.2*pulse : expression==='smile'?1:0)));
  avatar.setExpression('mouth-pursing',Math.max(tension,expression==='purse'?base:0));
  avatar.setExpression('mouth-open',Math.max(jaw,laugh ? base*(.18+.47*pulse) : 0));
  for(const [eye,sign] of [['eye-left-slit',1],['eye-right-slit',-1]])
    avatar.setExpression(eye,Math.max(squint*(side===-sign?.72:1),laugh ? base*(.24+.18*pulse) : 0));
}
function physiologyText(){
  if(!snapshot) return '';
  const s=snapshot;
  return Math.round(s.heartRate)+' beats/min, '+s.frequency.toFixed(1)+' breaths/min, '+
    s.ventilation.toFixed(1)+' L/min, '+s.energyKcal.toFixed(2)+' kcal used, '+Math.round(s.heatWatts)+' W heat production. '+
    s.coreC.toFixed(2)+' C core, '+s.skinC.toFixed(1)+' C skin, '+Math.round(s.sweatGramsPerHour)+' g/h sweat.';
}
function physiologyPanel(panel) {
  const group=document.createElement('details'), title=document.createElement('summary');
  title.textContent='Breathing and exercise'; group.append(title);
  const label=document.createElement('label'),toggle=document.createElement('input');
  toggle.type='checkbox';toggle.checked=enabled;label.append(toggle,' Simulate reference adult');
  const select=document.createElement('select'); select.setAttribute('aria-label','Reference workload');
  for(const [id,text] of Object.entries({rest:'Rest',moderate:'40% peak oxygen uptake',vigorous:'60% peak oxygen uptake',high:'80% peak oxygen uptake'}))
    select.add(new Option(text,id));
  select.value=workload;select.disabled=!enabled;
  const out=document.createElement('p');out.id='physiology-output';out.textContent=enabled?physiologyText():'';
  toggle.onchange=()=>{enabled=toggle.checked;select.disabled=!enabled;out.textContent='';updateSimulation(true);};
  select.onchange=()=>{workload=select.value;updateSimulation();};
  const room=document.createElement('select');room.setAttribute('aria-label','Room temperature');
  for(const c of [15,25,35])room.add(new Option(c+' C room',String(c)));
  room.value=String(roomC);
  room.onchange=()=>{roomC=Number(room.value);if(enabled)updateSimulation();};
  group.append(label,select,room,out);panel.append(group);
}
function choose(label, selected, cls, click){
  const b=document.createElement('button');
  b.className=cls; b.textContent=label;
  b.setAttribute('aria-pressed',String(selected)); b.onclick=click;
  return b;
}
function change(values,refresh=true){
  const oldStyling=profile().styling;
  Object.assign(profile(),values);
  localStorage.setItem('forma-v1',JSON.stringify({version:5,model,profiles}));
  if(refresh) drawPanel();
  const keys=Object.keys(values);
  if(keys.length===1 && ['expression','walk','voice'].includes(keys[0])){
    if(keys[0]==='voice')interaction?.voice.select(profile().voice);
    if(keys[0]==='walk' && interaction?.ready && !busy){
      const hips=interaction.named.Hips,previousY=hips.position.y;
      lab.release();syncChair();
      const shift=(hips.position.y-previousY)*(close?1:.47);
      controls.target.y+=shift;camera.position.y+=shift;controls.update();
    }
    if(avatar){updateExpression(profile().expression);dirty=true;renderer.shadowMap.needsUpdate=true;}
    return;
  }
  if(keys.length===1 && keys[0]==='styling' && !busy && !first){
    const jewelryChanged=Object.keys(styling).some(k=>k!=='lipstick' && oldStyling?.[k]!==values.styling[k]);
    applyStyling(profile(),jewelryChanged);return;
  }
  if(!busy&&!first&&keys.length&&keys.every(k=>k==='hair'||k==='hairColor')){
    const revision=++hairRevision;
    fittedHair?.dispose();fittedHair=null;
    renderer.shadowMap.needsUpdate=true;dirty=true;
    const {hair,hairColor}=profile();
    requestAnimationFrame(()=>{
      if(revision!==hairRevision||closed)return;
      try{fittedHair=fitPosedHair(avatar,hairStyles[hair],hairColor);}
      catch(error){failure(error);}
      renderer.shadowMap.needsUpdate=true;dirty=true;
    });
    return;
  }
  update(keys.length===1 && ['bustShape','cupLabel','nippleType'].includes(keys[0]));
}
const panelViews=new Map();
let wardrobeGroup='';
function drawPanel(){
  el('model').value=model;
  document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===tab));
  const panel=el('options'),p=profile();
  if(panel.dataset.view)panelViews.set(panel.dataset.view,{
    top:panel.scrollTop,left:panel.scrollLeft,
    expanded:[...panel.querySelectorAll('details[open] summary')].map(s=>s.textContent)
  });
  panel.dataset.view=model+'/'+tab;panel.replaceChildren();
  el('look').textContent=outfits[p.outfit][0];
  const fabric=tab==='fabric';
  panel.hidden=fabric;el('fabric').hidden=!fabric;el('rest').hidden=false;
  el('mode-label').textContent=fabric ? 'FABRIC LAB' : 'FITTING ROOM';
  const selector=el('interaction-mode');
  selector.hidden=fabric;
  const fabricTool=el('fabric-tool').value;
  const mode=fabric?(fabricTool==='slap'?'slap':'pose'):selector.value;
  if(interaction)interaction.mode=mode;
  const hint={pose:'Drag the model to pose',orbit:'Drag up, down or sideways to orbit',wrist:'Drag a hand up or sideways to bend the wrist',
    slap:'Tap or swipe the skin to slap',press:'Hold the skin to press, then release',
    pinch:'Hold skin to pinch, drag to pull the fold, then release'};
  const fabricHint = {pull:'Drag the fabric to pull', inspect:'Tap the model or fabric for a close-up',
    slap:'Tap or swipe exposed skin'};
  el('gesture').innerHTML=(fabric ? fabricHint[fabricTool]??hint[mode] : hint[mode])+
    (mode==='orbit'?'':'<br>Drag the background to orbit');
  if(fabric)return;
  const row=document.createElement('div'); panel.append(row); row.className=tab==='wardrobe'?'cards':'row';
  if(tab==='wardrobe'){
    const filters=document.createElement('div'), category=document.createElement('select');
    filters.className='wardrobe-controls';
    category.setAttribute('aria-label','Outfit category');
    category.add(new Option('All outfits',''));
    for(const [id,name] of Object.entries(wardrobeGroups))category.add(new Option(name,id));
    category.value=wardrobeGroup;
    function showOutfits(){
      row.replaceChildren();
      outfits.forEach(([name,id,group='original'],i)=>{
        if(wardrobeGroup && wardrobeGroup!==group)return;
        const b=choose(name,p.outfit===i,'card',()=>{
          change({outfit:i});
          panel.querySelector('[aria-pressed="true"].card')?.focus({preventScroll:true});
        });
        const img=new Image();img.alt='';img.loading='lazy';img.src='human/previews/clothes-'+id+'.webp';
        b.prepend(img);
        row.append(b);
      });
    }
    category.onchange=()=>{wardrobeGroup=category.value;showOutfits();panel.scrollTop=0;};
    const label=document.createElement('label'),shoes=document.createElement('input');
    shoes.type='checkbox';shoes.checked=p.shoes!==false;
    shoes.onchange=()=>change({shoes:shoes.checked},false);label.append(shoes,' Wear shoes');label.className='footwear';
    filters.append(category,label);panel.prepend(filters);showOutfits();
  } else if(tab==='motion'){
    for(const [key,name,choices] of [
      ['expression','Facial expression',[['neutral','Neutral'],['smile','Smile'],['laugh','Laugh'],['purse','Purse lips']]],
      ['voice','Voice',Object.entries(voiceBanks).map(([id,bank])=>[id,bank.name])],
      ['walk','Movement',[['stand','Stand'],['walk','Walk in place'],['sit','Sit on chair']]]
    ]){
      const label=document.createElement('label'),select=document.createElement('select');
      label.append(name,select);row.append(label);row.className='styling-options';
      for(const [value,text] of choices)select.add(new Option(text,value));
      select.value=p[key]??(key==='voice'?modelVoices[model]:choices[0][0]);select.onchange=()=>change({[key]:select.value},false);
    }
    const label=document.createElement('label'),voice=document.createElement('input');
    voice.type='checkbox';voice.checked=interaction?.voiceEnabled!==false;
    voice.onchange=()=>{interaction.voiceEnabled=voice.checked;if(!voice.checked)interaction.voice?.pause();};
    label.append('Touch voice',voice);row.append(label);
    const credits=document.createElement('details'),title=document.createElement('summary');
    const text=document.createElement('p');
    title.textContent='Voice credits';
    text.style.whiteSpace='pre-wrap';
    text.style.overflowWrap='anywhere';
    credits.append(title,text);
    credits.ontoggle=async()=>{
      if(!credits.open || text.textContent)return;
      try{
        const response=await fetch('licenses/RecordedVoices.txt');
        if(!response.ok)throw new Error('Voice credits unavailable');
        text.textContent=await response.text();
      }catch{ text.textContent='Voice credits are unavailable.'; }
    };
    panel.append(credits);
  } else if(tab==='styling'){
    row.className='styling-options';
    for(const [key,[name,...choices]] of Object.entries(styling)){
      const label=document.createElement('label'), select=document.createElement('select');
      label.append(name,select);row.append(label);
      select.add(new Option('None',''));
      for(const choice of choices)select.add(new Option(choice,choice));
      select.value=p.styling?.[key]??'';
      select.onchange=()=>change({styling:{...p.styling,[key]:select.value}},false);
    }
  } else if(tab==='hair'){
    const select=document.createElement('select');
    select.setAttribute('aria-label','Hairstyle');
    const korean=document.createElement('optgroup');
    korean.label='Korean hairstyles';
    for(const name of Object.keys(hairStyles)){
      const group=Object.hasOwn(koreanStyles,name)?korean:select;
      group.append(new Option(name,name));
    }
    select.append(korean);
    select.value=p.hair;
    select.onchange=()=>change({hair:select.value});
    row.append(select);
    const palette=document.createElement('div');
    palette.className='row';
    for(const [name,value] of Object.entries(hairColors)){
      const button=choose(name,p.hairColor===value,'tone',()=>change({hairColor:value}));
      button.style.setProperty('--swatch',value);
      button.prepend(document.createElement('i'));
      palette.append(button);
    }
    const label=document.createElement('label'), color=document.createElement('input');
    color.type='color';color.value=p.hairColor;color.onchange=()=>change({hairColor:color.value});
    label.append('Hair color ',color);panel.append(palette,label);
  } else if(tab==='skin'){
    tones.forEach(([name,,,color],i)=>{
      const b=choose(name,p.tone===i,'tone',()=>change({tone:i}));
      b.style.setProperty('--swatch',color);b.prepend(document.createElement('i'));row.append(b);
    });
  } else {
    for(const [name,[muscle,weight]] of Object.entries(presets)){
      row.append(choose(name,p.muscle===muscle && p.weight===weight,'pill',()=>change({muscle,weight})));
    }
    fitControls(panel,p,change);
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
    physiologyPanel(panel);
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
  const view=panelViews.get(panel.dataset.view);
  for(const details of panel.querySelectorAll('details'))details.open=view?.expanded.includes(details.querySelector('summary').textContent)??false;
  panel.scrollTop=view?.top??0;panel.scrollLeft=view?.left??0;
}
function frame(){
  if(!avatar || first) return;
  const {height,headY}=avatar.metrics();
  const h=close?height*.32:height*1.23;
  const distance=h/(2*Math.tan(T.MathUtils.degToRad(camera.fov/2)))/Math.min(1,camera.aspect*1.7);
  controls.target.set(0,close?headY-.09:(height+(chair?.standing ? interaction.named.Hips.position.y-chair.standing.hipY : 0))*.47,0);
  camera.position.copy(controls.target).add(new T.Vector3(.12,.045,1).normalize().multiplyScalar(distance));
  controls.update();dirty=true;
}
async function update(fitOnly=false){
  hairRevision++;
  pending=true;
  if(!avatar||busy)return;
  busy=true;
  try{
    while(pending){
      pending=false;
      const p={...profile()}, current=model, sex=models[current].sex, [,skin,tint]=tones[p.tone];
      if(interaction.ready){chair.stand(interaction);interaction.capturePose();}
      interaction.suspend();
      updateSimulation(current!==fittedModel);
      lab.detach();
      removeDress();
      const outfit=outfits[p.outfit][1],style=dresses[outfit],fitted=wardrobe[outfit];
      const haircut=hairStyles[p.hair];
      if(closed)return;
      if(pending)continue;
      // A cup/shape edit leaves the skull and hair roots unchanged. If
      // another edit is queued during this fit, rebuild on the next pass.
      if(!fitOnly){fittedHair?.dispose();fittedHair=null;}
      fitOnly=false;
      const fit=fitDetails(p);
      // Yuna's default complexion uses her dedicated texture set (tools/yuna_skin.py).
      const yunaSkin=current==='yuna'&&p.tone===yunaTone;
      await avatar.setConfig({gender:0,softIvory:p.tone===yunaTone&&!yunaSkin,faceProfile:current==='yuna'?'yuna':null,hair:null,longBob:false,
        hairColor:p.hairColor,skin:yunaSkin?'yuna_female':'young_'+skin+'_'+sex,skinTint:yunaSkin?'#ffffff':tint,
        skinDetail:yunaSkin?'textures/yuna-detail':null,
        clothes:[...(style||fitted?[]:[outfit]),...(p.shoes===false?[]:['shoes01'])],muscle:p.muscle,weight:p.weight,height:p.height,
        detail:{...anatomy(current,p),...fit,waist:p.waist*2-1,shoulders:p.shoulders*2-1}});
      if(closed)return;
      if(pending)continue;
      if(style || fitted){dress=fitted ? fitWardrobe(avatar,fitted) : makeDress(avatar,style);avatar.group.add(dress);}
      // Clear the shaped body before posing so the fitting-room mesh and
      // Fabric Lab both start from the same wearable surface.
      const body=avatar.bodySurface.mesh;
      const field=new BodyField(body.geometry.attributes.position.array,avatar.bodySurface.indices,.008);
      const gradient=new Float32Array(3);
      for(const mesh of avatar.group.children.filter(m=>m.name.startsWith('clothes-') && m.name!=='clothes-shoes01')){
        const positions=mesh.geometry.attributes.position;
        fitStretchTop(avatar,mesh,fit.bustExpansion);
        const bustBlend=avatar.relaxBustFabric(mesh);
        const allowance=avatar.fitClothProfile(mesh);
        const height=avatar.metrics().height;
        const fullness=fit.bustExpansion;
        for(let i=0;i<positions.count;i++){
          let x=positions.getX(i),y=positions.getY(i),z=positions.getZ(i);
          // Allow for the curved body surface between coarse garment vertices.
          // The side of a fitted top spans the sharper transition to the
          // fixed ribs. Give the fabric room there without moving the body.
          const sideEase=style || fitted ? 0 : .065*fullness*Math.max(0,1-
            ((Math.abs(x)/height-.09)/.05)**2-((y/height-.70)/.07)**2)*T.MathUtils.smoothstep(z,0,.07);
          // The Everyday shirt's coarse triangles can cut across the curve
          // between sampled vertices even at the lower cup settings.
          const shirtEase=mesh.geometry.userData.topPanel?.[i] && fullness>0 ?
            .008*T.MathUtils.smoothstep(z,.055,.135)*Math.max(0,1-
              ((Math.abs(x)/height-.057)/.055)**2-((y/height-.70)/.066)**2) : 0;
          const overlap=mesh.geometry.userData.topPanel?.[i] ? .012*(1-T.MathUtils.smoothstep(y/height,.542,.583)) : 0;
          y-=overlap*1.2;
          const clearance=.014+overlap+sideEase+shirtEase+(style ? .008 : .014)*(bustBlend?.[i]??0)+(allowance?.[i]??0);
          for(let pass=0;pass<12;pass++){
            const distance=field.sample(x,y,z,gradient),norm=Math.hypot(...gradient);
            if(distance>=clearance || norm<.01)break;
            const scale=Math.min(.025,(clearance-distance)/norm)/norm;
            x+=gradient[0]*scale;y+=gradient[1]*scale;z+=gradient[2]*scale;
          }
          positions.setXYZ(i,x,y,z);
        }
        if(style && mesh===dress)smoothBodice(mesh,field);
        positions.needsUpdate=true;avatar.updateGarmentNormals(mesh);
      }
      fittedHair??=fitHair(avatar,haircut,p.hairColor);
      if(current==='yuna'){
        yunaEyes??=new YunaEyes(avatar);yunaEyes.fit();
        faceLife??=new FaceLife(avatar,yunaEyes);
      }else{yunaEyes?.dispose();faceLife?.reset();faceLife=null;}
      applyStyling(p);
      scalePerLitre=fitBreathField(avatar);
      interaction.refit(fittedModel===current);
      interaction.voice.select(p.voice??modelVoices[current]);
      syncChair();
      if(first || (close && fittedModel!==current)){first=false;frame();}
      fittedModel=current;
      renderer.shadowMap.needsUpdate=true;dirty=true;el('status').textContent='';
      await new Promise(requestAnimationFrame);
    }
    lab.attach(model+'/'+profile().outfit,tab==='fabric');
    if(lab.session)lab.session.cloth.seat=chair.seat;
  }catch(e){failure(e);}finally{busy=false;updateSimulation();}
}
function failure(error){
  console.error(error);
  el('status').textContent=/webgl|graphics context/i.test(String(error))?
    'The studio needs WebGL 2. Check graphics acceleration or update your browser or Android WebView. ':'The 3D view could not load. ';
  const retry=document.createElement('button');retry.textContent='Retry';retry.onclick=()=>location.reload();el('status').append(retry);
}
async function start(){
  const picker = el('model');
  picker.replaceChildren(...Object.entries(models).map(([id,m])=>new Option(m.name,id)));
  const selected=new URLSearchParams(location.search).get('model');
  if(Object.hasOwn(models,selected))model=selected;
  picker.onchange=e=>{
    history.replaceState(null,'',location.pathname);
    model=e.target.value;
    change({});
  };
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
    interaction.release();lab.release();
    if(!busy)lab.attach(model+'/'+profile().outfit,tab==='fabric');
    if(lab.session)lab.session.cloth.seat=chair.seat;
    dirty=true;
  });

  const mount=el('mount');
  renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.82;
  mount.append(renderer.domElement);
  renderer.domElement.style.width='100%';
  renderer.domElement.style.height='100%';
  renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label','Interactive model viewport');
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();renderer.setAnimationLoop(null);failure(new Error('Graphics context lost'));});
  renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.type=T.PCFShadowMap;
  scene=new T.Scene();camera=new T.PerspectiveCamera(29,1,.035,40);
  const gen=new T.PMREMGenerator(renderer);
  let environment;
  try {
    const hdr=await new HDRLoader().loadAsync('human/studio_small_08_1k.hdr');
    try { environment=gen.fromEquirectangular(hdr); } finally { hdr.dispose(); }
    scene.environmentIntensity=.56;
  } catch(error) {
    console.warn('Using procedural room lighting',error);
    const room=new RoomEnvironment();
    environment=gen.fromScene(room,.04);
    room.dispose();
    scene.environmentIntensity=.32;
  } finally { gen.dispose(); }
  scene.environment=environment.texture;
  for(const [color,power,xyz] of [[0xffead3,2.15,[3.6,3.1,2.4]],[0xddeaff,1.45,[-2,3,-2]]]){
    const light=new T.DirectionalLight(color,power);light.position.set(...xyz);scene.add(light);
    if(power>2){
      light.castShadow=true;light.target.position.y=.85;scene.add(light.target);
      Object.assign(light.shadow.camera,{left:-1.25,right:1.25,top:1.25,bottom:-1.25,near:.1,far:8});
      light.shadow.camera.updateProjectionMatrix();light.shadow.mapSize.set(1536,1536);light.shadow.normalBias=.0016;
    }
  }
  scene.add(new T.HemisphereLight(0xfff8eb,0xa69c8c,.36));
  const base=new T.Mesh(new T.CylinderGeometry(.68,.70,.035,96),new T.MeshStandardMaterial({color:0xc4bfad,roughness:.88}));
  base.position.y=-.0175;base.receiveShadow=true;scene.add(base);
  controls=new OrbitControls(camera,renderer.domElement);
  controls.minDistance=.14;controls.maxDistance=8;controls.maxPolarAngle=Math.PI*.91;controls.minPolarAngle=Math.PI*.065;
  controls.autoRotateSpeed=1.3;controls.addEventListener('change',()=>dirty=true);
  el('spin').onclick=()=>{controls.autoRotate=!controls.autoRotate;el('spin').setAttribute('aria-pressed',controls.autoRotate);};
  for(const [id,step] of [['tilt-up',-.29],['tilt-down',.29]]){
    el(id).onclick=()=>{
      const offset=camera.position.clone().sub(controls.target);
      const orbit=new T.Spherical().setFromVector3(offset);
      orbit.phi=T.MathUtils.clamp(orbit.phi+step,controls.minPolarAngle,controls.maxPolarAngle);
      camera.position.setFromSpherical(orbit).add(controls.target);
      controls.update();
    };
  }
  el('rest').onclick=()=>{if(!interaction?.ready)return;
    if(profile().walk!=='stand')change({walk:'stand'});interaction.reset();
    updateExpression(profile().expression);renderer.shadowMap.needsUpdate=true;dirty=true;};
  el('focus').onclick=()=>{close=!close;el('focus').textContent=close?'⊙ Full body':'⊙ Close-up';frame();};
  el('reset').onclick=()=>{close=false;controls.autoRotate=false;el('spin').setAttribute('aria-pressed','false');el('focus').textContent='⊙ Close-up';frame();};
  let phase=0, last=0, slowFrames=0, idleRatio=null, coarseHair=false;
  const quality=el('render-quality');
  const gl=renderer.getContext();
  const maxBuffer=Math.min(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),...gl.getParameter(gl.MAX_VIEWPORT_DIMS));
  const qualityLimits={qhd:[2560,1440],uhd:[3840,2160]};
  function resize() {
    const width=mount.clientWidth,height=mount.clientHeight;
    if(!width||!height)return;
    const automatic=Math.min(devicePixelRatio,1.8);
    const limits=qualityLimits[quality.value];
    const ratio=limits ? Math.min(limits[0]/Math.max(width,height),limits[1]/Math.min(width,height),
      maxBuffer/Math.max(width,height)) : automatic;
    idleRatio=null;slowFrames=0;coarseHair=false;
    renderer.setDrawingBufferSize(width,height,ratio);
    camera.aspect=width/height;
    camera.updateProjectionMatrix();
    dirty=true;
  }
  const observer=new ResizeObserver(resize);
  observer.observe(mount);
  quality.onchange=resize;
  const wind=new T.Vector3();
  // The physiology worker owns eyelids while active. Between simulations
  // render only the brief blink itself, leaving idle frames untouched.
  let nextBlink=performance.now()+4000, lid=0, lifeClock=0, lifeFrames=0;
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  renderer.setAnimationLoop(time=>{
    const elapsed=(time-last)/1000,dt=Math.min(.05,elapsed);last=time;
    const hairOrbit=controls.autoRotate&&!!fittedHair;
    const simulating=(lab?.active&&lab.session&&!lab.session.paused)||interaction?.simulation.value;
    const active=interaction?.ready&&!busy&&!document.hidden;
    const life=faceLife&&active&&!reducedMotion.matches&&!interaction.simulation.value;
    if(life){
      // Yuna's eyes, lids, breath and resting face (yuna-motion.js), at 30 Hz.
      lifeClock+=elapsed;
      if(lifeClock>=1/30){
        const r=interaction.reaction, held=interaction.grab?.mode==='pinch'||interaction.faceSquint>0;
        const own=(profile().expression??'neutral')==='neutral'&&!r&&!held;
        const {changed,breath}=faceLife.tick(Math.min(lifeClock,.1),camera,own);
        lifeClock=0;
        interaction.breath.value=breath*scalePerLitre;
        if(++lifeFrames%6===0)renderer.shadowMap.needsUpdate=true;
        dirty=true;
      }
    } else if(active && !interaction.simulation.value){
      const t=(time-nextBlink)/1000;
      const closure=reducedMotion.matches||t<0||t>.21 ? 0 :
        t<.075 ? T.MathUtils.smoothstep(t,0,.075) : 1-T.MathUtils.smoothstep(t,.075,.21);
      if(t>.21)nextBlink=time+2900+Math.random()*3600;
      if(closure!==lid){
        lid=closure;
        avatar.setExpression('eye-left-closure',lid);
        avatar.setExpression('eye-right-closure',lid);
        dirty=true;
      }
    } else lid=0;
    const walking=active&&profile().walk==='walk'&&!interaction.grab&&!lab?.session?.cloth.handles.size;
    const sitting=active&&interaction.seat&&!interaction.grab&&!lab?.session?.cloth.handles.size;
    const laughing=active&&profile().expression==='laugh';
    const animating=simulating||hairOrbit||walking||sitting||laughing;
    if(animating&&idleRatio===null)idleRatio=renderer.getPixelRatio();
    if(!animating&&idleRatio!==null){
      renderer.setPixelRatio(idleRatio);
      idleRatio=null;coarseHair=false;slowFrames=0;dirty=true;
    }
    if(animating&&!document.hidden){
      slowFrames=elapsed>.036?slowFrames+1:Math.max(0,slowFrames-2);
      if(slowFrames>=16){
        const ratio=renderer.getPixelRatio(),floor=Math.min(1,idleRatio);
        if(hairOrbit)coarseHair=true;
        if(ratio>floor)renderer.setPixelRatio(Math.max(floor,ratio-.25));
        slowFrames=0;dirty=true;
      }
    }
    controls.update(dt);
    base.visible=camera.position.y>=base.position.y;
    const posed=interaction?.tick(dt,elapsed);
    fittedHair?.setClose(!coarseHair&&camera.position.distanceTo(controls.target)<1.65);
    const fabricMoved=lab?.tick(dt,time,interaction);
    const holdingPinch=interaction?.grab?.mode==='pinch' && !!interaction.grab.anchor;
    const reacting=active&&(!!interaction.reaction||holdingPinch||interaction.faceSquint>0);
    if(laughing||reacting)updateExpression(profile().expression,time*.001);
    if(walking){phase+=dt*5.3;interaction.previewWalk(phase);}
    const seatMoving=sitting&&interaction.previewSeat(time*.001);
    lab?.session?.previewWalk(walking||seatMoving);
    const speed=lab?.settings.wind??0,angle=T.MathUtils.degToRad(lab?.settings.direction??0);
    const gust=speed>1 ? 1+.14*Math.sin(time*.0023)+.07*Math.sin(time*.0041) : 1;
    wind.set(Math.cos(angle),0,Math.sin(angle)).multiplyScalar(speed*gust);
    const groomMoved=active&&fittedHair?.tick(dt,wind);
    if(walking||seatMoving||laughing||reacting||posed||groomMoved||fabricMoved||interaction?.simulation.value){
      renderer.shadowMap.needsUpdate=true;dirty=true;
    }
    if(dirty && !busy && !first){renderer.render(scene,camera);dirty=false;}
    if(walking)interaction.endWalkPreview();
    if(seatMoving)interaction.endSeatPreview();
  });
  const pkg=await loadHumanPackage('human');
  avatar=new HumanAvatar(pkg);scene.add(avatar.group);
  interaction=new FittingInteraction(avatar,camera,renderer.domElement,controls,()=>{
    controls.autoRotate=false;el('spin').setAttribute('aria-pressed','false');
  });
  avatar.bodySurface.mesh.castShadow=true;avatar.bodySurface.mesh.receiveShadow=true;
  lab=new FabricLab(avatar,scene,camera,controls,renderer.domElement,()=>{renderer.shadowMap.needsUpdate=true;dirty=true;},()=>el('reset').click());
  interaction.blockPose=()=>lab.pulling||lab.inspecting;
  interaction.clothMesh=()=>lab.session?.mesh;
  interaction.garmentHit=hit=>lab.session.garmentHit(hit);
  chair=new FittingChair(scene);
  el('interaction-mode').onchange=()=>{interaction.release();drawPanel();};
  el('fabric-tool').onchange=()=>{lab.release();interaction.release();drawPanel();};
  document.addEventListener('visibilitychange',()=>updateSimulation());
  // Offline validation hook (tools/render-yuna.mjs). Inactive in the app.
  if(new URLSearchParams(location.search).has('capture')){
    window.formaCapture={avatar,camera,controls,renderer,scene,interaction,
      get hair(){return fittedHair;},
      view(azimuth,elevation,distance,targetY){
        const {headY}=avatar.metrics();
        controls.autoRotate=false;controls.target.set(0,targetY??headY-.09,0);
        const a=T.MathUtils.degToRad(azimuth),e=T.MathUtils.degToRad(elevation);
        camera.position.set(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)).multiplyScalar(distance).add(controls.target);
        controls.update();renderer.shadowMap.needsUpdate=true;dirty=true;
      },
      expression(name,w){if(faceLife)(faceLife.pinned??={})[name]=w;avatar.setExpression(name,w);dirty=true;},
      get eyes(){return yunaEyes;}, get life(){return faceLife;},
      holdLife(v){if(faceLife)faceLife.hold=v;},
      noseY(){
        const p=avatar.bodySurface.mesh.geometry.attributes.position, top=avatar.metrics().height;
        let y=0,z=-1;
        for(let i=0;i<p.count;i++)if(Math.abs(p.getX(i))<.004&&p.getY(i)>top-.25&&p.getZ(i)>z){z=p.getZ(i);y=p.getY(i);}
        return y;
      },
      draw(){renderer.render(scene,camera);dirty=false;},
    };
  }
  window.addEventListener('pagehide',e=>{
    if(e.persisted)return;
    closed=true;hairRevision++;
    worker?.terminate();renderer.setAnimationLoop(null);observer.disconnect();lab.dispose();chair.dispose();interaction.dispose();controls.dispose();
    fittedHair?.dispose();yunaEyes?.dispose();removeJewelry?.();removeDress();avatar.dispose();base.geometry.dispose();base.material.dispose();environment.dispose();
    for(const texture of pkg.textureCache.values())texture.then(t=>t.dispose(),()=>{});
    scene.traverse(o=>o.shadow?.dispose());renderer.dispose();
  });
  await update();
}
start().catch(failure);
