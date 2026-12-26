# MULE-M · Initial comparison of anatomical models in modules 11–20

<a id="english"></a>

> The original comparison in modules 14–20 used the earlier imaging pair. The [crossed study](CRUCE.md) also includes KCL 01 scans. To reproduce the earlier results, select Gerach + BodyParts3D as the image source (`?images=gerach#imagenes`).

[Summary results](results/comparacion/anatomias.csv) · [Results by ECG](results/comparacion/registros.csv) · [Rights and citations](DERECHOS.md) · [KCL geometry](KCL.md)

KCL 01 is the default in modules 11–20. “Open Gerach + BodyParts3D” opens the earlier configuration in a separate tab and keeps the current session. In modules 11–13, “Compare reference results” shows the archived runs, irrespective of changes to the controls or local files. The panel and the live simulation export separate CSV files. The summary and record-level files both report differences as KCL minus Gerach. The table below lists Gerach first.

KCL 01 gave a lower initial RMSE for each of the five held-out ECGs. After separate optimization, Gerach + BodyParts3D gave a lower RMSE for all five. For KCL 01, the optimized RMSE was 0.216584 mV against 0.216613 mV for a centered flat signal, a difference of −0.0000293 mV. The mean correlation was 0.1622. The optimized KCL prediction therefore reduced RMSE only slightly relative to the flat control.

| Module and measure | n | Gerach + BodyParts3D | KCL 01 |
|---|---:|---:|---:|
| 11 · Initial held-out RMSE, mV | 5 | 0.325447 | 0.261947 |
| 11 · RMSE after gain fitting, mV | 5 | 0.221383 | 0.217804 |
| 12 · Fitting RMSE, mV | 5 | 0.214147 | 0.213268 |
| 12 · Optimized held-out RMSE, mV | 5 | 0.209640 | 0.216584 |
| 12 · Mean held-out correlation | 5 | 0.29761 | 0.16222 |
| 12 · Flat-signal RMSE, mV | 5 | 0.216613 | 0.216613 |
| 13 · Mean individual RMSE, mV | 5 | 0.197341 | 0.207884 |
| 14 · Thoracic diameter RMSE, mm | 1 | 0.204 | 11.663 |
| 14 · Cardiac diameter RMSE, mm | 1 | 4.863 | 13.307 |
| 15 · Mean RMSE after adaptation, mV | 5 | 0.203084 | 0.212937 |
| 16 · Mean RMSE after optimization, mV | 5 | 0.198211 | 0.209611 |
| 17 · Mean change, mV | 5 | −0.004873 | −0.003325 |
| 18 · Change across the simulated network, mV | 5 | −0.004873 | −0.003325 |
| 19 · Change for visits within the time window by day 60, mV | 4 | −0.004313 | −0.003013 |
| 20 · Country-weighted change by day 60, mV | 5 | −0.004370 | −0.003100 |

## Design and limitations

**Anatomy.** The two configurations differ in the heart, conductor, electrodes, discretization, fiber sampling and stimulus sites. The design cannot isolate the effect of the torso skin. Both use the reduced laboratory model. The standard run uses Mitchell–Schaeffer, sinus stimulation, a nominal resolution of 10 mm and a field step of 1 ms.

