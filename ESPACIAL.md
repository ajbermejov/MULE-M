# MULE-M · Spatial convergence of the bidomain

<a id="english"></a>

[Previous study](CONVERGENCIA.md) · [Decision criteria](results/espacial/decision.csv) · [Meshes](results/espacial/mallas.csv) · [Series](results/espacial/series.csv) · [Pairs](results/espacial/convergencia.csv) · [Leads](results/espacial/por_derivacion.csv) · [Modules 11–20](results/espacial/comparacion.csv)

**The dynamic ECG remains sensitive to spatial resolution.** The [joint test](results/espacial/decision.csv) requires two successive spatial changes below 2% in the unaligned twelve-lead signal, atrial and ventricular activation of at least 95% each and peak relative field residual below $10^{-8}$. Neither series meets all three criteria. Fitting on L1 tests sensitivity to mesh refinement.

## Fixed quantities

L0 retains each original tetrahedral domain with a nominal cardiac spacing of 7.5 mm. Electrode coordinates, interpolation weights, fibers, materials and pacing sites are inherited from the parent element. Deformation precedes subdivision in fitted geometries. Atrial and ventricular intracellular degrees of freedom remain distinct at shared nodes. The extracellular potential is common.

The stimulus mask is defined at L0 nodes. At each new vertex, the mask value is the average of the values at the two endpoints of its edge within the same chamber. For piecewise linear interpolation $P$ and row-sum lumped mass $M$, $\mathbf{1}^{T}M_fPs=\mathbf{1}^{T}M_cs$. Subdivision of a fixed geometry conserves each pulse integral. Baseline effective atrial and ventricular volumes are 1.351 and 21.749 mL in KCL 01 and 3.399 and 16.621 mL in Gerach. The original approximation of the stimulation regions remains in place.

| Branch | Construction | File index |
|---|---|---|
| L0–L4 | Each sweep bisects long edges. Each conforming cut splits the entire star of the edge. Each element can be cut once per sweep. | 0–4 |
| U1 | From L0, all six midpoints and the shortest diagonal of the central octahedron give eight tetrahedra per element. | 8 |
| B1–B7 | Start independently at L0. Exclude any edge belonging to cardiac tissue. Solve the dynamic bidomain again after each sweep. | 11–17 |

Bisection nominates each element’s longest edge, retains candidates at least 90% as long as the greatest incident diameter and processes them in descending order of length. Diameter is the longest edge length. The volume-weighted RMS diameter of cardiac tetrahedra $h_\mathrm{rms}=(\sum_e |T_e| h_e^2/\sum_e |T_e|)^{1/2}$ falls in KCL 01 from 7.52 mm to 5.88 mm in L4 and 3.76 mm in U1. The maximum in L4 still exceeds 7.47 mm. Sweeps do not correspond to uniform halvings. L4 and U1 belong to separate branches. No Richardson order is assigned.

## Signals and stability

