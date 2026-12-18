"""Offline texture pipeline for Yuna's skin.

python tools/yuna_skin.py build/yuna-mesh.json app/src/main/assets/human

Inputs: the shaped rest mesh (tools/dump-yuna-mesh.js) and the CC0 MakeHuman
young_asian_female skin atlas. Outputs, in the body UV layout:
  skins/yuna_female_2k.webp   albedo (sRGB): warm ivory complexion with
                              pigment variation, blush, periocular tone,
                              lip pigment and vermilion border, ear/nose flush.
  textures/yuna-detail.webp   R roughness, G meso relief (height), B thickness
                              (transmission through ears, nostrils, eyelids).
Every regional effect is defined on the 3D surface in a facial frame
(millimetres from the menton), so UV seams receive identical values.
"""
import json, sys, os
import numpy as np
from PIL import Image
from scipy import ndimage

mesh_path, assets = sys.argv[1], sys.argv[2]
N = 2048
rng = np.random.default_rng(22)
d = json.load(open(mesh_path))
P = np.array(d['position'], np.float64).reshape(-1, 3)
UV = np.array(d['uv'], np.float64).reshape(-1, 2)
NRM = np.array(d['normal'], np.float64).reshape(-1, 3)
IDX = np.array(d['index'], np.int64).reshape(-1, 3)
MH = np.array(d['mh'])

# ------------------------------------------------------------------ frame
def mhv(i): return P[np.where(MH == i)[0][0]]
menton = mhv(787)
head = P[(P[:, 1] > menton[1] + .03) & (P[:, 1] < menton[1] + .12) & (np.abs(P[:, 0]) < .004)]
tip = head[np.argmax(head[:, 2])]
eyes = np.array(d['proxies']['eyes']['position']).reshape(-1, 3)
eyeL, eyeR = eyes[eyes[:, 0] > 0], eyes[eyes[:, 0] < 0]
eyeC = (eyeL.max(0) + eyeL.min(0)) / 2
eye_r = (eyeL.max(0) - eyeL.min(0)).mean() / 2
print('menton', menton, 'tip', tip, 'eye center', eyeC, 'radius mm', eye_r * 1000)

# ------------------------------------------------------------ rasterize
pos = np.zeros((N, N, 3), np.float32)
nor = np.zeros((N, N, 3), np.float32)
cov = np.zeros((N, N), bool)
px = UV * N - .5
for t in IDX:
    a, b, c = px[t]
    x0, x1 = int(np.floor(min(a[0], b[0], c[0]))), int(np.ceil(max(a[0], b[0], c[0])))
    y0, y1 = int(np.floor(min(a[1], b[1], c[1]))), int(np.ceil(max(a[1], b[1], c[1])))
    x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, N - 1), min(y1, N - 1)
    if x1 < x0 or y1 < y0: continue
    den = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
    if abs(den) < 1e-12: continue
    X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1))
    l0 = ((b[1] - c[1]) * (X - c[0]) + (c[0] - b[0]) * (Y - c[1])) / den
    l1 = ((c[1] - a[1]) * (X - c[0]) + (a[0] - c[0]) * (Y - c[1])) / den
    l2 = 1 - l0 - l1
    m = (l0 >= -.02) & (l1 >= -.02) & (l2 >= -.02)
    if not m.any(): continue
    w = np.stack([l0, l1, l2], -1)[m]
    ys, xs = Y[m], X[m]
    pos[ys, xs] = w @ P[t]
    nor[ys, xs] = w @ NRM[t]
    cov[ys, xs] = True
print('rasterized coverage', cov.mean())
# Dilate attributes into the gutters so filtering at chart edges stays consistent.
dist, (iy, ix) = ndimage.distance_transform_edt(~cov, return_indices=True)
near = dist < 24
pos[near] = pos[iy[near], ix[near]]
nor[near] = nor[iy[near], ix[near]]

# ------------------------------------------------------- facial frame (mm)
X = (pos[..., 0]) * 1000
U = np.abs(X)
V = (pos[..., 1] - menton[1]) * 1000
W = (pos[..., 2] - tip[2]) * 1000
eyeU, eyeV, eyeW = abs(eyeC[0]) * 1000, (eyeC[1] - menton[1]) * 1000, (eyeC[2] - tip[2]) * 1000
tipV = (tip[1] - menton[1]) * 1000
front = np.clip((nor[..., 2] + .15) / .6, 0, 1)            # faces forward
headzone = ndimage.gaussian_filter(((V > -25) & (np.abs(X) < 120)).astype(np.float32), 2)

def g(u0, v0, su, sv, w0=None, sw=None):
    r = ((U - u0) / su) ** 2 + ((V - v0) / sv) ** 2
    if w0 is not None: r = r + ((W - w0) / sw) ** 2
    return np.exp(-r)

# ------------------------------------------------------------- base albedo
base = np.asarray(Image.open(f'{assets}/skins/young_asian_female_2k.webp').convert('RGB'), np.float32) / 255

