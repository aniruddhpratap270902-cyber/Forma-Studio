import {papillaProfiles} from './papilla.js';

// Fitting presets combine overlapping traits. Values are fractions of landmark
// spacing, tuned for this mesh, not measurements or a bra fitting calculator.
export const shapes={
  Balanced:{},
  Round:{width:.11,upper:.12,lift:.047},
  Teardrop:{upper:-.095,width:.055,lift:-.035},
  Bell:{upper:-.12,flare:.23,lift:-.06},
  Athletic:{width:.20,depth:-.08,lift:.055},
  Slender:{width:-.13,lift:-.055,depth:.04},
  Relaxed:{lift:-.12,upper:-.06,width:.035},
  'East-west':{spacing:.092,angle:.135},
  'Side-set':{spacing:.105,width:-.03},
  'Close-set':{spacing:-.09,width:.025},
  Asymmetric:{asymmetry:.065},
};
export const cups='AA A B C D DD E F FF G GG H HH J JJ K KK L'.split(' ');
export const profiles=papillaProfiles;
export const defaults={bustShape:'Balanced',cupLabel:'C',nippleType:'Flat'};
const neutral=cups.indexOf(defaults.cupLabel);
export function normalizeFit(p){
  if(Number.isFinite(p.breastSize)){
    const v=Math.max(-1,Math.min(1,p.breastSize));
    p.cupLabel=cups[Math.round(neutral+v*(v<0?neutral:cups.length-1-neutral))];
  }
  delete p.breastSize;
  if(!cups.includes(p.cupLabel))p.cupLabel=defaults.cupLabel;
  if(!Object.hasOwn(shapes,p.bustShape))p.bustShape=defaults.bustShape;
  if(!Object.hasOwn(profiles,p.nippleType))p.nippleType=defaults.nippleType;
}
export function fitDetails(p){
  const step=cups.indexOf(p.cupLabel)-neutral;
  const s=shapes[p.bustShape];
  // Send zeroes too: the avatar merges incremental changes into its last fit.
  return {breastSize:step/(step<0?neutral:cups.length-1-neutral),
    // Extra projection in metres. More of the growth in the largest sizes
    // goes into width and the lower pole through the torso deformation.
    bustExpansion:Math.max(0,step)*(.0082-.0008*Math.max(0,step)/(cups.length-1-neutral)),
    bustWidth:s.width??0,bustUpper:s.upper??0,bustLift:s.lift??0,bustDepth:s.depth??0,
    bustFlare:s.flare??0,bustSpacing:s.spacing??0,bustAngle:s.angle??0,
    bustAsymmetry:s.asymmetry??0,papillaProfile:Object.keys(profiles).indexOf(p.nippleType),
    clothProfile:profiles[p.nippleType].fabric};
}

export function fitControls(panel,p,change){
  const controls=document.createElement('div');
  controls.className='fit-controls';
  for(const [key,title,values] of [['bustShape','Breast shape',Object.keys(shapes)],
      ['cupLabel','Cup',cups],['nippleType','Nipple type',Object.keys(profiles)]]){
    const label=document.createElement('label'),select=document.createElement('select');
    select.id=key;
    for(const value of values)select.add(new Option(value,value));
    select.value=p[key];
    select.onchange=()=>change({[key]:select.value});
    label.append(title,select);controls.append(label);
  }
  const note=document.createElement('div');
  note.className='fit-note';
  note.textContent='Cup labels are relative to the torso. Fabric can soften or hide the selected profile.';
  panel.append(controls,note);
}
