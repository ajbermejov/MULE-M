# MULE-M 1.21.6 (I11-A)

<a id="mule-m-1215-i11-a"></a>
<a id="mule-m-1214-i11-a"></a>
<a id="mule-m-1213-i11-a"></a>
<a id="mule-m-1212-i11-a"></a>
<a id="mule-m-1211-i11-a"></a>
<a id="mule-m-1210-i11-a"></a>
<a id="mule-m-1200-i11-a"></a>
<a id="mule-m-1190-i11-a"></a>
<a id="mule-m-1181-i11-a"></a>
<a id="mule-m-1180-i11-a"></a>
<a id="mule-m-1171-i11-a"></a>
<a id="mule-m-1170-i11-a"></a>
<a id="mule-m-1160-i11-a"></a>
<a id="mule-m-1150-i11-a"></a>
<a id="mule-m-1141-i11-a"></a>
<a id="mule-m-1140-i11-a"></a>
<a id="mule-m-1130-i11-a"></a>
<a id="mule-m-190-i11-a"></a>
<a id="mule-m-182-i11-a"></a>
<a id="mule-m-181-i11-a"></a>
<a id="mule-m-180-i11-a"></a>
<a id="mule-m-152-i11-a"></a>
<a id="mule-m-151-i11-a"></a>
<a id="mule-m-150-i11-a"></a>
<a id="mule-m-142-i11-a"></a>
<a id="mule-m-141-i11-a"></a>
<a id="mule-m-140-i11-a"></a>
<a id="mule-m-131-i11-a"></a>
<a id="mule-m-122-i11-a"></a>
<a id="mule-m-121-i11-a"></a>

