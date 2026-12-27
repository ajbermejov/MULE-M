# MULE-M 1.8.2

<a id="mule-m-181"></a>
<a id="mule-m-180"></a>

## Ventricular pathophysiology

The two teaching diagrams connect points placed by hand. Neither diagram uses clinical waveforms or ionic simulations. The measurements illustrate how to use the cursors. The tools do not classify patients or validate disease mechanisms.

The first slider moves the window along the recording. The second positions the marker within that window. Use − and + to step by one sample. Markers retain their positions in the recording when the window moves. If the active marker lies outside the window, select “Return to marker” to bring it back into view. Closing the recordings restores the teaching diagram.

### [Brugada pattern](brugada.html)

In the diagram, V2 equals 1.26 × V1. The traces have the same morphology. Choose V1 or V2 and compare the two traces. Place the reference on an isoelectric segment. Mark J and a point on the T wave of the same beat. A single reference sample is sensitive to noise and drift. Shift J by one sample in each direction. To calculate the ST slope, subtract the voltage at J from the voltage at J + 80 ms and divide by 80 ms. The T marker need not coincide with the peak. A dash denotes an unavailable measurement.

To inspect real signals, download and extract [Brugada-HUCA 2.0.0](https://physionet.org/content/brugada-huca/2.0.0/). Select the folder containing `SHA256SUMS.txt`, `metadata.csv` and `files`. A subset requires the first two files and complete `.hea` and `.dat` pairs. The reader preserves all 12 leads, the full 12 seconds, and the original sampling rate of 100 Hz. Connecting samples on screen does not improve the 10 ms resolution.

In HUCA, switching leads preserves marker times. If J is hard to locate in V1 or V2, identify QRS termination in a limb lead such as II or, if needed, in V6. Return to V1 or V2 and check the isoelectric reference in the same lead and beat as the measurement. See [Figure 4 of the EHRA consensus statement](https://doi.org/10.1093/europace/euaf067). The source uses “prominent” as a qualitative label. The table does not report drug provocation for each recording.

Of 363 records, `basal_pattern` identifies 7 prominent type I tracings (2), 27 abnormal tracings without a subtype (1) and 329 without a pathological baseline pattern (0). The last group includes 128 with and 201 without a recorded diagnosis according to `brugada`. The list numbers indicate order within the local selection. Electrode height, mechanism and risk are not inferred.

### [Ventricular tachycardia](tv.html)

In the diagram II equals −0.68 × V1. A–B is the time between two manual markers. It represents QRS duration only if the markers delimit one complex in a surface lead. The electrophysiology recording does not establish a mechanism or prove that each episode was induced.

Select `x108.hea`, `x108.dat` and `x108.atr` together from the public PhysioNet file list for [Leipzig 1.0.0](https://physionet.org/content/leipzig-heart-center-ecg/1.0.0/). All eight episodes belong to one recording. The 12 surface leads and intracardiac ABL12 and RVA12 channels retain their original names and sampling rate of 977 Hz. The second trace provides a time reference. Vertical scales are independent and labeled in mV.

Shading extends from the `(VT` rhythm marker up to but excluding the next rhythm change. Green ticks denote X beats labeled VT. Episode duration and mean cycle length use different endpoints. Mean cycle length is the interval from the first to the last marked beat divided by the number of intervals. Rate equals 60,000 divided by mean cycle length in milliseconds. Use onset and end markers on one surface lead to measure a single QRS. An ECG alone cannot establish the substrate of the tachycardia.

## Data and licenses

The application checks SHA-256 before displaying the records. It does not transmit the signals or store copies. Close records before screen sharing. The ZIP excludes HUCA and Leipzig signals, clinical metadata and annotations. Review files offline with a verified copy. The entire HUCA metadata file is read even for a subset. Avoid linking records to personal information. See [Data and privacy](DATOS.md#data-and-privacy-in-mule-m-170) for other data included in the application. MULE-M terms apply only to original material. Each source retains its own terms.

* Costa Cortez N, Garcia Iglesias D. [Brugada-HUCA 2.0.0](https://doi.org/10.13026/9gvk-m592). PhysioNet, 2026. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Attribute the source, identify changes and share adaptations under the same or a compatible license.
* Klehs S, Franke D, Alhamad B, Gebauer R, Teich L, Teich T, Paech C. [Leipzig Heart Center ECG-Database 1.0.0](https://doi.org/10.13026/7a4j-vn37). PhysioNet, 2025. [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/). The database license requires attribution and does not settle individual content rights.
* Klehs S, Franke D, Alhamad B, Gebauer R, Teich L, Dähnert I, Teich T, Paech C. [Leipzig heart center ECG-database: arrhythmias in children and patients with congenital heart disease](https://doi.org/10.1088/1361-6579/ae9033). Physiological Measurement 47(8), 2026.
* Pollard TJ et al. [PhysioNet as a global platform for biomedical research](https://doi.org/10.1038/s44360-026-00096-z). Nature Health, 2026.
