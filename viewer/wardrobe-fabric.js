import { Color, DataTexture, LinearFilter, LinearMipmapLinearFilter, SRGBColorSpace } from 'three';

const size = 256;
const panels = ['main', 'top', 'drape', 'trousers'];
const tailoredPanels = [...panels, 'sleeve', 'cord', 'tassel'];

export function fabricUV(panel, u, v, tailoring) {
  const layout = tailoring ? tailoredPanels : panels;
  const width = tailoring ? size * 2 : size;
  return [(1.5 + (width - 3) * u) / width, (layout.indexOf(panel) + (1.5 + (size - 3) * v) / size) / layout.length];
}

export function makeFabric(style) {
  const layout = style.tailoring ? tailoredPanels : panels;
  const width = style.tailoring ? size * 2 : size;
  const data = new Uint8Array(width * size * layout.length * 4);
  const fabric = new Color(style.fabric), accent = new Color(style.accent);
  const contrast = new Color(style.blouse ?? style.fabric);
  const color = new Color();
  const thread = contrast.clone().lerp(accent, .58);
  layout.forEach((panel, row) => {
    const isBlouse = panel === 'top' || panel === 'sleeve';
    const base = isBlouse || panel === 'trousers' ? contrast : fabric;
    const pattern = isBlouse && style.tailoring ? style.tailoring.weave : style.weave;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < width; x++) {
        const u = (x + .5) / width, v = (y + .5) / size;
        const border = panel === 'drape' ? Math.min(u, 1-u, v, 1-v) : Math.min(v, 1-v);
        const band = panel === 'drape' || panel === 'main' &&
          (style.cut === 'saree' || style.cut === 'lehenga' || style.cut === 'kurti' && v < .5);
        const stripe = band && (border < .013 || border > .026 && border < .058);
        const stitch = band && border > .066 && border < .087 && (x + y) % 6 < 3;
        const repeatU = panel === 'drape' ? 4 : 12;
        const repeatV = panel === 'drape' ? 12 : 9;
        const stagger = Math.floor(v * repeatV) % 2 * .5;
        const dx = (u * repeatU + stagger) % 1 - .5;
        const dy = v * repeatV % 1 - .5;
        const r = Math.hypot(dx, dy), theta = Math.atan2(dy, dx);
        let motif = 0;
        switch (pattern) {
          case 'brocade': motif = r < .13 + .10 * Math.cos(theta * 4) ? .84 : 0; break;
          case 'checks': motif = Math.abs(dx) < .08 || Math.abs(dy) < .065 ? .36 : 0; break;
          case 'bandhani': motif = Math.abs(r - .17) < .065 ? .88 : 0; break;
          case 'floral': motif = r < .17 + .10 * Math.cos(theta * 5) ? .70 : 0; break;
          case 'mirrors': motif = Math.abs(dx) + Math.abs(dy) < .22 ? .85 : 0; break;
        }
        const embroidery = stripe ? .94 : stitch ? .65 : motif * (panel === 'trousers' ? 0 : isBlouse && style.tailoring ? .55 : 1);
        const weave = .96 + .045 * ((x + y) % 2) + .018 * Math.sin(x * 1.7 + y * .6);
        color.copy(base).lerp(accent, embroidery).multiplyScalar(weave);
        if (isBlouse && style.tailoring) {
          const piped = panel === 'sleeve' ? 1 - v : Math.min(v, 1 - v);
          const cuff = panel === 'sleeve' && style.tailoring.sleeve > 0;
          if (piped < .016 || cuff && piped > .049 && piped < .061) color.lerp(accent, .75);
          if (cuff && piped > .017 && piped < .049) color.lerp(accent, .30 + motif * .40);
          if (piped > .020 && piped < .029 && x % 7 < 4) color.lerp(thread, .67);
          if (panel === 'top') {
            shadeBodice(color, accent, thread, u, v, style.tailoring.closure);
          }
        }
        if (panel === 'cord') color.copy(thread).multiplyScalar(.78 + .22 * Math.cos(Math.PI * 2 * (4 * u - 12 * v)));
        if (panel === 'tassel') color.copy(v < .30 ? accent : thread)
          .multiplyScalar(.78 + .21 * Math.cos(Math.PI * 2 * (v < .30 ? 8 * v : 17 * u)));
        color.convertLinearToSRGB();
        const i = 4 * ((row * size + y) * width + x);
        data[i] = Math.min(255, color.r * 255);
        data[i+1] = Math.min(255, color.g * 255);
        data[i+2] = Math.min(255, color.b * 255);
        data[i+3] = 255;
      }
    }
  });
  const texture = new DataTexture(data, width, size * layout.length);
  texture.colorSpace = SRGBColorSpace;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function shadeBodice(color, accent, thread, u, v, closure) {
  const front = u < .5;
  const mid = front ? .25 : .75;
  const fromCenter = Math.abs(u - mid);
  // Curved princess seams and small broken topstitches run up the panels.
  const seam = Math.abs(fromCenter - (.083 - .024 * Math.sin(Math.PI * v) + .037 * v ** 3));
  if (seam < .0028) color.multiplyScalar(.76);
  if (seam > .0028 && seam < .0050 && Math.floor(v * 70) % 3 !== 0) color.lerp(thread, .25);
  if (front !== (closure === 'front') || fromCenter > .016) return;
  const across = (u - mid) * 510;
  if (across > -6 && across < 6) color.multiplyScalar(.76 + .20 * (across + 6) / 12);
  if (across < -5 && Math.floor(v * 70) % 3 !== 0) color.lerp(thread, .52);
  if (v < .11 || v > .90) return;
  const along = ((v - .12) * 5 % 1 - .5) * 45;
  const eye = Math.abs(Math.hypot((across + 2) * .85, along) - 2.3) < .72;
  const hook = across >= -.3 && across <= 4.5 && Math.abs(along - Math.max(0, across - 2.5) * .86) < .65;
  if (hook || eye) color.lerp(accent, along >= 0 ? .55 : .92);
}
