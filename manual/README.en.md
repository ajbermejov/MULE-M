# Computational Electrocardiography

*Biophysical Foundations and Numerical Methods*

**Alejandro Jesús Bermejo Valdés** | [Edición española](README.md) | [Open MULE-M](https://ajbermejov.github.io/MULE-M/?lang=en)

Can two models switch places in an ECG comparison even if their predictions stay fixed? Across the five PTB-XL assessment records, KCL 01 had the lower pooled RMSE on I, II and V1–V6. Adding III, aVR, aVL and aVF with unit weights gave the Gerach-based model the lower error. The manual follows the calculation from cardiac activation to the surface ECG and shows how the choice of error measure affects the result.

| Reading | English | Español |
|---|---|---|
| Theory and methods (136 pages) | [Manual](en/manual.pdf) | [Manual](es/manual.pdf) |
| 42 worked problems (52 pages) | [Problem book](en/problemas.pdf) | [Cuaderno](es/problemas.pdf) |
| Supplementary analyses (4 pages) | [Pages 3 and 4](anexo/anexo.pdf#page=3) | [Páginas 1 y 2](anexo/anexo.pdf) |

The book and workbook retain the results and pagination of the 1.2.0 edition. Five section headings have been revised in each language. Package 1.4.2 includes the checkers used here. Use the same extracted folder for the application and exercises. The [original study](https://github.com/ajbermejov/MULE-M/tree/v1.0.0) is available without installing another version.

**Offline use.** Open the [local practice guide](../guia.html#quickLinks) in the extracted folder. For Chapter 20 use the tools in package 1.4.2. If you already have this package, skip the historical download in Chapter 20. It contains the earlier tutorial. The views linked in the table open on the web.

<a id="reading-alongside-mule-m-10"></a>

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

## Working with MULE-M 1.4.2

| Question | Chapters | Practical work |
|---|---|---|
| How does cardiac activity reach the electrodes? | 1 | [09 Multiscale](https://ajbermejov.github.io/MULE-M/laboratorio.html?lang=en#multiescala) and [08 Thorax](https://ajbermejov.github.io/MULE-M/laboratorio.html?lang=en#torax) |
| What changes with mesh refinement? | 2 | [10 Field](https://ajbermejov.github.io/MULE-M/laboratorio.html?lang=en&view=resolution#bidominio3d) |
| Why does the ranking change and how much does one recording matter? | 3 and 13 | [Lead weights](https://ajbermejov.github.io/MULE-M/index.html?lang=en#weights) and [12 Influence](https://ajbermejov.github.io/MULE-M/laboratorio.html?lang=en&view=influence#optimizacion) |
| How does the synthetic image source affect the fit? | 4 and 5 | [16 Images](https://ajbermejov.github.io/MULE-M/laboratorio.html?lang=en&view=comparison#optimizacion3d) and the twelve-lead atlas |
| How sensitive is the result to weights, timing and the observed ECG? | 6–12 | Problems 9–16 and 19–20, with the appendix |

For a first check, open **Experiments** and select **When do the models tie?** Move the common weight for III, aVR, aVL and aVF from zero to one. The pooled RMSE difference, K minus G, moves from −2.382 to +1.864 µV. Section 13.5 of the manual shows the calculation on either side of the crossing.

## Ventricular recovery in MULE-M 1.2.0

[Problems 31–42](en/problemas.pdf#page=40) start on page 40 of the workbook PDF. To check the bounds in Chapter 18, use the supplied [matrices](anexo/cotas.json) and [verification script](anexo/cotas12.py). From this directory, with Python 3.9 or later and no additional packages, run

    python3 anexo/cotas12.py anexo/cotas.json

At 50 µV, 7,425 candidates pass the screens and 450 pairs are electrically compatible according to the archive. The maximum integral RMS among compatible pairs lies between 8.93756 and 9.42284 ms under the [method assumptions](https://github.com/ajbermejov/MULE-M/blob/v1.2.0/SENSIBILIDAD.md#en). The 56,635 comparisons cover the finite four-axis design on KCL 01. The check uses archived nodal maxima and electrical errors for the examples. It neither reconstructs the ECGs nor repeats the search.

Open [Bounds and sensitivity](https://ajbermejov.github.io/MULE-M/investigacion.html?lang=en) and save a JSON session. To check the parameters, distances, margins and selected lead statistics, replace the example filename with your own.

    python3 anexo/cotas12.py anexo/cotas.json --session study.json

The [version 1.2.0 matrix file](https://github.com/ajbermejov/MULE-M/blob/v1.2.0/cotas.json) is reproduced unchanged. It credits the geometry to Shuang Qian and Martin J. Bishop, KCL 01, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

### T-wave measurements and the A/B comparison

[Part IV](en/manual.pdf#page=73) covers Chapters 14–20. In [Cells and ECG](https://ajbermejov.github.io/MULE-M/identificabilidad.html?lang=en&mode=cell), compare the time and voltage of the late peak in V1 for Endo and M. Then open the [map comparator](https://ajbermejov.github.io/MULE-M/identificabilidad.html?lang=en) and examine pairs P and Q. [Problems 21–30](en/problemas.pdf#page=29) follow the index on page 28.

[Protocol I11-A](https://github.com/ajbermejov/MULE-M/blob/v1.2.0/I11.md#en) uses a prescribed source distinct from the ORd cell profiles. The 56,635 synthetic comparisons in the four-axis design form a separate study from the five PTB-XL records. None of the pairs examined met both the 10 ms and 25 µV criteria. The finite search leaves the question open for other pairs.

Identifiability and Bounds open with Q at 50 µV. In the comparator, “Reproduce Q at 50 µV” restores the pair and its margin. To examine Q at 25 µV, change only the margin. Bounds cover the archived set. At 25 µV that view shows P.

For Section 20.2, set the margin to 25 µV before selecting P. Keep 25 µV when switching to Q, then raise the margin to 50 µV.

Set the margin to 25 µV and export Q as JSON. From this directory, run the [checking script](anexo/comprobar11.py) with Python 3.9 or later. Replace Q.json with the path to your export.

    python3 anexo/comprobar11.py Q.json
    python3 anexo/comprobar11.py Q.json --margin 50

For Q, increasing the margin from 25 to 50 µV raises the number of leads meeting the limit from 3 to 12. On the primary mesh the nodal RMS of 10.20211 ms exceeds the 10 ms threshold. Integrating the squared piecewise-linear difference gives 8.93757 ms. Of these settings, only the nodal measure at 50 µV meets both criteria. The ECGs and maps stay fixed.

The script checks the leads against the contacts, verifies parameters and recalculates map metrics from the exported arrays. It calculates both distances from nodal differences, weights and tetrahedra (Chapters 17 and 19). For an ORd signal export it reports extrema, their times and M minus Endo differences. An asterisk marks opposite polarities. Obtain JSON files from the application.

In module 01 keep M and Endo visible when saving the “Measure Δ” JSON to obtain their difference. Measurements use the visible profiles. The general signal export retains all three. The script uses the saved criterion, defaulting to absolute mode if no measurement was saved. Override it with `--peak abs`, `--peak pos` or `--peak neg`. It reports width at half height, signed and absolute areas and, when cursors are available, B minus A. Missing measurements remain undefined. Replace T.json with your exported filename.

    python3 anexo/comprobar11.py T.json --peak abs
    python3 anexo/comprobar11.py T.json --peak pos

The bilingual appendix presents four supplementary analyses of the archived predictions. The original model fits remain fixed.

<a id="reading-the-results-in-version-120"></a>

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

### Reading the results in version 1.4.2

In the A/B comparator, green requires electrical compatibility in all twelve leads and at least 10 ms under both spatial measures. Q meets two of the three conditions at 50 µV. The indicator stays amber. See the sensitivity table in Chapter 19 for changes in mesh and electrode placement.

When importing a comparison from 1.1.0, 1.1.1, 1.2.0, 1.2.1, 1.2.2, 1.2.3, 1.3.0, 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5, 1.4.0, 1.4.1 or 1.4.2, preserve the order of leads and samples. Object keys in the JSON file can appear in any order. Problems 22, 26, 29 and 30 cover polarity, decisions and sensitivity. With the same peak criterion, the triangle and the asterisk indicate valid peaks of opposite signs.

The overview uses the largest absolute voltage. In “Measure Δ” you can select the polarity. In aVF, with the outer third on an Epi background, M minus Endo gives +82 ms by absolute magnitude (asterisk) and +6 ms for the positive peak (no asterisk). Check the criterion printed by the program. For 1.2.0, 1.2.1, 1.2.2, 1.2.3, 1.3.0, 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5, 1.4.0, 1.4.1 and 1.4.2 study sessions the checker compares all twelve archived RMS values, including hidden leads. It checks numbers and selection without certifying file origin or screen appearance.

[Complete 1.4.2 package](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.2/MULE-M-GitHub-Pages.zip) ([SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.2/MULE-M-GitHub-Pages.zip.sha256)) and [cited 1.2.0 application](https://github.com/ajbermejov/MULE-M/releases/tag/v1.2.0).

## Data and scope

The five assessment records illustrate a retrospective comparison. Results depend on the archived predictions and the scoring rule. The images are synthetic. These examples do not establish which leads to use for clinical diagnosis.

The [lead errors](https://github.com/ajbermejov/MULE-M/blob/v1.0.0/results/seleccion/errores.csv) and [individual contrasts](https://github.com/ajbermejov/MULE-M/blob/v1.0.0/results/uniforme/contrastes.csv) support the main calculation and section A of the appendix. From the repository root, using Python 3.9 or later, run

    python3 manual/anexo/remuestreo.py results

The script also accepts the path to the application ZIP or `ESM_1.zip`. It enumerates 3,125 ordered resamples without running the simulation engine. Sections B–D and the detailed waveform analyses require intermediate data that are not distributed in this directory.

## Editing and building

The [manual](en/manual.tex) and [problem book](en/problemas.tex) are written in LaTeX. Edit the references in [refs.bib](en/refs.bib). All figures are vector graphics. TikZ draws the cover from the [V6 coordinates](en/figures/v6.tex). The books use Libertinus and LibertinusT1Math. From this directory, with TeX Live, pdfLaTeX, BibTeX and latexmk, run

    latexmk -cd -pdf -halt-on-error es/manual.tex es/problemas.tex
    latexmk -cd -pdf -halt-on-error en/manual.tex en/problemas.tex
    latexmk -cd -pdf -halt-on-error anexo/anexo.tex

Building the books requires no clinical recordings. See the provenance section of the manual, [rights and attribution](../DERECHOS.md#english) and the [project licence](../LICENSE) for data sources and terms of use.

Exercise sources [21–30](en/casos11.tex), [31–42](en/casos12.tex), [LaTeX IV](en/recuperacion.tex).

Use the checkers in package 1.4.2 for its exports. They check numerical values and the specified fields. To confirm that a complete session can be restored, import the JSON in the view where you saved it.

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
