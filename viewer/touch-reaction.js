import { MathUtils } from 'three';

// Regional response presets for the fictional avatar. These timings and
// expressions are animation choices.
export const regions = {
  face:     { reaction:'angry',    pitch:288, breath:.19, length:.93, weight:1.16 },
  scalp:    { reaction:'startle',  pitch:246, breath:.30, length:.76, weight:.94 },
  neck:     { reaction:'guard',    pitch:274, breath:.37, length:1.04, weight:1.15 },
  chest:    { reaction:'guard',    pitch:256, breath:.44, length:1.12, weight:1.06 },
  abdomen:  { reaction:'brace',    pitch:189, breath:.56, length:1.21, weight:.94 },
  back:     { reaction:'startle',  pitch:213, breath:.47, length:.81, weight:.82 },
  hip:      { reaction:'brace',    pitch:208, breath:.26, length:1.01, weight:.82 },
  glutes:   { reaction:'smirk',    pitch:229, breath:.24, length:.91, weight:.75 },
  shoulder: { reaction:'startle',  pitch:237, breath:.38, length:.74, weight:.78 },
  upperArm: { reaction:'guard',    pitch:225, breath:.31, length:.79, weight:.81 },
  forearm:  { reaction:'brace',    pitch:216, breath:.29, length:.66, weight:.86 },
  hand:     { reaction:'startle',  pitch:302, breath:.18, length:.62, weight:1.09 },
  thigh:    { reaction:'brace',    pitch:203, breath:.43, length:1.02, weight:.89 },
  lowerLeg: { reaction:'guard',    pitch:253, breath:.32, length:.72, weight:1.02 },
  foot:     { reaction:'startle',  pitch:316, breath:.16, length:.65, weight:1.14 }
};

export function touchRegion(bone, point, landmarks) {
  const {height, headZ, chestZ, hipY, hipZ, neckY} = landmarks;
  const aboveHip = point.y - hipY;
  if (/Head$/.test(bone)) return point.z > headZ && point.y < height * .985 ? 'face' : 'scalp';
  if (/Hand/.test(bone)) return 'hand';
  if (/Foot|Toe/.test(bone)) return 'foot';
  if (/ForeArm/.test(bone)) return 'forearm';
  if (/Shoulder/.test(bone)) return 'shoulder';
  if (/Arm/.test(bone)) return 'upperArm';
  if (/Leg/.test(bone) && !/UpLeg/.test(bone)) return 'lowerLeg';
  if (/Neck/.test(bone) && point.y > neckY - height * .03) return 'neck';
  if (aboveHip < height * .055 && aboveHip > -height * .074 && point.z < hipZ - height * .025) return 'glutes';
  if (aboveHip < height * .055) return aboveHip < -height * .027 ? 'thigh' : 'hip';
  if (point.z < chestZ) return 'back';
  return point.y > height * .673 ? 'chest' : 'abdomen';
}

export const voiceVariants = 10;

export function reactionExpression(reaction, elapsed) {
  const {mode, intensity, expression, carry} = reaction;
  const duration = expression === 'smirk' ? .68 : .72 + 1.92 * intensity;
  const t = Math.max(0, elapsed);
  if (t >= duration) return null;
  const attack = Math.min(1, t / (mode === 'slap' ? .045 : .105));
  const flinch = attack * Math.exp(-t * (mode === 'slap' ? 6.0 : 3.4));
  const tail = attack * (1 - t / duration) ** 1.55;
  const strength = (.43 + .57 * intensity) * (mode === 'press' ? .42 : 1);
  const face = { squint:0, jaw:0, tension:0, brow:0, frown:0, smile:0, side:reaction.side };
  switch (expression) {
    case 'angry': Object.assign(face,{squint:.60*flinch+.26*tail,jaw:.40*flinch,tension:.43*tail,brow:.98*tail,frown:.69*tail}); break;
    case 'smirk': Object.assign(face,{squint:.29*flinch,jaw:.20*flinch,smile:.73*tail}); break;
    case 'startle': Object.assign(face,{squint:.50*flinch,jaw:1.23*flinch,tension:.16*tail,brow:.17*tail,frown:.11*tail}); break;
    case 'guard': Object.assign(face,{squint:.51*tail,jaw:.58*flinch,tension:.27*tail,brow:.51*tail,frown:.34*tail}); break;
    case 'brace': Object.assign(face,{squint:.45*tail,jaw:.37*flinch,tension:.82*tail,brow:.22*tail,frown:.29*tail}); break;
    case 'pain': Object.assign(face,{squint:.84*tail+.39*flinch,jaw:.90*flinch,tension:.68*tail,brow:.79*tail,frown:.91*tail}); break;
  }
  const preset=regions[reaction.region];
  face.jaw*=.78+.36*preset.pitch/270;
  face.brow*=.75+.26*preset.weight;
  face.tension*=.71+.67*preset.breath;
  face.frown*=.85+.24*preset.weight;
  for (const name of ['squint','jaw','tension','brow','frown','smile']) {
    face[name] = MathUtils.clamp(face[name] * strength, 0, 1);
  }
  face.squint = Math.max((carry ?? 0) * (1 - attack), face.squint);
  return face;
}
