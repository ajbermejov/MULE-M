# MULE-M 1.2.0 · Computational Electrocardiography

*Biophysical Foundations and Numerical Methods*

**Alejandro Jesús Bermejo Valdés** · [Edición española](README.md) · [Open MULE-M](https://ajbermejov.github.io/MULE-M/?lang=en)

Can two models switch places in an ECG comparison even if their predictions stay fixed? Across the five PTB-XL assessment records, KCL 01 had the lower pooled RMSE on I, II and V1–V6. Adding III, aVR, aVL and aVF with unit weights gave the Gerach-based model the lower error. The manual follows the calculation from cardiac activation to the surface ECG and shows how the choice of error measure affects the result.

| Reading | English | Español |
|---|---|---|
| Theory and methods · 136 pages | [Manual](en/manual.pdf) | [Manual](es/manual.pdf) |
| 42 worked problems · 52 pages | [Problem book](en/problemas.pdf) | [Cuaderno](es/problemas.pdf) |
| Supplementary analyses · 4 pages | [Pages 3 and 4](anexo/anexo.pdf#page=3) | [Páginas 1 y 2](anexo/anexo.pdf) |

## Reading alongside MULE-M 1.0

| Question | Chapters | Practical work |
|---|---|---|
| How does cardiac activity reach the electrodes? | 1 | [09 · Multiscale](https://github.com/ajbermejov/MULE-M/blob/v1.0.0/GUIA.md#09) and [08 · Thorax](https://github.com/ajbermejov/MULE-M/blob/v1.0.0/GUIA.md#08) |
| What changes with mesh refinement? | 2 | [10 · Field](https://github.com/ajbermejov/MULE-M/blob/v1.0.0/GUIA.md#10) |
| Why does the ranking change and how much does one recording matter? | 3 and 13 | [Lead weights](https://github.com/ajbermejov/MULE-M/blob/v1.0.0/GUIA.md#pesos) and [12 · Influence](https://github.com/ajbermejov/MULE-M/blob/v1.0.0/GUIA.md#12) |
| How does the synthetic image source affect the fit? | 4 and 5 | [16 · Images](https://github.com/ajbermejov/MULE-M/blob/v1.0.0/GUIA.md#16) and the twelve-lead atlas |
| How sensitive is the result to weights, timing and the observed ECG? | 6–12 | Problems 9–16 and 19–20, with the appendix |

For a first check, open **Experiments** and select **When do the models tie?** Move the common weight for III, aVR, aVL and aVF from zero to one. The pooled RMSE difference, K minus G, moves from −2.382 to +1.864 µV. Section 13.5 of the manual shows the calculation on either side of the crossing.

## Ventricular recovery in MULE-M 1.2.0

[Problems 31–42](en/casos12.tex) start on page 39 of the workbook. To check the bounds in Chapter 18, use the supplied [matrices](anexo/cotas.json) and [verification script](anexo/cotas12.py). From this directory, with Python 3.9 or later and no additional packages, run

    python3 anexo/cotas12.py anexo/cotas.json

At 50 µV, 7,425 candidates pass the screens and 450 pairs are electrically compatible according to the archive. The maximum integral RMS among compatible pairs lies between 8.93756 and 9.42284 ms under the [method assumptions](https://github.com/ajbermejov/MULE-M/blob/v1.2.0/SENSIBILIDAD.md#en). The 56,635 comparisons cover the finite four-axis design on KCL 01. The check uses archived nodal maxima and electrical errors for the examples. It neither reconstructs the ECGs nor repeats the search.

Open [Bounds and sensitivity](https://ajbermejov.github.io/MULE-M/investigacion.html?lang=en) and save a JSON session. To check the parameters, distances, margins and selected lead statistics, replace the example filename with your own.

    python3 anexo/cotas12.py anexo/cotas.json --session study.json

The [version 1.2.0 matrix file](https://github.com/ajbermejov/MULE-M/blob/v1.2.0/cotas.json) is reproduced unchanged. It credits the geometry to Shuang Qian and Martin J. Bishop, KCL 01, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

### T-wave measurements and the A/B comparison

[Part IV](en/recuperacion.tex) covers Chapters 14–20. In [Cells and ECG](https://ajbermejov.github.io/MULE-M/identificabilidad.html?lang=en&mode=cell), compare the time and voltage of the late peak in V1 for Endo and M. Then open the [map comparator](https://ajbermejov.github.io/MULE-M/identificabilidad.html?lang=en) and examine pairs P and Q. [Problems 21–30](en/casos11.tex) follow the index on page 28.

[Protocol I11-A](https://github.com/ajbermejov/MULE-M/blob/v1.2.0/I11.md#en) uses a prescribed source distinct from the ORd cell profiles. The 56,635 synthetic comparisons in the four-axis design form a separate study from the five PTB-XL records. None of the pairs examined met both the 10 ms and 25 µV criteria. The finite search leaves the question open for other pairs.

Set the margin to 25 µV and export Q as JSON. From this directory, run the [checking script](anexo/comprobar11.py) with Python 3.9 or later. Replace Q.json with the path to your export.

    python3 anexo/comprobar11.py Q.json
    python3 anexo/comprobar11.py Q.json --margin 50

For Q, increasing the margin from 25 to 50 µV raises the number of leads meeting the limit from 3 to 12. On the primary mesh the nodal RMS of 10.20211 ms exceeds the 10 ms threshold. Integrating the squared piecewise-linear difference gives 8.93757 ms. Of these settings, only the nodal measure at 50 µV meets both criteria. The ECGs and maps stay fixed.

The script reads exported arrays without running the engine. It calculates both distances from nodal differences, weights and tetrahedra (Chapters 17 and 19). For an ORd signal export it reports extrema, their times and M minus Endo differences. An asterisk marks opposite polarities. Obtain JSON files from the application.

In module 01 save the JSON from “Measure Δ”. The script uses the saved criterion, defaulting to absolute mode if no measurement was saved. Override it with `--peak abs`, `--peak pos` or `--peak neg`. It reports width at half height, signed and absolute areas and, when cursors are available, B minus A. Missing measurements remain undefined. Replace T.json with your exported filename.

    python3 anexo/comprobar11.py T.json --peak pos

The bilingual appendix presents four supplementary analyses of the archived predictions. The original model fits remain fixed.

### Reading the results in version 1.2.0

In the A/B comparator, green requires electrical compatibility in all twelve leads and at least 10 ms under both spatial measures. Q meets two of the three conditions at 50 µV. The indicator stays amber. See the sensitivity table in Chapter 19 for changes in mesh and electrode placement.

When importing a comparison from 1.1.0, 1.1.1 or 1.2.0, preserve the order of leads and samples. Object keys in the JSON file can appear in any order. Problems 22, 26, 29 and 30 cover polarity, decisions and sensitivity. The triangle in the peak comparison table corresponds to the asterisk in the checking script.

[Offline application and release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.2.0) · [Version 1.2.0 credits](https://github.com/ajbermejov/MULE-M/blob/v1.2.0/DERECHOS.md#english)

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

Building the books requires no clinical recordings. See the provenance section of the manual, [rights and attribution](https://github.com/ajbermejov/MULE-M/blob/v1.2.0/DERECHOS.md#english) and the [project licence](https://github.com/ajbermejov/MULE-M/blob/v1.2.0/LICENSE) for data sources and terms of use.
