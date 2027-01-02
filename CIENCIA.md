# MULE-M · Reproducible experiments

[Recovery bounds for I11-A](SENSIBILIDAD.md#en) and [books and exercises](manual/README.en.md). Use the complete 1.21.2 package for Chapters 20–24.

## Cardiac sodium identifiability

In the [pacing experiment](sodium.html#pacing), **Matched peaks · M2** gives nearly identical peak voltages during the first 6 ms after S₁ and S₂. The S₂ estimate of maximal sodium conductance is about 40% below the simulated value. The peaks alone cannot establish that the calibration is valid.

The [voltage-clamp experiments](sodium.html#clamp) use a reduced O’Hara–Rudy model. The [guide](sodium-guide.html#gradient) describes the sampling times, the scaled Jacobian, and tests under measurement error. Full local rank does not guarantee precise estimates or a unique global solution. The [recovery](sodium-assets/recovery/CREDITS.md) and [separation](sodium-assets/separation/CREDITS.md) records distinguish the human ventricular formulations and document the assumptions used for each synthetic case.

## Transient ischemia

[Teaching lab](https://ajbermejov.github.io/MULE-M/fisiopatologia.html) and [research viewer](https://ajbermejov.github.io/MULE-M/staff/index.html). In the lab, reverse the vector and examine the sign of the ST change across twelve leads. Compare the levels using a common reference and after aligning the baselines. All teaching traces are synthetic and work offline.

The viewer opens without data. To view the 16 private pilot cases, load the verified file. The public ZIP excludes the importer and STAFF III recordings. For offline use open `fisiopatologia.html` or `staff/index.html` in the extracted folder. See the [method](staff/METODO.md) and [terms](staff/LEEME.txt).

This guide retains the experiments and results from MULE-M 1.0. The [I11-A protocol](I11.md#en) describes the cell profile comparison and identifiability study introduced in the 1.1 series.

[Module 12](GUIA.md#12) · [Field experiment](GUIA.md#10) · [Crossed experiment](GUIA.md#16)

## Scientific basis

![Ventricular depolarization and body surface potential use different color scales. Lead II is shown at 202 ms and the cellular action potential at 120 ms.](mule/problema-directo.png)

**The forward problem of electrocardiography.** Given the electrical activity of the myocardium, the model predicts the potentials at the body surface electrodes. In [module 08](GUIA.md#08), the torso model calculates the potentials at the skin. The color scale runs from −85 to +25 mV for the myocardium and from −2.30 to +2.30 mV for the skin. At 202 ms, the potential difference between LL and RA gives lead II (LL − RA = −0.440 mV). The cell trace from module 01 is a separate example with its cursor at 120 ms.

[KCL 01](KCL.md) · Shuang Qian & Martin J. Bishop · BodyParts3D © The Database Center for Life Science · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Sources and adaptations](mule/LICENCIAS.txt)

<a id="english"></a>

## Research questions and scope

**Lead weighting.** Adding four leads reverses the model ranking in the five PTB-XL evaluation ECGs even with fixed predictions. KCL 01 has the lower pooled root mean square error (RMSE) with I, II and V1–V6. Including III, aVR, aVL and aVF at unit weight reverses the order. The pooled RMSE difference (KCL 01 minus Gerach) changes from −2.382 to +1.864 µV. Only record 00079 changes its individual ranking.

**How to repeat the comparison.** In the navigation menu, select Research, then RMSE sensitivity. Find “When do the models tie?” The slider varies one shared weight for the four added leads. The tie occurs near 0.494117. A separate calculation lets each of the twelve weights vary independently around one. A bound of approximately ±8.94% permits at least one combination that yields a tie. The bound depends on which records are included and stays fixed as you move the slider.

**Complementary experiment.** In module 16 we change the source of the synthetic images and refit each model. The images come from unrelated anatomies. The [L2 rerun](LATIDOS.md#english) produced 553 trajectories and matched all 260 files compared using the same implementation. The five evaluation recordings had been inspected before this analysis. These exploratory results do not establish clinical validity.

In the individual L2 fits, 38 of 300 proposals, including 5 of the 20 selected fits, required 2 to 8 ms of additional resting signal before the start of the simulation. We extended only the simulated signal after checking that all twelve leads were zero during the first 40 ms and that shifting the clock preserved the alignment marker. Measured ECGs were unchanged.

[Errors](results/seleccion/errores.csv) · [Thresholds](results/seleccion/robustness.csv) · [Pairs](results/seleccion/pairs.csv) · [Median beat](results/seleccion/medians.csv)

| Research question | Protocol and interpretation |
|---|---|
| How does weighting affect the ranking? | Hold both predictions fixed and vary the common weight of the four extra leads from zero to one. The order changes without refitting. Each model contributes 60 errors across five participants and twelve leads. |
| How do closing kinetics affect repolarization? | In modules 1 and 6 vary the closing time alone. Keep pacing, duration, model and other parameters fixed. Compare action potential duration and the ECG. This measures sensitivity within the cell model. Similar waveforms may arise from different combinations. |
| How much does field resolution change the ECG? | In module 10 impose the same U1 membrane trajectory on U1, U2 and U3 field operators. Measure the relative norm across twelve leads on the original clock. Relative ECG changes between U2 and U3 are 4.67% for KCL 01 and 1.98% for Gerach. Propagation stays fixed. [Protocol](UNIFORME.md#english). |
| Does the sample change the ranking of population fits? | In module 12 omit each fold 10 record in turn with both fits fixed and all twelve leads pooled. Two of five omissions reverse the ranking. |
| Which model has the lower mean RMSE with synthetic images from Gerach, and which with images from KCL 01? | In module 16 cross both anatomies with both MRI/CT pairs on the same five ECGs with equal search budgets. The mean L2 difference in individual errors (KCL 01 minus Gerach) is +4.52 µV for Gerach images and −19.12 µV for KCL 01 images. |
| Do L2 predictions persist under coupled refinement? | Keep each vector fixed, compare complete coupled U1, U2 and U3 beats at a common time step and score against PTB-XL. This remains open. Initial samples, field projection and solver residuals cannot establish convergence. |

### Replicating the population analysis

Open module 12 and select all twelve leads. The L2 section uses precomputed results separately from its interactive solver. Each [parameter vector](results/seleccion/fijos.csv) minimizes the regularized objective among 20 proposals using five fold 9 records. Five other records from fold 10 were used for evaluation and had been inspected previously. Keep both vectors fixed. Download the [errors by record and lead](results/seleccion/errores.csv). Each cell contains a lead RMSE in µV over 281 centered samples with the same alignment rule and unit gain. `base` identifies the starting vector and `flat` the zero prediction.

For each model take the square root of the mean of squared cell RMSEs. Give each record equal weight. Use 60 cells for five participants or 48 when leaving one out. Single-lead views use five or four cells. Compute differences before rounding. KCL 01 and Gerach yield 207.81 and 205.94 µV against 216.61 µV for the zero predictor. Their difference of +1.864 µV becomes −0.248 or −0.072 µV after removing 00079 or 00201. Check the [six estimates](results/seleccion/influencia.csv). Module 16 averages individual errors after a separate fit over a different window. The two estimators answer different questions.

### Numerical verification

The second bisection level, L2, uses a time step of 0.25 ms. The uniform series uses 1/128 ms for both selected vectors and 97,280 updates per 800 ms beat after the stimulus at 40 ms. The release includes the [initial checks](results/seleccion/tramos.csv) and [16 samples per run](results/seleccion/primeros16.csv) ending at 40.125 ms. [Nominal runs](LATIDOS.md) use different parameters and 1/64 ms.

Acceptance requires at least 95% activation in each of two groups (atria and ventricles), a maximum relative residual of at most 10⁻⁹, a diffusion bound below one, and 801 samples per lead. For each anatomy, both successive pairs must have `‖coarse ECG − fine ECG‖₂ / ‖fine ECG‖₂` below 2% on the original clock. All criteria must hold for this ECG measure under this protocol. The L2 and U runs also differ in time step.

Report the version, CSV digests, anatomy, model, parameters, mesh, time step, records, leads, units and alignment. The recordings, geometries and electrodes lack subject-level matching. The design cannot establish patient-specific parameters, diagnostic utility, general anatomical superiority or prospective clinical validation. Multicenter modules illustrate study designs and checks.

## Reproduction with the source code

The static release supports table-based replication. Native integration uses the research source snapshot and its local dependencies.

macOS · Clang / Accelerate · Node.js 24 · Python 3 · NumPy · SciPy

> **Source project only.** These commands require the L2 tests and scripts. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
python3 -B tests/check_fixed.py
node --experimental-strip-types --test tests/fixed.test.mjs
VECLIB_MAXIMUM_THREADS=1 python3 -B scripts/run_fixed.py ./fixed-study --prepare
```

Use a fresh directory. Creating `PAUSE` there stops the batch after active segments close. Remove that marker and rerun without `--prepare` to resume.

`estado.html` · Timing estimate after three measured segments.  

`validacion.csv` · RMSE in mV for complete beats.  

`decision.csv` · Spatial comparisons.  

`python3 -B scripts/fixed_report.py ./fixed-study ./first16 --stop 16` · Export of the initial interval to a fresh directory.

## Ventricular pathophysiology pilots

[Brugada pattern](https://ajbermejov.github.io/MULE-M/brugada.html) and [ventricular tachycardia](https://ajbermejov.github.io/MULE-M/tv.html). Original teaching diagrams and local readers. HUCA and Leipzig signals and annotations are excluded from the ZIP. [Methods, sources and licenses](PILOTOS.md).

## Module 02 · Probe B at five discretizations

These are fixed examples at D = 0.2 mm²/ms along x and an anisotropy ratio of 3. Each entry is the first upward crossing of 0.5 at probe B in ms, using linear interpolation through 200 ms. Changing the controls leaves this table unchanged.

| Grid (mm) | Step (ms) | Plane wave | Barrier | One focus | Two foci |
|---:|---:|---:|---:|---:|---:|
| 0.5 | 0.05 | 86.5253 | 98.1769 | 32.1473 | 36.4837 |
| 0.5 | 0.025 | 85.8907 | 97.4735 | 31.9217 | 36.2160 |
| 0.5 | 0.0125 | 85.5728 | 97.1209 | 31.8086 | 36.0817 |
| 1/6 | 0.0125 | 83.8795 | 94.8266 | 31.2117 | 35.4298 |
| 1/6 | 0.00625 | 83.7289 | 94.6605 | 31.1582 | 35.3659 |

The base grid has 120 × 80 cells. The refined grid has 360 × 240. Probe, stimulus and obstacle positions are fixed in physical coordinates. Comparing rows at fixed spacing isolates the time step. Comparing the two rows at 0.0125 ms isolates the spatial change. The focal stimulus is sampled at cell centers, so its discrete footprint also depends on the mesh. These changes measure sensitivity. The finest result is not an exact solution.

## Module 02 · Spatial refinement at probe B

How much does the predicted arrival change as the cells get smaller? These fixed examples use the same positions and material parameters as the comparison above. The entries are arrival times in ms. Changing the controls does not change this table.

| Grid (mm) | Plane wave | Barrier | One focus | Two foci |
|---|---:|---:|---:|---:|
| 1/2 | 85.2543 | 96.7676 | 31.6954 | 35.9472 |
| 1/6 | 83.5783 | 94.4943 | 31.1046 | 35.3019 |
| 1/10 | 83.4463 | 94.3101 | 31.0326 | 35.2245 |
| 1/14 | 83.4100 | 94.2574 | 31.0170 | 35.2077 |
| 1/18 | 83.3951 | 94.2350 | 31.0070 | 35.1970 |
| Observed order | 2.02 | 1.98 | 1.64 | 1.65 |

At each spacing, we estimated the arrival time as twice the Euler result with a 0.0025 ms step minus the result with a 0.005 ms step. This reduces the leading time-step error. Across both probes, the estimates agreed with a separate Heun integration within 0.001 ms.

For spacings h, h/3 and h/9, the observed order is log(|T(h) − T(h/3)| / |T(h/3) − T(h/9)|) / log(3). The two intermediate spacings check the direction of change. Arrival times at both probes decrease on all five grids.

The last row uses the three grids with spacings 1/2, 1/6 and 1/18 mm. At B, reducing the spacing from 1/6 to 1/18 mm changes the barrier result by 0.2593 ms. For the circular stimuli, the number of cells inside each disk depends on spacing. The observed orders apply to these examples. They do not bound the error in other geometries.

### Reproduction settings

The sheet measures 60 mm × 40 mm. Use a five-point cell-centered stencil with zero normal flux at the boundary and barrier. Along x and y the diffusivities are 0.2 and 0.2/3 mm²/ms. Use the same Mitchell–Schaeffer kinetics as in module 02. Set the initial state to u = 0 and gate = 1. Apply a stimulus of 0.3 per ms from 0 to 2 ms. Interpolate the first upward crossing of u = 0.5 between adjacent samples. Stop after both crossings or at 200 ms.

For planar stimulation use x < 4 mm. In the barrier case exclude cells with 29 < x < 31 mm and y < 26 mm. For one or two foci use disks of radius 3 mm centered at x = 30.25 mm or x = 11.25 and 49.25 mm, respectively. Include cells whose centers lie on the disk boundary. Disk centers and probes lie at y = 20.25 mm. The probe abscissae (A, B) in mm are (16.25, 43.25) for both planar stimuli, (36.75, 46.75) for one focus and (19.75, 30.25) for two. Use 2, 6, 10, 14 and 18 cells per mm.

The independent check used a 0.005 ms Heun step for all five grids and repeated the three grids used for the order estimate at 0.0025 ms. Only the displayed examples were analyzed. The interactive computation retains its original grid and time step.
