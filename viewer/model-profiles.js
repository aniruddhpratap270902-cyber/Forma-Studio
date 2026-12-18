import { MathUtils } from 'three';

export const models = {
  female:{name:'Female model',sex:'female',hair:'Side-swept wavy lob'},
  mira:{name:'Mira',sex:'female',height:.32,weight:.62,tone:6,outfit:4,hair:'French bob'},
  ada:{name:'Ada',sex:'female',height:.76,muscle:.73,tone:4,outfit:6,hair:'Long layers'},
};
export const yunaTone=9;
models.yuna={...models.female,name:'Yuna',tone:yunaTone,hair:'Sleek Low Ponytail with Face-Framing Strands'};

// Upgrade only the defaults inherited by the original Yuna profile.
export function restoreProfile(id,prior,version){
  if(id!=='yuna'||version>=5)return prior;
  const p={...prior};
  if(p.tone===7)p.tone=yunaTone;
  if(p.hair===models.female.hair)p.hair=models.yuna.hair;
  return p;
}
export const modelVoices={female:'aura',mira:'ciciMedium',ada:'ciciMature',yuna:'aura'};
export const hairColors={Brown:'#4e362c',Blonde:'#e5c388'};

// Signed offsets use the authored MakeHuman targets. Keep every field explicit
// on model changes because the runtime merges partial detail configurations.
export const anatomyGroups={
  'Face and neck':['cheekBones','jaw','eyeOpening','eyeFold','noseBridge','upperLip','cupidsBow','earLobe','neckWidth'],
  'Facial proportions':['browDepth','cheekVolume','chinWidth','chinHeight','chinProminence','foreheadSlope','eyeSize','eyeTilt','browHeight','noseDepth','noseTip','mouthWidth','mouthDepth','mouthCorners','lowerLip'],
  'Chest and back':['pectoral','dorsi','chest','hips'],
  'Arms and hands':['deltoid','upperArm','forearm','wrist','fingers'],
  'Legs and feet':['thigh','knee','calf','ankle','footWidth']
};
const anatomyPresets={
  female:{noseDepth:.16,mouthWidth:.18,mouthCorners:.19,eyeTilt:.09,cheekBones:.16,eyeFold:.12,upperLip:.09,earLobe:.12,pectoral:.08,dorsi:.12,forearm:.16,thigh:.17,calf:.19,fingers:.07},
  mira:{chinHeight:.19,eyeSize:.14,eyeTilt:.18,browHeight:.11,noseTip:-.21,mouthCorners:.12,jaw:-.13,cupidsBow:.22,upperLip:.17,hips:.16,deltoid:.09,calf:.12,footWidth:.1},
  ada:{jaw:.3,chinWidth:.22,mouthWidth:.32,upperLip:.24,lowerLip:.19,eyeFold:.17,cheekBones:.29,noseBridge:.19,earLobe:-.12,pectoral:.24,dorsi:.28,deltoid:.34,thigh:.27,calf:.26},
};
// Yuna has her own complete face definition (see yuna-face.js); the shared
// face offsets below do not apply to her. Body targets stay inherited.
anatomyPresets.yuna={...anatomyPresets.female,
  jaw:-.3, chinWidth:-.25, chinHeight:.1, chinProminence:.15,
  cheekBones:.1, cheekVolume:.15,
  noseWidth:-.25, nostrils:-.15, noseTipWidth:-.2, noseBridge:-.1, noseDepth:.05, noseTip:.15,
  upperLip:.15, lowerLip:.1, cupidsBow:.3, mouthWidth:-.1, mouthCorners:.08,
  eyeSize:-.05, eyeOpening:-.1, eyeTilt:.12, eyeFold:0, earSize:-.15, earLobe:0};
// Relative to each identity. A saved slider is an absolute user choice.
const faceOffsets={jaw:-.56,chinWidth:-.42,chinHeight:-.28,chinProminence:-.16,
  cheekVolume:.49,cheekBones:.20,browDepth:-.45,browHeight:.16,eyeOpening:.12,
  upperLip:.18,lowerLip:.17,cupidsBow:.12};
// Reset face-only targets, including those without a visible slider, when switching models.
const faceOnly=['earSize','earAngle','headOval','headHeart','foreheadSlope','browAngle','eyeSize','eyeSpacing',
  'noseWidth','noseLength','noseTipWidth','nostrils','noseFlare','mouthHeight','faceFat','headRound','eyeHeight','noseHump','eyeBags','chinCleft'];
const detailKeys=[...new Set([...Object.values(anatomyGroups).flat(),...faceOnly])];
export function anatomy(id,p){
  const offsets=id==='yuna'?{}:faceOffsets;
  return Object.fromEntries(detailKeys.map(key=>
    [key,p.sculpt?.[key]??MathUtils.clamp((anatomyPresets[id]?.[key]??0)+(offsets[key]??0),-1,1)]));
}
