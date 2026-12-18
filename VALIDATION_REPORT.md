# Validation report

## Build and runtime

The baseline and updated debug APK both assembled with the project's Gradle wrapper. The updated APK installed over the emulator's existing installation and loaded the same profile. Android API 36, sdk_gphone64_x86_64, WebView 158.0.8127.46, 1080 x 2340 portrait. The app has no native ABI dependency. API 26 and physical ARM phones remain untested. Gradle's testDebugUnitTest task reported NO-SOURCE. The meaningful automated checks run in Node.

On the emulator the Body shape panel enabled the worker, selected 80% peak oxygen uptake, 35 C room and Smile, and displayed changing heart rate, ventilation, expenditure and temperature. Fabric Lab reported Live after switching away. The baseline screenshot uses the pre-retrofit viewer from the local release artifact in the same debug WebView, followed by a rest-pose/camera reset. The updated screenshot is from the installed debug APK.

[Before](validation/before.png) and [after](validation/after.png), with the [running physiology readout](validation/physiology.png). One zero-count draw warning appeared in the WebView GPU log during the smoke test. No uncaught exception or shader compilation failure appeared in the checked log.

## Numerical checks

Run npm run test:human for the following checks and npm run test:fabric for wardrobe regressions.

| Test | Acceptance and result |
|---|---|
| Energy and events | At rest for 60 s, 72 beats, 1.7 kcal, 0.10 g fat and 0.22 g carbohydrate. Analytic energy and heat budgets agreed within floating-point tolerance. |
| Activity and recovery | High work, moderate work and rest with 120 s per stage. Single long versus 40 ms updates agreed within 1e-6 across reported fields. Final reference HR below 74 beats/min. Invalid durations and workloads leave the reference state intact. |
| Ventilation | Products of mean frequency and tidal volume were 11.69, 29.28, 44.00 and 62.32 L/min. Each was within one reported SD of the matching reference group's mean. This is a calibration consistency check. The same cohort supplied the inputs. |
| Thorax geometry | Target less than 5% difference between prescribed inspired volume and signed full-surface volume change in an unposed fitted mesh. At weight slider values 0.25, 0.50 and 0.82 the measured values were 0.7100, 0.7094 and 0.7088 L for a 0.7 L target. For 1.9 L they were 1.9737, 1.9695 and 1.9651 L. Worst error 3.88%. The test measures an exterior volume proxy. |
| Elbow and knee | Target within 1e-5 rad of each reference flexion bound when the end effector is dragged back to its root. Both packaged left limb chains passed, with segment-length change below 1e-6 m. No gait, torque or force-plate comparison performed. |
| Skin indentation | Integrating 10,000 radial shells over six characteristic radii gave signed displacement below 1e-6 of displaced volume on a plane. Depth, stiffness, recovery time and local volume on actual curved meshes have no physical validation. |
| Two-node thermal model | Compare standing, 1.2 met, 0.5 clo, 50% RH, 0.1 m/s, zero external work against the upstream Python integration loop. At 15, 25 and 35 C after 59 one-minute steps, core and skin temperatures, skin blood flow and evaporative heat flux all agreed within 0.0001 in their respective units. The original loop increments its counter from 1 to 60. |
| Coupled thermal replay | A 30-minute 35 C exercise scenario produced more sweating and higher skin temperature and flow than 15 C rest. Splitting the scenario into quarter-second calls reproduced the energy, temperature and phase state within 1e-6. Transient temperature and sweat outputs still require human exercise measurements. |
| Face rig | Two existing eyelid closures, mouth-corner pull and lip purse had nonzero position deltas on the packaged mesh. Morph weights propagated to the body and loaded lash geometry. Lid sealing, blink trajectories and corneal intersections require visual/quantitative reference testing. |
| Wardrobe and gravity | All 14 packaged garment scenarios passed the existing settle, tear, undo, pause and reset suite. Generated dresses and detached-panel gravity passed. |

## Performance sample

With physiology, hot room and Smile enabled, 90 WebView requestAnimationFrame intervals after 30 warm-up intervals measured **66.7 ms median and 150.1 ms p95**. Canvas width reached 412 pixels under adaptive resolution. These intervals include emulator scheduling and measure callback cadence rather than displayed-frame presentation. The 30 FPS target was missed in this run. Main app process PSS was 136,216 kB and RSS 230,420 kB. A single pre-retrofit main-process PSS sample was 123,057 kB. Samples were taken at different UI states and exclude isolated WebView renderer and GPU totals.

Remaining validation includes a representative physical ARM phone, minimum-API device, sustained thermal/battery and memory traces, controlled-light photos, region-specific tissue indentation and recovery, biological fatigue, organ and hormone outputs, and independent exercise/thermal trajectories. The existing design lacks registered internal anatomy, tissue tests and patient measurements for these comparisons.
