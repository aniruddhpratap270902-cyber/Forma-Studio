# FormaStudio character realism — research and implementation brief

## Recommended first build

Build one convincing, editable Priya on FormaStudio’s existing body and rig. Use the original Priya already in the project as the first comparison. If it captures her identity well, transfer its distinctive geometry and appearance to the editable head. If it falls short, commission or license one scan-quality head before investing in a whole character catalog. Keep Android rendering local and preserve body shaping, posing, garment changes, and fabric tearing.

This is a research handoff dated December 7, 2026. The upgrades and comparisons below are proposed work. Previous changes addressed a floating hairstyle, shared pose and garment state across editor sections during a session, and releasable shoulder attachments. Verify those behaviors in the current checkout.

## Why the characters still look similar

The fitting room builds a shared MakeHuman-derived studio avatar and applies character-specific presets. Original GLB opens a separate viewer. Selecting Priya in the fitting room gives the user the studio face adjusted toward Priya, plus her hairstyle. Improving each identity’s facial geometry offers a larger opportunity than another round of hair and skin-color presets. [Editable studio](viewer/studio.js) · [Original-character viewer](viewer/character-preview.js)

The original Priya GLB is 39.7 MiB and contains eight embedded images, skinning, and 52 morph targets on its head mesh. The mesh named Body has about 1,900 position vertices and occupies the head region. The separate skin mesh covers a smaller part of the figure, and the outfit supplies much of the visible silhouette. Olivia, Emma, and Sophia also have distinct original head geometry. Inspect the actual meshes and confirm source and derivative-use rights before incorporating them into a release.

Fabric Lab needs continuous skin behind a torn shirt. The editable body supplies that surface for rendering and collision and already follows the shape controls and skeleton. Fitting a new likeness to this body preserves valuable existing work. [Human runtime](viewer/vendor/human/runtime.ts) · [Fabric session](viewer/fabric-session.js) · [Cloth solver](viewer/cloth.mjs)

## First experiment — three versions of Priya

1. **A — Current editable Priya.** Capture the production fitting room before making changes.
2. **B — Original GLB Priya.** Match focal length, apparent head size, eye height, environment, exposure, light direction, and resolution to A. Capture front, three-quarter, true profile, and back. Inspect the forehead-to-nose transition, lip projection, chin, cheek volume, eyelids, ears, and hairline. A silhouette crop isolates shape from texture.
3. **C — Improved editable Priya.** If B has the better profile and usable rights, fit the studio facial vertices to it and bake transferable detail. Preserve the neck connection, expressions, and editable body. If both heads fall short, use a scan-quality identity fitted to the studio topology. Repeat the same captures in the actual editor.

Use the results to choose the investment. If matched lighting closes much of the gap, ship that improvement first. If the profile still looks wrong, spend the next effort on geometry. Evaluate each major change separately so the result can guide the next character.

## Six changes with visible payoffs

| Area | What to build | How to judge it |
|---|---|---|
| Facial structure | Fit identity-specific facial geometry, including natural asymmetry, eyelid contours, ears, and the jaw. Match skin color and normals across the neck. For a commissioned identity, request neutral multi-angle references and expression references. | Turn from front to profile, tilt the head, blink, and smile. Verify likeness and neck continuity. |
| Skin | The runtime already has pores, regional roughness, and a physical skin material. Add face-specific base color with photographed lighting removed, fine normals, and different roughness or reflection on lips, nose, cheeks, and forehead. Then trial a mobile approximation of light scattering around the ears and shadow transitions. | Move a broad light around a stationary face. Highlights should travel, shadow detail should respond to the light, and pores should remain subtle. |
| Eyes and eyelids | Build on the existing eye clearcoat. Fit lids to the eyeballs, shape the corneal highlight above the iris, add a narrow tear line and soft upper-lid shadow, and align the lashes. | Slow blink, sideways glance, and three-quarter close-up. Inspect for floating lashes, gaps, and fixed highlights. |
| Hair | Fit the scalp layer and visible part to Priya. Establish the silhouette with overlapping locks. Use finer hair cards around temples, forehead, ears, and nape. | Orbit against light and dark backgrounds and tilt the head. Watch for visible card edges, flashes of scalp, and intersections at the shoulders. |
| Posed anatomy | Add pose-driven corrective shapes where raising an arm collapses the armpit or twisting the wrist loses volume. Drive the visible body and garment collision surface from the corrected pose. | Raise the hand, bend the elbow, orbit the shoulder, and tear the sleeve away. Inspect both the garment and the newly exposed anatomy. |
| Lighting and Android visibility | Try a photographic studio environment and a broad key light. Keep exposure consistent across identities. Prioritize face texture detail at close range and evaluate GPU-compressed textures with special attention to hair alpha. | Compare full body and close-up while orbiting. Record sustained frame time, resolution, memory, load time, and heating with Fabric Lab running on the same phone. |

