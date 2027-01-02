# MULE-M 1.21.6 | STAFF III

<a id="mule-m-1215--staff-iii"></a>
<a id="mule-m-1214--staff-iii"></a>
<a id="mule-m-1213--staff-iii"></a>
<a id="mule-m-1212--staff-iii"></a>
<a id="mule-m-1211--staff-iii"></a>
<a id="mule-m-1210--staff-iii"></a>
<a id="mule-m-1200--staff-iii"></a>
<a id="mule-m-1190--staff-iii"></a>
<a id="mule-m-1181--staff-iii"></a>
<a id="mule-m-1180--staff-iii"></a>
<a id="mule-m-1171--staff-iii"></a>
<a id="mule-m-1170--staff-iii"></a>
<a id="mule-m-1160--staff-iii"></a>
<a id="mule-m-1150--staff-iii"></a>
<a id="mule-m-1141--staff-iii"></a>
<a id="mule-m-1140--staff-iii"></a>
<a id="mule-m-1130--staff-iii"></a>
<a id="mule-m-190--staff-iii"></a>
<a id="mule-m-182--staff-iii"></a>
<a id="mule-m-181--staff-iii"></a>
<a id="mule-m-180--staff-iii"></a>
<a id="mule-m-152--staff-iii"></a>
<a id="mule-m-151--staff-iii"></a>
<a id="mule-m-150--staff-iii"></a>
<a id="mule-m-142--staff-iii"></a>
<a id="mule-m-141--staff-iii"></a>
<a id="mule-m-140--staff-iii"></a>

<a id="español"></a>
<a id="english"></a>

## STAFF III pilot methods

### What can be checked

The teaching lab uses synthetic beats. The local viewer measures ST changes in real coronary angioplasty recordings. The public ZIP includes the code for both views and this aggregate description. Reproducing the pilot requires the source recordings and the private importer with the retained reading decisions. The viewer accepts only the exact pilot file. Its fingerprint verifies file identity. Neither the case selection nor the measurements underwent independent clinical review.

### Participant selection

