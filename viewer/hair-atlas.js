import * as T from 'three';

// Linear grayscale pigmentation plus independently filtered alpha coverage.
// Each column of the atlas is one clump, painted with reproducible curved fibres.
export function fibreAtlas() {
  const width = 256, height = 128, lanes = 4, laneWidth = width / lanes;
  const pixels = new Uint8Array(width * height * 4);
  let seed = 9731;
  const random = () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296;
  for (let lane = 0; lane < lanes; lane++) {
    for (let fibre = 0; fibre < 98; fibre++) {
      const root = random(), phase = random() * 6.28, end = .83 + .17 * random();
      const tone = .42 + .58 * random(), bend = .035 * (random() - .5);
      for (let y = 0; y < height; y++) {
        const t = y / (height - 1);
        if (t > end) break;
        const x = (.5 + (root - .5) * (.88 - .18*t) + bend * Math.sin(phase + 5*t)) * laneWidth;
        const radius = Math.min(.88, (end - t) * 48, .09+t*12);
        for (let dx = -1; dx <= 1; dx++) {
          const col = Math.round(x) + dx;
          if (col < 0 || col >= laneWidth) continue;
          const k = (y * width + lane * laneWidth + col) * 4;
          const coverage = Math.max(0, Math.min(1, radius + .45 - Math.abs(col - x)));
          if (coverage * 255 <= pixels[k+3]) continue;
          pixels.fill(Math.round(255 * tone * (.76 + .24*t)), k, k+3);
          pixels[k+3] = Math.round(255 * coverage);
        }
      }
    }
  }
  // Solid swatch for accessories.
  pixels.fill(255, 0, 4);
  const map = new T.DataTexture(pixels,width,height);
  map.generateMipmaps = true;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.magFilter = T.LinearFilter;
  map.needsUpdate = true;
  return map;
}