USC’s Digital Emily work demonstrates how polarized capture separates facial color from surface reflection. Digital Ira provides a reference for skin and eyes under changing illumination. Poly Haven offers a CC0 studio environment, and Three.js supports KTX2 textures transcoded to supported GPU formats. [Digital Emily](https://vgl.ict.usc.edu/Research/DigitalEmily/) · [Digital Ira](https://vgl.ict.usc.edu/Research/DigitalIra/digitalIraPoster.pdf) · [Studio HDRI](https://polyhaven.com/a/pav_studio_03) · [Three.js KTX2Loader](https://threejs.org/docs/pages/KTX2Loader.html)

## Production routes

**Transfer the existing original head.** This is the quickest experiment with the project’s own files. Inspect source rights, profile quality, expressions, and eye geometry at actual app zoom. Fitting the studio topology to the better identity preserves a starting point for existing expressions and the neck seam.

**Commission or license a scan-quality head.** This is the preferred production route for offline Android if the existing head is insufficient. Specify a rig-compatible head, source mesh, relightable skin maps, expression references, mobile-ready output, and rights covering end-user customization and distribution. Budget artist time for the eyes, hairline, neck transition, morphs, and texture baking. Evaluate one finished identity before commissioning more.

**Use MetaHuman as an authoring pipeline.** Epic supports conforming a MetaHuman identity from a scan and permits MetaHumans in other engines under its terms. The published Android guidance lists hair cards, LOD 3, and a maximum texture size of 2048. Prototype one character in FormaStudio to establish the cost of rebuilding materials, transferring expressions, and fitting wardrobes. [Mesh to MetaHuman](https://dev.epicgames.com/documentation/metahuman/from-mesh?lang=en-US) · [Mobile specifications](https://dev.epicgames.com/documentation/en-us/metahuman/platform-support-and-lod-specifications-for-metahumans) · [License](https://www.metahuman.com/license)

**Use Character Creator and Headshot.** These offer an artist-oriented route from photos or scans to rigged heads, skin materials, facial profiles, and mobile Game Base exports. Reallusion’s content EULA explicitly lists in-app character generation and modular avatar catalogs among Enterprise License uses. Confirm coverage for FormaStudio’s actual customization workflow before purchasing assets. [Scan workflow](https://www.reallusion.com/character-creator/3d-scan.html) · [Headshot](https://www.reallusion.com/character-creator/headshot/download.html) · [Game Base export](https://manual.reallusion.com/character-creator-4/Content/ENU/4.0/05_Character/Creating_Game_Base_from_Creation_Base.htm) · [Content EULA](https://www.reallusion.com/Content/EULA/EULA.htm)

**Stream a high-end Unreal character.** Server-side rendering offers the highest visual ceiling among these routes if online use is acceptable. An optional portrait or presentation mode is a smaller experiment than migrating the entire editor. Budget GPU sessions, measure touch latency, and define how pose, garment shape, and tears reach the remote renderer. [Epic Pixel Streaming](https://dev.epicgames.com/documentation/unreal-engine/pixel-streaming-in-unreal-engine?lang=en-US)

## Where AI helps

- **Multi-view capture and face fitting** are the most useful AI-assisted investments for likeness. Capture an authorized subject under controlled lighting, including both profiles and a neutral face. Fit a consistent facial topology and compare against views withheld during fitting. [Epic identity fitting](https://dev.epicgames.com/documentation/metahuman/from-mesh?lang=en-US) · [Reallusion scan pipeline](https://www.reallusion.com/character-creator/3d-scan.html)
- **Image-to-3D models** can prototype concepts and accessories. Microsoft’s TRELLIS.2 generates textured assets with physically based materials. ECON reconstructs clothed people from an image and releases its code and model for noncommercial scientific research. A convincing reconstruction still needs a complete underlying body, independently removable garment, skin weights, and editable expressions for this app. [TRELLIS.2](https://github.com/microsoft/TRELLIS.2) · [ECON](https://github.com/YuliangXiu/ECON)
- **A neural face on a conventional body** is a worthwhile high-difficulty experiment. SplattingAvatar attaches learned Gaussian elements to a deforming triangle mesh. Its authors reported 30 FPS on a mobile device in their setup. Prototype just the head, and measure unseen angles, relighting, the neck seam, thermal behavior, and frame time with FormaStudio’s cloth active. [SplattingAvatar paper](https://arxiv.org/abs/2403.05087)
- **A general-purpose LLM** can automate asset inspection, conversion, screenshot comparisons, and test setup. For this milestone its useful role is in the development workflow. The rendering loop needs good geometry, materials, lighting, and deformation.

## Verification and deliverables

Use the [existing capture script](tools/check-character-materials.mjs) as a starting point. Keep matched screenshots of A, B, and C. Record source asset provenance, build identifier, test device, WebView version, and settings so another developer can reproduce the comparison.

In the normal editor, test full-body orbit, close-up, blink, head turn, raised hand, elbow bend, body slider, and outfit swap. In Fabric Lab, pose the arm, pull a shirt until it tears, release the remaining shoulder attachments, and confirm the garment falls. Switch sections and back; inspect the pose, exposed skin, and garment state. Test undo and repair. Record desktop and Android results separately.

The project uses `npm run bundle`, `npm run test:fabric`, `npm run test:hair`, `npm run test:hair-contact`, `npm run test:human`, and `.\gradlew.bat assembleDebug`. Confirm them against the current checkout. Deliver a selectable improved Priya, matched before/after captures, test results, the debug APK, and a clear account of anything still unverified. Use the comparison to decide whether to extend the approach to other identities.

## Prompt for the new chat

> Build the first Priya realism milestone in the existing FormaStudio Android project using this brief. Compare editable Priya with Original GLB Priya under matched camera and lighting. Use what you find to implement and verify the most effective improvements in the actual editable viewer. Preserve body shaping, hand posing, wardrobe changes, and Fabric Lab tearing and persistence. Use assets whose rights permit the intended use. If a purchase, outside asset, or engine change needs my decision, explain the tradeoff and continue independent work. Deliver matched before/after captures, test results, the debug APK, and a clear account of what you verified on Android.
