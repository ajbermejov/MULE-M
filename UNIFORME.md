# Field resolution and coupled propagation

<a id="english"></a>

**Historical scope.** The 16-step runs described here preceded the 800 ms nominal U1 extension. Runs with selected L2 parameters and a 1/128 ms step form a separate series.

[Segmented coupled beats](LATIDOS.md) · [Module 10](GUIA.md#10) · [Module 16](GUIA.md#16)

**The tests have yet to establish spatial convergence of the coupled beat.** MULE-M requires two consecutive changes below 2% in the twelve-lead ECG on the original time axis. Only complete beats with propagation and feedback on their respective meshes qualify. The linear system tolerance measures a different property.

## Calculations

| Experiment | Cardiac mesh | Field mesh | Step and duration | Purpose |
|---|---|---|---|---|
| Fully coupled | L2 | L2 | 0.25 ms for 800 ms | Repeat of modules 11–20 |
| Coupled start | U1, U2 or U3 | Same level | 16 steps of 0.015625 ms (1/64 ms) from 40 to 40.25 ms | Initial feedback check |
| Transfer | U1 | U1, U2 or U3 | 0.25 ms for 800 ms, output every 1 ms | Field effects on ECG and fitting |

L2 is the second edge-bisection mesh of the [nested mesh study](ESPACIAL.md). U2 and U3 belong to a different family. Each level subdivides every tetrahedron of the preceding level into eight at the edge midpoints. The shortest diagonal splits the central octahedron. Geometry, tensors, regions, contacts and the piecewise linear stimulus are inherited. Chambers retain separate intracellular indices. The original packed parent files are retained and decoded to 32-bit working indices. Subdivision files also use 32-bit indices.

| Anatomy | Level | Field nodes | Intracellular degrees of freedom | Tetrahedra | RMS cardiac diameter (mm) |
|---|---|---:|---:|---:|---:|
| KCL 01 | U1 | 51 356 | 20 299 | 305 448 | 3.763 |
| KCL 01 | U2 | 409 577 | 133 764 | 2 443 584 | 1.882 |
| KCL 01 | U3 | 3 268 595 | 956 878 | 19 548 672 | 0.941 |
| Gerach | U1 | 61 820 | 26 128 | 366 064 | 3.763 |
| Gerach | U2 | 492 415 | 170 789 | 2 928 512 | 1.882 |
| Gerach | U3 | 3 924 537 | 1 205 055 | 23 428 096 | 0.941 |

## Verification

The [mesh table](results/uniforme/mallas.csv) lists the volume-weighted RMS of the longest edge of each cardiac tetrahedron, conservation of volume by parent and two assembly checks. For each operator, the test compares `Pᵀ K_f P v` with `K_c v` for `v_j = sin(1.713 j)`. A single test vector can detect discrepancies but leaves other directions unexamined.

Preconditioned conjugate gradients use a symmetric geometric V-cycle with a Gauss–Seidel sweep and its transpose, midpoint interpolation, transposed restriction and a grounded U1 Cholesky solve. The method removes the mean residual before preconditioning and checks the full [relative residual](results/uniforme/residuos.csv) against 10⁻⁹. Nodes of passive tetrahedra whose longest edge exceeds 16 times the minimum altitude admit a local Dirichlet correction before and after the cycle. This correction was applied to Gerach, the coupled starts and a separate repeat of the KCL 01 field calculation.

For [KCL 01](results/uniforme/precondicionador.csv) the eight contact differences required 794 iterations without correction and 220 with correction on U2. The corresponding U3 totals were 1 114 and 259. The largest relative change in any restricted operator row was 1.80 × 10⁻⁹. Counts exclude block factorization. All [96 initial steps](results/uniforme/arranque.csv) met the tolerance. On U1, the relative error of centered readings against independent assembly and a direct solve was below 1.4 × 10⁻¹¹. The 0.25 ms interval ends before ventricular activation.

## Transfer with the same propagation

For each source, `Y_j = H_j P₁⟶ⱼ V₁`. Stimulation takes place on U1 and its voltages are interpolated to U2 and U3. Each level requires eight adjoint problems, one per independent contact relative to the right arm. The operator includes the negative sign of the intracellular source, conversion to mV and the twelve-lead matrix. Applying transposed interpolation to the rows avoids storing the fine trajectories. Neither the U2 nor the U3 field feeds back into the U1 cardiac state.

| Baseline source | U1 to U2 | U2 to U3 | RMS of final change |
|---|---:|---:|---:|
| KCL 01 | 6.18 % | 4.67 % | 5.07 µV |
| Gerach | 2.66 % | 1.98 % | 2.98 µV |

The denominator is the Frobenius norm of the second ECG. Each pair contains 801 time points per lead without temporal alignment or rescaling. [Simulated signals](https://ajbermejov.github.io/MULE-M/results/uniforme/ondas/index.html) · [Numerical parameters](results/uniforme/series.csv) · [Joint changes](results/uniforme/campo.csv) · [Leads](results/uniforme/por_derivacion.csv).

Module 12 compares six prespecified source configurations at fixed conductivities. Candidates 0 and 1 use baseline kinetics and insertion heights of 0 and 15 mm. Candidates 2 and 3 retain those heights with β = 8 000 m⁻¹, τᵢₙ = 0.22 ms and an AV delay of 95 ms. Candidate 4 adds a closing time constant of 175 ms to candidate 3. Candidate 5 also reduces τᵢₙ to 0.16 ms. For each mesh, we select the candidate with the lowest cost on PTB-XL fold 9. Baseline gain is fitted separately. Both methods are evaluated on fold 10. The study uses five ECGs from each fold, all previously examined in other experiments.

Candidate 5 minimized all six training objectives. At U3 the held-out RMSE was 229.58 µV for KCL and 222.57 µV for Gerach. A flat trace gave 216.61 µV. Fitted baseline gain reached its lower bound of 0.10 in both anatomies. For candidate 5, U2 to U3 changes were 3.97% and 4.07%, respectively. The value below 2% for Gerach applies only to the baseline comparison in the table.

[Source grid](results/uniforme/busqueda_campo.csv) · [Evaluation](results/uniforme/validacion_campo.csv) · [Individual results](results/uniforme/registros_campo.csv)

## Coupled repeat on L2

The direct L2 solver repeated the full population search and individual optimizations across both anatomies and both sources of synthetic images. The comparison retains results for 10 mm, L0 and L1. After refitting, the comparisons also reflect changes in the selected parameters. PTB-XL ECGs lack matched images. Centers and countries are simulated.

The 553 distinct L2 runs comprised 294 KCL 01 and 259 Gerach simulations. The maximum relative residual was 9.02 × 10⁻¹⁰ rounded upward. Both 20-proposal searches retained the L1 population parameters. In module 16, mean fitted KCL minus Gerach RMSE was +4.52 µV with Gerach images and −19.12 µV with KCL images. Equal weighting gave −7.30 µV, compared with −8.92 µV on L1.

[Paired comparisons in modules 11–20](results/uniforme/comparacion.csv) · [L2 parameters](results/uniforme/selection.json) · [Stability](results/uniforme/estabilidad.csv) · [By record](results/uniforme/por_registro.csv) · [Contrasts](results/uniforme/contrastes.csv) · [Sensitivity](results/uniforme/sensibilidad.csv)

## Local reproduction

In the research snapshot with local dependencies, use macOS, Accelerate, Clang, Python with NumPy and SciPy, and Node.js 24. The static release requires none of these tools.

> **Source project only.** These commands require the native solver and subdivision scripts. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
python3 -B tests/check_uniform.py
python3 -B tests/verify_refined.py --l2
python3 -B scripts/run_uniform.py /tmp/mule-replica
```

The final command runs the complete protocol in a new directory. The phases `prepare`, `uniform`, `study` and `verify` can also run in sequence. The optional coupled extension below advances KCL U3 in two segments. The second number after the anatomy is the cumulative target step. Resuming verifies the checksums of the inputs, executable, checkpoint and previous segments. A full 800 ms calculation needs 48 640 steps. The reported coupled experiment ends at step 16.

> **Source project only.** These commands require the native solver and subdivision scripts. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
python3 -B scripts/resume_uniform.py /tmp/mule-replica kcl 3 8
python3 -B scripts/resume_uniform.py /tmp/mule-replica kcl 3 16
```

[Prior inventory](results/uniforme/previo.sha256) · [Research inventory](results/uniforme/sha256.txt) · [Licenses](mule/LICENCIAS.txt). The inventories include research files outside the static distribution.
