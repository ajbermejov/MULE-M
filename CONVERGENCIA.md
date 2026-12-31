# MULE-M · Convergence of the dynamic 3D bidomain

<a id="english"></a>

[Nested meshes and L1 evaluation](ESPACIAL.md) · [Differences between resolutions](results/convergencia/convergencia.csv) · [Results by lead](results/convergencia/por_derivacion.csv) · [Repeat of modules 11–20](results/convergencia/comparacion.csv)

The extrapolated flux scheme meets the internal time refinement criterion for the KCL 01 sinus rhythm experiment. Spatial sensitivity precludes treating the ECG as independent of discretization. The relative elliptic residual measures how closely the computed solution satisfies the discrete equations on a given mesh. The error in the solution also depends on the conditioning of the system. Better agreement with five previously inspected PTB-XL test ECGs is an exploratory outcome and cannot establish convergence.

## Measurement

The [previous study](TORSO.md#2-verification-and-refinement) set internal limits of 0.02 (2%) for the joint relative change and $10^{-8}$ for the relative residual. Both apply here. Matrix $Y$ contains 801 samples of all twelve leads, 1 ms apart from 0 to 800 ms inclusive. In each comparison, the second solution uses the finer mesh or smaller time step and serves as the reference. The primary comparison uses the original signals without centering, alignment or gain adjustment.

$$
\varepsilon=\frac{\lVert Y_1-Y_2\rVert_F}{\lVert Y_2\rVert_F},
\qquad \mathrm{RMSE}=\frac{\lVert Y_1-Y_2\rVert_F}{\sqrt{801\cdot12}},
\qquad \rho=\frac{\lVert Ku-b\rVert_2}{\lVert b\rVert_2}.
$$

The homogeneous system at rest has the zero solution, with residual recorded as zero. The twelve leads share information. The joint ratio measures variation in the specified output without assuming independent leads. The per-lead table uses the same norm for a single column. [Series](results/convergencia/series.csv) lists maximum $\rho$, activation times in ms, active volume in mL and SHA-256 checksums. Full signals are in `results/convergencia/ondas`. The interactive display uses a Float32 copy for plotting. The tables use the CSV files before this conversion.

## Time integration

The control in module 10 uses KCL 01, Mitchell–Schaeffer and the default sinus stimulus. Each step solves the extracellular field on the coupled P1 finite element mesh using a diagonal mass matrix and the weighted skin mean as potential reference. See [KCL.md](KCL.md) for materials.

The original scheme (`held`) holds the flux constant during reaction and rounds the atrioventricular crossing to the end of the step. The test scheme (`linear`) interpolates the crossing time before adding the delay. For a rectangular pulse of amplitude $A$ over interval $P$, substep $I_j$ receives $A|P\cap I_j|/|I_j|$. This preserves the integral of a fractional stimulus. The explicit midpoint cell update uses substeps of at most 0.0625 ms in the new scheme and 0.1 ms in the original.

If $F_n$ denotes the diffusion contribution to the derivative of $V_m$, flux extrapolation to the midpoint of substep $j=0,\ldots,N-1$ gives

$$
F_{n,j}=F_n+\frac{j+1/2}{N}(F_n-F_{n-1}).
$$

Both fluxes are zero at initial rest. For pure diffusion, summation gives the two-step Adams–Bashforth formula. Absolute row sums of the intracellular operator with diagonal mass bound the step size. The bound is twice as restrictive as for constant flux. This criterion controls diffusion alone and cannot establish the order or stability of the coupled threshold system.

At 7.5 mm, reducing Δt from 0.5 to 0.25 ms changed the ECG by **6.687%** with constant flux and **0.896%** with the new scheme. On the same mesh the next three halvings down to 0.03125 ms gave 0.271%, 0.080% and 0.077% with the new scheme. The direct comparison of 0.25 and 0.03125 ms gave 0.273%. Several algorithmic changes may contribute to this difference.

## Spatial discretization

Torso contact points, myocardial labels, electrical parameters and reference ventricular orientations remain fixed. A body-centered cubic lattice is rebuilt around the heart and tetrahedralized with the conductor. Nominal spacings in mm refer to cardiac sampling. Refinement is uneven across the surrounding bath. The meshes are not nested. Stimulus support volumes, wall approximation, effective nodal positions, nearest sites and skin interpolation weights change.

[Geometry of each mesh](results/convergencia/geometria.csv) reports stimulus volumes as sums of nodal masses over the sinus pacemaker and ventricular insertion supports. Distances refer to sites on the displayed heart in torso coordinates. The last column gives the maximum distance between a prescribed contact and the centroid of its four interpolation nodes. These measures describe potential sources of variation without isolating their causal effects.

In `convergencia.csv`, `first_delta_ms` is the first ventricular crossing time on the coarser mesh or step minus the reference time. The exploratory `shifted_L2_diagnostic` linearly interpolates the coarse signal at $t+\Delta t_V$ and restricts both signals to their common interval. It plays no part in the decision. For 5 versus 4 mm at Δt = 0.125 ms, a 5.23 ms offset explains part of the difference. The joint change falls from 38.76% to 24.27% after shifting.

| Coarse / fine h (mm) | ε at Δt = 0.25 ms | ε at Δt = 0.125 ms |
|---|---:|---:|
| 10 / 7.5 | 109.33 % | 109.30 % |
| 7.5 / 6 | 32.91 % | 32.95 % |
| 6 / 5 | 70.81 % | 70.77 % |
| 5 / 4 | 38.87 % | 38.76 % |
| 4 / 3.5 | 24.92 % | 24.89 % |
| 3.5 / 3 | 25.63 % | 25.52 % |

Across the seven meshes, the temporal change between 0.25 and 0.125 ms ranges from 0.23 to 0.83%. At 0.125 ms the last two spatial differences are 24.89% and 25.52%. In the last pair, ventricular crossing shifts by 4.81 ms and the aligned change remains 17.52%. Effective ventricular support rises from 11.35 mL at 10 mm to 21.75 mL at 7.5 mm. At 3.5 and 3 mm it is 19.17 and 19.59 mL. Because the changes with mesh refinement are nonmonotonic, we do not estimate the order of convergence by Richardson extrapolation.

## Prescribed voltage control

To test sensitivity of the elliptic stage separately, the same spatial profiles are imposed at tissue nodes on all seven meshes, without membrane integration, stimulation, delay or fitting. For each axis, $s$ is the signed distance in mm from the common center (41.12228, 28.17887, 4.11066) of the reference heart in torso coordinates. The test uses three affine fields $V=-30+s$ in mV with slope 1 mV/mm and two families $V=-30+50\tanh((s-d)/w)$, with $w=10$ or $3$ mm and eleven displacements $d=-60,-48,\ldots,60$ mm per axis. The relative norm pools all twelve leads and all fields within a family.

Between 3.5 and 3 mm the change is 1.61% for the affine fields, 2.10% for $w=10$ mm and 2.29% for $w=3$ mm. The dynamic signal changes by 25.52%. These tests control the source while the discretized tissues, interpolation and operators still change. Subtracting percentages for different signals cannot isolate propagation error. The results suggest testing stimulus support and propagation next, while allowing for a field contribution.

[483 field solutions](results/convergencia/campos.csv) · [Profile comparisons](results/convergencia/operador.csv)

## Validation and fitting

The repeat uses 7.5 mm and 0.25 ms for **both** KCL 01 and Gerach. This is the finer mesh in the common protocol and allows a full comparison at a manageable local computational cost. Finer meshes are used only for KCL 01 verification. Each original series retains 10 mm, 1 ms and constant flux. The `difference` column gives repeat minus original in the units of each row.

**Modules 11 and 12.** PTB-XL fold 9 contains the five fitting records. Each anatomy has 20 proposals. The objective combines amplitude error, correlation and regularization. Selection by fitting cost precedes evaluation on the five records in fold 10. The result is checked against the separate module 11 evaluation. Pooled RMSE is the square root of the mean of the 60 mean squared errors. Correlation is the mean of the coefficients by lead and record.

**Module 13.** Each library contains 21 configurations. If a perturbation duplicates the population vector, the first unused value on the same search grid replaces it. Individual fitting retains the time split and proposes up to 16 neighbors. Early windows use up to 40 ms of analytic rest as in module 15, only for the sinus model started at rest and after verifying zero values in the first 40 samples. Recorded waveforms remain unchanged.

**Modules 14–16.** The [crossed design](CRUCE.md) uses two models and two synthetic MRI and CT sources. Images and measured ECGs correspond to different people. The phantom control retains its two original synthetic signals. Each module 16 search uses the starting point and 14 proposals. The fitting segment determines parameter selection and the held-out segment evaluates the final prediction. Modules 13, 15 and 16 report mean individual RMSEs.

**Modules 17–20.** The repeat recalculates individual changes, center summaries, time cutoffs and country means. Centers, countries and dates are simulated. The four combinations reuse the same five ECGs and provide no additional cohorts. Module 19 includes four cases within the time window by day 60. Reuse of previously inspected held-out data makes the comparison exploratory.

[Results by record](results/convergencia/por_registro.csv) · [Factorial contrasts](results/convergencia/factorial.csv) · [Population parameters](results/convergencia/selection.json). In the factorial table the first letter identifies the model and the second the images. G denotes Gerach and K denotes KCL 01. In modules 17–20 both the original and refined results already measure changes in RMSE. Their difference compares those changes.

### Held-out RMSE in mV

| Module | Model | Synthetic image | Original | Repeat |
|---|---|---|---:|---:|
| 12 | KCL 01 | — | 0.21658 | 0.20773 |
| 12 | Gerach | — | 0.20964 | 0.20669 |
| 13 | KCL 01 | — | 0.20788 | 0.19991 |
| 13 | Gerach | — | 0.19734 | 0.19427 |
| 16 | Gerach | Gerach | 0.19821 | 0.19718 |
| 16 | KCL 01 | Gerach | 0.20961 | 0.19891 |
| 16 | Gerach | KCL 01 | 0.21333 | 0.22441 |
| 16 | KCL 01 | KCL 01 | 0.20641 | 0.20292 |

In module 16, the error decreased in three combinations and increased by 0.01108 mV when the Gerach model was fitted to KCL scans. In the Gerach technical control, the reduction in RMSE from the perturbed starting point (0.02292 mV) was slightly smaller than from the direct starting point (0.02342 mV), reversing the original order. In both cases, the final RMSE was lower than the initial RMSE. The phantom target signals come from the earlier model. The arithmetic check is independent of the order of effects. The repeat includes refitting and cannot establish clinical or external validity.

## Checks after population fitting

[Measurements by lead](results/convergencia/post_ajuste.csv). For each vector selected in module 12, we held the parameters fixed and used two time steps on the same 7.5 mm mesh. Between 0.25 and 0.125 ms, the full ECG differed by 0.534% for KCL 01 and 0.672% for Gerach. This check uses the entire simulation time axis before comparison with the records. It does not cover every individual fit, protocol or cell model.

### Flat reference on the individual test segment

In the [record-level results](results/convergencia/por_registro.csv), a zero prediction after centering each channel gives a mean RMSE of 0.21408 mV. Each module 16 combination improved on its starting point in all five records. With Gerach as the solver and KCL scans (GK), all five final errors still exceed those of the flat signal. Mean GK correlation is −0.029. In each other combination all five final errors are smaller than the flat reference. The module 12 reference of 0.21661 mV uses a different window and aggregation.

## Effect of image source

For each record, the four errors in µV use the same held-out measurements. Differences $d_G=KG-GG$ and $d_K=KK-GK$ compare models with the image source fixed. A negative value favors KCL 01. The interaction $I=d_K-d_G$ measures how this difference changes with image source. The average $B=(d_G+d_K)/2$ weights both sources equally.

| Version and stage | Leads | Mean dG | Mean dK | Mean I | Mean B |
|---|---:|---:|---:|---:|---:|
| Original, fitted | 12 | +11.40 | −6.92 | −18.32 | +2.24 |
| Refined, initial | 12 | −14.19 | −31.39 | −17.21 | −22.79 |
| Refined, fitted | 12 | +1.74 | −21.50 | −23.23 | −9.88 |

The interaction is negative for all five ECGs after refined fitting. Omitting each ECG in turn gives mean $I$ values from −24.25 to −22.58 µV and mean $d_G$ values from −1.87 to +3.71 µV. Scoring only I, II and V1–V6 changes the mean interaction to −22.70 µV without refitting. The interaction and reversal of $B$ from +2.24 to −9.88 µV describe these experiments. Model selection for another individual requires independent evidence.

[Record scores](results/convergencia/contrastes.csv) · [Sensitivity](results/convergencia/sensibilidad.csv). Descriptive percentiles cover all $5^5=3125$ ordered resamples of the five ECGs with replacement and without repeating optimization. Select rank $\lceil p\,3125\rceil$, starting at one. With five observations these percentiles describe the empirical distribution. Their population coverage is unknown.

## Independent check

A separate implementation in Python and SciPy assembles the system by inverting affine bases, uses a different potential reference and applies sparse LU factorization. For KCL 01 at 7.5 mm and 0.25 ms, the peak absolute difference across 9 612 values was $2.40\times10^{-8}$ mV and the joint relative difference was $2.33\times10^{-8}$. Both implementations share the mesh and parameters.

The static edition includes [26 simulated ECGs](https://ajbermejov.github.io/MULE-M/results/convergencia/ondas/index.html), 22 controls and four with fitted population parameters. The filename stem matches the series identifier or includes the fitted model prefix. Omit the first column (time in milliseconds) before computing norms. Use `SHA256SUMS.txt` in the root directory to verify the web edition. The lists in subdirectories also cover research files omitted from this edition.

## Local reproduction

The source archive includes meshes, raw numerical traces, control signals and the PTB-XL examples used here. The calculation requires no account, access key or external server. It requires the project dependencies, Node with `--experimental-strip-types` support and Python with NumPy. Optional mesh regeneration also requires SciPy and the verified original [KCL 01](https://doi.org/10.5281/zenodo.7253863) archive. A full run may take several CPU hours depending on hardware.

In a source copy, the following commands regenerate waveforms, recalculate ratios and repeat searches. Use a temporary working directory outside the sources. The report verifies the historical results against [394 SHA-256 checksums](results/convergencia/previo.sha256). Runs use a copy of the programs and rebuild the 21-simulation library for each anatomy. Temporary caching covers only direct projections determined by mesh, anatomy, contacts and electrical parameters. Scores and selection decisions are recalculated.

> **Source project only.** These commands require the refinement scripts and input data. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
node --experimental-strip-types scripts/convergence.mjs
node --experimental-strip-types scripts/spatial_audit.mjs
node --experimental-strip-types scripts/static_fields.mjs
python3 -B scripts/convergence_report.py
work="$(mktemp -d)/repeat"
npm run study:refined -- "$work"
cmp "$work/selection.json" results/convergencia/selection.json
node --experimental-strip-types scripts/convergence.mjs --optimized kcl
node --experimental-strip-types scripts/convergence.mjs --optimized gerach
python3 -B scripts/refined_report.py --collect "$work"
python3 -B scripts/interaction.py
python3 -B tests/verify_refined.py
python3 -B tests/reference_refined.py
npm test
```

The importer refuses to overwrite detailed repeat results if their bytes differ. Temporary files remain available for inspection even if platforms differ in rounding. To check the distributed tables without rerunning simulations, use `python3 -B scripts/convergence_report.py`, `python3 -B scripts/refined_report.py` and `python3 -B tests/verify_refined.py`. The first two regenerate derived tables. The third uses NumPy to check geometries, signals, costs, selection, summaries and intervals. The original experiments retain their own controls.

[Provenance and licenses](DERECHOS.md) · [Data notices](mule/LICENCIAS.txt) · [Bibliography](ECGDirectProblem.bib). The original code is subject to the [terms of use](LICENSE). Separate licenses apply to anatomies, signals, fonts and dependencies.
