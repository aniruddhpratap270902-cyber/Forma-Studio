# Material and parameter registry

| Region / variable | Runtime representation and dimensions | Evidence and limits |
|---|---|---|
| Exposed skin | Virtual indentation amplitude 0 to 0.009 m, Gaussian length 0.036 m. In simulation mode h=-D(1-u)exp(-u), u=r*r/R/R. Integral over an infinite tangent plane is zero. | D and R are inherited interaction settings. Touch pressure scales virtual displacement. No calibrated contact force, tissue stress or measured modulus is available. Curvature, clipped regions, skinning and sparse sampling introduce volume error. |
| Rate-dependent contact | First-order approach and release, inherited 29/s and 13/s. | Visual recovery rates. These do not characterize a measured Kelvin-Voigt specimen. |
| Cloth | Surface particles, gravity 9.81 m/s^2, distance/bending constraints and body/floor contact. | Existing controls are effective garment parameters. Stretch and fracture are engineering approximations. |
| Skin optics | Existing albedo in sRGB, pore normals, regional roughness, dielectric metalness zero, linear lighting and ACES output. | Spectrum, layer thickness, blood chromophores and directional wrinkles are unmeasured. The experimental mode removes the legacy contact tint. |
| Thorax | Metres in the mesh, litres in the worker. Full triangle flux sets amplitude separately after each fit. | Shape-dependent geometry only. The measured exercise cohort supplies target volumes. |
| Fat, glandular tissue, muscle, fascia, dermis and pelvic floor | Separate fitted volumes and attachments unavailable. | Need region, loading direction, prestrain, strain/rate range, sample population, test protocol, uncertainty and raw force/displacement or tension data. |
| Skeletal tissues, tendons, cartilage and organs | No physical regional records supplied. | Need geometry, density, inertia, fibre direction/dispersion, passive/active curves, viscosity and hydration. Thermal or transport models also need heat capacity, conductivity, permeability and perfusion. |

The specification's example modulus ranges span multiple orders of magnitude. A single scalar selected from those ranges cannot determine a subject-specific response. A future material fit should record specimen and DOI, fit residuals, usable strain range and an independent validation case alongside each parameter. No new tissue density, modulus, reproductive parameter or individual health status was assigned.

The whole-body thermal model uses generic upstream dry and evaporative clothing resistance (0.5 clo), reference mass and surface area, and a standing radiative area ratio. These effective parameters are separate from wardrobe fabric solver parameters. Measurements of garment insulation, regional anatomical area and body composition would be required to individualize this model. See HUMAN_SIMULATION_ARCHITECTURE.md for units, environmental inputs and source limitations.