The [STAFF III Database 1.0.0](https://physionet.org/content/staffiii/1.0.0/) contains 152 inflations in 104 participants. The table shows cumulative filters applied to the annotation sheet. A participant may have more than one file.

| Criterion | Inflations | Participants |
|---|---:|---:|
| Original sheet | 152 | 104 |
| After excluding files with inferred inflations or an assumed end | 138 | 100 |
| After excluding possible lead or polarity reversals | 132 | 95 |
| One inflation per file | 126 | 92 |
| At least 30 s before, 60 s during and 60 s after inflation | 51 | 48 |
| No injection mark from 30 s before inflation to 60 s after deflation | 22 | 21 |
| Recording durations in the header and annotation sheet differ by at most 2 s | 16 | 16 |

The importer searches only groups of columns with an injection field. It checks the 22 candidates and 16 final recordings. A missing mark does not rule out an injection. A separate check flags marks from 60 s before inflation to 90 s after deflation. The first-inflation subgroup and the subgroup with no marks in the wider interval overlap. The vessel label comes from the sheet and cannot be inferred from this analysis of the ECG.

### Ten-second windows

Intervals were set before measuring ST changes. Timing follows the annotation sheet. For all 16 recordings, the event file places inflation 1 ms later than the annotation sheet. Both give the same deflation time. Intervals include the start and exclude the end.

| Phase | From | To | Time origin |
|---|---:|---:|---|
| Local baseline | −15 s | −5 s | Inflation |
| Late inflation | −15 s | −5 s | Deflation |
| After deflation | +45 s | +55 s | Deflation |
| Additional control outside the viewer | −30 s | −20 s | Inflation |

Four episodes followed another inflation. Inflations lasted 209 to 319 s, so the late window represents different exposure times. The final window does not establish recovery or reperfusion. The additional control used procedure A alone.

<a id="de-las-muestras-a-la-medida"></a>
<a id="from-samples-to-measurements"></a>

### Signal processing and ST measurement

1. **Acquisition.** The pilot retains I, II, III and V1 to V6 at 1,000 Hz, with 0.625 µV per unit and Mason–Likar limb placement. Recorded III can differ from II − I. Before calculating medians, the viewer derives aVR = −(I + II)/2, aVL = I − II/2 and aVF = II − I/2 sample by sample. Channel medians need not preserve these identities. Amplitudes use calibrated samples without filtering or resampling.
2. **Procedure A.** QRS detection in I, II and V1 to V6 uses a bidirectional 9 to 32 Hz bandpass, multichannel energy integrated over 32 ms and a minimum separation of 290 ms. Alignment searches within ±44 ms for maximum normalized similarity to a representative complex in the window. The coefficient is rounded to four decimals before applying the 0.90 minimum.
3. **Procedure B.** A second procedure combines multichannel slopes in the same signals with a minimum separation of 235 ms. After manual review identified 20 false detections among the 590, we removed them and repeated the checks. Beats require 180 ms before and 220 ms after the mark. Flags cover RR intervals deviating more than 20% from the median, correlation below 0.95 and norm ratios outside 0.65 to 1.50. Affected complexes are excluded from matching.
4. **Matching and J point.** Each eligible A mark is matched to the nearest eligible B mark within 55 ms, without reuse. There were 526 eligible pairs. Each window required at least four pairs and a discernible QRS–ST junction. Median template inspection and comparison of the procedures guided the choice of J in 5 ms steps. Measurements used 486 beats from 44 windows. Reconstruction applies the retained decisions.
5. **Amplitude.** Each beat is adjusted by subtracting the median of the reference interval [−80, −60) ms or [−95, −75) ms relative to mark A. The median of 11 samples centered at J, J+20, J+40 or J+60 ms is taken first, followed by the median across beats. The reference may include atrial activity and the band centered at J may include terminal QRS. The measurement dot can lie off the pointwise median curve.
6. **Change and rounding.** To calculate ΔST, the viewer subtracts the preinflation ST level in the same lead using the same settings, even when the baseline curve is hidden. The viewer recalculates ST before subtraction and displays one decimal place. Stored spread has four decimals. Private tables stored changes to five decimals. For magnitude summaries, the median of |ΔST| across I, II and V1 to V6 for each participant was rounded to four decimals before computing the group median.

### How to interpret the flags

| Phase | No flags | B only | Primary caution with or without B | No ST |
|---|---:|---:|---:|---:|
| Before | 5 | 5 | 6 | 0 |
| Late inflation | 1 | 2 | 9 | 4 |
| After | 0 | 7 | 9 | 0 |
| Total | 6 | 14 | 24 | 4 |

ST could be estimated in 44 of 48 windows. All 12 available comparisons between baseline and inflation had at least one flag in either phase. A flag may concern a single lead. For four inflation windows, only the tracing was available. These missing measurements may bias summaries. A dash means no measurement or comparison is available. Zero is a valid value.

- **Fixed primary check.** Criteria were set with knowledge of the tracings. At J+20 ms, flags cover a maximum spread across leads above 40 µV with the first reference or an absolute shift above 35 µV when switching to the second reference. Further criteria include fewer than seven pairs, local noise above 100 µV, reference range above 250 µV, unstable J in B or a difference between procedures above 10 ms. Flags for distinct morphologies and systematic variation were added after inspecting the sequences.
- **Fixed supplementary check B.** This check uses its own beats and J point. It compares [J+10, J+30) ms with [−110, −80) ms relative to mark B. It flags spread above 25 µV or an individual deviation above 100 µV from the median. Other flags cover atypical shape or RR, fewer than six eligible complexes, missing J or J varying by more than 10 ms across slope criteria, noise above 25 µV in 100 ms blocks away from QRS and a difference above 250 µV between the 90th and 10th percentiles of the reference.
- **Current settings.** Spread is 1.4826 times the median absolute deviation from the median across beats. It is not a confidence interval for the change. The viewer indicates when spread exceeds 40 µV for the selected lead and settings, including a hidden baseline used in the comparison. This sensitivity check has no diagnostic significance and does not reclassify windows. Among the 20 windows with estimates and no primary caution, the spread exceeded the cutoff for 34 of 1,920 combinations of lead, reference, and time. These exceedances occurred in eight windows, all at settings other than the primary ones.

The participant is the unit of observation. Phases, leads and settings are related measurements. This exploratory pilot cannot establish prevalence, locate a lesion or validate the synthetic model.

[Local use and privacy](LEEME.txt) | [Source, modifications and references](datos/AVISO.txt)

Contains information from [STAFF III Database 1.0.0](https://doi.org/10.13026/C20P4H) (Leif Sörnmo, PhysioNet, 2017) made available under [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/).
