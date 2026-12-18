# Female character rendering

## Reference status

The requested sources were the creator’s Instagram and YouTube profiles. The Instagram profile was inaccessible during review and the YouTube profile returned its page shell. I could not verify a dated, authorized adult photo set from those sources. The implementation uses the studio’s generic adult character. It includes no measured or visually estimated characteristics of the requested subject. A usable input for reconstruction is a dated, authorized set of neutral front, left and right profile, and three-quarter portraits, plus clothed standing views for any requested body adjustments. [Instagram](https://www.instagram.com/subhaslyf/) · [YouTube](https://www.youtube.com/@subhaback)

## Existing architecture

The Java Activity serves packaged assets to an Android WebView. Three.js r185 uses WebGL 2, environment and directional lighting, and shadow maps. The body GLB has 14,517 render vertices and 26,756 triangles. Its UV-split vertices map back to the 19,158-vertex shaping mesh. `shapes.bin` stores 238 sparse targets, including 34 facial targets. Four expressions are bound at runtime, including bilateral eyelid closure. The 52-joint skeleton uses four skin influences per vertex. Clothes, eyebrows, lashes, the high-poly eyes, teeth, and tongue are separate fitted proxies. The body GLB has no animation clips. Runtime systems drive pose, blinking and expressions.

The shape sliders refit the body, joints, and proxies. The same fitted body feeds garment contact, the breathing displacement field, virtual skin press, and the separate moving hair guides. Hairstyles attach to the bald scalp and use the existing card atlas, geometric LOD, strand lighting, contact field, wind input, and guide dynamics. See [human simulation architecture](HUMAN_SIMULATION_ARCHITECTURE.md), [hair implementation](HAIR_PROGRESS.md), and [hair validation](HAIR_VALIDATION.md) for their performance and modelling assumptions.

## Materials and Android integration

The skin now uses a dielectric physical material with reduced specular intensity. It retains the existing WebP base-colour atlases, regional roughness, and tiled pore normal map. The runtime honours `normalMaps` for pores during preload, first fit, and texture reload, and refreshes the maps at the active texture tier. The eye proxy uses a rougher base with a smoother clearcoat approximation of surface moisture. Both changes use the existing textures and draw calls. The coefficients are visual tuning values. The eye coat is applied across the proxy surface and provides no optical refraction. Separate corneal geometry, gaze control, dynamic pupils, tear-film geometry, facial hair, and subsurface transport remain open.

The editable material source is `viewer/vendor/human/runtime.ts`. The Android bundle is generated through `npm run bundle`. There are no newly generated mesh or texture files in this change. The retained MakeHuman and MPFB assets and their attribution are listed in the [asset license inventory](app/src/main/assets/licenses/LICENSE.ASSETS.md). Existing scalp texture and hair asset routines are documented in [hair implementation](HAIR_PROGRESS.md).

## Reconstruction tooling reviewed

- MediaPipe Face Landmarker exposes 478 image-normalized landmarks. It is suitable for obtaining landmark observations for offline fitting. Camera pose and scale still need to be solved across views, and image-relative depth is insufficient for metric reconstruction. [Google Face Landmarker](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker) · [Face Mesh V2 model card](https://storage.googleapis.com/mediapipe-assets/Model%20Card%20MediaPipe%20Face%20Mesh%20V2.pdf)
- FLAME 2023 Open is available under CC BY 4.0. Using it as an intermediate model would require correspondence and deformation transfer to the current MakeHuman topology. Earlier FLAME versions have research-specific terms. [FLAME release and terms](https://flame.is.tue.mpg.de/)
- DECA and MICA carry noncommercial restrictions. Their output topology would likewise require transfer to the existing rig. [DECA terms](https://github.com/yfeng95/DECA#license) · [MICA license](https://raw.githubusercontent.com/Zielon/MICA/master/LICENSE)
- Blender Python is an option for offline mesh inspection, deformation transfer, and glTF export. The material changes compile through the project’s current JavaScript bundle. The Blender Python documentation was inaccessible during this review.

## Validation results

The Android debug APK built offline. Gradle’s unit-test task reported `NO-SOURCE`. The Node hair, hair-contact, human, and fabric suites passed. The hair suite exercised 100 switches across 86 catalogue entries. Four groom contact tests reported peak estimated penetration of 0.99 mm and zero sampled vertices deeper than 6 mm.

After bundling, run `node tools/check-character-materials.mjs PATH_TO_CHROMIUM` to capture front, three-quarter, and profile views in `build/character-validation`. The three captures were inspected and Chromium reported no JavaScript or WebGL shader errors during the capture. The existing groom still shows visible card bands in profile. This pass covers the default pose and studio lighting on desktop SwiftShader. Android hardware performance, other lighting conditions, expressive visual checks, and reference-based landmark errors remain unverified. ADB showed no attached device.
