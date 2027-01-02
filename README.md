# MULE-M 1.21.6

<a id="mule-m-1215"></a>
<a id="mule-m-1214"></a>
<a id="mule-m-1213"></a>
<a id="mule-m-1212"></a>
<a id="mule-m-1211"></a>
<a id="mule-m-1210"></a>
<a id="mule-m-1200"></a>
<a id="mule-m-1190"></a>
<a id="mule-m-1181"></a>
<a id="mule-m-1180"></a>
<a id="mule-m-1171"></a>
<a id="mule-m-1170"></a>
<a id="mule-m-1160"></a>
<a id="mule-m-1150"></a>
<a id="mule-m-1141"></a>
<a id="mule-m-1140"></a>
<a id="mule-m-1130"></a>

[Open MULE-M online](https://ajbermejov.github.io/MULE-M/laboratorio.html?lang=en#torax) · [Report a security concern privately](SECURITY.md)

Experiment links open the live laboratory. For offline work, extract the full ZIP and open `index.html` or `guia.html`. To repeat an earlier analysis, use its [archived release](#published-releases) and verify the checksum.

<a id="mule-m-1120"></a>
<a id="laboratory-1120"></a>
<a id="mule-m-1121"></a>
<a id="laboratory-1121"></a>
<a id="mule-m-1122"></a>

<a id="laboratory-1215"></a>
<a id="laboratory-1214"></a>
<a id="laboratory-1213"></a>
<a id="laboratory-1212"></a>
<a id="laboratory-1211"></a>
<a id="laboratory-1210"></a>
<a id="laboratory-1200"></a>
<a id="laboratory-1190"></a>
<a id="laboratory-1181"></a>

## Laboratory 1.21.6

[Cite the laboratory](https://ajbermejov.github.io/MULE-M/software.html) · [CFF](CITATION.cff) · [BibTeX](citations/MULE-M-1.21.6.bib) · [RIS](citations/MULE-M-1.21.6.ris)

The laboratory and the book have separate versions. Record the module, case and settings with the release you ran. The software DOI for [the archived 1.9.2 release](https://doi.org/10.5281/zenodo.25729477) applies to that release only.

Version 1.21.6 preserves the thorax viewing settings when you return from module 08 to the exercise on the scientific website. Search by lead name, measurement or citation filename. The numerical models, datasets and measurement protocols are unchanged.

Version 1.21.5 lets you locate a package by its filename or version in the [download archive](index.html?view=overview#previous-releases). Search for STAFF III to open the viewer or paste the PMID to find the article. The numerical models, datasets and measurement protocols are unchanged.

Version 1.21.4 places citation files next to the [reference for that version](software.html#release-1214) and separates archived packages from the [release download](index.html?view=overview#archive-1-21-4). The laboratory menu lets you find the STAFF III article by author, PMID or DOI. The models, datasets and measurement protocols are unchanged.

Version 1.21.3 made the [STAFF III references](staff/index.html#references) available without loading a recording. The links include the PubMed abstract, DOI and [original notice](staff/datos/AVISO.txt). Module guides give more space to the questions. The models, datasets and measurement protocols are unchanged.

Version 1.21.2 clarified which examples use recorded PTB-XL signals and improved the legibility of numerical readouts. The [STAFF III notice](staff/datos/AVISO.txt) includes the PubMed record for Pettersson and colleagues alongside the DOI. The models, datasets, and measurement protocols are unchanged.

Version 1.21.1 clarified the [ST–T measurements](st.html), [sodium protocols](sodium-guide.html), and [ventricular gradient](estudio-gx.html). It also improved control labels and spoken units. The numerical models, datasets, and CSV column names are unchanged.

## Measurement guides and export records

The [J-point exercise](brugada.html#alignment) distinguishes the 36 ms used for QRS alignment from the 30 ms used to measure mean Y. The [sodium guide](sodium-guide.html) explains when the current changes sign and why a solver can converge without recovering the original parameters.

For sodium experiments, save the CSV and its matching source record together. The [export guide](measurement-units.txt) describes the units and explains how to distinguish laboratory and website files. The [citation page](software.html) includes earlier releases.

## Search the laboratory

Open **Laboratory** and use **Search MULE-M** to find an experiment, module, or concept. Enter **Spatial sampling** to open the experiment in module 02. Enter **02** to open the editable tissue sheet or **guide 02** to read the module guide.

Modules 15–17 load the example records when you open a module directly. In modules 18–20, you can open the 3D model from the summary without first visiting module 13.

## Spatial sampling and wavefront localization

In [module 02, Cardiac tissue](laboratorio.html?lang=en#tejido), select **Spatial sampling**. Compare midpoint estimates of the position of a simulated plane wave at four sampling intervals. Shift the sampling sites and repeat the comparison at the same time.

A narrower interval can place the midpoint farther from the reference midpoint on the 0.5 mm grid. The reference is discrete. A missing interval alone does not establish conduction block. See the [module 02 guide](modules/02/index.html) for a worked example.

Select **Download comparison (CSV)** and **Download sampling map (CSV)** at the same time setting. The laboratory comparison starts with `laboratory_version`. The [website exercise](https://mule-m.org/tissue.html#sampling) uses `website_version` and a different map. See the [laboratory CSV dictionary](measurement-units.txt) for the fields and a worked check at 73 ms.

## Measurement corrections in 1.18.1

The [cell and cable experiment](identificabilidad.html) now measures earlier beats through the onset of the next stimulus. A missing duration is labeled by cause. The JSON file records the measurement window, the status of each duration, and the effective stimulus width in the cable.

In [module 01](laboratorio.html#celula), the capture label specifies the peak voltage criterion and the timing of the sampled peak. The [sodium experiments](sodium.html) refine slope maxima near a stimulus edge, preserve the sign of a small peak, and explain how to integrate the exported stimulus. The guide distinguishes solver termination from successful recovery of the parameters.

## Cardiac sodium identifiability

[Six experiments](https://ajbermejov.github.io/MULE-M/sodium.html) · [Five chapters](https://ajbermejov.github.io/MULE-M/sodium-guide.html) · [Methods and model credits](sodium.html#credits)

Version 1.18.0 introduced a two-stimulus experiment in the Beeler–Reuter model and voltage-clamp simulations of the fast sodium current in a reduced human ventricular model. Compare peak voltages, test recovery, and examine how timing, voltage offsets, and noise affect conductance estimates. The guide explains why a close fit can coexist with large parameter errors.

The examples use synthetic data for teaching and research. For offline use, extract the full archive and open `sodium.html`. Save the settings and retain the [recovery](sodium-assets/recovery/CREDITS.md) and [separation](sodium-assets/separation/CREDITS.md) credits with the examples.

After a sodium export, save the matching `-source.json` file before generating another CSV. The `software` row lists both editions. The source record identifies the producer and the calculation revision. Keep the original file to verify its byte count and SHA-256 digest when available.

Pair, study, and cell–cable files identify version 1.21.6. Readers retain compatibility with 1.21.5 and earlier supported releases. The profile exporter remains at 1.14.0 for exchange with the website.

## Laboratory 1.17.1

The [1.17.1 release](https://github.com/ajbermejov/MULE-M/releases/tag/v1.17.1) updated the L-curve exercise in US English and preserved historical links.

[Noise and the L-curve](https://ajbermejov.github.io/MULE-M/l-curve.html)

Choose a Tikhonov parameter to reconstruct a potential from 33 noisy samples on a ring. Read the angle β, then reveal the known source to compare the corner with the minimum error. The exercise uses a two-dimensional conductor and synthetic data. To run it offline, open `l-curve.html` in the extracted folder.

## Laboratory 1.17.0

This release introduced [Noise and the L-curve](https://ajbermejov.github.io/MULE-M/l-curve.html). The original exercise is preserved in the [1.17.0 archive](https://github.com/ajbermejov/MULE-M/releases/tag/v1.17.0).

## Laboratory 1.16.0

The [heart and thorax model](https://ajbermejov.github.io/MULE-M/laboratorio.html?lang=en#torax), [paired beats](https://ajbermejov.github.io/MULE-M/ord.html?lang=en#pairs) and [identifiability experiment](https://ajbermejov.github.io/MULE-M/identificabilidad.html?lang=en) load their data as you work. To use them offline, extract the complete ZIP and open the same pages in the extracted folder. The browser selects the self-contained editions automatically.

Pair, study and cell–cable files identify version 1.16.0. The readers also accept files from 1.15.0. Profile files keep the 1.14.0 exporter for two-way exchange with the website.

## Laboratory 1.15.0

Start with the [20 module guides](https://ajbermejov.github.io/MULE-M/modules/). Each guide gives a question, a short exercise and reference values. Open the simulation when you are ready to repeat the measurement. The [textbook](https://ajbermejov.github.io/MULE-M/manual/en/textbook.html) has its own citation and download.

Pair, study and cell–cable files identify version 1.15.0. The readers still accept files from 1.14.1. Profile files retain the 1.14.0 exporter for two-way exchange with the website.

## Laboratory 1.14.1

To exchange profile sessions, open [Cell profiles and 12-lead ECG](https://ajbermejov.github.io/MULE-M/laboratorio.html?lang=en#celula-profiles) and the [twelve-lead comparison on mule-m.org](https://mule-m.org/cell.html#profiles?grid=1). Export a JSON file in one application and import it in the other. Website versions 1.9.1 and 1.9.2 use the 1.9.0 profile exporter. The readers also accept sessions from laboratory 1.13.0 and website 1.8.0. See [session compatibility and verification](https://mule-m.org/reproducibility.html#session-checks).

Open the [Brugada diagram](https://ajbermejov.github.io/MULE-M/brugada.html?lang=en) or the [QRS alignment and J-point timing exercise](https://ajbermejov.github.io/MULE-M/brugada.html?lang=en#alignment). The Brugada, ventricular tachycardia and transient ischemia exercises now link directly to their research objectives and measurements on the science website.

Module 08 restores the position of the left leg electrode when returning from older thorax links. In Study 130, [Move the probe](https://ajbermejov.github.io/MULE-M/explorar130.html?lang=en&caso=2) opens the second experiment. The results directories link to the full module list.

For two-way exchange with the website, profile JSON files retain the 1.14.0 exporter. Pair, study and cell–cable sessions use 1.14.1. The laboratory can still read sessions from 1.14.0.

## Laboratory 1.14.0

A panel identifies modules that hold local data. Choose **Close all local data** to restart the laboratory in the current tab. Save any work you need first. The restart clears the in-memory history used to detect repeated ECGs. Files on your device and other tabs remain in place.

Before exporting individual data, review the privacy warning. To reopen a registry in modules 19 and 20, keep the PR19 JSON file. Confirm that you saved the latest copy only after checking it in your private folder. See [Data and privacy](DATOS.md) for the controls in each viewer.

[Laboratory 1.13.0 archive](https://github.com/ajbermejov/MULE-M/releases/tag/v1.13.0)

## Laboratory 1.13.0

Module 01 now reports the maximum upstroke slope at the integration step as well as at the sampling interval. A late-activation check distinguishes the time of the upstroke from a later peak. In Module 02, compare arrival times at fixed sites across five spatial resolutions. Modules 08–10 support keyboard placement on the full torso. In the J-point exercise, compare the known shift with the estimated shift.

Use laboratory 1.13.0 with [website version 1.8.0](https://mule-m.org/updates.html#website-1-8-0) to share measurements in both directions. The readers check session fields and units. See the [session checks](manual/README.en.md#checking-exported-sessions) and [local data guide](DATOS.md). Earlier releases may lack a return link or a compatible file format. For a link that omits the comparison view, choose the difference or both curves in the laboratory.

## Laboratory 1.12.2

Module 08 gives the browser time to handle input between stages of the first thorax projection. The view appears once all layers are ready. The camera, mesh resolution, electrode positions and numerical models are unchanged.

[Laboratory release 1.12.1](https://github.com/ajbermejov/MULE-M/releases/tag/v1.12.1)

### Changes in 1.12.1

Module 08 prepares the initial thorax view while the simulation runs. Opening this module first defers the cell workspace until it is needed. The return link to the V3 exercise now has one arrow. Pages with restricted font loading use the Barlow wordmark and adjust local text to the reading size of IBM Plex Sans. The models, sample times and numerical parameters are unchanged.

[Laboratory release 1.12.0](https://github.com/ajbermejov/MULE-M/releases/tag/v1.12.0)

Open **index.html** after extracting the entire archive. The module directory, simulation data and exercise controls work locally. The Science site links require a connection. To reproduce the V3 example offline, open `identificabilidad.html` and append `?lang=en&pair=0&margin=50&view=v3` to its address. Alternatively, open [pair Q online](https://ajbermejov.github.io/MULE-M/identificabilidad.html?lang=en&pair=0&margin=50&view=v3). Select 294 ms and compare the two ventricular sections. Omitting the view option retains the original recovery display. The updated views use the same numerical models and historical books.


[Download MULE-M 1.21.6 (ZIP)](https://github.com/ajbermejov/MULE-M/releases/download/v1.21.6/MULE-M-GitHub-Pages.zip) · [ZIP checksum (SHA-256)](https://github.com/ajbermejov/MULE-M/releases/download/v1.21.6/MULE-M-GitHub-Pages.zip.sha256) · [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.21.6)

Open **Module 12 · Track A V3** online for [guided practice and free exploration](https://ajbermejov.github.io/MULE-M/anatomy-speed.html), the [worksheet](https://ajbermejov.github.io/MULE-M/worksheet.html) and the [instructor key](https://ajbermejov.github.io/MULE-M/instructor.html). To work offline, extract the entire ZIP and open `anatomy-speed.html`, `worksheet.html` or `instructor.html`. The science demonstration at [mule-m.org](https://mule-m.org/track-a.html) requires a connection.

[Study 130](https://ajbermejov.github.io/MULE-M/estudio130.html?lang=en) follows 87 early matches between two simulated signals as the recording poles, time markers, grid and cell model change. In the [four experiments](https://ajbermejov.github.io/MULE-M/explorar130.html?lang=en), compare the level at +60 ms and the mean slope from +40 to +80 ms. At one selected position on the 72-column grid the two signals meet all three early tolerances, yet their measured maxima are 80 ms apart. That three-part match fails on the other five grids at the same position. These simulations do not establish clinical criteria.



**[Measuring repolarization](https://ajbermejov.github.io/MULE-M/explorar.html?lang=en)**

* [ST–T prediction](https://ajbermejov.github.io/MULE-M/educacion-st.html?lang=en) and [laboratory](https://ajbermejov.github.io/MULE-M/st.html?lang=en). Move the two time markers independently. The fitted example has a 78 ms separation of sampled peak indices. The early match is lost on the reserved grid.
* [Bipolar area Gₓ](https://ajbermejov.github.io/MULE-M/estudio-gx.html?lang=en) and [fixed-charge experiment](https://ajbermejov.github.io/MULE-M/vasos.html?lang=en). Compare 300 simulated conditions. Electrode distance, integration window, beat and discretization affect the sign. Subepicardial rotation of the composite is an exploratory assumption.

The two modules include archived data, calculation notes and classroom exercises. They do not establish clinical diagnostic criteria. The books and their source files retain their original edition numbers.

**Module 12 · [Path length and speed](https://ajbermejov.github.io/MULE-M/anatomy-speed.html?mode=guided)** · Track A V3. Compare two constant-speed paths with a single travel time. Start from [Optimization](https://ajbermejov.github.io/MULE-M/laboratorio.html?lang=en#optimizacion) to leave your current fit open in its tab. [Free exploration](https://ajbermejov.github.io/MULE-M/anatomy-speed.html?mode=free) accepts custom path lengths, a target time and a tolerance. [The guide](https://ajbermejov.github.io/MULE-M/guia.html?lang=en#path-speed) includes a student worksheet and a separate instructor key. The 25-minute activity works offline. The science website link requires a connection. Travel time in this exercise is distinct from surface QRS duration.

**Research extension [APD islands and layers · KCL r2](https://ajbermejov.github.io/MULE-M/apd-islands.html#anatomy)** · Follow the two 1 mL controls to level 7, compare ventricular boundary contact and test a signed aVF contrast on five reduced KCL anatomies. The P-negative, X-positive result in case 03 did not recur in the four primary transfers. Cases 01 and 02 passed both final stability steps with two positive areas. Results are exploratory and apply to the prescribed sources. [Refinement](https://ajbermejov.github.io/MULE-M/apd-islands.html#refinement) · [Contact](https://ajbermejov.github.io/MULE-M/apd-islands.html#contact) · [Signed area](https://ajbermejov.github.io/MULE-M/apd-islands.html#polarity) · [Robustness](https://ajbermejov.github.io/MULE-M/apd-islands.html#robustness). The viewer uses precomputed samples in 180–560 ms. Original settings, exports and the r1 protocol are preserved. The source meshes are [Qian and Bishop, Whole Torso Computational Models](https://doi.org/10.5281/zenodo.7253863), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). We use reduced meshes, transformed coordinates, projected electrodes and prescribed APD fields. Data and controls work offline in a copy of this tree.

**Research extension [APD islands and layers · KCL 03 r1](https://ajbermejov.github.io/MULE-M/apd-islands.html)** · Dataset kcl03-r1. Compare the simulated T waves of two equal-volume patterns in V3 and aVF. Inspect the 6 mL example, both 1 mL controls and the effect of the measurement window. The spatial test uses the original 180–560 ms window. This exploratory study is separate from I11-A. Use this source tree to run the extension offline. Previously released archives are unchanged.

Extract the complete MULE-M 1.21.6 archive and open `index.html` in a browser. The [online directory](https://ajbermejov.github.io/MULE-M/) follows the latest deployment. Use the [file manifest](SHA256SUMS.txt) to verify the extracted files. Each [earlier release](#published-releases) has its own checksum.

In [Cardiac cell](https://ajbermejov.github.io/MULE-M/laboratorio.html#celula), choose **Isolated action potential** to adjust the Beeler–Reuter or Mitchell–Schaeffer model. Open [Cell profiles and 12-lead ECG](https://ajbermejov.github.io/MULE-M/laboratorio.html#celula-profiles) to compare three ventricular profiles and examine each T wave. The comparison uses its own O’Hara–Rudy protocol. Switching tabs preserves the settings of each experiment. Use the common scale to compare amplitudes across leads. Display the table before printing the T-wave comparison.

In [module 08](https://ajbermejov.github.io/MULE-M/laboratorio.html#torax), choose an electrode and select **Reposition**. You can now preview and confirm a skin node with the keyboard. In [Problem 47](https://ajbermejov.github.io/MULE-M/ord.html?pairPole=minus&pairBeat=44&pairMarker=threshold#pairs), start with beat 44 at −X and the Rest + 50 mV activation marker.

In [Alignment and the J point](https://ajbermejov.github.io/MULE-M/brugada.html#alignment), compare a whole-sample shift with a half-sample shift at ±5 µV. The exercise generates two synthetic recordings at 1,000 Hz and uses no patient files. The [revised textbook, workbook, and appendix](manual/README.en.md) specify the error measures, timing conventions, and data required to repeat each analysis.

[Interactive home](https://ajbermejov.github.io/MULE-M/laboratorio.html#torax) · [Documentation](https://ajbermejov.github.io/MULE-M/#anatomy)

[Brugada pattern](https://ajbermejov.github.io/MULE-M/brugada.html) · [Ventricular tachycardia](https://ajbermejov.github.io/MULE-M/tv.html) · [Alignment and the J point](https://ajbermejov.github.io/MULE-M/brugada.html#alignment) · [Methods and licenses](PILOTOS.md)

<a id="mule-m-1111"></a>
<a id="mule-m-1110"></a>
<a id="mule-m-1100"></a>
<a id="mule-m-192"></a>
<a id="mule-m-191"></a>
<a id="mule-m-190"></a>
<a id="mule-m-182"></a>
<a id="mule-m-181"></a>
<a id="mule-m-180"></a>
<a id="mule-m-160"></a>
<a id="mule-m-152"></a>
<a id="mule-m-151"></a>
<a id="mule-m-150"></a>
<a id="mule-m-142"></a>
<a id="mule-m-141"></a>
<a id="mule-m-140"></a>
<a id="mule-m-135"></a>
<a id="mule-m-134"></a>
<a id="mule-m-133"></a>
<a id="mule-m-132"></a>
<a id="mule-m-131"></a>
<a id="mule-m-130"></a>
<a id="mule-m-123"></a>
<a id="mule-m-122"></a>
<a id="mule-m-121"></a>

**Multiscale Laboratory for Electrocardiology – Modeling**

[Four ventricular gradient experiments](#ventricular-gradient-in-four-steps)

**[Alejandro Jesús Bermejo Valdés](https://ajbermejov.github.io/)**<br>
Independent Researcher

[3D thorax and 12-lead ECG](https://ajbermejov.github.io/MULE-M/laboratorio.html#torax)

[Transient ischemia](https://ajbermejov.github.io/MULE-M/fisiopatologia.html) · [Empty local STAFF III viewer](https://ajbermejov.github.io/MULE-M/staff/index.html)

<a id="gradiente-ventricular-en-cuatro-pasos"></a>
<a id="ventricular-gradient-in-four-steps"></a>

## Four ventricular gradient experiments

[Experiment guide](https://ajbermejov.github.io/MULE-M/guia.html#svg-en) &nbsp; [Steps 1–3 protocol](svg-protocol.md)

1. [Uniform action potential areas](https://ajbermejov.github.io/MULE-M/svg.html?mode=prescribed&geo=ball&case=flat). Change activation and check why the bipolar signal integrates to zero.
2. [Comparison of spheres A and B](https://ajbermejov.github.io/MULE-M/svg.html?mode=coupled&geo=ball&case=hidden&compare=simple). Reverse the pacing site in coupled Mitchell–Schaeffer tissue.
3. [Plateau changes at fixed APD90](https://ajbermejov.github.io/MULE-M/svg-replay.html?lambda=1&act=fwd&H=0&control=plateau). Check the sign of Gx with activation, peak and APD90 fixed.
4. [44 beats of the O’Hara–Rudy model](https://ajbermejov.github.io/MULE-M/ord.html). Compare [beat 44 of the baseline run paced from −X](https://ajbermejov.github.io/MULE-M/ord.html?pole=minus&case=B&beat=44) with the first beat. Four precomputed runs show adaptation without confirming ionic periodicity.

**Transient ischemia in 1.8.2**  “Method” displays the equations and measurement windows. Back and Forward preserve the trace settings. In the [teaching lab](https://ajbermejov.github.io/MULE-M/fisiopatologia.html) you can reverse the vector and compare ST changes in twelve synthetic leads offline. The [local STAFF III viewer](https://ajbermejov.github.io/MULE-M/staff/index.html) opens without data and accepts only the verified private pilot file. The public ZIP excludes STAFF III recordings and the importer. [Selection and measurement](staff/METODO.md). [Twelve-lead example in MULE-M 1.8.2](mule/portada.png).

**O’Hara–Rudy beat comparison**  Reloading the page while dragging the slider restores the last beat displayed, even on a slow connection.

The navigation menu and the guide link directly to the [comparison of 88 pairs](https://ajbermejov.github.io/MULE-M/ord.html#pairs). The panel flags invalid link parameters. The total change in Gₓ and its three components are rounded separately. For the first beat paced from −X, the I − B difference in the mean APD90 contrast reverses sign as the mesh spacing decreases from 1/12 to 1/16 mm.

To restore the last beat, pacing site and activation marker, open the comparison from the navigation menu or guide in the same browser. A link to a specific case takes precedence and leaves your preference intact until you adjust a comparison control. “Reset” clears the selection and restores −X, beat 44 and Rest + 50 mV. This feature requires local storage. Clearing browser data or moving the folder may erase your selection.

Each pair compares intervention I with baseline B for the same pacing site and beat. The 88 comparisons come from four runs and are not independent. See the [O’Hara–Rudy methods](ord-methods.md) for guidance on interpreting the activation, recovery and area maps.

**[Separate GKr experiment](https://ajbermejov.github.io/MULE-M/ord.html#gkr)**  Compare the precomputed first beat from each pacing site in the same tissue. Gx points toward −X in both cases. This result is limited to one axis and one beat.

[Beats](ord-beats.csv) · [Pairs](ord-pairs.csv) · [Checks](ord-checks.csv) · [First beat](ord-gkr.csv) · [Citation](CITATION.cff)

[Reproducibility supplement (1.3.1, 740 MB)](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.1/MULE-M-1.3.1-Reproducibilidad.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.1/MULE-M-1.3.1-Reproducibilidad.zip.sha256)

Version 1.8.2 retains the data and methods from 1.3.1. The viewer works without the supplement.

## Application and downloads

[Usage and permissions](#english)

[Bounds and sensitivity](https://ajbermejov.github.io/MULE-M/investigacion.html) · [Methods](SENSIBILIDAD.md)

[Cells and ECG](I11.md#en) · [Identifiability](I11.md)

**[Tutorial](manual/README.en.md)**

[Open MULE-M](https://ajbermejov.github.io/MULE-M/) · [Three profiles and 12 leads](https://ajbermejov.github.io/MULE-M/identificabilidad.html?mode=cell) · [A/B comparator](https://ajbermejov.github.io/MULE-M/identificabilidad.html)

Extract the ZIP and open `index.html`.

Check the extracted folder against [SHA256SUMS.txt](SHA256SUMS.txt) at its root. The convergence, spatial resolution and uniform fitting inventories describe the full research archive. This package contains only the results selected for the application.

### Published releases

Use the [software citation](https://mule-m.org/publications.html#citation-software) for the release you ran. The [MULE-M 1.9.2 software deposit](https://doi.org/10.5281/zenodo.25729477) identifies that specific archive.

**[MULE-M 1.21.5 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.21.5/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.21.5/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.21.5)

**[MULE-M 1.21.4 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.21.4/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.21.4/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.21.4)

**[MULE-M 1.21.3 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.21.3/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.21.3/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.21.3)

**[MULE-M 1.21.2 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.21.2/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.21.2/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.21.2)

**[MULE-M 1.21.1 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.21.1/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.21.1/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.21.1)

**[MULE-M 1.21.0 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.21.0/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.21.0/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.21.0)
**[MULE-M 1.20.0 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.20.0/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.20.0/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.20.0)

**[MULE-M 1.19.0 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.19.0/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.19.0/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.19.0)

**[MULE-M 1.18.1 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.18.1/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.18.1/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.18.1)

**[MULE-M 1.18.0 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.18.0/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.18.0/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.18.0)

**[MULE-M 1.17.1 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.17.1/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.17.1/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.17.1)

**[MULE-M 1.17.0 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.17.0/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.17.0/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.17.0)

**[MULE-M 1.16.0 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.16.0/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.16.0/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.16.0)

**[MULE-M 1.15.0 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.15.0/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.15.0/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.15.0)

**[MULE-M 1.14.1 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.14.1/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.14.1/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.14.1)

**[MULE-M 1.14.0 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.14.0/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.14.0/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.14.0)

**[MULE-M 1.12.2 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.12.2/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.12.2/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.12.2)

**[MULE-M 1.9.1 archive](https://github.com/ajbermejov/MULE-M/releases/download/v1.9.1/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.9.1/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.9.1)

**[MULE-M 1.9.0 for offline use](https://github.com/ajbermejov/MULE-M/releases/download/v1.9.0/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.9.0/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.9.0)

**[MULE-M 1.8.2 for offline use](https://github.com/ajbermejov/MULE-M/releases/download/v1.8.2/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.8.2/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.8.2)

**[MULE-M 1.8.1 for offline use](https://github.com/ajbermejov/MULE-M/releases/download/v1.8.1/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.8.1/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.8.1)

**[MULE-M 1.8.0 for offline use](https://github.com/ajbermejov/MULE-M/releases/download/v1.8.0/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.8.0/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Release notes](https://github.com/ajbermejov/MULE-M/releases/tag/v1.8.0)

**[Original bilingual MULE-M 1.7.0 ZIP with books and workbooks](https://github.com/ajbermejov/MULE-M/releases/download/v1.7.0/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.7.0/MULE-M-GitHub-Pages.zip.sha256) &nbsp;[Guide](GUIA.md#inicio) &nbsp;[Repeat analysis](GUIA.md#pesos)

Use the checksum next to each download to verify that release. The automatically generated source archives have different checksums.

[Release 1.6.0](https://github.com/ajbermejov/MULE-M/releases/tag/v1.6.0) &nbsp; [ZIP 1.6.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.6.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.6.0/MULE-M-GitHub-Pages.zip.sha256)

[Release 1.5.2](https://github.com/ajbermejov/MULE-M/releases/tag/v1.5.2) &nbsp; [ZIP 1.5.2](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.2/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.2/MULE-M-GitHub-Pages.zip.sha256)

[Release 1.5.1](https://github.com/ajbermejov/MULE-M/releases/tag/v1.5.1) &nbsp; [ZIP 1.5.1](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.1/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.1/MULE-M-GitHub-Pages.zip.sha256)

[Release 1.5.0](https://github.com/ajbermejov/MULE-M/releases/tag/v1.5.0) &nbsp; [ZIP 1.5.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.0/MULE-M-GitHub-Pages.zip.sha256)

[Release 1.4.2](https://github.com/ajbermejov/MULE-M/releases/tag/v1.4.2) &nbsp; [ZIP 1.4.2](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.2/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.2/MULE-M-GitHub-Pages.zip.sha256)

[Release 1.4.1](https://github.com/ajbermejov/MULE-M/releases/tag/v1.4.1) &nbsp; [ZIP 1.4.1](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.1/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.1/MULE-M-GitHub-Pages.zip.sha256)

[Release 1.4.0](https://github.com/ajbermejov/MULE-M/releases/tag/v1.4.0) &nbsp; [ZIP 1.4.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.0/MULE-M-GitHub-Pages.zip.sha256)

[Release 1.3.5](https://github.com/ajbermejov/MULE-M/releases/tag/v1.3.5) &nbsp; [ZIP 1.3.5](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.5/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.5/MULE-M-GitHub-Pages.zip.sha256)

[Release 1.3.4](https://github.com/ajbermejov/MULE-M/releases/tag/v1.3.4) &nbsp; [ZIP 1.3.4](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.4/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.4/MULE-M-GitHub-Pages.zip.sha256)

[Release 1.3.3](https://github.com/ajbermejov/MULE-M/releases/tag/v1.3.3) &nbsp; [ZIP 1.3.3](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.3/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.3/MULE-M-GitHub-Pages.zip.sha256)

[Release 1.3.2](https://github.com/ajbermejov/MULE-M/releases/tag/v1.3.2) &nbsp; [ZIP 1.3.2](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.2/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.2/MULE-M-GitHub-Pages.zip.sha256)

[Release 1.3.1](https://github.com/ajbermejov/MULE-M/releases/tag/v1.3.1) &nbsp; [ZIP 1.3.1](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.1/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.1/MULE-M-GitHub-Pages.zip.sha256)

[Release 1.3.0](https://github.com/ajbermejov/MULE-M/releases/tag/v1.3.0) &nbsp; [ZIP 1.3.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.0/MULE-M-GitHub-Pages.zip.sha256)

[Release 1.2.3](https://github.com/ajbermejov/MULE-M/releases/tag/v1.2.3) &nbsp; [ZIP 1.2.3](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.3/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.3/MULE-M-GitHub-Pages.zip.sha256)

[Release 1.2.2](https://github.com/ajbermejov/MULE-M/releases/tag/v1.2.2) &nbsp; [ZIP 1.2.2](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.2/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.2/MULE-M-GitHub-Pages.zip.sha256)

[Release 1.2.1](https://github.com/ajbermejov/MULE-M/releases/tag/v1.2.1) &nbsp; [ZIP 1.2.1](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.1/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.1/MULE-M-GitHub-Pages.zip.sha256)

[Cited release 1.2.0](https://github.com/ajbermejov/MULE-M/releases/tag/v1.2.0) &nbsp; [Original ZIP](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.0/MULE-M-GitHub-Pages.zip.sha256) &nbsp; [Commit 900443e](https://github.com/ajbermejov/MULE-M/commit/900443ea506165d9c71a80dd203ce00f6eb849cb)

Use the original 1.2.0 ZIP to reproduce the cited study. It contains the earlier tutorial. In the 1.9.2 edition, Chapter 20 covers the laboratory exercises on ventricular recovery. Problems 31–42 give worked examples. The 1.9.0 archive contains the 1.8.2 books. Check each exported file with the tools bundled with the application version that produced it.

![Module 09 at 319 ms. Action potentials, ventricular depolarization and a 12-lead ECG.](mule/ecg-multiescala.png)

**[Module 09](GUIA.md#09)**  The figure shows action potentials, ventricular depolarization and the 12-lead ECG during the same simulated beat. At 319 ms, during ventricular depolarization, lead II reads −0.384 mV. Before comparing amplitudes, check how many millivolts each vertical division represents in each panel.

**Recovery bounds in I11-A.** At 50 µV per lead, maximum integral RMS in the finite set lies between 8.93756 and 9.42284 ms under the assumptions of the 1.1.1 archive. The [method](SENSIBILIDAD.md#en) explains how to check this with the [matrices and coefficients](cotas.json).

**Lead weighting.** With both predictions fixed on the same five ECGs, the pooled RMSE difference (KCL 01 minus Gerach) changes from −2.382 µV with eight leads to +1.864 µV with twelve. Vary the shared weight of III, aVR, aVL and aVF. The other eight leads keep unit weight.

[Errors](results/seleccion/errores.csv) · [Thresholds](results/seleccion/robustness.csv) · [Pairs](results/seleccion/pairs.csv) · [Median beat](results/seleccion/medians.csv)

[Guide and privacy](GUIA.md) · [Research questions](CIENCIA.md#english) · [L2 on PTB-XL](GUIA.md#12)

| Experiment | Methods | Data |
|---|---|---|
| 08 Torso | [KCL 01](KCL.md) · [Verification](TORSO.md) | [KCL](results/torso/cohort.csv) · [PhysioNet](results/torso/spatial.csv) |
| 10 Bidomain | [Refinement](CONVERGENCIA.md#english) | [ECG](https://ajbermejov.github.io/MULE-M/results/convergencia/ondas/index.html) · [Differences](results/convergencia/convergencia.csv) |
| 10 Subdivision | [Nested meshes](ESPACIAL.md#english) | [ECG](https://ajbermejov.github.io/MULE-M/results/espacial/ondas/index.html) · [Differences](results/espacial/convergencia.csv) · [Transfer](results/espacial/transferencia.csv) |
| 12 L2 on PTB-XL | [Influence analysis](GUIA.md#12) | [RMSE](results/seleccion/errores.csv) · [Parameters](results/seleccion/fijos.csv) · [Initial steps](results/seleccion/tramos.csv) |
| 10–11 Δt = 1/64 ms | [Coupled beats](LATIDOS.md#english) | [ECG](results/latidos/inicio.csv) · [Status](results/latidos/tramos.csv) |
| 10–12 U1, U2, U3 | [Field and propagation](UNIFORME.md#english) | [ECG](https://ajbermejov.github.io/MULE-M/results/uniforme/ondas/index.html) · [Field](results/uniforme/campo.csv) · [PTB-XL](results/uniforme/validacion_campo.csv) |
| 11–20 L2 | [Second bisection](UNIFORME.md) | [Results](results/uniforme/comparacion.csv) · [Sensitivity](results/uniforme/sensibilidad.csv) |
| 11–20 Anatomies | [Comparison](COMPARACION.md) · [MRI–CT](CRUCE.md) | [RMSE](results/espacial/comparacion.csv) · [Interaction](results/espacial/contrastes.csv) |

[Permissions](LICENSE) · [Rights](DERECHOS.md) · [Data](mule/LICENCIAS.txt) · [BibTeX](mule/datos.bib) · [Notices](mule/AVISOS.md)

## Books and worked problems

[Book abstract and full text](https://ajbermejov.github.io/MULE-M/manual/en/textbook.html) · [BibTeX](citations/Computational-Electrocardiography-1.9.2.bib) · [RIS](citations/Computational-Electrocardiography-1.9.2.ris)

[Book edition 1.9.2](https://doi.org/10.5281/zenodo.25729586) includes 26 chapters and 60 worked problems. [Exercise guide](https://ajbermejov.github.io/MULE-M/guia.html#reading-en)

**Computational Electrocardiography**

*Biophysical Foundations and Numerical Methods*

Alejandro Jesús Bermejo Valdés

Chapter 3 explains why [adding four leads can reverse the ranking of two models](https://ajbermejov.github.io/research.html#models) while their predictions stay fixed. Section 13.5 shows how to reproduce the reversal in MULE-M. Part IV examines the T wave and ventricular recovery. Sections 18.6–18.8 and 20.6 derive and verify the bounds for the finite I11-A set using the archived matrices.

| Material | Contents |
|---|---|
| Book | [Manual (174 pages)](manual/en/manual.pdf) |
| Workbook | [60 worked problems (72 pages)](manual/en/problemas.pdf) |
| Appendix | [Supplementary analyses (pp. 1–2)](manual/anexo/anexo.pdf#page=1) · [Checks (pp. 3–4)](manual/anexo/anexo.pdf#page=3) |
| Guide and sources | [Reading guide, LaTeX and checks](manual/README.en.md) |

Part V covers four ventricular gradient experiments and two chapters on the ST segment. [Problems 43–54](manual/en/problemas.pdf#page=53) use archived tables, synthetic examples and public counts. [Sections E and F of the appendix](manual/anexo/anexo.pdf#page=3) explain how to check the ORd tables and reconstruct STAFF III denominators from public counts.

Part VI covers [the J point in the Brugada pattern](manual/en/manual.pdf#page=166) and [measurements in ventricular tachycardia](manual/en/manual.pdf#page=168). The teaching diagrams provide the examples for [Problems 55–60](manual/en/problemas.pdf#page=66) and the [appendix checks](manual/anexo/anexo.pdf#page=4). The workbook includes aggregate counts from the cited sources.

## Scientific basis

![Ventricular depolarization and body surface potential use different color scales. Lead II is shown at 202 ms and the cellular action potential at 120 ms.](mule/problema-directo.png)

**The forward problem of electrocardiography.** Given the electrical activity of the myocardium, the model predicts the potentials at the body surface electrodes. In [module 08](GUIA.md#08), the torso model calculates the potentials at the skin. The color scale runs from −85 to +25 mV for the myocardium and from −2.30 to +2.30 mV for the skin. At 202 ms, the potential difference between LL and RA gives lead II (LL − RA = −0.440 mV). The cell trace from module 01 is a separate example with its cursor at 120 ms.

[KCL 01](KCL.md)  Shuang Qian & Martin J. Bishop<br>BodyParts3D © The Database Center for Life Science  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) &nbsp; [Sources and adaptations](mule/LICENCIAS.txt)

<a id="español"></a>
<a id="english"></a>

## Using the laboratory

[Guides to all twenty modules](https://ajbermejov.github.io/MULE-M/modules/) · [Lead II at 202 ms](https://ajbermejov.github.io/MULE-M/modules/08/) · [Model ranking](https://ajbermejov.github.io/MULE-M/modules/12/)

To read the guides offline, open `modules/index.html` in the extracted laboratory folder. Each guide links to the corresponding experiment.

MULE-M comprises twenty computational electrocardiology modules. Module 08 opens with the KCL 01 thorax and the simulated ECG at 202 ms. Drag the thorax to rotate it or drag any trace to change the time. “Surface potential map (05)” shows how nine measurement electrodes yield twelve ECG leads. The right leg electrode does not enter the lead equations. Each module includes a guide, equations and simulation controls.

Open the [laboratory directory online](https://ajbermejov.github.io/MULE-M/) or extract the complete ZIP and open `index.html` in a modern browser.

**ECG grid.** In the idealized torso view (05), each grid square in the main trace spans 40 ms and 0.5 mV. In the laboratory, the label next to the trace updates with the time window and gain. The size of each grid square on screen varies with the display and zoom level.

[Module 08](TORSO.md#english) includes fields computed on the original mesh and four PhysioNet recordings. In module 10, with the source held fixed, the ECG changed by 4.67% for KCL 01 and 1.98% for Gerach from U2 to U3. Neither model met the criterion of two successive changes below 2%. See the [refinement method](UNIFORME.md#english) and [changes by mesh](results/uniforme/campo.csv).

**3D thorax.** Modules 08–10 use [KCL 01](KCL.md). The table below the viewer compares all five source meshes. Atlas adds bones and great vessels as visual landmarks. Selecting Skin and switching off contours shows the potential colors without lighting effects for comparison with the mV scale.

Modules 11–20 default to KCL 01. The historical anatomy and both sets of reference results are available in each module. Select the solver and synthetic scans separately in 14–20. The [crossed comparison](CRUCE.md) documents all four combinations and limitations.

**Access to the simulation engine.** Under [RMSE sensitivity](https://ajbermejov.github.io/MULE-M/#weights), you can vary the shared weight of four leads and recalculate the comparison using the [per-lead errors](results/seleccion/errores.csv). This distribution excludes the MULE-M simulation engine source code and the original search archive. The engine source code is available from the corresponding author of the paper upon reasonable request, subject to applicable third-party licensing restrictions.

**Use and permissions.** The [terms of use](LICENSE) reserve rights in the original code and allow browser use, local execution of the Python checkers in `manual/anexo` and `manual/checks` and local compilation of the LaTeX sources for noncommercial study, teaching and research. The heart by Gerach et al. and meshes incorporating it are distributed for noncommercial use under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). KCL, BodyParts3D and PTB-XL retain their [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) licenses. The complete package is intended for noncommercial education and research. [Data credits](mule/LICENCIAS.txt) list sources and adaptations.

**Data and results.** Files are processed locally in the browser. Exports can contain sensitive data. Keep individual clinical files out of the repository and issue reports. Lung surfaces are approximate. PTB-XL evaluations reuse public ECGs. Simulated scenarios provide no independent clinical cohorts. No clinical validation for patient care has been established.

### How to collaborate

The [discussion directory](https://mule-m.org/discussions/) lists all six topics. Each link opens the corresponding category on GitHub.

Suggest improvements to the application or guide in [Ideas](https://mule-m.org/discussions/ideas/). For a joint study, post the research question, MULE-M module, and proposed outcome measure in [Collaborations](https://mule-m.org/discussions/collaborations/).

Post only a description in the forum. Please do not share clinical or personal data, code or patches.

If you would like to contribute code, please wait for my written approval before you start. We’ll agree privately on the scope of the work, permissions and how to credit your contribution.

<a id="versión--version"></a>

## History and licenses

[Licenses and historical clarification](DERECHOS.md#english)

## Files

HTML links open online. To use the same files offline, open them from the extracted ZIP.

- [Guide and reading list](https://ajbermejov.github.io/MULE-M/guia.html#reading-en)
- [`investigacion.html`](https://ajbermejov.github.io/MULE-M/investigacion.html) · Bounds and sensitivity
- [`identificabilidad.html`](https://ajbermejov.github.io/MULE-M/identificabilidad.html) — Identifiability and the standalone comparison of cell profiles
- [`index.html`](https://ajbermejov.github.io/MULE-M/) · Interactive home and documentation
- [`laboratorio.html`](https://ajbermejov.github.io/MULE-M/laboratorio.html) · Twenty modules (34.8 MiB in the original release)
- [ECGDirectProblem.bib](ECGDirectProblem.bib) · Bibliography
- [SHA256SUMS.txt](SHA256SUMS.txt) · Distribution checksums
- [mule/datos.sha256](mule/datos.sha256) · Checksums of the data files in the source project

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) logs visitor IP addresses for security.

[Data sources and privacy](DATOS.md). The laboratory includes ten PTB-XL recordings and four averaged Glasgow beats. Keep individual recordings, clinical images and exports out of issue reports.
