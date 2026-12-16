import { CatmullRomCurve3, MathUtils, Vector3 } from 'three';

const turn = Math.PI * 2;
const {clamp, lerp, smoothstep} = MathUtils;

// Clip a single continuous shell to the hem, neckline and sleeve cuffs.
// The shoulder area has the same continuous topology as the torso, so
// bending an arm cannot separate a sleeve cap from its bodice.
export function fitBlouse({grid, ring, avatar, names, height, points, triangles, normal, vertex, faces}, tailoring) {
  const arms = ['Left', 'Right'].map(side => {
    const shoulder = avatar.bones[names.indexOf(side + 'Arm')].getWorldPosition(new Vector3());
    const elbow = avatar.bones[names.indexOf(side + 'ForeArm')].getWorldPosition(new Vector3());
    const axis = elbow.clone().sub(shoulder).normalize();
    const depth = new Vector3(0, 0, 1).addScaledVector(axis, -axis.z).normalize();
    const across = new Vector3().crossVectors(axis, depth);
    const reach = tailoring.sleeve ? shoulder.distanceTo(elbow) * tailoring.sleeve : -.002;
    return {shoulder, axis, depth, across, reach};
  });
  const halfSpan = (arms[0].shoulder.x - arms[1].shoulder.x) * .5;
  const centerZ = (arms[0].shoulder.z + arms[1].shoulder.z) * .5;
  const hem = height * .652;
  const closure = tailoring.closure === 'front' ? .25 : .75;
  const measure = point => {
    const arm = arms[point.x >= 0 ? 0 : 1];
    const offset = point.clone().sub(arm.shoulder);
    const elbowDistance = offset.dot(arm.axis);
    const horizontal = point.x / halfSpan;
    const z = (point.z - centerZ) / .092;
    const neck = z >= 0 ? tailoring.neck : tailoring.back;
    const top = neckLevel(neck, Math.abs(horizontal)) * height;
    const around = (Math.atan2(z, horizontal) / turn + 1) % 1;
    const sleeveU = (Math.atan2(offset.dot(arm.depth), offset.dot(arm.across)) / turn + 1) % 1;
    const sleeveV = smoothstep(elbowDistance, -.014, arm.reach);
    const torsoWidth = Math.abs(arm.shoulder.x) * (tailoring.sleeve ? 1.03 : .92);
    return {
      sleeveU, sleeveV, elbowDistance, around,
      v: clamp((point.y - hem) / (top - hem), 0, 1),
      cuts: [point.y - hem, top - point.y, Math.max(arm.reach - elbowDistance, torsoWidth - Math.abs(point.x))]
    };
  };
  const samples = points.map((point, nearest) => ({point, nearest, info:measure(point),
    n:new Vector3().fromBufferAttribute(normal, nearest)}));
  const results = new Map();
  function emit(sample, sleeve, wrap) {
    const {point, n, info, nearest} = sample;
    const u = (sleeve ? info.sleeveU : info.around);
    const v = sleeve ? info.sleeveV : info.v;
    const key = sample.key ?? String(nearest);
    const id = key + '/' + sleeve + '/' + wrap;
    if (results.has(id)) return results.get(id);
    const puff = (tailoring.puff ?? 0) * Math.sin(Math.PI * info.sleeveV) *
      smoothstep(info.elbowDistance, -.018, .025) * (1 + .12 * Math.cos(12 * turn * info.sleeveU));
    const placket = .0022 * Math.exp(-(((info.around - closure) / .014) ** 2));
    const shape = point.clone().addScaledVector(n, .0085 + puff + placket);
    const index = vertex(shape, nearest, sleeve ? 'sleeve' : 'top', wrap ? 1 : u, v);
    results.set(id, index);
    return index;
  }
  for (const tri of triangles) {
    let poly = Array.from(tri, id => samples[id]);
    if (poly.every(s => s.point.y < hem || s.point.y > height * .857 || s.info.elbowDistance > .32)) continue;
    for (let c = 0; c < 3 && poly.length; c++) {
      const clipped = [];
      for (let i = 0; i < poly.length; i++) {
        const a = poly[i], b = poly[(i + 1) % poly.length];
        const da = a.info.cuts[c], db = b.info.cuts[c];
        if (da >= 0) clipped.push(a);
        if ((da > 0 && db < 0) || (da < 0 && db > 0)) {
          const t = da / (da - db);
          const point = a.point.clone().lerp(b.point, t);
          const key = [a.key ?? a.nearest, b.key ?? b.nearest].sort().join('-') + ':' + c;
          const nearest = t < .5 ? a.nearest : b.nearest;
          const info = measure(point);
          info.cuts[c] = 0;
          if (c === 0) info.v = 0;
          if (c === 1) info.v = 1;
          if (c === 2) info.sleeveV = 1;
          clipped.push({point, n:a.n.clone().lerp(b.n, t).normalize(), info, nearest, key});
        }
      }
      poly = clipped;
    }
    if (poly.length < 3) continue;
    const sleeve = Boolean(tailoring.sleeve) &&
      poly.reduce((sum, s) => sum + s.info.elbowDistance, 0) / poly.length > .035 &&
      poly.reduce((sum, s) => sum + Math.abs(s.point.x), 0) / poly.length > halfSpan;
    const unwrap = poly.some(s => (sleeve ? s.info.sleeveU : s.info.around) > .82);
    const indices = poly.map(sample => emit(sample, sleeve, unwrap &&
      (sleeve ? sample.info.sleeveU : sample.info.around) < .18));
    for (let i = 2; i < indices.length; i++) faces.push(indices[0], indices[i - 1], indices[i]);
  }

  if (!tailoring.dori) return;
  // A tied cord sits above the open back. Both loops meet at the knot.
  const tieY = .752;
  const tiePoint = ([across, down, depth]) => {
    const [point, nearest] = ring(1.5 * Math.PI + across, tieY - down, .020 + depth);
    return {point, nearest};
  };
  function cord(path, gauge, panel, fray = false) {
    const points = path.map(tiePoint);
    const curve = new CatmullRomCurve3(points.map(p => p.point));
    grid(panel, 16, 8, (u, v) => {
      const at = curve.getPoint(v), tangent = curve.getTangent(v);
      const outward = new Vector3(0, 0, -1);
      const across = new Vector3().crossVectors(tangent, outward).normalize();
      const around = turn * u;
      const radius = fray ? gauge * (.32 + .68 * v) * (1 + .06 * Math.cos(6 * around)) : gauge;
      const nearest = points[Math.round(v * (points.length - 1))].nearest;
      at.addScaledVector(across, radius * Math.cos(around))
        .addScaledVector(outward, radius * Math.sin(around));
      return [at, nearest];
    });
  }
  cord([[-.86,0,-.008],[-.54,.011,0],[0,.017,.005],[.54,.011,0],[.86,0,-.008]], .0017, 'cord');
  for (const sign of [-1, 1]) {
    cord([[0,.017,.007],[sign*.22,.002,.008],[sign*.28,.012,.010],[sign*.18,.027,.011],[0,.017,.009]],
      .00145, 'cord');
    const end = sign < 0 ? .088 : .075;
    cord([[0,.017,.010],[sign*.09,.039,.009],[sign*.16,end,.007]], .0015, 'cord');
    cord([[sign*.16,end,.007],[sign*.17,end+.008,.006],[sign*.18,end+.016,.006]], .0048, 'tassel', true);
  }
}

function neckLevel(neck, x) {
  let center, rise;
  switch (neck) {
    case 'boat': center = .799; rise = smoothstep(x, .28, .63); break;
    case 'v': center = .721; rise = Math.min(1, x / .58); break;
    case 'u': center = .678; rise = smoothstep(x, .10, .64); break;
    case 'square': center = .739; rise = smoothstep(x, .40, .59); break;
    case 'sweetheart': center = .738; rise = .27 * smoothstep(x, 0, .27) + .73 * smoothstep(x, .35, .60); break;
    default: center = .755; rise = smoothstep(x, .08, .62); break;
  }
  return lerp(center, .855, rise);
}
