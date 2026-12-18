# Priya realism milestone · 8 December 2026

Select **Priya · Casual** in the fitting room. The identity is part of the editable profile. Body shape → Facial proportions exposes the additional authored targets. Individual saved sculpt values take precedence over the preset.

## Matched comparison

[Comparison sheet](comparison.jpg). The 15 individual PNGs use the prefixes `before-`, `original-` and `after-`. The first editable portraits were captured from the working checkout before changing its character.

The original has narrower eyelid openings, less lip volume, more lifted mouth corners and a more projecting nose than the initial editable head. Those differences remained under identical lighting. The long, side-parted hair already carried much of the rear silhouette. The improved profile uses the existing MakeHuman facial targets to adjust the lids, cheeks, jaw, chin, nose and mouth. The Bronze skin option has a less orange tint on Priya. The profile and eye aperture are closer in the final strip. The original still has more distinctive eyebrows, lip definition and facial texture. The editable fringe has a visible overhang in profile.

All three rows use the fitting-room renderer, RoomEnvironment at 0.46, production key, rim and hemisphere lights, exposure 1, ACES and a neutral background. Chrome 158.0.8127.108 rendered the 560 × 560 frames using SwiftShader. Both models face +Z. The reference GLB is uniformly scaled and translated using the left and right eye joints and the centers of the editable eyeballs. The camera has a 29° vertical field of view, a level horizon and a 0.76 m portrait distance. Yaw angles are 0°, 45°, 90° and 180°. The arm view uses a 2.05 m distance and 12° yaw with the same world-space arm and forearm directions. Facial differences are visual judgments against the supplied GLB.

The MakeHuman targets, surface and skin maps used for these edits are covered by the [project asset license](../../app/src/main/assets/licenses/LICENSE.ASSETS.md). The original GLB lists THREE.GLTFExporter as its generator. The checkout supplies no derivative-use grant for its face or textures. The experiment used the original as a reference and retained the already-integrated hairstyle. Distribution rights for the pre-existing imported assets still need confirmation before release. A licensed scan fitted to this rig with relightable facial color and normal maps would address the remaining identity and skin-detail gap. The experiment supplies no reason to migrate the editor or cloth solver.

## Physical Android verification

TECNO KL4h, Android 14, Google WebView 158.0.8127.92. The installed APK SHA-256 matched the delivered file. Touch events were driven remotely against the on-screen production WebView. Device PNGs were captured with Android screencap.

- Verified full-body display, orbit, close-up, head turn, left-arm raise and bent elbow. With physiology active the left eyelid closure weight ranged from 0 to 0.993. See [body](device-front.png), [arm pose](device-hand.png) and [portrait](device-portrait.png).
- Changed body mass to 65, switched from Everyday to Layers and back, and retained the raised arm. See [Layers](device-layers.png).
- Two pulls took the damage counter from intact to 3 and then 9 tears. Switching through Body shape and Wardrobe and returning to Fabric Lab retained the body setting, pause state and nine tears. Undo reduced the count to eight. Repair restored Intact. See [device tear state](device-tears.png).
- In a separate run on the same phone, read-only inspection of the live solver alongside touch pulls showed 51 remaining shirt pins, then 25, then zero. The released panel had zero attached particles. Its mean height settled to 3.2 mm after a section round-trip.
- With repaired fabric running, 120 WebView animation-frame intervals after 30 warm-up intervals measured 50.2 ms median and 50.3 ms p95 at a 360 × 441 drawing buffer. A warm WebView reload reached the first fitted frame/status check in approximately 7.6 seconds. These are single short runs. Cold-start timing, peak memory, sustained thermal performance and other physical devices remain unmeasured.
- Returned Priya to Everyday, body mass 57 and the rest pose after testing.

## Desktop verification and build

The Fabric, Hair, Hair Contact and Human npm suites passed. The cloth checks exercised the fitted garments, repeated damage, local shoulder release, fall, undo and repair. The desktop editor integration check exercised a hand drag, body refit, outfit swap, repeated tears, section persistence, undo and repair. The five reconstructed baseline frames matched the five original before captures pixel for pixel. Gradle assembled the debug APK successfully. Its Android unit-test task reported NO-SOURCE.

Working tree based on `d3f2ea3`. APK SHA-256 `55dc1b3a3b1c38ef10e0372377aaed6f29ace0f7ac40b7e4c042400d7987e9d8`. APK location `app/build/outputs/apk/debug/app-debug.apk`.

To reproduce on Windows, from the repository root run the following. Comparison instrumentation is bundled into the loopback capture server only.

```powershell
npm.cmd run bundle
$chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
foreach ($phase in 'before','original','after','editing') {
  node tools/check-character-materials.mjs $chrome build/priya-reproduction $phase
  if ($LASTEXITCODE -ne 0) { throw "Failed $phase" }
}
foreach ($suite in 'fabric','hair','hair-contact','human') {
  npm.cmd run "test:$suite"
  if ($LASTEXITCODE -ne 0) { throw "Failed $suite" }
}
.\gradlew.bat --offline assembleDebug testDebugUnitTest
```
