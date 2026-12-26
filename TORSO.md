# MULE-M · Transfer of torso potentials

<a id="english"></a>

**10–20** · [Convergence and repeated experiments](CONVERGENCIA.md#english) · [CSV](results/convergencia/comparacion.csv)

[KCL 01](GUIA.md#08) · [PhysioNet](GUIA.md#08) · [Verification](GUIA.md#08) · [Licenses and attributions](mule/LICENCIAS.txt) · [Data bibliography](mule/datos.bib)

## Scope

In module 08 the interactive model retains the original calculation. The KCL 01 finite element tab combines fields precomputed on the original mesh. For each of the four PhysioNet cases, the viewer shows surface recordings and predicted potentials at sites excluded from fitting. Numerical verification covers resolution and geometry. CSV exports identify the active study and use the same calculations as the display. These views are independent of modules 11–20. The anatomies and earlier results in [COMPARACION.md](COMPARACION.md) and [CRUCE.md](CRUCE.md) remain available.

With three spatial modes in case 3, surface QRS RMSE was 0.08306 mV for registered KCL 01 and 0.08268 mV for the Glasgow conductor. A difference of 0.00038 mV on one averaged beat cannot establish superiority. Estimation uses torso measurements at the same instant. Direct validation of transfer requires simultaneous cardiac potential measurements.

## 1. Native conductor and interactive display

The study used all five archives of [Whole Torso Computational Models v1.0](https://doi.org/10.5281/zenodo.7253863). [KCL.md](KCL.md) gives dimensions, checksums and selection criteria. KCL 01 retains 1 689 018 vertices, 9 686 213 tetrahedra and all 35 original labels. The five models retain their original material labels and the segmentation supplied by KCL. The original CT images were not independently resegmented. Tetrahedral resolution varies. The geometries derive from defibrillation models.

The passive conductor assumes a quasi-static regime, positive scalar conductivity within each region and zero external flux. Prescribing potential at all atrial and ventricular wall nodes leaves 7 400 985 passive tetrahedra and 1 161 086 free degrees of freedom. Conforming P1 elements maintain nodal continuity. The prescribed potential fixes the reference.

$$
\nabla\cdot(\sigma\nabla\phi)=0,\quad n\cdot\sigma\nabla\phi=0\ \text{on the outer surface},
\quad K_{ij}=\sum_e\int_e\sigma_e\nabla N_i\cdot\nabla N_j\,dV.
$$

The [KCL table](https://zenodo.org/records/7253863/files/KCL_TorsoComputationalModels_Info.pdf?download=1) assigns these conductivities in S/m. Inactive devices take the conductivity of the corresponding medium.

| Labels | Region | S/m |
|---|---|---:|
| 1, 26, 30–33 | Interior and devices | 0.24725 |
| 2 | Skin | 0.117 |
| 3 | Bone | 0.05 |
| 4–5 | Kidneys and liver | 0.1667 |
| 6–7 | Stomach and spleen | 0.1 |
| 8 | Lungs | 0.0714 |
| 9–19, 21–22, 24–25, 27–29 | Vessels, blood, valves and devices | 0.6667 |
| 20, 23, 34–35 | Myocardium | Prescribed potential |

The homogeneous control uses the same source with 0.24725 S/m throughout the passive medium. For position $\mathbf r$ in mm and mean cardiac node position $\mathbf c$, define $B(\mathbf r)=(\mathbf r-\mathbf c)^\top/60$. The three components of $\mathbf a(t)$ in mV come from `vectorAt` in `src/ecg.ts`. Controls change the axis, amplitude, frequency and width of synthetic pulses. The source is $\phi_H=B\mathbf a$. This is a three-mode Dirichlet problem. The dynamic bidomain remains in module 10.

$$
K_{ff}U=-K_{fH}B,\qquad \phi_T(t)=S U\mathbf a(t),\qquad y(t)=L E\phi_T(t).
$$

$S$ interpolates from four skin nodes, weighting each node by the inverse square of its distance from the target. Fields are stored in single precision at 17 318 display vertices. The surface retains the reduction, smoothing and caps of [KCL.md](KCL.md). $E$ selects ten adjustable contacts. $L$ forms twelve leads without a contribution from RL. The combination is linear in this basis. Offline double-precision solves use conjugate gradients with algebraic multigrid preconditioning. A constant reference and each column residual are checked. The display and CSV use the same 1 ms samples. The ECG paper indicates time and voltage per square.

[KCL 01 results](results/torso/native.csv) · [Five transfer matrices](results/torso/cohort.csv). KCL levels 2, 1 and 0 are nested algebraic subspaces on one mesh. The extension of the Dirichlet data is linear near the center and decays outside a 72 mm radius except at fixed nodes. Each reduced system’s residual is distinguished from its residual in the full system. The browser uses level 0. For cases 02–05, contact positions relative to the torso bounding box were retained and projected onto the skin. The maximum distance before projection reaches 43.55 mm. Matrix variation includes electrode placement error and anatomical differences. Matched ECGs for the five subjects are unavailable.

<a id="2-verificación-y-refinamiento"></a>

## 2. Verification and refinement

The relative change $\varepsilon=\|Y_h-Y_{ref}\|_F/\|Y_{ref}\|_F$ uses values without amplitude, phase or time adjustment. The finer resolution is the reference in each pair. The algebraic residual per column is $\rho=\|Ku-b\|_2/\|b\|_2$. The results include column maxima and, in `native.csv`, the Frobenius residual for the full system. The limits of 2% and $10^{-8}$ are internal study criteria.

**Exact solution.** For two concentric spheres of radii $a=50$ mm and $R=150$ mm with prescribed first harmonic and homogeneous outer Neumann condition, the solution along the same direction satisfies $\phi(R)=3Ra^2\phi(a)/(2a^3+R^3)$. [Four refinements](results/torso/sphere.csv) reduced the error to 18.78%, 4.19%, 1.15% and 0.26%. This checks discretization in this geometry.

**Glasgow.** The directions of the 352 points around the ventricular center were triangulated and the faces subdivided. The last intersection of each ray with the 1 100-point surface approximates the ventricular envelope. Each radial prism was split into three tetrahedra at fixed $\sigma=0.2$ S/m. Radial approximation can conceal concavities. Eight centered fields were compared at the 120 sites. Changes were 12.06% and 5.80% up to [537 600 elements](results/torso/shell.csv). The spatial criterion remains unmet.

**Original 3D bidomain study.** [Results by lead](results/torso/dynamic.csv). The study used Mitchell–Schaeffer, the default sinus protocol, KCL 01, 0–800 ms and 801 samples per channel. Changing cardiac lattice spacing from 10 to 7.5 mm also changes coupling and conductor discretization. The joint relative difference was 105.53% at Δt = 1 ms and 107.94% at 0.5 ms. On each mesh, reducing Δt from 1 to 0.5 ms gave differences of 9.47% and 14.51%. Two levels detect sensitivity but cannot determine an order of convergence. The dynamic version remains experimental. The [refined experiment](CONVERGENCIA.md#english) reports the new time scheme and remaining spatial sensitivity.

## 3. Geometric registration of case 3

Glasgow axes were transformed by $(x,-y,z)$ and KCL axes as in [KCL.md](KCL.md). The fit used the 232 surface nodes outside the set of 120 and every other ventricular vertex (550 in total). For each remaining point, we measured the one-way distance to the nearest node on the skin or on the ventricular interface with regions 1 and 8. This measure depends on nodal density and cannot establish localization accuracy for an anatomically identified electrode.

The [initial registration](results/torso/registration_initial.csv) with skin-bound scaling and trilinear control remains available. The [second method](results/torso/registration.csv) started with ventricular extent and center and composed twelve cubic B-spline displacements on 60 mm grids. Each stage alternated nearest-node correspondence with weighted least squares, regularizing differences between controls. Maximum control differences divided by spacing and combined in the Euclidean norm bounded the displacement derivative norm. A discrete Jacobian outside (0.05, 12) prompted step reduction. Volumes of all 9 686 213 elements were checked at every accepted stage.

| Held-out points | Affine mean (mm) | Final mean (mm) | Final P95 (mm) |
|---|---:|---:|---:|
| Skin, 120 | 21.31 | 3.21 | 8.22 |
| Ventricles, 550 | 6.55 | 1.67 | 5.14 |

The final relative determinant ranged from 0.176 to 6.693 with zero inversions. Each continuous displacement field has a Lipschitz bound below 1. Checking volumes alone cannot rule out every global intersection of discrete surfaces. [Controls](results/torso/displacements.csv) are stored by stage and axes x, y, z with the last grid index varying fastest. The first method’s results informed selection of the second. This comparison is exploratory. Errors still exceed the internal targets of 2 mm for mean skin distance and 5 mm for ventricular P95.

## 4. Recordings and spatial prediction

[PhysioNet/CinC Challenge 2007 v1.0.0](https://physionet.org/content/challenge-2007/1.0.0/) provides four averaged beats. Only case 3 supplies the individual geometry used here. The general webpage reports 2 kHz. In all four `.dat` files the first field specifies 1.0 ms and the time column advances by exactly 1 ms. The calculation uses this explicit scale without resampling. Integer amplitudes are interpreted as µV and divided by 1 000 for mV. Case 3 V4 peak-to-peak amplitude is 2 159 units. The [standard-scale plot](https://physionet.org/files/challenge-2007/1.0.0/data/case0003_single.pdf) measures about 61.2 print points, consistent with 2.159 mV at 10 mm/mV. This checks scale without certifying calibration.

[Warren’s specification](https://physionet.org/files/challenge-2007/1.0.0/data/readme.txt) uses RA, LA and LL for limb leads. Precordial nodes already use Wilson’s reference. Numbering starts at one. V1, V2, V4 and V6 correspond to 169, 171, 216 and 219. V3 averages 192 and 193. V5 weights 217 and 218 in the ratio 1 to 2. Personal headers and imaging studies were excluded.

The 120 points in `b120` match exactly 120 indices in `b352`. The 352 surface sites include interpolations. Cases 1, 2 and 4 use only the indices and geometry from case 3 as proxies. Individual placement and independence of preprocessing remain unverified. To assign a site to one of five groups, divide its zero-based `b120` index by five and use the remainder. Each group of 24 sites is estimated using the other 96 values at the same instant. The basis uses three centered coordinates alone or with five quadratic harmonics, plus a constant reference term. For $A=[H B_H,\mathbf1]$, the prediction is $\widehat Y_B=A_B A_F^+Y_F$. The pseudoinverse uses a relative threshold of $10^{-10}$. Group B values are excluded from optimization. Projection uses measurements from the same cycle.

| Case | Operator | QRS RMSE (mV) | Pearson r |
|---|---|---:|---:|
| 3 | Registered KCL, 3 modes | 0.08306 | 0.94778 |
| 3 | Glasgow, 3 modes | 0.08268 | 0.94827 |
| 3 | Glasgow, 8 modes | 0.05053 | 0.98104 |
| 1 | Glasgow, 8 modes | 0.05017 | 0.98786 |
| 2 | Glasgow, 8 modes | 0.05368 | 0.98674 |
| 4 | Glasgow, 8 modes | 0.07170 | 0.98345 |

[Comparable three-mode results](results/torso/registered.csv) · [Eight-mode predictions by site](results/torso/spatial.csv). The analysis pools samples from 120 channels in the P–T and QRS windows declared in each header. Correlation is pooled. Sites and times are dependent. Geometry, materials and source representation vary. The twelve displayed ECG traces come from the recording. These errors measure spatial prediction using surface data. They cannot establish clinical or direct transfer validity.

### CSV provenance

The Glasgow viewer CSV links to the database and [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/). The ten results tables share a [provenance notice](results/torso/AVISO.txt). Keep it with any separate table.

- `shell.csv` and `spatial.csv` use case 3 geometry by Fady Dawoud. The latter reports prediction errors for the four averaged Glasgow beats.

- `registration_initial.csv`, `registration.csv`, `displacements.csv` and `registered.csv` combine Glasgow with the KCL 01 model by Qian and Bishop under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

- `native.csv`, `cohort.csv` and `dynamic.csv` use KCL. The analytic concentric sphere control in `sphere.csv` is independent of both datasets.

## 5. Local reproduction

Browser use requires neither Python nor a computation server. Scientific reproduction uses the source archive, Node.js 24, Python 3.13, NumPy 2.2.5, SciPy 1.15.2 and PyAMG 5.3.0. Large solves require local memory for sparse matrices with millions of rows. Platform linear algebra can affect final digits. Accelerate matrix product warnings are checked against finiteness tests and explicit residuals. Predictions are compared with independent least squares calculations.

Keep all five [Zenodo](https://zenodo.org/records/7253863) ZIP files unextracted in the directory specified by `KCL`. The `GLASGOW` directory should contain only the nine files in [this inventory](results/torso/physionet.sha256), available from [PhysioNet](https://physionet.org/content/challenge-2007/1.0.0/data/). The Glasgow SHA-256 checksums were computed locally. Regenerate experiments in a separate working copy to preserve the published package and hashes.

> **Source project only.** These commands require the transfer scripts and original KCL and Glasgow inputs. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
npm ci
npm test
python3 -B tests/test_transfer.py
python3 -B scripts/native_torso.py "$KCL"
python3 -B scripts/transfer_cohort.py "$KCL"
node --experimental-strip-types scripts/torso_dynamic.mjs
python3 -B scripts/sphere_reference.py
python3 -B scripts/glasgow.py "$GLASGOW"
python3 -B scripts/register_torso.py "$KCL" "$GLASGOW" --initial
python3 -B scripts/register_torso.py "$KCL" "$GLASGOW"
python3 -B scripts/registered_transfer.py "$KCL" "$GLASGOW"
node --experimental-strip-types --test tests/transfer.test.mjs
```

For simultaneous measurements, run `python3 -B scripts/paired_forward.py input.npz output.csv` separately. The local input requires numeric arrays and excludes serialized objects. Supply `xyz_mm` of size N×3, `cells` of size M×4 with positive signed volumes, `sigma_S_m` of length M, disjoint `cardiac_nodes` and `surface_nodes`, identical increasing `cardiac_ms` and `surface_ms`, and channel-by-time arrays `cardiac_mV` and `surface_mV`. All indices start at zero. Cardiac nodes must represent the prescribed cardiac boundary. Unspecified portions have natural zero flux. The investigator must register the geometry in advance and check coverage and interpolation. The program computes $H=-E K_{ff}^{-1}K_{fH}$ by reciprocity, removes the electrode mean at each time point and compares without fitting torso signals or adjusting amplitude or latency. It writes only metrics to a new file. The automated test uses a manufactured linear solution. The program has yet to be tested on a real paired recording. [Maastricht](https://matthijs.cluitmans.net/academic/data/) offers experimental canine measurements on request and [EDGAR](https://www.ecg-imaging.org/edgar-database) requires registration. See [Bergquist et al.](https://doi.org/10.1016/j.compbiomed.2021.104476) for experimental context.

**Attribution.** Contains information from [PhysioNet/CinC Challenge 2007 v1.0.0](https://physionet.org/content/challenge-2007/1.0.0/) made available under [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/). Case 3 geometry by Fady Dawoud. Adapted [Whole Torso Computational Models](https://doi.org/10.5281/zenodo.7253863) by Shuang Qian and Martin Bishop, King's College London, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Retain [all notices](mule/LICENCIAS.txt) with derived data. The original MULE-M software is subject to the [terms in LICENSE](LICENSE). Third-party components retain their [own licenses](mule/AVISOS.md). Separate noncommercial terms for the historical Gerach geometry remain in force.
