"""Repair the MakeHuman scalp in decoded RGB. Supply original skins, fitted body UV JSON and output directory."""
from pathlib import Path
import json
import sys
import numpy as np
from scipy.ndimage import distance_transform_edt
from PIL import Image, ImageDraw, ImageFilter

source, mapping, destination = map(Path, sys.argv[1:])
data = json.loads(mapping.read_text())
xyz = np.array(data['p']).reshape(-1, 3)
uv = np.array(data['uv']).reshape(-1, 2)
faces = np.array(data['tri']).reshape(-1, 3)
head = np.array([data['bones'][i].endswith('Head') for i in data['joint']])
destination.mkdir(parents=True, exist_ok=True)

for path in source.glob('*_female_2k.webp'):
    photo = Image.open(path).convert('RGB')
    w, h = photo.size
    mask = Image.new('L', photo.size)
    draw = ImageDraw.Draw(mask)
    island = Image.new('L',photo.size)
    chart = ImageDraw.Draw(island)
    for face in faces[head[faces].all(axis=1)]:
        x, y, z = xyz[face].mean(axis=0)
        # Restrict to the main head UV island. Ears and small facial islands are independent.
        if uv[face, 0].mean() < .615:
            continue
        polygon = [tuple(v) for v in uv[face] * [w-1,h-1]]
        chart.polygon(polygon,fill=255)
        front = np.clip((z + .003) / .135, 0, 1)
        boundary = 1.475 + .134 * front
        strength = np.clip((y - boundary) / .015, 0, 1)
        if strength:
            draw.polygon(polygon, fill=round(255*strength))
    # Extend the boundary value before filtering. Treating neighbouring UV
    # padding as zero leaves a dark line along the rear sagittal seam.
    gap, nearest = distance_transform_edt(np.asarray(island)==0,return_indices=True)
    extrapolated = np.asarray(mask)[nearest[0],nearest[1]]
    padded = np.where(gap<w*.02,extrapolated,0).astype('uint8')
    smooth = np.asarray(Image.fromarray(padded).filter(ImageFilter.GaussianBlur(w*.004)))
    mask = Image.fromarray(np.where(gap<4,smooth,0).astype('uint8'))
    # The forehead patch lies above the eyebrows on the central meridian.
    donor = np.asarray(photo.crop((int(.79*w),int(.501*h),int(.806*w),int(.526*h))), dtype=float)
    rgb = np.asarray(photo)
    dw, dh = donor.shape[1], donor.shape[0]
    def reflect(index, size):
        return size-1-np.abs(index % (2*size-2) - (size-1))
    yy, xx = np.indices((h,w))
    pores = donor[reflect(yy,dh),reflect(xx,dw)]-donor.mean(axis=(0,1))
    base = donor.mean(axis=(0,1))
    soft = np.asarray(photo.filter(ImageFilter.GaussianBlur(w*.014)), dtype=float)
    repair = base + np.clip(soft-base,-15,10)*.28 + pores*.53
    blend = np.asarray(mask, dtype=float)[:,:,None]/255
    result = np.round(rgb*(1-blend)+repair*blend).clip(0,255).astype('uint8')
    out = destination/path.name
    Image.fromarray(result).save(out,lossless=True,method=4)
    decoded = np.asarray(Image.open(out).convert('RGB'))
    assert np.array_equal(decoded[blend[:,:,0]==0],rgb[blend[:,:,0]==0])
    print(path.name, 'changed pixels', np.any(decoded!=rgb,axis=2).sum(), 'of',w*h)