Each of the [46 synthetic ECGs](https://ajbermejov.github.io/MULE-M/results/espacial/ondas/index.html) contains 801 samples per lead on a 1 ms clock from 0 to 800 ms. The code `baseline` identifies the baseline model and `frozen` the vector selected in the previous population fit. The [52 comparisons](results/espacial/convergencia.csv) cover changes in mesh and time step. The primary change is $\|Y_c-Y_f\|_F/\|Y_f\|_F$ without alignment, centering or gain adjustment. The diagnostic `shifted_L2_diagnostic` uses the first ventricular crossing and is excluded from the decision.

| Pair | KCL · 0.25 ms | Gerach · 0.25 ms | KCL · 0.125 ms | Gerach · 0.125 ms |
|---|---:|---:|---:|---:|
| L0–L1 | 48.69% | 16.49% | 48.60% | 16.44% |
| L1–L2 | 31.50% | 20.73% | 31.41% | 20.67% |
| L2–L3 | 23.00% | 15.57% | 22.94% | 15.52% |
| L3–L4 | 21.63% | 30.23% | 21.48% | 30.08% |
| L0–U1 | 78.73% | 65.46% | 78.54% | 65.20% |

The last two passive changes were 4.61% and 4.14% in KCL and 1.82% and 0.80% in Gerach. Gerach met the change criterion in this branch with the myocardium fixed. This result applies only to the passive conductor in that geometry. With the population parameters fixed, L0–L1 and L1–L2 changes were 22.79% and 12.17% in KCL and 13.03% and 13.25% in Gerach.

The reaction uses Mitchell–Schaeffer kinetics and substeps of at most 0.0625 ms. The [time protocol](CONVERGENCIA.md) describes flux extrapolation and interpolation of the atrioventricular crossing. When the initial absolute row-sum bound is inconclusive, the method checks the infinity norm after positive diagonal similarity scaling. For $D=1000\Delta t M^{-1}K_i/(\beta C_m)$ and $p>0$, the spectral radius is bounded by $\max_i (|D|p)_i/p_i$. Up to 16 positive scalings are tested. Each provides its own bound. The dimensionless bound must be strictly below one. This check covers isolated diffusion. Halving the time step tests the coupled solution separately.

[Fit checks](results/espacial/estabilidad.csv) · [Comparison with archived ECGs](results/espacial/reproduccion.csv) · [Population parameters](results/espacial/selection.json)

## Changes in the field and propagation

Let $H$ denote the linear operator mapping membrane voltage to twelve leads on a fixed mesh. At each time point the fine operator projects the interpolated coarse voltage to obtain the intermediate signal $H_f P V_c$. The calculation uses reciprocal fields for potential differences between contacts. The identity

$$
Y_f-Y_c=(H_fP-H_c)V_c+H_f(V_f-PV_c)
$$

separates the change in field transfer from the change in electrical state, including extracellular feedback on propagation. The result depends on substitution order. Adding the percentages would omit the interaction between the two terms. To recover the squared joint norm, include the normalized cross term `cross_term`. The direct CSV rounds nodal potentials to single precision before electrode sampling. Reciprocal calculations use double precision. The discrepancy is recorded in `reciprocity_L2`.

[Ten substitutions](results/espacial/transferencia.csv) · [Intermediate ECGs](https://ajbermejov.github.io/MULE-M/results/espacial/transferencia/index.html)

Between L3 and L4 with a 0.25 ms step, transfer changes by 3.49% in KCL and 1.40% in Gerach. Relative norms of the electrical state term are 21.77% and 30.52%, respectively. This term is larger in all ten pairs. Greater accuracy in the linear solve alone is insufficient.

## Fitting and evaluation

Module 10 displays archived series and calculates L0 and L1 for KCL 01. Module 11 supports L1 for both anatomies. Exports identify the subdivision and initial spacing. The table for modules 11–20 compares the original protocol, L0 and L1 and gives the L1 minus L0 difference. Module 16 displays individual contrasts for each of the five records with both image sources and either eight or twelve leads.

For each anatomy, the 20-proposal search selected the same population vector on L1 as on L0. After joint fitting, mean KCL 01 minus Gerach RMSE was +2.18 µV with Gerach images and −20.01 µV with KCL images. Giving equal weight to the two sources gave −8.92 µV, compared with +2.24 µV originally and −9.88 µV on L0.

Of ten PTB-XL ECGs, five informed population fitting. The other five were used repeatedly for evaluation with separate individual fitting windows. The synthetic MRI and CT images are unrelated to the participants. Centers, countries and dates are simulated. The analysis is exploratory and lacks independent clinical validation.

[By record](results/espacial/por_registro.csv) · [Contrasts](results/espacial/contrastes.csv) · [Sensitivity](results/espacial/sensibilidad.csv) · [Factorial comparison](results/espacial/factorial.csv)

The [archive manifest](results/espacial/previo.sha256) and [new study manifest](results/espacial/sha256.txt) refer to the full research tree. The website contains selected numerical tables and simulated signals. Its own integrity inventory is [SHA256SUMS.txt](SHA256SUMS.txt). [Data terms](mule/LICENCIAS.txt) · [Rights](DERECHOS.md)
