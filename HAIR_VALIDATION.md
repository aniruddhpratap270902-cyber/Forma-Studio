# Hair validation

## Build and compatibility

The existing Android application built with `assembleDebug` and installed on a physical TECNO KL4h. The debug APK is at `app/build/outputs/apk/debug/app-debug.apk`. Gradle reported `testDebugUnitTest NO-SOURCE`. The functional suites run under Node against the same Three.js runtime and shipped body as the WebView.

## Numerical checks

- The catalogue contains 85 styled entries plus Shaved. The 100-switch geometry test included every entry, checked finite positions at 1/120, 1/60 and 1/30 second inputs, switched both render LODs, and checked resource disposal after every active groom.
- Across 34,416 bound root observations, the maximum root-center displacement from the skinned triangle under the test head rotations was 0.0000049 mm. This measures implementation agreement with the target triangle, not anatomical placement accuracy.
- Close geometry ranged from 13,960 to 36,232 triangles per active style. Static and moving geometry share one indexed mesh.
- All seven physiology tests, the six breathing-volume checks and the fabric suite passed.

For the contact test, the character rotates its head for one second and settles for five seconds at 60 simulation steps per second. The reference signed-distance grid has a 6 mm pitch. The measurement includes every free card row beyond the pinned region after settling. Submillimetre estimates should be interpreted in light of the grid resolution.

| Groom | Card vertices sampled | Estimated maximum penetration | Vertices more than 6 mm inside | Largest last-frame movement |
|---|---:|---:|---:|---:|
| Straight hair | 4,752 | 0.49 mm | 0 | 0.0057 mm |
| Tight curls | 9,768 | 0.99 mm | 0 | 0.0022 mm |
| Side braid | 747 | 0.16 mm | 0 | 0 mm |
| High ponytail | 1,488 | 0 mm | 0 | 0 mm |

Earlier straight-hair measurements reached 25.34 mm of penetration. The final solver corrects rendered free vertices against the upper-body field after guide interpolation. The test does not establish collision-free clothing, moving limbs or swept segments.

## Screenshots and visual findings

The comparison image combines desktop WebView-equivalent captures of the same character. The first two frames show straight hair before and after. The remaining frames show the repaired bald scalp and a gathered style from behind. [Comparison](validation/hair/comparison.jpg)

The original bald rear view revealed scalp stubble baked into the skin. The repaired version removes that pattern and the dark line along the rear UV seam. Eyebrows and lashes remain visible on the bald front view. The capture harness checked neutral daylight, lower indoor light, dim light and backlighting across representative styles. [Bald rear](validation/hair/Shaved-day.png), [bald profile](validation/hair/Shaved-room.png), [bald on device](validation/hair/device-Shaved.png), [curly profile](validation/hair/Tight%20curls-room.png), [backlit braid](validation/hair/Side%20braid-back.png), [dim ponytail](validation/hair/High%20ponytail-dim.png).

One phone screenshot per catalogue entry was collected during development. The contact sheets are intermediate visual audit records and precede the final fringe, tie-position and temple adjustments. Five full-size device captures cover the representative final styles. [Styles 1–30](validation/hair/catalogue-01.jpg), [31–60](validation/hair/catalogue-31.jpg), [61–86](validation/hair/catalogue-61.jpg).

Close-ups still show some repeated clump shapes, especially in tight curls. Some straight ends bend sharply over shoulders. The generated styles preserve their catalogue constructions with varying degrees of visual fidelity. Photorealism, every viewing angle and every lighting condition remain open acceptance items.

## Physical device performance

A debug WebView on the TECNO KL4h running Android 14 with a PowerVR SGX Doma renderer ran the turntable with the model framed in close-up. Each timing uses 100 animation-frame intervals after 80 warm-up frames. These timings include the full scene, browser scheduling and presentation.

| Selection | Median frame interval | 95th percentile |
|---|---:|---:|
| Shaved | 33.5 ms | 67.1 ms |
| Gajra bun | 33.5 ms | 167.5 ms |

The previous bun measurement on the same phone had a 50.2 ms median. The turntable now reduces groom detail and pixel ratio under sustained slow frames and restores close detail after orbiting. The median reached about 30 FPS in this run. Long frame stalls remain. This table does not establish sustained 30 FPS or quantify device thermal throttling.

## Outstanding validation

The final physical-device WebGL resource test and the desktop test both returned to its bald baseline after 100 selections and a rapid straight → ponytail → straight → bald sequence. On the phone, the net counts for buffers, textures, programs and vertex arrays were all zero. After restoring Bob cut, a cold activity launch restored the saved selection. The APK was also checked byte-for-byte against the workspace bundle and three repaired skin textures. Allocator internals, total Android process memory and long-duration leaks require separate measurements. A full clothing/pose matrix, long-duration animation, measured hair optics, cross-device frame pacing and artist acceptance remain outstanding.
