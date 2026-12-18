# Forma Studio retrofit plan

The baseline is the offline Java Activity, local HTTPS WebView and Three.js renderer. Keep Android API 26+, rig, skin weights, morph binary, wardrobe, persisted profiles and fabric solver. The baseline debug build and all garment regression scenarios passed on this checkout.

| Spec | Initial classification | Acceptance / dependency |
|---|---|---|
| 1, 13 Audit, reversibility and release | Requires improvement | Record package contents, baseline image, opt-in comparison, reproducible builds and limitations. |
| 2, 10 Coupling and scheduling | Requires new implementation | Transfer low-rate physiology snapshots from a worker, integrate elapsed active time, pause in the background and during Fabric Lab, keep GPU work regional. |
| 3 Individual anatomy | Requires additional assets/data | The skinning rig and morph landmarks exist. Register a licensed individual template, validate scale, watertight layers, signed volumes, mass, bone centres, fibre tags, barycentric embeddings and interfaces before enabling internal mechanics. |
| 4 Skeletal dynamics and balance | Requires improvement | Current two-link IK and pose bounds support manipulation. Torque, inertia, foot contact, gait and perturbation recovery require anthropometry, gait trials and anatomical joint frames. |
| 4 Muscle, tendon, ligament and cartilage | Requires additional assets/data | Fit muscle paths, PCSA, tendon slack and pennation. Compare Hill contraction, passive torque, antagonist activation, fatigue and joint limits against force and motion recordings. |
| 5 Tissue physics | Requires computational approximation | Improve local compression and radial displacement. Calibrate regional viscoelasticity, prestress, interfaces, anisotropy and XPBD/FEM against indentation and biaxial measurements before assigning physical moduli. |
| 6 Contact | Requires improvement | Preserve picking, pose gestures, garment constraints and gravity. Use explicit virtual displacement. Test recovery and integral volume on the tangent plane. Ground reaction, self-contact and frictional tissue contact require a physical rig. |
| 7 Skin and optics | Partly implemented, requires data | Existing albedo, normal, regional roughness, dielectric BRDF, PMREM and ACES. Spectral absorption, thickness-aware scattering, wrinkle, sweat and perfusion maps need optical measurements and validation under controlled light. |
| 8 Face, hair, apparel | Requires improvement and assets | Existing eyes, teeth, tongue, hair meshes, garment proxies, fabric dynamics. Unmapped eyelid/expression targets, missing corneal layers, gaze calibration, tongue mechanics, nail shells, strand contact, two-way cloth pressure and self-contact. |
| 9 Respiration, heart, metabolism | Requires computational approximation | Couple measured workload endpoints with integrated expenditure, breath volume and pulse count. Compare rates and ventilation to published means and test active-time accounting. |
| 9 Heat, fluids and chemistry | Requires additional data | Regional thermal masses, area, perfusion, convection, evaporation, clothing insulation and shivering control need calibration. Gas transport, glucose, ions and mass transfer need compartment volumes and kinetic constants. |
| 9 Sensory, internal organs and hormones | Requires new implementation and validation data | Quantitative reflexes, digestive, hepatic, renal, endocrine, immune and lymphatic states need independent reference traces. Optional reproductive states require configurable anatomy and longitudinal observations. Pregnancy/lactation outside this implementation. |
| 9 Cellular/conscious simulation | Currently infeasible | Outside real-time mobile capability and available evidence. |
| 11–12 Verification and provenance | Requires improvement | Verify numerical invariants, run packaged garment tests and emulator smoke test, compare images and frame timings. Track original sources, licensing and untested features. |

Sequence: baseline capture; build coupled reference workload and render binding; improve contact and verify mechanics; integrate controls and run emulator regressions; document unresolved anatomy, physiology, optical and device validation. Do not infer patient measurements from shape sliders.
