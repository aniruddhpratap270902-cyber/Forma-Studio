# Yuna rebuild: validation record

Yuna is an original adult East Asian woman (about 25–30). The reference photo
was used only for the hairstyle (No. 22, sleek low ponytail with face-framing
strands), grooming, makeup, lighting and photographic quality. Her face was not
fitted to the photograph: it comes from a head-only MakeHuman population blend
and a millimetre-scale anatomical sculpt (`viewer/yuna-face.js`).

All renders come from the real viewer bundle (`app/src/main/assets/studio.bundle.js`)
in headless Edge on an Intel Iris Xe GPU (ANGLE / D3D11):

```powershell
node tools/render-yuna.mjs validation/yuna/after
python tools/yuna_compare.py validation/yuna
```

| File | Contents |
| --- | --- |
| `six-angles.png` | Front, both three-quarter views, both profiles, back |
| `compare-angles.png` | The same six views, before (top) and after (bottom) |
| `compare-closeups.png` | Eyes, lips, nose, hairline and portrait, before and after |
| `after/` | Every view at full size, plus `temple.png` and `ponytail-back.png` |
| `animation-sheet.png`, `animation/` | Neutral, blink, smile, talk and inner-brow raise |
| `perf.json` | Frame timing and renderer counters |

`before/` was captured from the same views before any change. Its close-up
framing differs slightly, because the camera anchor was later moved to the nose tip.

## What changed

- **Head and face** (`yuna-face.js`, `model-profiles.js`): the face is shaped by an
  80/20 Asian/Caucasian population blend applied to the head only, with the
  targets' stature offset removed so the head stays on the unchanged neck.
  The sculpt adds a raised lower lid, an oval lower-face taper and a rounded
  chin. Body vertices below the shoulders do not move; this is enforced in
  `model-profiles.test.js`.
- **Skin** (`tools/yuna_skin.py`, `character-lighting.js`, `skin-detail.js`):
  Yuna has her own albedo (warm ivory, peach undertone) and a detail map
  (R roughness, G meso height, B thickness). The shaders add warmer subsurface
  wrap, transmission through thin ears, nostrils and lids, sparse irregular
  pores, and a hair-shadow tint on the scalp under the hairline. The old
  face-mask seam is gone.
- **Eyes** (`yuna-eyes.js`): procedural globes with a refracting cornea
  (IOR 1.376), a dark-brown fibrous iris with a collarette, a warm veined sclera
  and clear-coat catchlights. The globe retracts and rolls up as the lid closes
  (Bell's phenomenon), so the cornea never shows through a closed lid.
- **Facial life** (`yuna-motion.js`): blinks on a log-normal interval
  (median 3.6 s, 12% doubles) plus gaze-evoked blinks. Gaze fixations move
  between the viewer's eyes and mouth, with main-sequence saccades,
  microsaccades, drift and vergence. The upper lid follows vertical gaze.
  Breathing runs at about 14 per minute, with small micro-expressions and
  swallowing. It updates at 30 Hz and stops under reduced motion and during
  simulation.
- **Hair** (`hair.js`, Yuna-only `parted` branch): the tie is lowered to the
  nape. The temples are fuller, with a short sideburn in front of the ear and
  flat temple locks swept over the ear. The bulk is pulled back about 6 mm at
  the forehead and replaced by tapered transition locks, root hairs that rise
  onto the bulk, and 320 baby hairs (combed forward on the forehead, back at
  the temples). Flyaways are kept. Face-framing ribbons are solid and roll in
  alternate directions, so they are never edge-on from any of the six views.
  Hair physics (XPBD guides, collision, pinning) is unchanged.
- **Brows and lashes**: darkened to match the dark chocolate hair.

## Measurements

- Frame time, 900×1100 viewport with the camera orbiting: median **16.7 ms (60 fps)**.
  The p95 was 33–50 ms, measured while CPU test suites ran in parallel.
- 14 draw calls, 0.92 M triangles (including shadow passes), 24 textures.
- New assets: `yuna_female_2k.webp` 139 KB, `yuna_female_1k.webp` 58 KB,
  `yuna-detail.webp` 668 KB.
- Debug APK: 28.8 MB, built with `gradlew assembleDebug`.

## Tests

- `test:profiles` passes: the Yuna head correction stays local, repeated fits
  don't accumulate, all 28 Korean styles fit in blonde, and switching models
  restores the original mesh.
- `test:hair` and `test:hair-contact` pass.
- `test:fit` passes.
- `test:fabric` passes all 16 checks, including the sundress, cocktail dress and
  gown walk steps (7.5–7.6 mm maximum forward step). A full run takes longer than
  8 minutes.
- `test:human` fails one check: "Breast size must leave the surrounding body
  fixed" (a 0.1 mm difference). It fails identically on unmodified `HEAD`, so
  this work did not cause it.

## Known limitations

- Brows and lashes are still the MakeHuman card meshes (darkened), not
  individual strands.
- At very close range the lower lid margin shows a polygonal edge and there is
  no separate tear-line mesh.
- The forehead hairline is much softer than before, but at the hairline
  close-up you can still read the card edges of the bulk to the right of the part.
- Faint grey shading under the eyes remains from the lid geometry, even after
  the under-eye pigment was halved.
- The inner-brow-raise unit is very subtle at the portrait distance.
