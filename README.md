# Forma Studio

An offline Android fitting room with three female model presets, 80 categorized hairstyles, four original outfits and nine dresses, body shaping and nine skin tones. Drag a hand or foot to pose a limb, or drag the torso or head to lean or turn. Press visible skin to see it compress and recover. Rest pose returns the skeleton to neutral. Drag the background to orbit, pinch to zoom or use two fingers to pan. Close-up frames the face. Turntable rotates the view hands-free. Each model's outfit and proportions are saved on this device.

Choose **Slap**, **Pinch**, or **Press** in the fitting room to hear a short offline voice response when you release visible skin. Repeating a gesture at the same spot changes the clip, volume, and facial tension. The face eases back into the selected expression. Toggle **Motion → Touch voice** to mute these responses.

Open **Jewelry & makeup** on any of the three fitting profiles to choose earrings, lipstick, necklaces, bindis, nose, helix, eyebrow and navel piercings, belly chains, bracelets and anklets. Each category includes **None**, and selections are saved per model. Choose **Sport** to see the midriff, or **Close-up** to inspect the face.

Use **Wardrobe → Wear shoes** to switch between shoes and bare feet. In **Motion**, select a facial expression and choose **Stand** or **Walk in place** independently. Expression, movement and footwear are saved per model. Wind speed and direction in **Fabric lab → Environment & camera** affect both cloth and loose hair. They stay in effect as you switch sections.

The default face sculpt adjusts the chin, brow and cheeks relative to each profile. Existing manual sculpt values take precedence. Jewelry follows the fitted skeleton, and lipstick uses the skin UVs so it follows facial expressions. The sculpt direction draws on group-level observations of adult facial morphology. [Three-dimensional facial morphology study](https://pubmed.ncbi.nlm.nih.gov/26617056/)

## Portrait rendering

Close-up uses a refined facial mesh and local HDR studio lighting. Existing profiles keep their saved tone. Choose Honey, Freckles or Warm umber in Skin tone to try the additional MakeHuman maps. Source credits are in app/src/main/assets/licenses/PortraitAssets.txt. Idle blinks respect reduced motion and yield to the physiology simulation.

## Run

Open this folder in Android Studio with JDK 17 and Android SDK 36. Run the app module on an Android 8.0 or newer device with OpenGL ES 3 and an updated WebView with WebGL 2 support. On Windows, build the debug APK with `gradlew.bat assembleDebug`.

## Viewer development

Open **Fabric lab** after choosing an outfit or posing the model. Drag the clothing to grip it. On touchscreens, use two or three fabric contacts to twist a section, or start on the background for camera gestures. Expand the environment panel for lighting, front/side/back views, wind and gravity. The feedback panel contains sound, haptics and keyboard controls.

The tension meter shows peak local strain relative to the breaking threshold. A tear splits the mesh and exposes two independently movable edges. Undo restores the state before the latest tear (up to eight). Repair restores the fitted garment with the current material settings. Reset lab also restores the default physics, environment and camera. Leaving the lab ends the current simulation and returns to the fitting room.

For a desktop browser, run `python -m http.server 8000 --bind 127.0.0.1 --directory app/src/main/assets` from the project root and open `http://127.0.0.1:8000`. Run `npm run test:fabric` to exercise settling, fracture, undo, pause, reset and cleanup on the packaged outfits and dresses.

The Android build includes the compiled viewer and assets. To rebuild after changing `viewer/studio.js` or the vendored runtime, run `npm ci` and `npm run bundle` from the project root before the Android build.

## Models and rendering

[HumanForge](https://github.com/abdulrehman043/humanforge) supplies the MIT-licensed runtime and MakeHuman-derived CC0 human and wardrobe assets. The viewer uses 2048-pixel skin maps, textured garment meshes and available fabric normal maps. Body changes refit garment vertices to the underlying shape. The outfits combine baked folds with bounded, spring-driven secondary movement from the posed skeleton. Contact deforms the surface around the touched point. Fabric motion approximates fitted clothing without simulating collisions between individual folds.

Three.js renders the fitting room in a local WebView. The app requests no internet permission. Third-party licenses and asset credits ship under `app/src/main/assets/licenses`.

In the lab, the viewer samples the outfit and body in their current skeletal pose. A fixed-step CPU position-based solver integrates welded garment vertices, stretch constraints, bending across adjacent triangles, fitted supports and pointer constraints. A signed-distance grid sampled from the posed body handles contact. WebGL renders the deformed mesh with the original UVs and textures, dynamic normals, shadows and approximate body-contact occlusion. The solver uses the garment's existing mesh resolution. It models contact with the body and floor and omits collision between separate cloth folds.

The Body shape panel also exposes face, neck, torso, limb, hand and foot targets. These are authored MakeHuman shape variations in mesh space. The studio uses each profile?s signed offsets on both sides of the body. Under Legs and feet, turn off Wear shoes to inspect the feet. Skin uses a tiled pore normal and a region-specific roughness atlas shared by the six skin tones, including skin revealed in Fabric Lab. [MakeHuman modeling reference](https://static.makehumancommunity.org/makehuman/docs/modeling_the_body.html) ? [Epic Games skin material reference](https://dev.epicgames.com/documentation/unreal-engine/creating-human-skin-in-unreal-engine?lang=en-US)

## Release signing

The local checkout uses the `mobileprotectt` alias and v2 APK signing with v1 disabled. To sign a release in another checkout, create a root-level `signing.properties` with `storePassword` and `keyPassword`. Set `storeFile` if the keystore is outside `C:/Key/MobileProtectt.jks`. Git ignores this file.

Run `gradlew.bat :app:assembleRelease` to build the release APK. A checkout without `signing.properties` builds an unsigned release. Debug builds use the Android debug key.
