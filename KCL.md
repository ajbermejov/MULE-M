# KCL 01 in MULE-M · Modules 08–20

<a id="english"></a>

[Additional native mesh study](TORSO.md)

The simplifications described below for module 08 apply to the interactive model. The KCL 01 finite element tab uses fields computed on the original mesh with prescribed cardiac potentials.

[Source data](https://doi.org/10.5281/zenodo.7253863) · [Measurements and checksums for all five archives](results/kcl/comparison.csv) · [Comparison with the earlier anatomy](COMPARACION.md) · [Rights of use](DERECHOS.md) · [Crossed study of synthetic MRI and CT in modules 14–20](CRUCE.md)

## Provenance

Modules 08–10 use case 01 from S. Qian and M. J. Bishop, *KCL Whole Torso Computational Models*, King's College London, Zenodo, v1.0 (2022). These CT-based reconstructions include defibrillation structures. The [region guide](https://zenodo.org/records/7253863/files/KCL_TorsoComputationalModels_Info.pdf?download=1) lists the authors, labels and conductivities. [Qian and colleagues](https://doi.org/10.1093/europace/euad146) describe their use in defibrillation. The [group website](https://cemrg.co.uk/models/) distinguishes these models from other datasets that include ECGs.

The KCL derivatives retain the [CC BY 4.0 license](https://creativecommons.org/licenses/by/4.0/). The [attributions](mule/LICENCIAS.txt) detail the transformations and other licenses. The full program also incorporates the Gerach anatomy under CC BY-NC 4.0. Crediting the original authors does not imply that they assessed this adaptation.

## Selection criteria

All five ZIP files came from the same version. The deposited MD5 checksums were verified and the SHA-256 hashes recorded in the CSV. The audit checks indices, coordinates, fibers, required labels and the signed volume of each tetrahedron. For edge lengths $\ell_j$ and absolute volume $V$, the mean ratio was

$$
q=\frac{12(3V)^{2/3}}{\sum_{j=1}^6 \ell_j^2}.
$$

A regular tetrahedron has a value of 1. MULE-M requires positive volumes, a first percentile of $q$ of at least 0.40, at most 100 elements per million with $q<0.1$ and at least 20 mm between the myocardium and the nearest axial cut plane. All five meshes satisfy these operational criteria and contain 35 labels. Each includes some low-quality elements.

| Case | Nodes | Tetrahedra | P1 of q | Median q | q < 0.1 per million | Axial clearance (mm) | Lung surface at the cut (%) |
|---|---:|---:|---:|---:|---:|---:|---:|
| **01** | 1 689 018 | 9 686 213 | 0.4701 | 0.8454 | 15.69 | **120.31** | **0.02238** |
| 02 | 1 821 408 | 10 367 256 | 0.4841 | **0.8560** | **10.32** | 79.39 | 0.09978 |
| 03 | 1 353 199 | 7 668 479 | 0.4797 | 0.8479 | 12.91 | 83.33 | 1.26272 |
| 04 | 1 623 948 | 9 166 617 | **0.4914** | 0.8503 | 15.27 | 54.58 | 1.83518 |
| 05 | 1 921 355 | 10 966 957 | 0.4651 | 0.8519 | 20.70 | 112.45 | 0.06563 |

Case 01 minimized the percentage of lung surface coincident with the truncation planes (0.02238%) and had the greatest axial myocardial clearance (120.31 mm). Ties favor a higher P1 and a lower frequency of $q<0.1$. For label 8, internal faces are removed in pairs. Triangle areas count toward the total if all three vertices lie within 0.01 mm of the same axial extreme. The percentage uses the entire lung boundary area as its denominator. In case 01 the area was 58.09 out of 259 576.67 mm². Axial clearance is the smaller of the two distances between the myocardial and torso extremes.

After geometric quality checks, selection gives priority to coverage of the conducting domain. The percentage measures coincidence with the cut planes. It cannot quantify missing lung volume, segmentation fidelity or ECG error. Case 02 has the highest median element quality on the original mesh. No simultaneous reference ECG was available.

## Numerical adaptation

Coordinates are converted from µm to mm and transformed by $(x,y,z)\mapsto(x,-y-150,z+100)$. The corresponding fiber component is reflected and surface orientations corrected. The initial pose preserves the relative positions of heart, lungs, skeleton and skin. Displacements in modules 08 and 09 keep the conductor fixed and can introduce overlap with lung regions.

**Skin.** The outer radial intersection of label 2 is sampled on 117 planes in 148 directions. Angular gaps are interpolated and the radius smoothed. Artificial caps carry zero weight in the skin reference and are excluded from electrode placement.

**Lungs.** Label 8 defines the lungs. Intersection parity is evaluated on the original faces. The discretized volume at 12 mm is 4 318.27 mL, compared with 4 279.36 mL on the source mesh. The lung mask has three face-connected components, two of which consist of a single cell each. The conductor is connected. The resolution is too coarse to assess finer topological features.

**Myocardium.** Labels 34 and 35 mark the ventricles and 20 and 23 the atria. Centroids are classified against the original boundaries and the largest connected component retained in each compartment. Ventricular fibers are sampled and quantized. Atrial vectors are zero. Modules 08–09 assume uniform atrial velocity. Each atrial conductivity tensor is replaced by $\sigma_{\rm iso}=(\sigma_l+2\sigma_t)/3$, preserving its trace.

**Modules 08 and 09.** The activation model uses a body-centered cubic lattice with a spacing of 3.2 mm, 30 996 active nodes and 126 965 tetrahedra. Trilinear gradients enter the source integral. The 12 mm finite-volume conductor contains 14 460 cells, including 2 499 lung cells. The model imposes insulating boundary conditions and a zero weighted mean surface potential. It computes the ten contact potentials and twelve leads by reciprocity and solves the field directly at the displayed time.

**Module 10.** The dynamic bidomain and passive conductor share an electric field on linear tetrahedra. The indicated spacing (10 or 7.5 mm) refers to the cardiac lattice. The torso mesh is coarser. Each contact potential is interpolated from four nodal values. Lung classification uses the 12 mm mask. The teaching parameters include effective β values. Blood, bone, skin and other passive tissues share the background conductivity, which differs from lung conductivity. Devices are inactive and have no separate conductivity.

**Display.** The atlas overlays bones and great vessels. The cardiac surface has 20 388 vertices. Voltage is projected from four neighbors in the same atrial or ventricular compartment. Before the additional bidomain transfer, the median nearest-node distance is 1.32 mm and the maximum is 10.85 mm. Cutaneous potential is interpolated over 17 318 vertices. The integrated view uses depth, lighting and transparency. Skin mode without contours preserves the unshaded potential scale. Neither the atlas nor the optical controls change the voltages.

**Compatibility.** Module 07 and the earlier experiments in modules 11–20 retain their anatomies. Modules 11–20 default to KCL 01 and open the earlier model in a separate session. The [comparison](COMPARACION.md) uses unrelated public ECGs and synthetic images. If anatomies differ, imported electrode indices are ignored in favor of local positions and imported focal protocols use the local apex. Modules 08–10 share electrode placement and add `anatomy=KCL_01_v1.0` to CSV exports. Electrode positions, pacing sites and fast branches are approximate.

## Control measurements

Volumes are sums of absolute determinants divided by six. Both muscle compartments exclude the blood cavities.

| Domain | Nodes | Tetrahedra | Ventricular wall (mL) | Atrial wall (mL) |
|---|---:|---:|---:|---:|
| Original whole torso | 1 689 018 | 9 686 213 | 212.430 | 133.956 |
| 08–09, myocardium | 30 996 | 126 965 | 212.548 | 134.147 |
| 10, global field, 10 mm cardiac spacing | 3 677 | 21 759 | 210.409 | 133.791 |
| 10, global field, 7.5 mm cardiac spacing | 6 434 | 38 181 | 213.214 | 134.675 |

At 202 ms with the default settings in module 08, the maximum absolute difference between direct and reciprocal potentials across the ten contacts was at most $1.32\cdot 10^{-8}$ mV. The two methods share the discretization. This test checks internal consistency.

| Module 10 model | Spatial step (mm) | Time step (ms) | AV crossing (ms) | Ventricular onset (ms) | Atrial nodes activated within 800 ms | Peak-to-peak lead II (mV) |
|---|---:|---:|---:|---:|---:|---:|
| Mitchell–Schaeffer | 10 | 1 | 156.0 | 223.4 | 616/616 | 0.501 |
| Mitchell–Schaeffer | 7.5 | 1 | 131.2 | 199.4 | 1255/1255 | 0.458 |
| Beeler–Reuter | 10 | 0.5 | 216.3 | 282.4 | 271/616 | 0.537 |
| Beeler–Reuter | 10 | 0.25 | 203.0 | 269.0 | 270/616 | 0.560 |
| Beeler–Reuter | 7.5 | 0.25 | 80.8 | 146.9 | 1255/1255 | 0.781 |

All ventricular nodes activated in every sinus simulation. With Beeler–Reuter at 0.25 ms, ventricular onset differed by about 122 ms. Only 270 of 616 atrial nodes activated on the 10 mm mesh, compared with all 1 255 on the 7.5 mm mesh. This incomplete atrial activation warrants caution. A relative algebraic residual below $3\cdot 10^{-12}$ in these runs cannot establish spatial convergence. Times and amplitudes lack clinical validation. Later exercises using other records do not validate KCL 01.

## Reproduction

Store the five files `KCL_torso1.zip` to `KCL_torso5.zip` from [Zenodo](https://zenodo.org/records/7253863) in an external directory. The reference run used Python 3.13.3, NumPy 2.2.5, SciPy 1.15.2 and Node.js 24.14. Run the audit, mesh preparation and numerical checks from the root of the source package. The static site includes the reduced models and requires no download of the originals.

> **Source project only.** These commands require the mesh tools and original KCL files. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
python3 -B scripts/kcl_compare.py /path/to/five/archives
python3 -B scripts/kcl_mesh.py /path/to/five/archives
shasum -a 256 -c mule/datos.sha256
node --experimental-strip-types scripts/kcl_examples.mjs
node --experimental-strip-types --test tests/kcl.test.mjs
```

Geometry calculations use seed 42. Different versions of the triangulation, sparse ordering, and compression libraries can produce files that differ at the byte level. The package preserves the output of one run.