**Modules 11 and 12.** The ten [PTB-XL 1.0.3](https://physionet.org/content/ptb-xl/1.0.3/) ECGs are fixed. Five records from fold 9 serve for fitting and five from fold 10 (00057, 00079, 00129, 00201 and 00203) for evaluation. Each median beat contains 281 samples in each of 12 leads, spanning −180 to +380 ms. Pooled RMSE is the square root of the mean squared residual. Correlation is the mean of the 60 Pearson coefficients. The gain estimated on fold 9 reached its lower bound of 0.1 in both models. Module 12 searches independently of this correction. Fold 10 had already been examined in module 11, so it provides no independent external test.

**Exchanging parameter vectors.** Each search evaluated 20 proposals. The minimum cost on fold 9 occurred at trial 16 for the earlier model and trial 14 for KCL, counting from zero. The entries are z in mm, β in thousands of m⁻¹, τᵢₙ and τclose in ms, torso σ and transverse σᵢ in S/m, and delay in ms. The two vectors were (25, 5, 0.20, 175, 0.42, 0.019, 95) and (15, 4, 0.16, 175, 0.34, 0.019, 95). With the earlier vector, the held-out RMSEs were 0.209640 and 0.229403 mV, respectively. With the KCL vector they were 0.212862 and 0.216584 mV. Both vectors were fixed before this comparison.

**Module 13.** Each library contains 21 simulations around the corresponding minimum. The KCL perturbation used 0.20 ms to avoid duplicating τᵢₙ = 0.16 ms. We fit each record using the first seven seconds and evaluate the fit on the remaining three. The arithmetic mean of the five individual RMSEs differs from the RMSE pooled across all samples.

**Module 14.** Both meshes use the same synthetic imaging target, constructed with the earlier anatomy, which favors that model. The contours and NIfTI files were held fixed. Local correction allows 60 iterations in the earlier model and 500 in KCL. Each determinant ratio must lie between 0.12 and 6 times the product of the reference scales. After global scaling, the default example accepted 100% and 62.5% of the requested local correction, respectively. The minimum KCL Jacobian across 21,759 tetrahedra was 0.14173. Local positivity alone cannot establish anatomical fidelity.

**Modules 15 and 16.** The same five public ECGs are paired with simulated images from unrelated subjects to demonstrate the procedure. Optimization tests 15 candidates per case. Synthetic controls are logged separately and excluded from the table. The test set in module 15 supplies the initial state for module 16. Errors are averaged across records.

**Modules 17–20.** Each change is the final RMSE minus the initial RMSE for that case. A negative change indicates a reduction in error. The same cases are reused with different inclusion and weighting rules. Module 18 simulates three sites. By day 60, module 19 includes four visits within the time window and module 20 includes five records across three countries. Schedules, visits, centers and countries are fictitious. The exercise tests calculations and data exchange. It provides no evidence of clinical or prospective validity.

## Reproduction with the source package

The original files remain in `results/` and the new ones in `results/kcl01/`. Module 11 adds an export for the earlier model in `results/validacion/`. The manifest `results/legacy.sha256` identifies 65 files extracted from the previous release, including `src/patientData.ts` and `src/clinicalDemo.json`. Its source archive had SHA-256 `11e0f0035a5420bea9d88ba5c0f64ebabba6ce96153ee2c660ae50061797f0ef`. KCL uses `src/studyKclData.ts` and `src/kclClinical.json`. Series and registries that support reimport use the suffix `_KCL01` for KCL protocols. The field `KCL_minus_legacy` subtracts the earlier value from the KCL value. For modules 17–20 this measures the difference between changes.

The reference run used Node.js 24.14.0, Python 3.13.3 and NumPy 2.2.5. Regenerating the original meshes also requires SciPy 1.15.2. Run these commands in a clean source copy to check the files, repeat the calculations and verify the results. Repetition overwrites only the new outputs and the module 11 export. Individual programs run without `--kcl` still target the earlier series.

> **Source project only.** These commands require the comparison scripts and their inputs. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
npm ci
shasum -a 256 -c results/legacy.sha256
npm run study:kcl
shasum -a 256 -c mule/datos.sha256
shasum -a 256 -c results/comparacion/huellas.sha256
shasum -a 256 -c mule/source.sha256
npm test
for study in validation optimization personalization imaging paired calibration clinical multicenter prospective international
do
  python3 -B "tests/reference_${study}.py" --kcl || exit 1
done
```

The Python calculations use the same data and, where a simulated field is required, the same forward solver. They check the metrics and several mesh properties. An independent implementation of the solver and an external cohort with paired images and ECGs are still needed. The reference hashes remain in `mule/source.sha256`. Platform and version changes can affect the final decimal places. Investigate any divergence before replacing a hash. Consult [rights and citations](DERECHOS.md) before reusing data or figures.
