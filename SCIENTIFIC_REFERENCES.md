# Scientific references and applicability

Rattley et al., The effect of intensity on metabolic and ventilatory responses to steady-state exercise in women across the adult lifecycle, tables 1–4. The implementation uses the premenopausal reference column and three cycle-ergometry workloads. No individual model preset is assigned menopausal status. [Author manuscript](https://eprints.bournemouth.ac.uk/41383/1/Rattley%20et%20al%20%282025%29%20Steady%20state%20exercise%20intensity%20women%20lifecycle.pdf)

| Input or target | Rest | 40% | 60% | 80% peak oxygen uptake |
|---|---:|---:|---:|---:|
| Frequency, breaths/min | 16.7 | 24.4 | 27.5 | 32.8 |
| Tidal volume, L | 0.7 | 1.2 | 1.6 | 1.9 |
| Heart rate, beats/min | 72* | 103 | 127 | 150 |
| Energy, kcal/min | 1.7 | 5.6 | 7.8 | 10.4 |
| External work rate, W | 0 | 37 | 80 | 118 |
| Fat, g/min | 0.10 | 0.24 | 0.25 | 0.13 |
| Carbohydrate, g/min | 0.22 | 0.83 | 1.37 | 2.43 |

*Resting heart rate uses the Pulse default. Pulse models patient parameters and respiratory drive, circulation and gas exchange with substantially more state. Its full engine, initialization data, mobile ABI build and thermal validation are outstanding integration work. [Patient model](https://pulse.kitware.com/_patient_methodology.html) and [respiratory methodology](https://pulse.kitware.com/_respiratory_methodology.html).

Soucie et al., Joint Range of Motion Study, published female reference means ages 20–44. Elbow flexion is 150.0 degrees and knee flexion 141.9 degrees. The IK solver uses these means as representative settings. Individual maxima vary. [CDC summary](https://archive.cdc.gov/www_cdc_gov/ncbddd/jointrom/index_1704899060.html).

## Engineering reference disposition

R1–R5 cover layered templates, skeletal registration and estimation of deformable material properties. Applying them requires fitting internal anatomy and independent loading measurements. R6–R7 describe spectral and multilayer skin transport. Existing RGB skin maps lack measured chromophore concentrations and thickness. R8 and R13 provide XPBD formulations and reference implementations. A calibrated volumetric solve requires material-tagged elements and constraints with consistent compliance units. R9–R12 and R14–R16 are candidates for offline comparisons of physiology, joint torque, FEM, rigid and contact dynamics. R17 and R22 can prepare fitted simulation meshes offline. R18 would change the renderer. R19–R21 require model-specific licensing and registration. R23 identifies overlapping physiology engines. R24 supplies an independent thermal validation route. R25 lists research areas requiring further data selection. None of these libraries or research meshes were added to the APK.

The index below records the supplied reference families. Only the implementations and comparisons identified explicitly in the validation report have been tested in this application.


| Specification entries | Original sources |
|---|---|
| R1, R2, R3 | [Stanford Virtual Human](https://graphics.stanford.edu/projects/humanoid/), [SKEL](https://skel.is.tue.mpg.de/index.html), [Inside Humans](https://doi.org/10.3389/frvir.2021.694244) |
| R4, R5 | [Data-driven soft tissue](https://doi.org/10.1145/3072959.3073685), [Romero et al. skin mechanics](https://doi.org/10.1111/cgf.13913) |
| R6, R7 | [Donner and Jensen](https://cseweb.ucsd.edu/~henrik/papers/skin_bssrdf/), [GPU Gems skin rendering](https://developer.nvidia.com/gpugems/gpugems3/part-iii-rendering/chapter-14-advanced-techniques-realistic-real-time-skin) |
| R8, R13 | [XPBD paper](https://matthias-research.github.io/pages/publications/XPBD.pdf), [reference solver](https://github.com/InteractiveComputerGraphics/PositionBasedDynamics) |
| R9, R14, R23 | [Pulse methods](https://pulse.kitware.com/_system_methodology.html), [Pulse environment](https://pulse.kitware.com/_environment_methodology.html), [Pulse source](https://gitlab.kitware.com/physiology/engine), [BioGears](https://github.com/BioGearsEngine) |
| R10, R11, R12 | [OpenSim](https://github.com/opensim-org/opensim-core), [SOFA](https://github.com/sofa-framework/sofa), [ArtiSynth](https://www.artisynth.org/) |
| R15, R16, R17, R18 | [MuJoCo](https://github.com/google-deepmind/mujoco), [Bullet](https://github.com/bulletphysics/bullet3), [TetGen](https://wias-berlin.de/software/tetgen/), [Filament](https://github.com/google/filament) |
| R19, R20, R21, R22 | [SMPL-X](https://smpl-x.is.tue.mpg.de/), [SMPL](https://smpl.is.tue.mpg.de/), [FLAME](https://flame.is.tue.mpg.de/), [Z-Anatomy](https://github.com/Z-Anatomy), [Blender](https://www.blender.org/) |
| R24, R25 | [Image-based female thermal model](https://pubmed.ncbi.nlm.nih.gov/37055108/). R25 specifies future dataset families without individual citations. |

The two-node heat balance ports the standing, clothed branch of pythermalcomfort. Constants, units and caps are documented in thermal.mjs and the upstream implementation. The port uses energy inputs in watts and subtracts external work once with consistent units. It omits comfort indices and clothing-specific calibration. The upstream Python source used for the regression fixtures had SHA-256 9cc7c0a7c08949ecff4ea81b565da46c8658b242d5a72d2d6c1ea15dc2bc318b. [Reference implementation](https://github.com/CenterForTheBuiltEnvironment/pythermalcomfort/blob/cba6bf5cdf42a1ffcec6cb7217f5135faaab49d1/pythermalcomfort/models/two_nodes_gagge.py).

Casse et al. measured spontaneous blinking by videonystagmography in eight healthy volunteers. The default timing uses their reported mean eyelid closure, opening duration and spontaneous frequency. The implementation activates existing mesh targets. [Primary study](https://pubmed.ncbi.nlm.nih.gov/17598124/).
