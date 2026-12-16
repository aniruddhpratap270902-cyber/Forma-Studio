import * as T from 'three';
import { fabricUV, makeFabric } from './wardrobe-fabric';
import { fitBlouse } from './wardrobe-blouse';

const turn = Math.PI * 2;
const directions = Array.from({length:32}, (_, i) => {
  const angle = turn * i / 32;
  return [Math.cos(angle), Math.sin(angle)];
});
const lerp = T.MathUtils.lerp;
const fullSkirt = new Set(['saree', 'lehenga']);

// Fit each fabric panel to cross-sections of the rest mesh, then inherit
// weights from its contact points so it moves with the shaped, posed model.
export function fitWardrobe(avatar, style) {
  const {mesh: body, indices} = avatar.bodySurface;
  const {position, normal, skinIndex, skinWeight} = body.geometry.attributes;
  const height = avatar.metrics().height;
  const names = avatar.bones.map(bone => bone.name.split(':').at(-1));
  const points = Array.from({length:position.count}, (_, i) =>
    new T.Vector3().fromBufferAttribute(position, i));
  const boneAt = points.map((_, i) => names[skinIndex.getX(i)]);
  const triangles = [];
  for (let i = 0; i < indices.length; i += 3) triangles.push(indices.slice(i, i + 3));

  const coordinates = [], uv = [], faces = [], joints = [], weights = [];
  function vertex(point, nearest, panel, u, v) {
    const index = coordinates.length / 3;
    coordinates.push(point.x, point.y, point.z);
    uv.push(...fabricUV(panel, u, v, style.tailoring));
    for (let k = 0; k < 4; k++) {
      joints.push(skinIndex.getComponent(nearest, k));
      weights.push(skinWeight.getComponent(nearest, k));
    }
    return index;
  }
  function grid(panel, rows, columns, sample, trim = 0) {
    const start = coordinates.length / 3;
    for (let row = 0; row <= rows; row++) {
      for (let col = 0; col <= columns; col++) {
        const u = col / columns, v = row / rows;
        const [point, nearest] = sample(u, v);
        vertex(point, nearest, panel, u, lerp(trim, 1 - trim, v));
        if (row && col) {
          const d = start + row * (columns + 1) + col, a = d - columns - 2;
          faces.push(a, d - 1, d, a, d, a + 1);
        }
      }
    }
  }

  const horizontal = (keep) =>
    sectionSampler(points, triangles, keep, new T.Vector3(), new T.Vector3(0, 1, 0),
      new T.Vector3(1, 0, 0), new T.Vector3(0, 0, 1));
  const torso = horizontal(i => !/Arm|Hand|Shoulder/.test(boneAt[i]));
  function ring(angle, fraction, clearance) {
    const level = Math.min(.824, fraction);
    const [point, nearest] = torso(level * height, angle, clearance);
    point.y = fraction * height;
    return [point, nearest];
  }

  const separate = fullSkirt.has(style.cut);
  const tunic = style.cut === 'kurti';
  const waist = style.cut === 'saree' ? .597 : .575;
  grid('main', 32, 48, (u, v) => {
    const angle = turn * u;
    const front = Math.max(0, Math.sin(angle));
    const side = Math.abs(Math.cos(angle));
    const top = separate ? waist : neckline(style.cut, angle);
    const hem = style.hem + (style.asymmetry ?? 0) * front * (.5 + .5 * Math.cos(angle));
    const slit = style.sideSlits ? side ** 30 * .069 * (1 - v) ** 3 : 0;
    const level = lerp(hem, top, v) + slit;
    const spread = Math.max(0, (.58 - level) / (.58 - style.hem));
    const pleats = Math.cos((style.cut === 'saree' ? 16 : 12) * angle);
    const folds = style.fold * pleats * (style.cut === 'saree' ? .45 + .55 * front ** 8 : 1);
    const ruffle = style.ruffle ? .016 * Math.cos(16 * angle + 24 * v) * (1 - v) ** 2 : 0;
    const [point, nearest] = ring(angle, Math.max(.53, level),
      .014 + spread * (style.flare * spread ** .25 + folds + ruffle));
    point.y = level * height;
    return [point, nearest];
  });

  if (style.tailoring) {
    fitBlouse({
      avatar, names, grid, ring, height, points, triangles, normal, vertex, faces
    }, style.tailoring);
  } else if (separate) {
    grid('top', 8, 40, (u, v) => {
      const angle = turn * u;
      const bottom = .655 + .011 * Math.max(0, Math.sin(angle));
      return ring(angle, lerp(bottom, neckline('blouse', angle), v), .013);
    });
  }

  if (separate && !style.tailoring || style.straps) {
    const width = style.straps ?? .25;
    for (const side of style.cut === 'oneShoulder' ? [-1] : [-1, 1]) {
      grid('top', 14, 5, (u, v) => {
        const angle = (side > 0 ? 0 : Math.PI) + (side > 0 ? 1 : -1) * lerp(1.02, -1.03, v);
        const edge = neckline(separate ? 'blouse' : style.cut, angle);
        const bend = Math.sin(Math.PI * v);
        const level = lerp(edge - .023, .828, bend ** .60);
        return ring(angle + (u - .5) * width * (1 - .27 * bend), level, .021);
      });
    }
  }

  if (style.drape) {
    const path = style.cut === 'saree'
      ? [[.54, .585], [1.28, .637], [2.00, .739], [2.76, .820], [3.45, .820], [4.08, .655], [4.25, .405]]
      : [[.62, .573], [1.36, .628], [2.02, .733], [2.76, .820], [3.45, .820], [4.02, .678], [4.36, .479]];
    const curve = new T.SplineCurve(path.map(([angle, level]) => new T.Vector2(angle, level)));
    grid('drape', 30, 14, (u, v) => {
      const {x:angle, y:level} = curve.getPoint(v);
      const tangent = curve.getTangent(v).multiply(new T.Vector2(.14, height)).normalize();
      const width = style.drape * (.14 + .05 * v);
      const across = (u - .5) * width;
      const ripples = (.003 + (style.ruffle ? .012 : .004) * (1 - v)) * Math.cos(turn * u * 3);
      const sampleY = Math.min(.837, level + tangent.x * across / height);
      const [point, nearest] = ring(angle - tangent.y * across / .14, Math.max(.56, sampleY),
        .035 + ripples + Math.max(0, .60 - sampleY) * .39);
      point.y = sampleY * height;
      return [point, nearest];
    });
  }

  if (style.sleeve) {
    for (const side of ['Left', 'Right']) {
      const shoulder = avatar.bones[names.indexOf(side + 'Arm')].getWorldPosition(new T.Vector3());
      const elbow = avatar.bones[names.indexOf(side + 'ForeArm')].getWorldPosition(new T.Vector3());
      const axis = new T.Vector3().subVectors(elbow, shoulder).normalize();
      const depth = new T.Vector3(0, 0, 1).addScaledVector(axis, -axis.z).normalize();
      const across = new T.Vector3().crossVectors(axis, depth);
      const arm = sectionSampler(points, triangles, i => boneAt[i].startsWith(side) && /Arm|Shoulder/.test(boneAt[i]),
        shoulder, axis, across, depth);
      grid(tunic ? 'main' : 'top', 12, 24, (u, v) =>
        arm(lerp(.004, shoulder.distanceTo(elbow) * style.sleeve, v), turn * u, .013), .12);
    }
  }

  if (tunic) {
    for (const sign of [-1, 1]) {
      const leg = horizontal(i => sign * points[i].x > 0);
      const cuff = style.trouserFlare ? .086 : .108;
      grid('trousers', 22, 24, (u, v) =>
        leg(lerp(cuff, .476, v) * height, turn * u,
          .011 + (style.trouserFlare ?? 0) * (1 - v) ** 1.8));
    }
  }

  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(coordinates, 3));
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geometry.setAttribute('skinIndex', new T.Uint16BufferAttribute(joints, 4));
  geometry.setAttribute('skinWeight', new T.Float32BufferAttribute(weights, 4));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();
  const material = new T.MeshStandardMaterial({
    map:makeFabric(style), roughness:style.roughness ?? .69, side:T.DoubleSide
  });
  const mesh = new T.SkinnedMesh(geometry, material);
  mesh.name = 'clothes-wardrobe';
  mesh.frustumCulled = false;
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.bind(body.skeleton, body.bindMatrix);
  return mesh;
}

