# Computational Electrocardiography

<a id="electrocardiografía-computacional"></a>

*Biophysical Foundations and Numerical Methods*

**Alejandro Jesús Bermejo Valdés** | [Open MULE-M online](https://ajbermejov.github.io/MULE-M/?lang=en) | Offline · `../index.html`

Across the five PTB-XL assessment records, KCL 01 had the lower pooled RMSE on I, II and V1–V6. Adding III, aVR, aVL and aVF with unit weights reversed the ranking. The Gerach-based model now had the lower error, although both models retained the same predictions. The manual explains how to calculate body surface potentials and how the choice of error measure affects the comparison between models.

[Book record and full text](https://ajbermejov.github.io/MULE-M/manual/en/textbook.html) · [Edition 1.9.2 on Zenodo](https://doi.org/10.5281/zenodo.25729586) · [BibTeX](../citations/Computational-Electrocardiography-1.9.2.bib) · [RIS](../citations/Computational-Electrocardiography-1.9.2.ris)

| Reading | PDF |
|---|---|
| Theory and methods | [Manual, 174 pages](en/manual.pdf) |
| 60 worked problems | [Problem book, 72 pages](en/problemas.pdf) |
| Supplementary analyses and checks | [A–B, page 1](anexo/anexo.pdf#page=1) · [C–D, page 2](anexo/anexo.pdf#page=2) · [E–F, page 3](anexo/anexo.pdf#page=3) · [Brugada and ventricular tachycardia, page 4](anexo/anexo.pdf#page=4) |

The 1.9.2 edition includes 26 chapters and 60 worked problems. Part V examines ventricular gradient experiments, synthetic ST displacement and the STAFF III pilot. The [original study](https://github.com/ajbermejov/MULE-M/tree/v1.0.0) remains available.

**Offline use.** Extract the complete laboratory package. The books and the historical checkers in `manual/anexo` retain edition 1.9.2. Keep the directory structure intact. For Chapter 20, open `guia.html` in the extracted folder or use the [online reading guide](https://ajbermejov.github.io/MULE-M/guia.html#reading-en). The historical 1.2.0 ZIP contains the earlier 1.1.1 tutorial.

## Edition and source files

Cite the PDFs above as edition 1.9.2. The [book DOI](https://doi.org/10.5281/zenodo.25729586) identifies that edition. The [software DOI](https://doi.org/10.5281/zenodo.25729477) identifies the archived laboratory release with the same version number.

The working bibliography for the next edition classifies Ondrusova et al. (2022) as a conference paper and records the DOI for Martínez et al. (2017) in the `doi` field. The source files also clarify four passages on matrix scaling, RMS components, mesh refinement, and a quadratic bound. Rebuilding the books may change the wording, pagination, and reference formatting. For the published pagination and wording, use the archived PDFs.

The [sampling and sodium export guide](../measurement-units.txt) describes the current laboratory. Its examples supplement the published exercises and use their own file formats.

## Checking exported sessions

For noncommercial study, teaching and research, the [laboratory terms](../LICENSE) allow you to run the Python verification scripts in both `manual/anexo` and `manual/checks` locally. This permission includes the technical copies needed to run them and does not authorize redistribution.

Use Python 3.9 or later from the `manual` directory. The current [checkers](checks/comprobar11.py) use the standard library and read the model data directly from `../identificabilidad.html`. Keep your original JSON files unchanged. Replace the sample filenames below with your own paths.

| Export | Command | What the check covers |
| --- | --- | --- |
| Identifiability, `I11-A/1` | `python3 checks/comprobar11.py Q.json` | Prescribed recovery, contacts, leads, RMS and threshold decisions |
| Cell profiles, `I11-ORd-fixed/1` | `python3 checks/comprobar11.py T.json` | Three fixed profiles, all contacts, all leads and late peaks |
| Bounds and sensitivity, `I11-study/1` | `python3 checks/cotas12.py anexo/cotas.json --session study.json` | Saved settings and archived distances, bounds and lead errors |

The `format` field identifies the data layout. The `producer` and `version` fields identify the application that wrote the file. MULE-M 1.21.1 uses the 1.14.0 profile exporter to exchange sessions with the website. Pair, study, and cell–cable sessions identify the laboratory as 1.21.1. The [website comparison](https://mule-m.org/cell.html#profiles?grid=1) in [website version 1.14.1](https://github.com/ajbermejov/mule-m-science/releases/tag/v1.14.1) writes `mule-m-science` 1.9.0 for profile sessions and retains the MULE-M 1.8.2 reference model. Older files use their original protocol, method or study format and version. The [compatibility list](checks/session_format.py) covers laboratory releases through 1.21.1, starting with 1.1.0 for pairs and profiles and 1.2.0 for study sessions. The historical checkers in `anexo` stop at 1.9.2.

The current checkers also read files from the three prerelease versions of these applications. Keep the original program and format identifiers. In the pair protocol, contact voltages in mV are converted to µV before comparison. The stored geometry, units and reference must match exactly. Duplicate JSON members are rejected.

A successful command exits with status 0. Check the exit status even if the script printed a preliminary table. The first two checks recompute ten contact potentials and twelve leads every 2 ms and allow an absolute difference of 10⁻⁷ µV. The profile check reuses the archived cellular traces. The study check uses the archived matrices without repeating the search. These checks cover numerical consistency. They cannot establish provenance, reproduce a complete simulation or establish clinical validity.

To test restoration, import the JSON into the matching laboratory view. See the [website session checks](https://mule-m.org/reproducibility.html#session-checks) for the compatible formats. The website can also open profile files from 1.8.2, 1.9.0–1.9.2, 1.10.0, 1.11.0–1.11.1 and 1.12.0–1.12.2 and from both current producers. It uses a common scale and offers the full beat or the 180–560 ms interval. Use the laboratory for the spatial section, separate scales or the 20–140 ms interval.

**Predictions to record before opening the worked examples**

1. Assign each of the Endo, M and Epi profiles to both ventricles in turn. Rank them by action potential duration at 90% repolarization. Would you expect the T-wave peaks in V1 to occur in the same order? [Measure in Cell profiles and 12-lead ECG](https://ajbermejov.github.io/MULE-M/laboratorio.html#celula-profiles). [Check the result in Chapter 20](en/manual.pdf#page=126).
2. In the synthetic ST experiment, set the amplitude to 200 µV, the frontal angle to 0° and the anterior tilt to 30°. Predict the changes during inflation at J in I and V1 if you rotate the frontal angle to 180°. What would happen if you returned to 0° and selected **Reverse vector**? [Measure the changes](https://ajbermejov.github.io/MULE-M/fisiopatologia.html) · [Check problem 51](en/problemas.pdf#page=62).
3. Keep J at 260 ms in the first Brugada diagram. If the reference level rose by 40 µV, how would the three amplitudes and the secant slope change? [Inspect the original V1 trace](https://ajbermejov.github.io/MULE-M/brugada.html) · [Check problem 56](en/problemas.pdf#page=68).

## Chapters and worked problems

Links use PDF page numbers, including the cover and contents. Each problem includes its solution and sources.

| Chapter | Worked problems |
|---|---|
| [1. The forward problem in electrocardiography](en/manual.pdf#page=9) | [01](en/problemas.pdf#page=5), [05](en/problemas.pdf#page=9) |
| [2. Effect of mesh refinement on the ECG](en/manual.pdf#page=15) | [06](en/problemas.pdf#page=10) |
| [3. Lead weighting and rank reversal](en/manual.pdf#page=18) | [01](en/problemas.pdf#page=5), [04](en/problemas.pdf#page=8) |
| [4. Effect of synthetic images on individual fitting](en/manual.pdf#page=22) | [02](en/problemas.pdf#page=6), [03](en/problemas.pdf#page=7), [17](en/problemas.pdf#page=21) |
| [5. Parameter identifiability and ECG fitting](en/manual.pdf#page=27) | [07](en/problemas.pdf#page=11), [13](en/problemas.pdf#page=17), [18](en/problemas.pdf#page=22) |
| [6. Temporal and spatiotemporal ECG weighting](en/manual.pdf#page=40) | [09](en/problemas.pdf#page=13) |
| [7. Smoothness constraints on the weights](en/manual.pdf#page=44) | [10](en/problemas.pdf#page=14) |
| [8. Error covariance and weighting](en/manual.pdf#page=47) | [10](en/problemas.pdf#page=14) |
| [9. Decomposition of ECG error](en/manual.pdf#page=51) | [13](en/problemas.pdf#page=17), [14](en/problemas.pdf#page=18) |
| [10. Timing, gain and residual patterns](en/manual.pdf#page=56) | [11](en/problemas.pdf#page=15), [15](en/problemas.pdf#page=19), [20](en/problemas.pdf#page=24) |
| [11. Uncertainty in the reference ECG](en/manual.pdf#page=61) | [11](en/problemas.pdf#page=15), [16](en/problemas.pdf#page=20) |
| [12. Uncertainty in the weights and the ECG](en/manual.pdf#page=65) | [12](en/problemas.pdf#page=16), [19](en/problemas.pdf#page=23) |
| [13. Reproducibility and limits of inference](en/manual.pdf#page=70) | [04](en/problemas.pdf#page=8), [08](en/problemas.pdf#page=12), [17](en/problemas.pdf#page=21), [18](en/problemas.pdf#page=22) |
| [14. Ventricular electrophysiology and the ORd model](en/manual.pdf#page=75) | [21](en/problemas.pdf#page=29) |
| [15. Cellular heterogeneity and T-wave morphology](en/manual.pdf#page=80) | [22](en/problemas.pdf#page=30), [23](en/problemas.pdf#page=31), [31](en/problemas.pdf#page=40), [32](en/problemas.pdf#page=41), [33](en/problemas.pdf#page=42), [34](en/problemas.pdf#page=43) |
| [16. Spatial distribution of recovery](en/manual.pdf#page=90) | [24](en/problemas.pdf#page=32), [35](en/problemas.pdf#page=44) |
| [17. ECG compatibility](en/manual.pdf#page=97) | [25](en/problemas.pdf#page=33), [26](en/problemas.pdf#page=34), [40](en/problemas.pdf#page=49), [41](en/problemas.pdf#page=50), [42](en/problemas.pdf#page=51) |
| [18. Sensitivity and identifiability](en/manual.pdf#page=106) | [27](en/problemas.pdf#page=35), [28](en/problemas.pdf#page=36), [37](en/problemas.pdf#page=46), [38](en/problemas.pdf#page=47), [39](en/problemas.pdf#page=48), [40](en/problemas.pdf#page=49) |
| [19. Verification and limits of interpretation](en/manual.pdf#page=117) | [29](en/problemas.pdf#page=37), [30](en/problemas.pdf#page=38), [35](en/problemas.pdf#page=44), [36](en/problemas.pdf#page=45) |
| [20. Practical work with MULE-M 1.9.2](en/manual.pdf#page=126) | [26](en/problemas.pdf#page=34), [30](en/problemas.pdf#page=38), [34](en/problemas.pdf#page=43), [42](en/problemas.pdf#page=51) |
| [21. Ventricular gradient and action potential area](en/manual.pdf#page=135) | [43](en/problemas.pdf#page=54), [44](en/problemas.pdf#page=55), [45](en/problemas.pdf#page=56) |
| [22. Direction of the integral during adaptation in ORd](en/manual.pdf#page=143) | [46](en/problemas.pdf#page=57), [47](en/problemas.pdf#page=58), [48](en/problemas.pdf#page=59) |
| [23. ST displacement and its baseline](en/manual.pdf#page=151) | [49](en/problemas.pdf#page=60), [50](en/problemas.pdf#page=61), [51](en/problemas.pdf#page=62) |
| [24. Measuring ST in the STAFF III pilot study](en/manual.pdf#page=157) | [52](en/problemas.pdf#page=63), [53](en/problemas.pdf#page=64), [54](en/problemas.pdf#page=65) |
| [25. The J point in the Brugada pattern](en/manual.pdf#page=166) | [55](en/problemas.pdf#page=67), [56](en/problemas.pdf#page=68), [57](en/problemas.pdf#page=69) |
| [26. Measuring ventricular tachycardia](en/manual.pdf#page=168) | [58](en/problemas.pdf#page=70), [59](en/problemas.pdf#page=71), [60](en/problemas.pdf#page=72) |

[Notation and data sources](en/manual.pdf#page=170) · [Bibliography](en/manual.pdf#page=172) · [Proof for problem 10](en/problemas.pdf#page=25) · [Checking all ten bounds](en/problemas.pdf#page=52)

<a id="reading-alongside-mule-m-10"></a>

<a id="working-with-mule-m-152"></a>
<a id="working-with-mule-m-151"></a>
<a id="working-with-mule-m-150"></a>
<a id="working-with-mule-m-142"></a>
<a id="working-with-mule-m-141"></a>
<a id="working-with-mule-m-140"></a>
<a id="working-with-mule-m-135"></a>
<a id="working-with-mule-m-134"></a>
<a id="working-with-mule-m-133"></a>
<a id="working-with-mule-m-132"></a>
<a id="working-with-mule-m-131"></a>
<a id="working-with-mule-m-130"></a>
<a id="working-with-mule-m-123"></a>
<a id="working-with-mule-m-122"></a>
<a id="working-with-mule-m-121"></a>

<a id="working-with-mule-m-160"></a>

<a id="del-modelo-a-la-aplicación"></a>
<a id="capítulos-y-prácticas-en-mule-m"></a>
<a id="working-with-mule-m-170"></a>
<a id="working-with-mule-m-181"></a>
<a id="working-with-mule-m-180"></a>
<a id="working-with-mule-m-191"></a>

## Working with MULE-M 1.9.2

In Module 01, open [Isolated action potential](https://ajbermejov.github.io/MULE-M/laboratorio.html#celula) for the single-cell models or [Cell profiles and 12-lead ECG](https://ajbermejov.github.io/MULE-M/laboratorio.html#celula-profiles) for Chapter 20. The two tabs retain separate settings. The second tab uses precomputed ventricular profiles with a separate pacing protocol. To compare profiles without the two tabs, open [Cell profiles (standalone)](https://ajbermejov.github.io/MULE-M/identificabilidad.html?mode=cell) under Research.

| Question | Chapters | Practical work |
|---|---|---|
| How does cardiac activity reach the electrodes? | 1 | [09 Multiscale integration](https://ajbermejov.github.io/MULE-M/laboratorio.html#multiescala) and [08 Heart and thorax](https://ajbermejov.github.io/MULE-M/laboratorio.html#torax) |
| What changes with mesh refinement? | 2 | [10 3D bidomain, field resolution](https://ajbermejov.github.io/MULE-M/laboratorio.html?view=resolution#bidominio3d) |
| Why does the ranking change and how much does one recording matter? | 3 and 13 | [Lead weights](https://ajbermejov.github.io/MULE-M/#weights) and [12 Optimization, influence of individual records](https://ajbermejov.github.io/MULE-M/laboratorio.html?view=influence#optimizacion) |
| How does the synthetic image source affect the fit? | 4 and 5 | [16 3D fitting, image comparison](https://ajbermejov.github.io/MULE-M/laboratorio.html?view=comparison#optimizacion3d) and the twelve-lead atlas |
| How sensitive is the result to weights, timing and the observed ECG? | 6–12 | Problems 9–16 and 19–20, with the appendix |

<a id="parte-v-gradiente-ventricular-y-segmento-st"></a>
## Part V. Ventricular gradient and ST segment

| Chapter | Practical work | Workbook |
|---|---|---|
| [21. Action potential area](en/manual.pdf#page=135) | [Prescribed sources, coupling and replay](https://ajbermejov.github.io/MULE-M/guia.html#svg-en) | [43–45](en/problemas.pdf#page=54) |
| [22. Adaptation in ORd](en/manual.pdf#page=143) | [I − B differences](https://ajbermejov.github.io/MULE-M/ord.html?lang=en#pairs) and [GKr](https://ajbermejov.github.io/MULE-M/ord.html?lang=en#gkr) | [46–48](en/problemas.pdf#page=57) |
| [23. ST displacement](en/manual.pdf#page=151) | [Synthetic traces](https://ajbermejov.github.io/MULE-M/fisiopatologia.html?lang=en#method) | [49–51](en/problemas.pdf#page=60) |
| [24. STAFF III pilot](en/manual.pdf#page=157) | [Selection, measurements and missing values](../staff/METODO.md) | [52–54](en/problemas.pdf#page=63) |

[Open Problem 47 at −X, beat 44, with Rest + 50 mV](https://ajbermejov.github.io/MULE-M/ord.html?pairPole=minus&pairBeat=44&pairMarker=threshold#pairs). Use **Copy comparison link** to share the selected pole, beat, and marker. The general I − B link reopens the selection saved in your browser.

From the main folder run `python3 manual/anexo/verificar_gradiente.py`. The [checker](anexo/verificar_gradiente.py) reads three archived ORd tables. [Sections E and F of the appendix](anexo/anexo.pdf#page=3) separate numerical verification from the interpretation of aggregate counts. No private pilot file is required.

<a id="parte-vi-mediciones-en-registros-ventriculares"></a>
## Part VI. Measurements in ventricular recordings

| Chapter | Exercise | Workbook |
|---|---|---|
| [25. The J point in the Brugada pattern](en/manual.pdf#page=166) | [Sensitivity to J point placement](https://ajbermejov.github.io/MULE-M/brugada.html?lang=en) | [55–57](en/problemas.pdf#page=67) |
| [26. Measuring ventricular tachycardia](en/manual.pdf#page=168) | [Episode duration, cycle length and A–B interval](https://ajbermejov.github.io/MULE-M/tv.html?lang=en) | [58–60](en/problemas.pdf#page=70) |

For Problem 55, move J by one sample (10 ms) in the first Brugada diagram at 100 Hz and read V1. In the separate [Alignment and the J point](https://ajbermejov.github.io/MULE-M/brugada.html#alignment) exercise, compare mean Y voltages in two synthetic recordings sampled at 1,000 Hz.

Repeat the [appendix checks](anexo/anexo.pdf#page=4) with the teaching diagrams. [Local file import](../PILOTOS.md) is optional. All eight Leipzig episodes come from a single recording. Obtain original HUCA and Leipzig files separately.

<a id="ponderación-de-las-derivaciones"></a>
## Lead weighting

In the navigation menu, select **Research**, then **[RMSE sensitivity](https://ajbermejov.github.io/MULE-M/#weights)**. Find the heading **When do the models tie?** Move the common weight for III, aVR, aVL and aVF from zero to one. The pooled RMSE difference, K minus G, moves from −2.382 to +1.864 µV. Section 13.5 of the manual shows the calculation on either side of the crossing.

<a id="recuperación-ventricular-en-mule-m-120"></a>
## Ventricular recovery in MULE-M 1.2.0

[Problems 31–42](en/problemas.pdf#page=40) start on page 40 of the workbook PDF. To check the bounds in Chapter 18, use the supplied [matrices](anexo/cotas.json) and [verification script](checks/cotas12.py). From this directory, with Python 3.9 or later and no additional packages, run

    python3 checks/cotas12.py anexo/cotas.json

At 50 µV, 7,425 candidates pass the screens and 450 pairs are electrically compatible according to the archive. The maximum integral RMS among compatible pairs lies between 8.93756 and 9.42284 ms under the [method assumptions](https://github.com/ajbermejov/MULE-M/blob/v1.2.0/SENSIBILIDAD.md#en). The 56,635 comparisons cover the finite four-axis design on KCL 01. The check uses archived nodal maxima and electrical errors for the examples. It neither reconstructs the ECGs nor repeats the search.

Open [Bounds and sensitivity](https://ajbermejov.github.io/MULE-M/investigacion.html) and save a JSON session. To check the parameters, distances, margins and selected lead statistics, replace the example filename with your own.

    python3 checks/cotas12.py anexo/cotas.json --session study.json

The [version 1.2.0 matrix file](https://github.com/ajbermejov/MULE-M/blob/v1.2.0/cotas.json) is reproduced unchanged. It credits the geometry to Shuang Qian and Martin J. Bishop, KCL 01, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

<a id="medidas-de-la-onda-t-y-comparación-ab"></a>
### T-wave measurements and the A/B comparison

[Part IV](en/manual.pdf#page=74) covers Chapters 14–20. In [Cell profiles (standalone)](https://ajbermejov.github.io/MULE-M/identificabilidad.html?mode=cell), compare the time and voltage of the late peak in V1 for Endo and M. Then open the [map comparator](https://ajbermejov.github.io/MULE-M/identificabilidad.html) and examine pairs P and Q. [Problems 21–30](en/problemas.pdf#page=29) follow the index on page 28.

[Protocol I11-A](https://github.com/ajbermejov/MULE-M/blob/v1.2.0/I11.md#en) uses a prescribed source distinct from the ORd cell profiles. The 56,635 synthetic comparisons in the four-axis design form a separate study from the five PTB-XL records. No pair met both the 10 ms and 25 µV criteria. The result applies only to the pairs examined.

Identifiability and Bounds open with Q at 50 µV. In the comparator, “Reproduce Q at 50 µV” restores the pair and its margin. To examine Q at 25 µV, change only the margin. Bounds cover the archived set. At 25 µV that view shows P.

For Section 20.2, set the margin to 25 µV before selecting P. Keep 25 µV when switching to Q, then raise the margin to 50 µV.

Set the margin to 25 µV and export Q as JSON. From this directory, run the [checking script](checks/comprobar11.py) with Python 3.9 or later. Replace Q.json with the path to your export.

    python3 checks/comprobar11.py Q.json
    python3 checks/comprobar11.py Q.json --margin 50

For Q, increasing the margin from 25 to 50 µV raises the number of leads meeting the limit from 3 to 12. On the primary mesh the nodal RMS of 10.20211 ms exceeds the 10 ms threshold. Integrating the squared piecewise-linear difference gives 8.93757 ms. Of these settings, only the nodal measure at 50 µV meets both criteria. The ECGs and maps stay fixed.

The script checks the leads against the contacts, verifies parameters and recalculates map metrics from the exported arrays. It calculates both distances from nodal differences, weights and tetrahedra (Chapters 17 and 19). For an ORd signal export it reports extrema, their times and M minus Endo differences. An asterisk marks opposite polarities. Obtain JSON files from the application.

To obtain the M − Endo difference, open **Cell profiles (standalone)** under **Research** and keep M and Endo visible. Open a lead, select **Measure Δ** (**Δ** on narrow screens), and save the JSON file. Measurements use the visible profiles. The general signal export retains all three. The script uses the saved criterion, defaulting to absolute mode if no measurement was saved. Override it with `--peak abs`, `--peak pos` or `--peak neg`. It reports width at half height, signed and absolute areas and, when cursors are available, B minus A. Missing measurements remain undefined. Replace T.json with your exported filename.

    python3 checks/comprobar11.py T.json --peak abs
    python3 checks/comprobar11.py T.json --peak pos

Sections A–D of the appendix examine the archived predictions in four supplementary analyses. All four keep the original model fits fixed.

<a id="reading-the-results-in-version-120"></a>

<a id="reading-the-results-in-version-152"></a>
<a id="reading-the-results-in-version-151"></a>
<a id="reading-the-results-in-version-150"></a>
<a id="reading-the-results-in-version-142"></a>
<a id="reading-the-results-in-version-141"></a>
<a id="reading-the-results-in-version-140"></a>
<a id="reading-the-results-in-version-135"></a>
<a id="reading-the-results-in-version-134"></a>
<a id="reading-the-results-in-version-133"></a>
<a id="reading-the-results-in-version-132"></a>
<a id="reading-the-results-in-version-131"></a>
<a id="reading-the-results-in-version-130"></a>
<a id="reading-the-results-in-version-123"></a>
<a id="reading-the-results-in-version-122"></a>
<a id="reading-the-results-in-version-121"></a>

<a id="reading-the-results-in-version-160"></a>

<a id="lectura-de-la-versión-120"></a>
<a id="lectura-de-la-versión-152"></a>
<a id="lectura-de-la-versión-151"></a>
<a id="lectura-de-la-versión-150"></a>
<a id="lectura-de-la-versión-142"></a>
<a id="lectura-de-la-versión-141"></a>
<a id="lectura-de-la-versión-140"></a>
<a id="lectura-de-la-versión-135"></a>
<a id="lectura-de-la-versión-134"></a>
<a id="lectura-de-la-versión-133"></a>
<a id="lectura-de-la-versión-132"></a>
<a id="lectura-de-la-versión-131"></a>
<a id="lectura-de-la-versión-130"></a>
<a id="lectura-de-la-versión-123"></a>
<a id="lectura-de-la-versión-122"></a>
<a id="lectura-de-la-versión-121"></a>
<a id="lectura-de-la-versión-160"></a>
<a id="lectura-de-la-versión-170"></a>
<a id="reading-the-results-in-version-170"></a>
<a id="reading-the-results-in-version-181"></a>
<a id="reading-the-results-in-version-180"></a>
<a id="reading-the-results-in-version-191"></a>

### Reading the results in version 1.9.2

In the A/B comparator, green requires electrical compatibility in all twelve leads and at least 10 ms under both spatial measures. Q meets two of the three conditions at 50 µV. The indicator stays amber. See the sensitivity table in Chapter 19 for changes in mesh and electrode placement.

When importing a comparison from 1.1.0, 1.1.1, 1.2.0, 1.2.1, 1.2.2, 1.2.3, 1.3.0, 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5, 1.4.0, 1.4.1, 1.4.2, 1.5.0, 1.5.1, 1.5.2, 1.6.0, 1.6.1, 1.7.0, 1.8.0, 1.8.1, 1.8.2, 1.9.0, 1.9.1, or 1.9.2, preserve the order of leads and samples. Object keys in the JSON file can appear in any order. Problems 22, 26, 29 and 30 cover polarity, decisions and sensitivity. With the same peak criterion, the triangle and the asterisk indicate valid peaks of opposite signs.

The overview uses the largest absolute voltage. In “Measure Δ” you can select the polarity. In aVF, with the outer third on an Epi background, M minus Endo gives +82 ms by absolute magnitude (asterisk) and +6 ms for the positive peak (no asterisk). Check the criterion printed by the program. For 1.2.0, 1.2.1, 1.2.2, 1.2.3, 1.3.0, 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5, 1.4.0, 1.4.1, 1.4.2, 1.5.0, 1.5.1, 1.5.2, 1.6.0, 1.6.1, 1.7.0, 1.8.0, 1.8.1, 1.8.2, 1.9.0, 1.9.1, and 1.9.2 study sessions, the checker compares all twelve archived RMS values, including hidden leads. It checks numbers and selection without certifying file origin or screen appearance.

**Earlier releases.** [MULE-M 1.9.1 ZIP](https://github.com/ajbermejov/MULE-M/releases/download/v1.9.1/MULE-M-GitHub-Pages.zip) ([SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.9.1/MULE-M-GitHub-Pages.zip.sha256)), [MULE-M 1.9.0 ZIP](https://github.com/ajbermejov/MULE-M/releases/download/v1.9.0/MULE-M-GitHub-Pages.zip) ([SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.9.0/MULE-M-GitHub-Pages.zip.sha256)), [MULE-M 1.8.2 ZIP](https://github.com/ajbermejov/MULE-M/releases/download/v1.8.2/MULE-M-GitHub-Pages.zip) ([SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.8.2/MULE-M-GitHub-Pages.zip.sha256)), [1.8.1 archive](https://github.com/ajbermejov/MULE-M/releases/tag/v1.8.1), [1.8.0 archive](https://github.com/ajbermejov/MULE-M/releases/tag/v1.8.0), [original bilingual 1.7.0 release](https://github.com/ajbermejov/MULE-M/releases/download/v1.7.0/MULE-M-GitHub-Pages.zip) ([SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.7.0/MULE-M-GitHub-Pages.zip.sha256)) and [cited 1.2.0 application](https://github.com/ajbermejov/MULE-M/releases/tag/v1.2.0).

<a id="datos-y-alcance"></a>
## Data and scope

The five assessment records illustrate a retrospective comparison. Results depend on the archived predictions and the scoring rule. The images are synthetic. These examples do not establish which leads to use for clinical diagnosis.

The [lead errors](https://github.com/ajbermejov/MULE-M/blob/v1.0.0/results/seleccion/errores.csv) and [individual contrasts](https://github.com/ajbermejov/MULE-M/blob/v1.0.0/results/uniforme/contrastes.csv) support the main calculation and section A of the appendix. From the repository root, using Python 3.9 or later, run

    python3 manual/anexo/remuestreo.py results

The script also accepts the path to the application ZIP or `ESM_1.zip`. It enumerates 3,125 ordered resamples without running the simulation engine. Sections B–D and the detailed waveform analyses require intermediate data that are not distributed in this directory.

<a id="edición-y-compilación"></a>
## Editing and building

The [manual](en/manual.tex) and [problem book](en/problemas.tex) are written in LaTeX. Edit the references in [refs.bib](en/refs.bib). All figures are vector graphics. TikZ draws the cover from the [V6 coordinates](en/figures/v6.tex). The books use Libertinus and LibertinusT1Math. From this directory, with TeX Live, pdfLaTeX, BibTeX and latexmk, run

    latexmk -cd -pdf -halt-on-error en/manual.tex en/problemas.tex
    latexmk -cd -pdf -halt-on-error anexo/anexo.tex

Building the books requires no clinical recordings. The files under `en/` are the master copies. To maintain older links after a rebuild, copy the updated sources, figures and PDFs to `es/` and keep both README files identical. See the provenance section of the manual, [rights and attribution](../DERECHOS.md) and the [project license](../LICENSE) for data sources and terms of use.

The problem book includes [problems 1–20](en/problemas.tex), [21–30](en/casos11.tex), [31–42](en/casos12.tex), [43–54](en/casos15.tex) and [55–60](en/casos17.tex).

The manual includes [Chapters 1–13](en/manual.tex), [14–20](en/recuperacion.tex), [21–22](en/gradiente.tex), [23–24](en/isquemia.tex) and [25–26](en/pilotos17.tex). The [appendix](anexo/anexo.tex) includes the [checks for Chapters 25 and 26](anexo/pilotos17.tex).

For new exports and compatible older sessions, follow [Checking exported sessions](#checking-exported-sessions). The 1.9.0 package includes the 1.8.2 books. The 1.9.1 edition revised figure legends, exercise links, and verification instructions. Edition 1.9.2 retains the page numbers and clarifies the assumptions in the worked problems. Sections B–D of the appendix require assessment waveforms and intermediate results that the archive omits. The checkers verify numerical values and the specified fields. To confirm that a complete session can be restored, import the JSON in the view where you saved it.

[ZIP 1.6.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.6.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.6.0/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.5.2](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.2/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.2/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.5.1](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.1/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.1/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.5.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.0/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.4.2](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.2/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.2/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.4.1](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.1/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.1/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.4.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.0/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.3.5](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.5/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.5/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.3.4](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.4/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.4/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.3.3](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.3/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.3/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.3.2](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.2/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.2/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.3.1](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.1/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.1/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.3.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.0/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.2.3](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.3/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.3/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.2.2](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.2/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.2/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.2.1](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.1/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.1/MULE-M-GitHub-Pages.zip.sha256)
