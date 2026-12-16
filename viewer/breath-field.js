// Rest-space radial dilation weighted by the existing spine skinning weights.
// Calibrate the first variation of surface volume using the full body triangles.
import { BufferAttribute } from 'three';

export function fitBreathField(avatar) {
  const {mesh:body, indices} = avatar.bodySurface;
  const trunk = avatar.bones.map(b => /:Spine[12]?$/.test(b.name));
  const chest = avatar.bones.find(b => b.name.endsWith(':Spine2'));
  const center = chest.matrixWorld.elements;
  let bodyField;
  for (const mesh of avatar.group.children) {
    if (mesh !== body && !mesh.name.startsWith('clothes-')) continue;
    const {position,skinIndex,skinWeight} = mesh.geometry.attributes;
    const attribute = mesh.geometry.getAttribute('breathField') ??
      new BufferAttribute(new Float32Array(position.count * 3),3);
    const field = attribute.array;
    for (let i=0; i<position.count; i++) {
      let weight = 0;
      for (let k=0; k<4; k++)
        if (trunk[skinIndex.getComponent(i,k)]) weight += skinWeight.getComponent(i,k);
      field[3*i] = weight * (position.getX(i) - center[12]);
      field[3*i+2] = weight * (position.getZ(i) - center[14]);
    }
    mesh.geometry.setAttribute('breathField', attribute);
    attribute.needsUpdate = true;
    if (mesh === body) bodyField = field;
  }
  const p = body.geometry.attributes.position;
  let flux = 0;
  for (let t=0; t<indices.length; t+=3) {
    const a=indices[t], b=indices[t+1], c=indices[t+2];
    const ux=p.getX(b)-p.getX(a), uy=p.getY(b)-p.getY(a), uz=p.getZ(b)-p.getZ(a);
    const vx=p.getX(c)-p.getX(a), vy=p.getY(c)-p.getY(a), vz=p.getZ(c)-p.getZ(a);
    const dx=bodyField[3*a]+bodyField[3*b]+bodyField[3*c];
    const dz=bodyField[3*a+2]+bodyField[3*b+2]+bodyField[3*c+2];
    flux += ((uy*vz-uz*vy)*dx + (ux*vy-uy*vx)*dz)/6;
  }
  if (!(flux > 0)) throw new Error('Invalid thorax surface orientation or skin weights');
  return 0.001 / flux;
}
