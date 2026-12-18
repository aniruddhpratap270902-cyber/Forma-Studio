// Writes Yuna's shaped render mesh (rest pose) for the offline texture
// pipeline: positions, normals, UVs, MakeHuman ids and triangles.
// npm run build:yuna-mesh && node build/dump-yuna-mesh.mjs build/yuna-mesh.json
import fs from 'node:fs/promises';
import * as T from 'three';
import { HumanAvatar, loadHumanPackage } from '../viewer/vendor/human/runtime';
import { anatomy, models } from '../viewer/model-profiles';

const out = process.argv[2] ?? 'build/yuna-mesh.json';
const pkg = await loadHumanPackage('app/src/main/assets/human', {
  fetch: async url => Uint8Array.from(await fs.readFile(url)).buffer,
  loadTexture: async () => new T.Texture(),
});
const avatar = new HumanAvatar(pkg);
const p = { ...models.yuna, weight: .5, muscle: .48, height: .5 };
await avatar.setConfig({ gender: 0, faceProfile: 'yuna', softIvory: true, hair: null, clothes: [],
  muscle: .48, weight: .5, height: .5, detail: { ...anatomy('yuna', p), waist: 0, shoulders: 0 } });
const geo = avatar.bodySurface.mesh.geometry;
const pos = geo.attributes.position, nor = geo.attributes.normal, uv = geo.attributes.uv;
const round = (a, n = 5) => Array.from(a, v => +v.toFixed(n));
await fs.writeFile(out, JSON.stringify({
  position: round(pos.array.slice(0, pos.count * 3)),
  normal: round(nor.array.slice(0, nor.count * 3), 4),
  uv: round(uv.array.slice(0, uv.count * 2), 6),
  index: Array.from(avatar.bodySurface.indices),
  mh: Array.from(pkg.body.attributes._MH.array),
  full: round(avatar.positions),
  proxies: Object.fromEntries(avatar.group.children.filter(m => /^(eyes|eyebrows|eyelashes)-/.test(m.name)).map(m => [m.name.split('-')[0], {
    position: round(m.geometry.attributes.position.array), uv: round(m.geometry.attributes.uv.array, 6),
    index: Array.from(m.geometry.index.array) }])),
}));
console.log('wrote', out, pos.count, 'vertices');