def srgb_to_lin(c): return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
def lin_to_srgb(c): return np.where(c <= .0031308, c * 12.92, 1.055 * np.power(np.clip(c, 0, None), 1 / 2.4) - .055)
M = np.array([[.4124, .3576, .1805], [.2126, .7152, .0722], [.0193, .1192, .9505]])
WP = np.array([.95047, 1., 1.08883])
def to_lab(rgb):
    xyz = srgb_to_lin(rgb) @ M.T / WP
    f = np.where(xyz > .008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)
def from_lab(lab):
    fy = (lab[..., 0] + 16) / 116; fx = fy + lab[..., 1] / 500; fz = fy - lab[..., 2] / 200
    f = np.stack([fx, fy, fz], -1)
    xyz = np.where(f ** 3 > .008856, f ** 3, (f - 16 / 116) / 7.787) * WP
    return np.clip(lin_to_srgb(xyz @ np.linalg.inv(M).T), 0, 1)

lab = to_lab(base)
skin = cov & (lab[..., 0] > 40)
# Separate large-scale tone (painted blotches, baked lighting) from detail.
low = np.stack([ndimage.gaussian_filter(np.where(skin, lab[..., k], 0), 18) for k in range(3)], -1)
wsum = ndimage.gaussian_filter(skin.astype(np.float32), 18)[..., None] + 1e-6
low /= wsum
detail = lab - low
# Target complexion: warm ivory, peach undertone (CIELAB).
target = np.array([77.5, 9.2, 15.4])
new = target + .35 * (low - low[skin].mean(0)) + detail * np.array([.85, .8, .8])

# -------------------------------------------------- pigmentation variation
def fbm(scale_px, octaves=4, seed=0):
    r = np.random.default_rng(seed)
    out = np.zeros((N, N), np.float32); amp = 1.; tot = 0.
    for o in range(octaves):
        s = scale_px / 2 ** o
        n = ndimage.gaussian_filter(r.standard_normal((N, N)).astype(np.float32), max(s, .7))
        n /= n.std() + 1e-9
        out += amp * n; tot += amp; amp *= .55
    return out / tot
mottle = fbm(22, 4, 1)
hemo = fbm(9, 3, 2)
new[..., 0] += .9 * mottle
new[..., 1] += .55 * hemo + .25 * mottle
new[..., 2] += .45 * fbm(30, 3, 3)
# Sparse, faint melanin spots (very light freckling on nose/cheeks).
spots = (rng.random((N, N)) > .99975).astype(np.float32)
spots = ndimage.gaussian_filter(spots, 1.1) * 40
cheekzone = g(32, 82, 26, 16) + g(0, 82, 10, 12)
new[..., 0] -= 1.6 * spots * cheekzone
new[..., 2] += 1.5 * spots * cheekzone

# ---------------------------------------------------------- regional tone
fz = front * headzone
blush = g(eyeU + 8, eyeV - 26, 20, 15, eyeW - 28, 30) * fz       # malar flush
nose = g(0, tipV, 11, 9, 0, 14) * fz + .6 * g(14, tipV - 6, 6, 6) * fz  # tip and alae
chin = g(0, 12, 16, 11) * fz
undereye = g(eyeU + 1, eyeV - 12, 14, 5.5) * fz
inner = g(eyeU - 12, eyeV - 4, 6, 6) * fz                        # medial canthus
lid = g(eyeU, eyeV + 6, 15, 5) * fz
crease = g(eyeU + 1, eyeV + 10, 15, 1.8) * fz
temple = g(62, eyeV + 6, 12, 24)
forehead = g(0, eyeV + 50, 52, 28) * fz
ear = ((U > 69) & (W > eyeW - 150) & (W < eyeW - 95) & (V > eyeV - 42) & (V < eyeV + 22)).astype(np.float32)
ear = ndimage.gaussian_filter(ear, 3) * headzone
neck = (1 - ndimage.gaussian_filter((V > -5).astype(np.float32), 30)) * headzone
new[..., 1] += 8.5 * blush + 7.0 * nose + 3.5 * chin + 5.0 * ear + 4.0 * inner + 2.2 * lid
new[..., 2] += 2.0 * blush - 1.0 * nose
new[..., 0] -= 1.5 * blush + 2.5 * nose + 2.0 * undereye + 3 * inner + 2.0 * lid + 5.0 * crease + 1.5 * ear
new[..., 2] -= 1.8 * undereye                                    # violet-brown under-eye
new[..., 1] += .8 * undereye
new[..., 0] += 1.6 * forehead - 1.4 * temple
new[..., 2] += 1.8 * forehead
new[..., 1] -= 1.5 * neck

