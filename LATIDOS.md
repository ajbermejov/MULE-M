# Coupled beats on U1, U2 and U3

<a id="english"></a>

**Nominal series · 1/64 ms.** Verification of the fitted L2 vectors uses 1/128 ms and has a [separate protocol](CIENCIA.md#english).

[Module 10](GUIA.md#10) · [Segments](results/latidos/tramos.csv) · [Activation](results/latidos/activacion.csv) · [ECG](results/latidos/inicio.csv) · [Spatial test](results/latidos/decision.csv)

**The available simulations cover 800 ms on U1, 172 ms on U2 and 62 ms on U3.** The U2 and U3 intervals are too short to assess spatial convergence over a full coupled beat. Myocardial propagation and the extracellular field share a mesh at every step. The earlier [transfer study](UNIFORME.md#english) prescribed the U1 cardiac history on all three field meshes.

## Reading the snapshot

Over the shared interval, the maximum absolute difference between U2 and U3 was 4.072 µV for KCL 01 and 5.645 µV for Gerach. Both peaks occurred in V1 before ventricular activation. The segment table lists the last step included in this release for each run. Module 10 allows inspection of each sample, plots the shared interval in µV and exports all twelve leads in mV with time in ms. A crossing time of −1 means that the threshold has yet to be reached. The [peak absolute U2–U3 difference](results/latidos/intervalo.csv) covers the time points and leads in that interval only. Its magnitude depends on the phase of the beat.

## Complete beats on U1

Both U1 beats reached full nodal activation. Ventricular activation began at 183.003 ms in [KCL 01](results/latidos/kcl_U1.csv) and 169.205 ms in [Gerach](results/latidos/gerach_U1.csv). The [joint ECG differences](results/latidos/tiempo_U1.csv) from the archived 0.125 ms calculation were 0.091% and 0.127%, respectively. Each ratio uses the norm of the new beat as its denominator. The ionic step and field solver also changed. This comparison cannot estimate an order of temporal convergence.

| [PTB-XL, fold 10](results/latidos/ptbxl.csv) | Baseline RMSE (µV) | Gain | Fitted RMSE (µV) | Zero-prediction RMSE (µV) |
|---|---:|---:|---:|---:|
| KCL 01 | 260.71 | 0.10 | 218.20 | 216.61 |
| Gerach | 279.64 | 0.10 | 217.07 | 216.61 |

Both fitted gains reached the lower bound. On the held-out records, both errors exceeded that of the flat predictor.

## Criteria and checks

The six runs share the baseline stimuli, electrode sampling and time step of 1/64 ms. Stimulus overlap is integrated per step. The first 40 ms are at rest. The solver then advances 48,640 steps to 800 ms. Each restart retains the AB2 history, gate, activation state and four fields. Starting at step 17, the solver uses cubic extrapolation only to initialize the conjugate gradient iteration for the field. We require a recomputed relative residual at most 10⁻⁹ and a diffusion bound below one at every step. The bound cannot certify the time error of the coupled system. A separate time refinement is needed to assess temporal sensitivity.

Each run must reach 95% nodal activation in both chamber groups and supply all twelve leads at 801 consecutive integer milliseconds. For each anatomy the U1–U2 and U2–U3 Frobenius ratios ‖Yᶜ − Yᶠ‖F / ‖Yᶠ‖F must fall below 0.02 on the original clock and voltage scale. Empty cells indicate incomplete beats. We estimate one gain from five PTB-XL records in fold 9. On five other records in fold 10, we compare the fitted gain, unit gain, and a flat predictor. The gain fit is independent of the spatial test. These records have been examined before. They lack participant-matched images.

## Repeated calculations

The L2 rerun completed 553 coupled trajectories. All 260 files matched the previous study byte for byte. The comparison covered 20 files for modules 11–13, 232 across all four combinations in modules 14–20 and eight summary, selection or control files. Both runs used the same data and implementation. We repeated six searches on the stored transfer signals and recomputed the L2 tables for modules 11–20. Re-evaluating the [400 archived objective values](results/latidos/control_L2.csv) recovered all 26 L2 selections, including four synthetic controls. Trial numbering starts at zero in module 12 and one in module 16.

## Local reproduction

The research package contains compressed traces, lead matrices, SHA-256 digests and the native solver. The static website contains summaries and simulated ECGs. Run the following commands at the root of the source copy using macOS, Clang with Accelerate, Python 3.13 with NumPy and Node 24.

> **Source project only.** These commands require the native solver and integration scripts. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
python3 -B tests/check_beats.py
node --experimental-strip-types --test tests/beats.test.mjs
python3 -B scripts/run_beats.py estudio-local --prepare
```

The last command starts a long study in a new directory. The local `estudio-local/estado.html` page tracks the last completed segment. An empty `PAUSE` file in that directory stops each run after saving its current segment. Once the process stops, remove that flag and run `python3 -B scripts/run_beats.py estudio-local` without `--prepare`. Each completed evaluation writes a cumulative LaTeX appendix (`coupled-N.tex`) and a checksum file. Restart states depend on the original executable and inputs. An interrupted run may repeat the open segment.

After all six beats finish, `python3 -B scripts/beat_snapshot.py estudio-local corte-final --limits 48640 48640 48640` exports a new snapshot without overwriting an existing directory. For an earlier snapshot specify three integer step counts, each a multiple of 64 already verified in both anatomies. The first 16 samples are checked against the [archived control](results/uniforme/arranque.csv).