[Books and exercises](manual/README.en.md) · [v1.2.0](https://github.com/ajbermejov/MULE-M/releases/tag/v1.2.0)

[I11-A](I11.md) · [Licenses](mule/LICENCIAS.txt)

<a id="es"></a>
<a id="en"></a>

## Bounds and sensitivity

[Compare pairs](https://ajbermejov.github.io/MULE-M/investigacion.html) &nbsp; [Measure the T wave](https://ajbermejov.github.io/MULE-M/identificabilidad.html?mode=cell)

For the finite four-axis I11-A set on KCL 01 with shared activation, can two maps have an integral recovery RMS difference of at least 10 ms while keeping electrical RMS within the margin in **each of the twelve leads**? The electrical window contains 161 samples from 180 to 500 ms inclusive. These exploratory criteria have no direct clinical interpretation.

<a id="qué-se-sabe-sobre-el-máximo"></a>
<a id="what-the-maximum-tells-us"></a>

### Bounds on the maximum integral RMS at each electrical tolerance

M denotes the highest integral RMS among compatible pairs. For each pair, D is the weighted nodal RMS and H is the integral RMS. The table gives both approximate values for the compatible pair with the largest D. The bounds on M are rounded outward.

| Margin | Pairs | D (ms) | H (ms) | Range for M (ms) | M ≥ 10 ms? |
|---|---:|---:|---:|---|---|
| 25 µV | 35 | 5.18658 | 4.48318 | 4.48317 ≤ M ≤ 4.71978 | No |
| 50 µV | 450 | 10.20211 | 8.93757 | 8.93756 ≤ M ≤ 9.42284 | No |
| 75 µV | 1,759 | 16.42727 | 14.15010 | 14.15010 ≤ M ≤ 15.20712 | Yes |

At 50 µV, Q exceeds 10 ms in nodal RMS and falls short in integral RMS. The upper bound on M rules out any compatible pair reaching 10 ms integral RMS in this set.

The minimum electrical margin E\* for 10 ms integral RMS satisfies **50 < E\* ≤ 63.23361 µV**. The lower endpoint is open because the set is finite and M at 50 µV is below 10 ms. The upper bound comes from a pair with 15.05485 ms nodal and 13.06342 ms integral RMS. The inverse example uses 60 µV to illustrate the effect of lead selection. The largest RMS is 57.05 µV in V5 with eight leads and 63.23 µV in III with twelve. This example does not give the maximum integral RMS at 60 µV.

### Map and mathematical checks

The recovery difference is x = Fu, where u contains four coefficient differences in ms. We use the archived centered matrix F. Each recovery field equals activation + 280 ms + F applied to its coefficients. Each tetrahedron with relative volume p contributes two terms in ms².

- Its contribution to H² for the linearly interpolated field is p[(Σxᵢ)² + Σxᵢ²]/20.

- Its contribution to Dᵥ² − H² is p Σ(i<j)(xᵢ − xⱼ)²/20 over all six edges. Dᵥ uses geometric nodal masses, one fourth of the relative element volume at each vertex.

Summing the contributions of all 6,066 elements gives the global squared quantities. The edge identity is exact for Dᵥ. The archived masses used for D carry rounding error. The residual in the squared identity is checked to be below 10⁻⁸ ms² for the examples. The section changes only the visible part of the mesh. Totals always cover the entire volume. Shaded faces show the contribution of the corresponding element. Maps A and B share a scale.

Let N = Fᵀ diag(mass) F and let B represent H². For q = 0.99753204, the four leading principal minors of q²N − B are positive, checked using integer arithmetic on the archived decimals. Hence H ≤ qD. The archived maximum of D provides a ceiling for M, and the pair reaching it provides a lower bound. The certificate verifies the quadratic forms. We assume that the nodal maxima archived in 1.1.1, rounded upward, bound D for all compatible pairs and that the electrical errors of the witness pairs are correct. Counts and electrical classifications are retained from that version. This argument depends on the finite set, mesh, basis and prescribed activation.

### Tightening the upper bound

The uncentered RMS of a signal difference is at least the absolute value of its mean. This gives a necessary test without reconstructing the waveforms.

For u = a − b the nodal recovery difference is Fu. Both activations coincide. In the I11-A template both repolarization ramps have the same shape and last 60 ms. The full transitions lie between 179 and 501 ms for every design coefficient vector. Integrating the difference of the two normalized ramps with the sign of signal A − B gives the shift Fu. The vector of continuous means in µV is therefore

**μ = (100 000 / 322) L T F u.**

T projects nodal potentials onto ten contacts and L forms the twelve leads. The factor 100 000 converts the 100 mV amplitude to µV. The 161 samples from 180 to 500 ms are the midpoints of 2 ms intervals covering 322 ms. The clipped ramp has a Lipschitz derivative with constant K = π²/(2 × 60²) ms⁻². For each ramp the integration error on an interval of width h is at most K h³/24. With two ramps, h = 2 ms and the largest absolute row sum ‖LT‖∞ < 0.087, the error in each lead mean is less than 100 000 × 0.087 × 2K h²/24 < 5 µV.

For margin ε, retain candidate pairs with D at most the archived nodal maximum rounded upward to five decimal places and ‖μ‖∞ ≤ ε + 5 µV. The largest H over this set gives another upper bound. The table uses the smaller of the two upper bounds rounded outward. The 5 µV allowance covers time discretization of the mean and leaves the electrical acceptance criterion unchanged.

At 50 µV, D ≤ 10.20212 ms leaves 21,096 pairs. Of these, 44 have H ≥ 10 ms. For every one of those pairs, ‖μ‖∞ exceeds 70 µV. Applying ‖μ‖∞ ≤ 55 µV to the 21,096 pairs leaves 7,425 candidates. Their largest H is 9.422832… ms. Under the stated assumptions this set contains the 450 compatible pairs in the archive. The argument applies to the I11-A template and all twelve leads. The ORd cell profiles in module 01 use a different waveform.

The [cotas.json](cotas.json) file allows replication of the upper bounds on M and the filtered counts without reconstructing the ECG. It includes the witnesses for the lower bounds and the 15 ms inverse example giving the upper bound on E\*. Each matrix uses integer numerator strings and a common denominator. Form all 56,616 unordered pairs of distinct rows among the 337 rows of `grid_ms` and add the 19 pairs in `extra_pairs_ms` individually. For each difference u, compute D² = uᵀNu, H² = uᵀBu and μ = Cu using `C_uV_per_ms` for C. Compare D² with the square of `nodal_cap_ms` and the largest absolute component of μ with ε + 5. Take the square root of the largest retained H² and round upward to five decimal places. Counts in `archived_counts` come from the original electrical study.

### Leads and sensitivity

Pooled RMS is the square root of the mean of squared lead RMS values. The maximum decides electrical compatibility. Headroom is the margin minus that maximum. The checkboxes affect only the current pair comparison. The bounds always use all twelve leads. The eight leads are I, II and V1–V6. At 25 µV, 55 pairs qualify with eight and 35 with twelve. Omitting V5 alone from twelve admits 15 additional pairs. Excluding a lead from the calculation leaves all electrodes in place.

The matrix compares P at 25 µV or Q at 50 µV against seven variants using twelve leads. For Q, moving nominal chest targets by 10 mm increases the maximum from 49.62 to 61.65 µV. Headroom changes from +0.38 to −11.65 µV. The “Changed” column refers to electrical compatibility. Unverified integral values appear as “No data”. These conditions do not estimate population probabilities.

### T-wave cursors

Under **Research**, select **Cell profiles (standalone)**, open a lead, and select **Measure Δ** (**Δ** on narrow screens). Measurements use visible profiles, a 0 µV reference and a 180–560 ms window at 2 ms intervals. Absolute mode retains the sign of the first sample with the greatest absolute value, including the endpoints. Polarity modes require a unique interior global extremum of the chosen sign. In these two modes only, the detector reports a tie if two or more samples lie within 10⁻⁹ µV of the extremum. It flags and excludes missing peaks, ties, and extrema at the endpoints. Differences requiring such a peak are unavailable.

Cursors measure B − A. Profile differences follow the table order. In aVF with the outer third and Epi background, M − Endo gives +82 ms and +171.13 µV in absolute mode. These peaks have opposite signs. The surface time difference is distinct from ΔAPD90. Width uses the closest crossings at half the signed peak by linear interpolation. Both crossings must exist. Signed and absolute areas cover the full window, splitting linearly interpolated segments at zero crossings.

### Files and provenance

SVG and PNG figures reflect the selected view. The map SVG embeds a raster rendering with a vector legend. CSV sections have individual headers and use decimal points. The study exports all element contributions. The `margin_uV` field refers to the scenario. The matrix has its own margin (P at 25 µV or Q at 50 µV), recorded as `reference_margin_uV` in CSV and `sensitivity_margin_uV` in JSON. Each condition reports its time step in `condition_step_ms`. The fields `min_lo_open` in CSV and `minimum_lower_open` in JSON mark the lower endpoint of the interval for E\* as excluded. Restore JSON sessions in the same module. To restore a cell profile comparison, return to **Cell profiles (standalone)**, open **Method and files**, and select **Import**. The browser checks profile signals against the archive and recalculates the measurements. Versions 1.1.0 and 1.1.1 remain readable in their respective viewers.

The study uses 1.1.1 summaries and P and Q traces saved in 1.1.0 sessions. Mesh, parameters, recovery and all twelve RMS values were checked against 1.1.1. The original session margin was 25 µV. The current margin is applied to those same stored errors. Other examples have lead RMS values. Processing stays in the browser. The mesh derives from [Whole Torso Computational Models 1.0, case 01](https://doi.org/10.5281/zenodo.7253863) by Shuang Qian and Martin Bishop, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes include remeshing, coordinate conversion, ventricular fields and projection to ten contacts. See [KCL](KCL.md) and [third-party notices](mule/AVISOS.md).

### Source identifiers

- [MULE-M v1.1.1](https://github.com/ajbermejov/MULE-M/releases/tag/v1.1.1)  ZIP SHA-256 `1e5dba2b72e8d78120c9298621e581e91811f27d5f0340ba5dd0683fd2d121ff`
- I11 JSON SHA-256 `215948c2ea9f6c314308eceb7be60d4f6c341b683d38dc8696a835d155c02e0e`
- KCL 01 SHA-256 `7757c208e921a7fd069ae263b9c4440665bf2c527ca2c8e3e4feecb47428aaad`
- `search.four.curve`, `search.four.inverse`, `search.four.newly_compatible_on_omission`, `verification.records`
