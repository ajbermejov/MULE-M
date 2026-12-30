# MULE-M · Terms of use and provenance

<a id="english"></a>

[Full attributions](mule/LICENCIAS.txt) · [Data bibliography and study citations](mule/datos.bib) · [npm inventory](mule/inventario.csv) · [Software and font notices](mule/AVISOS.md) · [Repository metadata](mule/metadata.json)

The [terms of use](LICENSE) reserve rights in the original code and documentation and allow browser use, local execution of the Python checkers in `manual/anexo` and `manual/checks` and local compilation of the LaTeX sources for noncommercial study, teaching and research. The complete distribution contains noncommercial material. Selecting KCL 01 leaves the Gerach heart, the earlier model and the shared examples installed. Free distribution retains the attributions and restrictions applicable to each item.

## Synthetic MRI and CT pairs

The [crossed comparison](CRUCE.md) used geometric transformations, rasterization, illustrative contrast and deterministic noise to generate reproducible volumes and contours. The [series table](results/cruce/volumenes/series.csv) identifies the four volumes. Image source is independent of the model used to analyze the image.

| Material | Provenance and conditions for reuse |
|---|---|
| `volumenes/kcl01/`, downloads `MULE-M_KCL01_*` | Adapted from Qian and Bishop (2022), [Whole Torso Computational Models 1.0](https://doi.org/10.5281/zenodo.7253863), case 01. The CT, MRI and contours in this directory are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Keep the credit, link and description of changes. |
| `volumenes/gerach/`, downloads `MULE-M_Gerach-BP3D_*` | Adapted from [Gerach et al. 1.1](https://doi.org/10.5281/zenodo.10526554) and [BodyParts3D 4.0](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html). The earlier meshes, scans and contours retain both credits and the [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) restriction on the cardiac material. |
| Combined figures | In GK the calculation uses Gerach anatomy with KCL images. In KG the historical image incorporates Gerach material. Identify the layers reproduced before granting publication rights and retain both sets of credits. |

The synthetic downloads include credits, modifications and license links for the selected image source in the NIfTI text extension and the JSON contour file’s `attribution` field. Preserve this notice when converting to formats that discard these fields. The [study guide](CRUCE.md#english) explains how to check the voxels against historical hashes.

## Scientific inventory

| Material and version | Use and adaptation in MULE-M | License, source and attribution |
|---|---|---|
| Qian and Bishop, Whole Torso Computational Models 1.0 | Comparison of five models. Case 01 in modules 08–10 and the default branch of 11–20. Axis and unit conversion, simplification, remeshing, fibers, tissue grouping, interpolation and approximate electrodes. Files `src/kcl*Data.ts` and `results/kcl/`. | [Zenodo](https://doi.org/10.5281/zenodo.7253863) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Associated paper](https://doi.org/10.1093/europace/euad146). The paper concerns defibrillation. MULE-M selected case 01 and simulated the ECGs. |
| Gerach, Schuler, Wachter and Loewe, Four-Chamber Human Heart Model 1.1 | Module 07, historical reference, fibers, surfaces and coupled meshes at 10 and 7.5 mm. Adapted coordinates, materials and connectivity. `src/heartData.ts`, `bathData.ts` and `fineBathData.ts`. | [Zenodo](https://doi.org/10.5281/zenodo.10526554) · [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Adaptation and redistribution under this license are restricted to noncommercial uses. |
| BodyParts3D, PART-OF 4.0 | Skin, landmarks and approximate lung envelopes in `src/thoraxData.ts` and `src/landmarkData.ts`. Surfaces were cropped, smoothed and registered to the earlier cardiac anatomy. | [Official archive](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html) · [CC BY 4.0 attribution terms](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html) · [Paper](https://doi.org/10.1093/nar/gkn613). The combined atlas also retains the terms for the heart. |
| Wagner et al., PTB-XL 1.0.3 | Ten 500 Hz recordings, losslessly compressed samples in `src/ptbxlData.ts`. Beat selection, centering, medians, amplitudes and comparisons in modules 11–20. | [Data and version](https://doi.org/10.13026/kfzx-aw45) · [PhysioNet](https://physionet.org/content/ptb-xl/1.0.3/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Dataset paper](https://doi.org/10.1038/s41597-020-0495-6) · [PhysioNet](https://doi.org/10.1161/01.CIR.101.23.e215). |
| Examples and derivatives | `src/patientData.ts` and `src/studyKclData.ts` contain simulated signals for each branch. The preceding table distinguishes the image pairs. Technical controls are kept separately. `src/clinicalDemo.json` and `src/kclClinical.json` contain demonstrations. Summaries in modules 17–20 reuse public ECGs. | Both branches retain credits for their inputs. Examples incorporating Gerach material are distributed for noncommercial use. Keep the [section 3 attribution notice](mule/LICENCIAS.txt) with exported PTB-XL waveforms in CSV. Some session tables identify only the pairing and omit the credit. Local ECGs are outside that attribution. Aggregate statistics document provenance without automatically inheriting a mesh license. |
| Locally opened images and ECGs | These files are outside the published datasets. Centers and schedules in the examples are fictitious. | MULE-M grants no rights over external files. Processing and publication depend on applicable authorization, data protection and ethics review. |

BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International

[Metadata](mule/metadata.json) records titles, creators, versions and rights declared in DataCite for both Zenodo DOIs, with the address and hash of each retrieved response. The linked legal texts take precedence over this summary. The [source inventory](mule/datos.sha256) records data and bibliography before web preparation. Historical results inventories also include research project files. The [bibliography](ECGDirectProblem.bib) lists references for the mathematical methods. Citing an article grants no permission to reproduce its figures.

## Software, fonts and tools

| Scope | Components | Terms |
|---|---|---|
| Application | Original MULE-M code and documentation | Browser use, local execution of the Python checkers in `manual/anexo` and `manual/checks` and local compilation of LaTeX sources for noncommercial study, teaching and research. Other reuse of the code requires permission subject to existing rights. Trademarks and scientific attribution are handled separately. |
| Interface and computation | React and React DOM 18.3.1, scheduler 0.23.2, js-tokens 4.0.0, loose-envify 1.4.0, commander 8.3.0, dicom-parser 1.8.21 and KaTeX 0.16.22 | MIT. The [notices](mule/AVISOS.md) retain texts, repositories and versions for production dependencies in the lockfile. |
| Icons | Lucide React 0.468.0, incorporating Feather elements | ISC for Lucide and MIT for Feather. Both notices are included. |
| Fonts | [Computer Modern Unicode 0.7.0](https://ctan.org/pkg/cm-unicode) and KaTeX font families | [SIL OFL 1.1](https://openfontlicense.org/open-font-license-official-text/). Font files retain their notices and reserved names. The font license does not require the article using it to adopt OFL. |
| Build and testing | TypeScript, Vite, Rollup, esbuild, Prettier, types and indirect dependencies | The [inventory](mule/inventario.csv) lists 78 npm entries with versions, provenance, SPDX and integrity. Declared licenses are MIT, ISC, BSD-3-Clause and Apache-2.0. The lockfile belongs to the research project. The application ZIP includes the inventory. |
| Computing environment | [Node.js](https://github.com/nodejs/node/blob/main/LICENSE) and [npm](https://github.com/npm/cli/blob/latest/LICENSE), [Python](https://docs.python.org/3/license.html), [NumPy](https://numpy.org/doc/stable/license.html), [SciPy](https://scipy.org/scipylib/license.html) | External tools. Node.js and npm include their own and third-party notices. Python includes the PSF license. NumPy and SciPy use the three-clause BSD license and may include other components. The download excludes these binaries. |

The audit compared 29 installed manifests with the lockfile. The inventory includes hashes of 27 local notices, including all nine production packages. Two optional macOS ARM64 binaries declare their license in the manifest without a separate notice. The remaining 49 optional entries were checked against `package-lock.json` alone. The field `evidence` distinguishes these three levels. The research project uses `node scripts/licences.mjs` to regenerate the inventory. The web edition includes the original inventory and omits the development script.

## Use in a journal

1. Identify the software version, anatomical case, DOIs, modifications, PTB-XL fold and synthetic nature of the images. Keep attribution, license links and a description of changes with each figure or supplement that can circulate separately.

2. Inspect the visible elements of each image before granting rights. Identify third-party material separately from any blanket article license. Explicitly exclude Gerach adaptations from incompatible terms, including any publisher’s license allowing commercial exploitation. The exclusion alone grants no commercial permission. For use beyond CC BY-NC, obtain permission from the rights holder, establish a separate legal basis or use a figure made entirely from compatible material. Free public access alone does not establish noncommercial use.

3. Distinguish reproduced meshes and traces from computed metrics. Grant the journal only rights available to you. Retain the versions and notices accompanying the data in the academic record. The original institutions do not endorse the results, which lack clinical validation.

## Module 08 · Transfer operators

The [torso analyses](TORSO.md) use the five anatomies by [Qian and Bishop](https://doi.org/10.5281/zenodo.7253863) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and [PhysioNet/CinC 2007](https://physionet.org/content/challenge-2007/1.0.0/) recordings under [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/). The registered model retains both notices. Section 6 of [LICENCIAS.txt](mule/LICENCIAS.txt) lists the credits and changes. The distribution includes signals derived from public records. The Glasgow viewer CSV includes source and license links. Database terms and individual content rights remain separate from the [software license](LICENSE). No EDGAR files are redistributed.

The [shared table notice](results/torso/AVISO.txt) identifies two Glasgow tables, four combining Glasgow with KCL 01, three using KCL and one sphere control. Keep the notice, links and section 6 of [LICENCIAS.txt](mule/LICENCIAS.txt) with reused tables from `results/torso`. The database license does not automatically apply to every metric.

Local reproduction uses [NumPy 2.2.5](https://github.com/numpy/numpy/blob/v2.2.5/LICENSE.txt) and [SciPy 1.15.2](https://github.com/scipy/scipy/blob/v1.15.2/LICENSE.txt) under BSD-3-Clause and [PyAMG 5.3.0](https://github.com/pyamg/pyamg/blob/v5.3.0/LICENSE.txt) under MIT. Install these offline build tools separately. Their binaries, dependencies and supplementary licenses remain with their original distributions. They are absent from the browser bundle and the source archive.

## STAFF III | Local pilot

The pilot counts contain information from [STAFF III Database 1.0.0, Leif Sörnmo, PhysioNet (2017)](https://physionet.org/content/staffiii/1.0.0/) made available under [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/). See the [database DOI](https://doi.org/10.13026/C20P4H) and [source license](https://physionet.org/content/staffiii/view-license/1.0.0/). The [pilot notice](staff/datos/AVISO.txt) documents the selection of 48 excerpts from 16 records, recoding of nine channels, exploratory measurements and references. The application includes the empty viewer and counts. The pilot signal file and importer remain private. The derivative database retains ODC-By 1.0. MULE-M software permissions, individual content rights and data protection remain separate.

## Dynamic bidomain

[Refinement protocol](CONVERGENCIA.md#english). The five additional volume meshes at 6, 5, 4, 3.5 and 3 mm resample KCL 01, regenerate tetrahedra and transfer ventricular orientations. They retain the [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) attribution to [Qian and Bishop](https://doi.org/10.5281/zenodo.7253863). The comparisons using Gerach retain the noncommercial restriction. All PTB-XL evaluations use the previously listed records.

PhysioNet · Pollard et al. (2026). [PhysioNet as a global platform for biomedical research](https://doi.org/10.1038/s44360-026-00096-z).

## Verifying the download

Use [SHA256SUMS.txt](SHA256SUMS.txt) in the extracted folder to verify this distribution. The [source inventory](mule/datos.sha256) and historical result inventories cover different snapshots. For example, the web [bibliography](mule/datos.bib) includes additional references for PhysioNet and STAFF III. A GitHub-generated ZIP and a release asset may have different checksums even if the files inside match.

**Correction to the first internal beta.** TORSO.md incorrectly referred to the original software as MIT-licensed. The [MULE-M terms](LICENSE) apply to the original code and documentation. [Third-party components](mule/AVISOS.md) retain their own licenses.

### ORd 2011 · Isolated ventricular myocyte

Thomas O’Hara, László Virág, András Varró, Yoram Rudy. [Simulation of the Undiseased Human Cardiac Ventricular Action Potential: Model Formulation and Experimental Validation](https://doi.org/10.1371/journal.pcbi.1002061). PLOS Computational Biology 7(5), e1002061 (2011). [O’Hara-Rudy 2011 (ORd), endocardial](https://computationalphysiology.github.io/odezoo/ohara-rudy-2011/). [Physiome Model Repository, SAN-ORd, Ohara_Rudy_2011.cellml](https://models.physiomeproject.org/w/andre/SAN-ORd/file/e65b98c32226f05047cd3ca5ed6bbf22919887a1/Ohara_Rudy_2011.cellml), [version and license record](https://github.com/ComputationalPhysiology/odezoo/blob/main/models/ohara_rudy_2011/model.toml) pmr-e65b98c, SHA-256 `57c712e043e07c45847f331fadb5295305736d231f0506ae61cb4dfea23052e0`. [Creative Commons Attribution 3.0 Unported](https://creativecommons.org/licenses/by/3.0/).

[**The ORd human ventricular action potential model**](https://models.physiomeproject.org/w/andre/SAN-ORd/file/e65b98c32226f05047cd3ca5ed6bbf22919887a1/index.html). CellML 1.0 encoding by **Steven Niederer**.

The odezoo registry identifies this specific CellML file as CC BY 3.0. Its equations, initial states and parameters retain their reuse rights in the ORd JavaScript translation. The adaptation handles the zero-voltage Goldman–Hodgkin–Katz limit, parameterizes pacing and three scale factors, and uses exponential gate integration. The terms of MULE-M's own code do not restrict the license of this material. No endorsement by the original authors or repositories is implied.

The idealized cable uses the [Mitchell and Schaeffer (2003)](https://pubmed.ncbi.nlm.nih.gov/12909250/) (DOI 10.1016/S0092-8240(03)00041-7) equations implemented in MULE-M.

The [dicom-parser note](mule/AVISOS.md#dicom-parser1821) explains why package 1.8.21 contains the upstream version string 1.8.12.

### Session exports

CSV exports of measured PTB-XL waveforms must travel with the [data credits in section 3](mule/LICENCIAS.txt). Some session tables identify only the pairing. The license for PTB-XL does not apply to a local recording. OBJ comments identify reference layers and contours thresholded from a synthetic volume, including edits. Local contours and masks do not acquire the example license. Retain the example credits when tracing a new contour over the example.

## Ventricular pathophysiology pilots

[Brugada pattern](https://ajbermejov.github.io/MULE-M/brugada.html) and [ventricular tachycardia](https://ajbermejov.github.io/MULE-M/tv.html). Original teaching diagrams and local readers. The [paired J-point exercise](https://ajbermejov.github.io/MULE-M/brugada.html#alignment) generates its own 1,000 Hz signals in the browser and reads no files. HUCA and Leipzig signals and annotations are excluded from the ZIP. [Methods, sources and licenses](PILOTOS.md).

## Distribution and attribution

Adaptations of the Gerach heart model remain subject to [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Hosting or copying the repository does not sublicense third-party material or extend its permitted uses. When sharing a document or figure separately, retain the applicable credits and terms for its components. See the [material licenses](mule/LICENCIAS.txt), [STAFF III notice](staff/datos/AVISO.txt) and [pilot sources](PILOTOS.md).

## Publication records

If a journal page is unavailable, the DOI identifies the paper. The links below open the corresponding Crossref metadata in JSON. They do not provide access to restricted articles.

| Journal | Year | DOI |
| --- | --- | --- |
| Europace | 2023 | [10.1093/europace/euad146](https://api.crossref.org/works/10.1093/europace/euad146) |
| Europace | 2025 | [10.1093/europace/euaf067](https://api.crossref.org/works/10.1093/europace/euaf067) |
| Nucleic Acids Research | 2009 | [10.1093/nar/gkn613](https://api.crossref.org/works/10.1093/nar/gkn613) |
| The Journal of Physiology | 2024 | [10.1113/jp285022](https://api.crossref.org/works/10.1113/JP285022) |
| The Journal of Physiology | 1977 | [10.1113/jphysiol.1977.sp011853](https://api.crossref.org/works/10.1113/jphysiol.1977.sp011853) |
| Circulation | 2000 | [10.1161/01.cir.101.23.e215](https://api.crossref.org/works/10.1161/01.CIR.101.23.e215) |
| Mathematics | 2021 | [10.3390/math9111247](https://api.crossref.org/works/10.3390/math9111247) |
| American Heart Journal | 1934 | [10.1016/s0002-8703(34)90303-3](https://api.crossref.org/works/10.1016/S0002-8703%2834%2990303-3) |
