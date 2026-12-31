# MULE-M · Crossed study with synthetic MRI and CT

<a id="english"></a>

> The original study used **10 mm and 1 ms**. In the [repeat at 7.5 mm and 0.25 ms](CONVERGENCIA.md#english) the mean difference with equal weights for both image sources changed sign.

[Results](results/cruce/comparacion.csv) · [Values by ECG](results/cruce/por_registro.csv) · [Fitting and held-out slices](results/cruce/cortes.csv) · [Series and checksums](results/cruce/volumenes/series.csv) · [Rights and citations](DERECHOS.md)

The image source affects which model gives the lower error. With Gerach images, the Gerach model had the lower RMSE after fitting for all five records. With KCL 01 images, the KCL model had the lower RMSE for four of the five. Weighting both sources equally gave a final mean RMSE of **0.205771 mV for Gerach + BodyParts3D and 0.208011 mV for KCL 01**. The descriptive difference was 0.002241 mV. The experiment depends on two anatomies and five ECGs from unrelated individuals.

## Using modules 14–20

The first letter identifies the solver model and the second the synthetic image source. G is Gerach + BodyParts3D and K is KCL 01. “Switch model” changes the computational mesh and keeps the example scans fixed. “Switch images” keeps the model fixed and changes the anatomy used to generate CT and MRI. Either option opens the current module in a separate tab. Local studies stay in the original session. KK is the default. In the URL, `anatomy=legacy` selects model G and `images=gerach` selects images G. [Open GK](https://ajbermejov.github.io/MULE-M/laboratorio.html?anatomy=legacy&images=kcl#imagenes) to combine model G and images K.

The crossed MRI and CT comparison panel contains fixed reference results, independent of session controls. It offers the original synthetic CT and MRI in NIfTI format and the original contours in JSON. These downloads exclude local files and manual edits. Session filenames identify the model and example selection. The optional CSV field `demo_image_source` records the selected example. In module 14, the anatomy and ECG session CSVs and OBJ comments report volume and contour sources separately for the torso and heart. A local mask can be applied to a synthetic volume. Neither the filename, the modality nor the example selection alone identifies the origin of the current contours. Protect all session exports. Strict interchange formats retain their protocol identifiers.

### Download credits and verification

Each example download includes the selected image source, changes and [license links](mule/LICENCIAS.txt). KCL 01 comes from Qian and Bishop under CC BY 4.0. The historical example combines the Gerach heart under CC BY-NC 4.0 with BodyParts3D under CC BY 4.0. Keep the credits when converting files. The image source can differ from the solver model.

The JSON contour file adds an `attribution` field and retains the original coordinates. NIfTI files include the same credit as JSON in a text extension (`ecode = 6`). The grid, `sform` and voxel values are unchanged. The voxel offset and whole-file hash change.

For a downloaded `.nii`, select the image source and modality in [series.csv](results/cruce/volumenes/series.csv). Starting at the header’s `vox_offset`, compute SHA-256 over the `4 × ni × nj × nk` bytes of little-endian Float32 voxels. Compare the result with `sha256_voxels_le`. The `sha256_nii` column covers the original uncompressed study files with voxel data at byte offset 352. The source project checks still use those original files.

## Results

| Measure | GG | KG | GK | KK |
|---|---:|---:|---:|---:|
| 14 · Thoracic diameter RMSE, mm | 0.204 | 11.663 | 7.292 | 0.690 |
| 14 · Cardiac diameter RMSE, mm | 4.863 | 13.307 | 13.184 | 7.445 |
| 14 · Local correction applied, % | 100 | 62.5 | 100 | 100 |
| 15 · Thoracic P95 on held-out slices, mm | 11.278 | 30.785 | 23.768 | 1.714 |
| 15 · Cardiac P95 on held-out slices, mm | 6.515 | 19.132 | 20.810 | 22.388 |
| 15 · Local correction with fitting slices, % | 100 | 62.5 | 100 | 62.5 |
| 15 · RMSE before optimization, mV | 0.20308 | 0.21294 | 0.22750 | 0.20976 |
| 16 · Final RMSE, mV | 0.19821 | 0.20961 | 0.21333 | 0.20641 |
| 16 · Mean correlation | 0.39536 | 0.22024 | 0.10965 | 0.21548 |
| 17 · Change in RMSE, mV | −0.00487 | −0.00333 | −0.01417 | −0.00335 |
| 18 · Change across the network, mV | −0.00487 | −0.00333 | −0.01417 | −0.00335 |
| 19 · Change for visits within the time window by day 60, mV | −0.00431 | −0.00301 | −0.01039 | −0.00172 |
| 20 · Change by country at day 60, mV | −0.00437 | −0.00310 | −0.01383 | −0.00231 |

Giving each participant equal weight in module 20 reproduces the module 17 result. The country summary instead gives each country equal weight. In modules 17–20 a negative change indicates a lower RMSE after fitting.

### Contrasts

Let `Y(model, image)` denote the mean individual RMSE in mV. The contrasts by image source are `dG = KG − GG` and `dK = KK − GK`. In module 16, dG = +0.011400 mV and dK = −0.006919 mV. The balanced mean `(dG + dK)/2` estimates the difference K minus G for these two examples. The interaction `dK − dG` is −0.018320 mV. Because the ranking reverses with image source, report all four cells alongside the mean.

Before module 16 fitting, the balanced difference was −0.003940 mV. After fitting, model G had a lower balanced RMSE in four records and model K in one. Final mean correlations were 0.25251 and 0.21786, respectively. The flat-signal control gave 0.21408 mV in all four cells. The magnitude of the change also depends on the initial value.

### Image generation

Each atlas surface intersects rows of a 240 × 164 × 85 grid of 2 mm × 2 mm × 5 mm voxels. Both channels share LAS origin (−239, 163, −210) mm and steps (+2, −2, +5) mm. [NIfTI-1](https://nifti.nimh.nih.gov/nifti-1/documentation/nifti1fields.html) export uses Float32, millimeters and an `sform` in RAS coordinates. Compression of `.nii.gz` files is lossless.

Both pairs use the same reference transforms and noise generator with seed 2175. In mm, the torso and lungs use `(0.84x, 0.87y, 0.90z + 20)`. The heart uses `(0.91(x + 12) + 5, 0.94(y + 28) − 4, 1.02(z + 6) + 3)`. Active cardiac tissue, skin and lungs come from the selected model. The rules for fat and bone are schematic. Intensity and contrast are illustrative, without radiological calibration or physical simulation of scanner acquisition.

CT supplies the torso envelope and MRI the cardiac envelope. Contours come directly from the rasterized geometry. This experiment assesses registration against those known contours. Accuracy of automatic intensity-based segmentation requires a separate study. JSON indices start at zero and CSV slice indices at one.

G yielded 81 torso and 23 cardiac contours, K 69 and 15. The largest interval between K cardiac contours is 15 mm. Module 14 uses all contours. Module 15 withholds 12 torso slices for each source and either seven G or five K cardiac slices. Both models use exactly the same split for a given source. P95 is the 95th percentile of distances from held-out contour points to mesh intersections. Each geometric value represents one example per source.

Registration retains the Jacobian checks of the [earlier comparison](COMPARACION.md). Local correction can be reduced after global scaling. KK allows full correction in module 14, but only 62.5% with fitting slices alone in module 15, where cardiac P95 reaches 22.388 mm. Matching the atlas to the image source cannot guarantee an accurate fit on held-out slices.

### ECG and optimization

Each solver uses its fixed module 13 electrical library and the same [PTB-XL 1.0.3](https://physionet.org/content/ptb-xl/1.0.3/) records 00057, 00079, 00129, 00201 and 00203. The first seven seconds are used for fitting and the remaining three seconds for evaluation. Timing marks are checked across cells. Each case tests 15 candidates, including the initial one. Selection uses fitting cost. RMSE is then calculated on held-out beats with equal weight per record.

In KK the initial profile for 00057 places the fiducial at 178 ms. The window from −180 to +380 ms includes a sample at −2 ms relative to model time zero. The sinus Mitchell–Schaeffer model starts in equilibrium with voltage −80 mV, gate 1 and extracellular potential 0. The analytic resting solution over the preceding 40 ms applies only if the pre-stimulus segment is zero and the fiducial remains unchanged. Comparison with 40 additional explicit steps gave identical values for all 281 points in all twelve leads. The recorded signals and the end of the window are unchanged.

Modules 17–20 simulate sites, visits and countries. Module 19 includes four cases within the time window and module 20 includes five across three countries. Reusing the same observations in four cells does not increase the sample size. Balancing the image source leaves other sources of bias. The mesh and image generator share anatomical families. Only two anatomies are available. Discretization, regularization and electrical libraries differ between models, and the scans and ECGs come from different subjects. These results provide no evidence of clinical superiority.

### Reproduction and preservation

To repeat the comparison and check both sets of results, use a clean source copy with Node.js 24, Python 3.13 and NumPy 2.2.

> **Source project only.** These commands require the comparison scripts and image volumes. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
npm ci
npm run study:cross
npm test
shasum -a 256 -c results/cruce/previo.sha256
shasum -a 256 -c results/cruce/sha256.txt
shasum -a 256 -c mule/source.sha256
```

The commands regenerate `results/cruce/`, check the 157 earlier files and run seven Python checks per combination. Compare `mule/source.sha256` with the original copy to detect changes even if the study hashes are regenerated. Final decimal places and compressed streams can vary between platforms. The uncompressed NIfTI and voxel hashes are preserved in `volumenes/series.csv`.

The full source data are organized by model–image pair under `results/cruce/`. The pairs are in `volumenes/gerach/` and `volumenes/kcl01/`. Each directory contains `ct.nii.gz`, `mr.nii.gz` and `contornos.json`. The files `prueba.nii.gz`, `etiquetas.nii.gz` and `sintetico-*.csv` are separate technical controls excluded from the main comparison. GG and KG reproduce the [initial comparison](COMPARACION.md). The previous source archive had SHA-256 `be72f971c6176a34452655e912220d38923af79feda7c477a17c1bb3999f47a4`. See [rights and citations](DERECHOS.md) for reuse conditions.
