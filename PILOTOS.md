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
<a id="mule-m-190"></a>
<a id="mule-m-182"></a>
<a id="mule-m-181"></a>
<a id="mule-m-180"></a>

## Ventricular pathophysiology

**Open online** · [Brugada diagram at 100 Hz](https://ajbermejov.github.io/MULE-M/brugada.html?lang=en) · [QRS alignment and J-point timing at 1,000 Hz](https://ajbermejov.github.io/MULE-M/brugada.html?lang=en#alignment) · [Ventricular tachycardia](https://ajbermejov.github.io/MULE-M/tv.html?lang=en)

For offline use, extract the complete ZIP and follow the section links below.

The two teaching diagrams connect points placed by hand. Neither diagram uses clinical waveforms or ionic simulations. The measurements illustrate how to use the cursors. The tools do not classify patients or validate disease mechanisms.

The first slider moves the window along the recording. The second positions the marker within that window. Use − and + to step by one sample. Markers retain their positions in the recording when the window moves. If the active marker lies outside the window, select “Return to marker” to bring it back into view. Closing the recordings restores the teaching diagram.

### [Brugada pattern](https://ajbermejov.github.io/MULE-M/brugada.html)

In the diagram, V2 equals 1.26 × V1. The traces have the same morphology. Choose V1 or V2 and compare the two traces. Place the reference on an isoelectric segment. Mark J and a point on the T wave of the same beat. A single reference sample is sensitive to noise and drift. Shift J by one sample in each direction. To calculate the ST slope, subtract the voltage at J from the voltage at J + 80 ms and divide by 80 ms. The T marker need not coincide with the peak. A dash denotes an unavailable measurement.

To inspect real signals, download and extract [Brugada-HUCA 2.0.0](https://physionet.org/content/brugada-huca/2.0.0/). Select the folder containing `SHA256SUMS.txt`, `metadata.csv` and `files`. A subset requires the first two files and complete `.hea` and `.dat` pairs. The reader preserves all 12 leads, the full 12 seconds, and the original sampling rate of 100 Hz. Connecting samples on screen does not improve the 10 ms resolution.

In HUCA, switching leads preserves marker times. If J is hard to locate in V1 or V2, identify QRS termination in a limb lead such as II or, if needed, in V6. Return to V1 or V2 and check the isoelectric reference in the same lead and beat as the measurement. See [Figure 4 of the EHRA consensus statement](https://doi.org/10.1093/europace/euaf067). The source uses “prominent” as a qualitative label. The table does not report drug provocation for each recording.

Of 363 records, `basal_pattern` identifies 7 prominent type I tracings (2), 27 abnormal tracings without a subtype (1) and 329 without a pathological baseline pattern (0). The last group includes 128 with and 201 without a recorded diagnosis according to `brugada`. The list numbers indicate order within the local selection. Electrode height, mechanism and risk are not inferred.

#### [Alignment and the J point](https://ajbermejov.github.io/MULE-M/brugada.html#alignment)

This separate exercise uses two synthetic recordings at 1,000 Hz. A negative shift means B occurs earlier. The eight ECG leads are sums of Gaussian curves. A ninth synthetic signal, Y, is reserved for measurement. The simulation supplies both QRS onsets. It has no connection to the 100 Hz diagram, the HUCA reader, or local files.

Select **Reset exercise** to start with a shift of −17 ms and an imposed change of 0 µV. Compare the traces with and without alignment. Choose **B only +5 ms** to set A to 0 ms and B to +5 ms. Then choose **Both +5 ms**. Only A moves in the second step. Both shortcuts turn alignment on. The measured difference changes from 0.00 to +46.24 µV and back to 0.00 µV, within 0.01 µV. Moving one window changes the segment of Y that contributes to the mean. Moving both windows together cancels this effect for identical aligned signals. Select **Zero imposed ΔY and J shifts** to clear the imposed change and both marker offsets and turn on alignment. The time shift and lead settings stay unchanged.

The estimator searches ±12 ms around the onset difference. It compares the first 36 ms of each QRS in both directions using normalized correlations of the smoothed voltage and its centered difference. A quadratic fit refines each interior peak. The median shift across informative leads is applied to B. The endpoints start 82 ms after the onset of A on the aligned time axis. Each marker can move independently by ±5 ms. The two bars show the 30 ms windows. Trapezoidal means use 2 ms steps and linear interpolation. ΔY is the mean in B minus the mean in A. The displayed error is measured minus imposed ΔY.

At the ±5 µV boundary, compare the four examples with alignment on, all eight leads available and both J shifts at 0 ms. At 1,000 Hz, the samples are 1 ms apart. With a shift of −17 ms, imposed changes of +5 and −5 µV give +5.00 and −5.00 µV. Both endpoints are included in the band.

At −16.5 ms, the aligned times fall between samples. Linear interpolation joins adjacent samples with a straight line. On this curved waveform, interpolation adds about 0.067 µV to the difference of the means. Estimating the shift adds about 0.002 µV more. The measured values are +5.07 µV (Positive) and −4.93 µV (In band). The classification depends on where the measured ΔY falls relative to the ±5 µV band. The size and direction of the error depend on the waveform and the measurement window.

A lead needs at least 50 µV peak to peak in both initial segments. At least five leads must vote within 2 ms of the median with correlation score ≥0.80. Other checks include a median score ≥0.85, median absolute deviation ≤1.5 ms, directional disagreement ≤2 ms, onset correction ≤6 ms, and change ≤1.5 ms after omitting any one lead. Shifts at or beyond ±32 ms are rejected. The classification applies only to the current settings. Values from −5 through +5 µV fall in an illustrative band. These engineering limits have no diagnostic meaning.

### [Ventricular tachycardia](https://ajbermejov.github.io/MULE-M/tv.html)

In the diagram, the voltage in lead II is −0.68 times the voltage in V1. A–B is the time between two manual markers. It represents QRS duration only if the markers delimit one complex in a surface lead. The electrophysiology recording does not establish a mechanism or prove that each episode was induced.

Select `x108.hea`, `x108.dat` and `x108.atr` together from the public PhysioNet file list for [Leipzig 1.0.0](https://physionet.org/content/leipzig-heart-center-ecg/1.0.0/). All eight episodes belong to one recording. The 12 surface leads and intracardiac ABL12 and RVA12 channels retain their original names and sampling rate of 977 Hz. The second trace provides a time reference. Vertical scales are independent and labeled in mV.

Shading extends from the `(VT` rhythm marker up to but excluding the next rhythm change. Green ticks denote X beats labeled VT. Episode duration and mean cycle length use different endpoints. Mean cycle length is the interval from the first to the last marked beat divided by the number of intervals. Rate equals 60,000 divided by mean cycle length in milliseconds. Use onset and end markers on one surface lead to measure a single QRS. An ECG alone cannot establish the substrate of the tachycardia.

## Data and licenses

The application checks SHA-256 before displaying the records. It does not transmit the signals or store copies. Close records before screen sharing. The ZIP excludes HUCA and Leipzig signals, clinical metadata and annotations. Review files offline with a verified copy. The entire HUCA metadata file is read even for a subset. Avoid linking records to personal information. See [Data and privacy](DATOS.md) for other data included in the application. MULE-M terms apply only to original material. Each source retains its own terms.

* Costa Cortez N, Garcia Iglesias D. [Brugada-HUCA 2.0.0](https://doi.org/10.13026/9gvk-m592). PhysioNet, 2026. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Attribute the source, identify changes and share adaptations under the same or a compatible license.
* Klehs S, Franke D, Alhamad B, Gebauer R, Teich L, Teich T, Paech C. [Leipzig Heart Center ECG-Database 1.0.0](https://doi.org/10.13026/7a4j-vn37). PhysioNet, 2025. [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/). The database license requires attribution and does not settle individual content rights.
* Klehs S, Franke D, Alhamad B, Gebauer R, Teich L, Dähnert I, Teich T, Paech C. [Leipzig heart center ECG-database: arrhythmias in children and patients with congenital heart disease](https://doi.org/10.1088/1361-6579/ae9033). Physiological Measurement 47(8), 2026.
* Pollard TJ et al. [PhysioNet as a global platform for biomedical research](https://doi.org/10.1038/s44360-026-00096-z). Nature Health, 2026.