function neckline(cut, angle) {
  const front = Math.max(0, Math.sin(angle)), shoulder = Math.abs(Math.cos(angle));
  switch (cut) {
    case 'kurti': return .757 + .065 * shoulder ** 2 - .036 * front ** 12;
    case 'wrap': return .755 + .063 * shoulder ** 2 - .051 * front ** 4;
    case 'scoop': return .774 - .042 * front ** 4;
    case 'oneShoulder': return .769 - .037 * Math.cos(angle);
    default: return .774 - .027 * front ** 3;
  }
}

function sectionSampler(points, triangles, keep, origin, normal, axisX, axisZ) {
  const local = points.map(point => {
    const offset = point.clone().sub(origin);
    return [offset.dot(axisX), offset.dot(axisZ), offset.dot(normal)];
  });
  const included = points.map((_, i) => keep(i));
  const edges = new Map();
  for (const tri of triangles) {
    if (!tri.every(i => included[i])) continue;
    for (let k = 0; k < 3; k++) {
      const a = Math.min(tri[k], tri[(k + 1) % 3]), b = Math.max(tri[k], tri[(k + 1) % 3]);
      edges.set(a * points.length + b, [a, b]);
    }
  }
  const cache = new Map();
  return (level, angle, clearance) => {
    const key = Math.round(level * 400);
    let section = cache.get(key);
    if (!section) {
      const slice = key / 400, contacts = [];
      for (const [a, b] of edges.values()) {
        const [ax, az, ay] = local[a], [bx, bz, by] = local[b];
        if ((ay > slice) === (by > slice)) continue;
        const t = (slice - ay) / (by - ay);
        contacts.push([lerp(ax, bx, t), lerp(az, bz, t), t < .5 ? a : b]);
      }
      const center = [0, 1].map(k =>
        (Math.min(...contacts.map(p => p[k])) + Math.max(...contacts.map(p => p[k]))) * .5);
      const hull = directions.map(([dx, dz]) =>
        Math.max(...contacts.map(([x, z]) => (x - center[0]) * dx + (z - center[1]) * dz)));
      section = {contacts, center, hull};
      cache.set(key, section);
    }
    const {contacts, center, hull} = section;
    const dx = Math.cos(angle), dz = Math.sin(angle);
    let radius = Infinity;
    directions.forEach(([x, z], i) => {
      const dot = x * dx + z * dz;
      if (dot > .001) radius = Math.min(radius, hull[i] / dot);
    });
    const x = center[0] + radius * dx, z = center[1] + radius * dz;
    let nearest, best = Infinity;
    for (const [sx, sz, id] of contacts) {
      const distance = (sx - x) ** 2 + (sz - z) ** 2;
      if (distance < best) {
        best = distance;
        nearest = id;
      }
    }
    const point = origin.clone().addScaledVector(normal, level)
      .addScaledVector(axisX, x + clearance * dx).addScaledVector(axisZ, z + clearance * dz);
    return [point, nearest];
  };
}
