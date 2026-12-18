# Implementation progress

| Area | Delivered and checked | Remaining |
|---|---|---|
| Audit and packaging | Existing offline Activity, renderer, rig and assets inspected. Baseline and updated debug APK built. | Physical hardware matrix, long-session thermal and power tests. |
| Skeleton and gesture control | In simulation mode, touch posing uses separate adult reference elbow and knee flexion limits. Two-link solver and segment lengths tested on packaged rig. | Anatomical hip/shoulder frames, joint contact, bone inertia, muscle paths, torques, balance and gait. |
| Body mechanics | Experimental pressure shader redistributes indentation volume in its tangent-plane approximation. Existing release dynamics, region roughness, cloth contacts and garment tearing retained. | Regional material calibration, independent indentation and creep measurements, layered volumes, fascia sliding, muscle activation, compliant ligaments, two-way cloth load. |
| Respiration and energy | Worker integrates exercise workload, heartbeat, breathing, external work, fat/carbohydrate expenditure and heat production. A Gagge two-node model drives core and skin temperatures, skin blood flow, sweating, evaporation and shivering across three room conditions. Lung-volume proxy drives the current body and clothes. | Circuit-based lung mechanics, alveolar gas exchange, blood pressure, baroreflex, regional heat and moisture distribution, subject-specific exercise kinetics, hydration and neuromuscular fatigue. |
| Appearance | Bilateral eyelid morphs drive spontaneous blinks. Smile and lip-pursing use two additional authored facial targets. Existing textures and proportions are preserved. | Lid-cornea contact validation, jaw mechanics, spectral diffusion, dynamic tissue maps, independently calibrated eye/hair/cloth responses. |
| Internal anatomy and female physiology | Scope and required measurements recorded. | Individual registered skeleton and volumetric organs, breast tissue layers, pelvic floor, hormonal feedback and longitudinal validation. |
| Verification | Automated mathematical checks and production-asset integration tests. Emulator build and active physiology UI exercised. | Physical Android graphics verification, controlled-light comparisons, gait recordings, measured tissue loads and independent physiological traces. |

Access the experiment under **Body shape > Breathing and exercise > Simulate reference adult**. Choose a workload and return to Rest to observe recovery. The toggle defaults off. Turning it off ends the session. The existing wardrobe, Fabric Lab, pose and camera controls retain their normal entry points.

Rebuild with npm ci, npm run bundle and gradlew.bat :app:assembleDebug. Run npm run test:human and npm run test:fabric. The existing license notices under app/src/main/assets/licenses apply to the included assets and libraries. The Gagge adaptation includes the upstream MIT notice in the APK. No new native runtime is required.