# ------------------------------------------------------------------- lips
# The source atlas paints the vermilion; use its redness as the lip mask.
a_src = ndimage.gaussian_filter(lab[..., 1], 1.0)
mouth = g(0, 45, 34, 16) * (W > -40)
lipmask = np.clip((a_src - (np.median(lab[..., 1][skin]) + 5)) / 9, 0, 1) * mouth
lipmask = ndimage.gaussian_filter(lipmask, 1.2)
lip_soft = ndimage.gaussian_filter(lipmask, 2.5)
lipcolor = np.array([61.0, 29.0, 13.5])      # natural rose-pink vermilion
fine_lines = np.sin((X / 0.9) + 1.7 * fbm(6, 2, 7)) * .5 + .5
new = new * (1 - lipmask[..., None]) + (lipcolor + np.stack([
    2.0 * fbm(4, 3, 8) - 4.5 * (fine_lines ** 3), 1.6 * fbm(6, 2, 9), .8 * fbm(5, 2, 10)], -1)) * lipmask[..., None]
# Vermilion border: slightly paler, sharper rim just outside the lip.
rim = np.clip(lip_soft - lipmask, 0, 1) * mouth
new[..., 0] += 2.5 * rim
new[..., 1] += 2.0 * rim

# ------------------------------------------------------------------ brows
# Remove painted brows; the brow cards supply the hairs.
brow = g(eyeU + 2, eyeV + 17, 24, 6) * fz
newL = new[..., 0]
smoothL = ndimage.gaussian_filter(newL, 6)
new[..., 0] = newL * (1 - brow) + (smoothL + 1.2) * brow
new[..., 0] -= 2.2 * brow                                         # fine vellus/brow skin

# ------------------------------------------------------------------ scalp
scalp = (V > eyeV + 42) & (W < eyeW - 5) | ((V > eyeV + 70))
scalp = ndimage.gaussian_filter(scalp.astype(np.float32), 4) * headzone * (1 - forehead * .0)
follicles = ndimage.gaussian_filter((rng.random((N, N)) > .993).astype(np.float32), .5) * 3
new[..., 0] -= scalp * (3.5 + 3 * follicles)
new[..., 2] -= scalp * 1.5

albedo = from_lab(new)
albedo = np.where(cov[..., None] | near[..., None], albedo, base)
os.makedirs(f'{assets}/skins', exist_ok=True)
Image.fromarray((albedo * 255 + .5).astype(np.uint8)).save(f'{assets}/skins/yuna_female_2k.webp', quality=92, method=6)
Image.fromarray((albedo * 255 + .5).astype(np.uint8)).resize((1024, 1024), Image.LANCZOS).save(
    f'{assets}/skins/yuna_female_1k.webp', quality=92, method=6)

# --------------------------------------------------------- detail texture
# Roughness: oilier T-zone and lips, matte cheeks and body.
rough = np.full((N, N), .62, np.float32)
tzone = (g(0, eyeV + 45, 28, 22) + g(0, tipV + 8, 10, 22) + .7 * g(0, 18, 13, 10)) * fz
rough -= .17 * np.clip(tzone, 0, 1)
rough += .06 * blush
rough = rough * (1 - lipmask) + .40 * lipmask
rough += .05 * mottle
rough = np.clip(rough, .3, .85)
# Meso relief (height, 0.5 = neutral): lip lines, fine periocular creases,
# subtle nasolabial and mental fold, vellus ridging on the forehead.
h = np.zeros((N, N), np.float32)
h -= .35 * lipmask * (fine_lines - .5) * 2
uE = U - eyeU; vE = V - eyeV
crow = np.exp(-((uE - 21) / 5) ** 2 - (vE / 9) ** 2) * fz * (np.sin(vE * 1.9 + uE * .4) * .5 + .5)
h -= .18 * crow
lower_lid_line = np.exp(-((vE + 10.5) / 1.1) ** 2 - (uE / 12) ** 2) * fz
h -= .35 * lower_lid_line
nasolabial = np.exp(-(((U - (14 + .55 * (tipV - V))) / 2.8) ** 2) - ((V - (tipV - 22)) / 12) ** 2) * fz * (V < tipV - 4)
h -= .25 * nasolabial
mental = np.exp(-((V - 26) / 2.2) ** 2 - (U / 12) ** 2) * fz
h -= .15 * mental
h += .12 * fbm(3, 2, 11) * fz
h += .10 * fbm(2, 1, 12)
height = np.clip(.5 + .5 * h, 0, 1)
# Thickness for transmission: ears thin, nostril wings and eyelids thin.
thin = np.clip(1.25 * ear + .6 * g(14, tipV - 6, 5, 5) * fz + .5 * lid, 0, 1)
detailmap = np.stack([rough, height, 1 - thin], -1)
detailmap = np.where(cov[..., None] | near[..., None], detailmap, np.array([.62, .5, 1.]))
Image.fromarray((detailmap * 255 + .5).astype(np.uint8)).save(f'{assets}/textures/yuna-detail.webp', quality=95, method=6)

# Landmarks for the runtime (eye, strands) and documentation.
json.dump({'menton': menton.tolist(), 'noseTip': tip.tolist(), 'eyeCenter': eyeC.tolist(), 'eyeRadius': eye_r},
          open('build/yuna-landmarks.json', 'w'))
print('done')
