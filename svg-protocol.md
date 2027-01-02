# MULE-M 1.21.6. Ventricular gradient

<a id="mule-m-1215-ventricular-gradient"></a>
<a id="mule-m-1214-ventricular-gradient"></a>
<a id="mule-m-1213-ventricular-gradient"></a>
<a id="mule-m-1212-ventricular-gradient"></a>
<a id="mule-m-1211-ventricular-gradient"></a>
<a id="mule-m-1210-ventricular-gradient"></a>
<a id="mule-m-1200-ventricular-gradient"></a>
<a id="mule-m-1190-ventricular-gradient"></a>
<a id="mule-m-1181-ventricular-gradient"></a>
<a id="mule-m-1180-ventricular-gradient"></a>
<a id="mule-m-1171-ventricular-gradient"></a>
<a id="mule-m-1170-ventricular-gradient"></a>
<a id="mule-m-1160-ventricular-gradient"></a>
<a id="mule-m-1150-ventricular-gradient"></a>
<a id="mule-m-1141-ventricular-gradient"></a>
<a id="mule-m-1140-ventricular-gradient"></a>
<a id="mule-m-1130-ventricular-gradient"></a>
<a id="mule-m-190-ventricular-gradient"></a>
<a id="mule-m-182-ventricular-gradient"></a>
<a id="mule-m-181-ventricular-gradient"></a>
<a id="mule-m-180-ventricular-gradient"></a>
<a id="mule-m-152-ventricular-gradient"></a>
<a id="mule-m-151-ventricular-gradient"></a>
<a id="mule-m-150-ventricular-gradient"></a>
<a id="mule-m-142-ventricular-gradient"></a>
<a id="mule-m-141-ventricular-gradient"></a>
<a id="mule-m-140-ventricular-gradient"></a>
<a id="mule-m-131-ventricular-gradient"></a>

<a id="español"></a>

1. [Prescribed waveforms](https://ajbermejov.github.io/MULE-M/svg.html?mode=prescribed&geo=ball&case=flat)
2. [Coupled spheres A and B](https://ajbermejov.github.io/MULE-M/svg.html?mode=coupled&geo=ball&case=hidden&compare=simple)
3. [Replay](https://ajbermejov.github.io/MULE-M/svg-replay.html?lambda=1&act=fwd&H=0&control=plateau)
4. [O’Hara–Rudy (44 beats)](https://ajbermejov.github.io/MULE-M/ord.html)

Steps 1–3 are described below. Step 4 uses a separate ionic model. It shows four archived trajectories during adaptation. A separate [GKr gradient](https://ajbermejov.github.io/MULE-M/ord.html#gkr) compares opposite pacing sites in a fixed substrate on the first beat. See the [ionic protocol](ord-methods.md) for definitions and numerical checks.

## Question and endpoint

Can a graded reduction in the plateau reverse the signed integral of a bipolar pseudo-ECG when activation time, peak voltage and APD90 are fixed in every voxel? This is an exploratory numerical test. The plateau change is a mathematical control applied to the calculated voltage field. Only the original beat solves the coupled equations. A change in H does not represent an ion channel intervention.

The primary readout is Gx, the integral of φ(+60 mm) − φ(−60 mm) over the 800 ms of beat 3, in mV·ms. Zero Y and Z components follow from reflection symmetry in this geometry. Compare the local minimum separately with the volume-weighted mean for the hemisphere and the mean for the outer voxels. A short local duration, a short regional mean and a lead-weighted integral are distinct quantities. The experiment uses an idealized geometry without clinical calibration and does not reconstruct the full spatial ventricular gradient (SVG).

**Sign conventions.** The positive electrode potential comes first in every bipolar subtraction. ΔAPD90 equals the volume mean for +X minus the volume mean for −X. A positive ΔAPD90 means the −X half has the shorter mean. The “Shorter” column compares the two values in each row. The minimum-side scan uses minimum (−X) minus minimum (+X), so a positive value puts the minimum in +X. The pinned comparison in the first two steps uses current integral minus pinned integral.

## Experiment

1. Prescribe identical time-shifted potentials, inspect the nonzero transient and check the final integral. Compare cases 04 and 05 to see how duration and area can vary independently. The prescribed plateau pulse in this experiment has an equivalent width of 90 ms.
2. Solve the coupled Mitchell–Schaeffer monodomain in a 20 mm radius sphere. Pace x < −17 mm, then x > 17 mm with the same 800 ms cycle. Compare A (λ = 0) and B (λ = 1). The parameter τclose changes in the interior. Boundary action potentials can change through coupling. The new beat after changing pacing need not preserve timing. In B paced from −X, both the shorter hemispheric mean and the minimum APD90 lie in +X, while Gx is negative.
3. In B, change H from 0 to 3 mV. The sign reverses with −X pacing. With +X pacing both integrals are negative. At each site, hold the computed beat fixed. Replay the voltage field, then try a common upstroke and recovery, equal areas and restored native areas. Controls that equalize or restore area are mathematical identities of the linear forward operator. They check implementation.
4. Vary λ in steps of 0.05. Values above 1 extend beyond A and B. Brackets connect sampled values for the selected mesh and pacing site. They cannot estimate clinical thresholds.

### Sphere B with the missing-neighbor boundary

| Pacing from | Δx (mm) | Δt (ms) | H = 0 | H = 3 mV | Common template |
|---|---:|---:|---:|---:|---:|
| −X | 1 | 0.1 | −5.337 | +2.669 | +6.392 |
| −X | 0.5 | 0.025 | −4.853 | +3.312 | +7.065 |
| +X | 1 | 0.1 | −21.611 | −13.605 | −27.701 |
| +X | 0.5 | 0.025 | −21.019 | −12.853 | −26.929 |

All three rightmost columns are in mV·ms. With a fixed 1 mm protected shell, the finer −X test goes from −5.929 to +2.236. Across six settings for B paced from −X, the value of H at which Gx crosses zero ranges from 1.783 to 2.184 mV. At H = 2 mV the sign is sensitive to resolution. This range measures sensitivity to numerical choices. The six settings reuse deterministic tissue models and cannot provide a statistical confidence interval.

The six rows of the sensitivity table use the same pacing site, λ and lead. Rows 1–3 protect voxels with a missing neighbor. Rows 4–6 repeat the tests with a fixed radial shell 1 mm thick. Compare 1 with 2 or 4 with 5 to reduce Δt from 0.1 to 0.025 ms at Δx = 1 mm. Compare 2 with 3 or 5 with 6 to halve Δx at fixed Δt. In the first triplet the physical thickness of the protected region also changes with Δx. Compare 1 with 4, 2 with 5 or 3 with 6 to change the boundary rule alone.

The table reports Gx at the selected H by linear interpolation of the archived endpoint integrals. On a narrow display each row becomes a list of labeled values in the same order. The λ graph accepts the arrow keys in steps of 0.05, and Home and End select the endpoints.

## Reading the sign

Define `H*` = −Gx(0)/K for the positive K of this lead. A reversal strictly inside the tested range requires −3K < Gx(0) < 0, with H expressed in mV. An endpoint equal to zero has no direction. Both baseline integrals in B are negative. Their magnitudes differ. With pacing from +X, `H*` would be about 8.10 mV on the web grid, outside the tested interval. Do not extrapolate the plateau checks to that amplitude.

The display shows a direction only if the magnitude of the primary value exceeds both the reporting floor and the largest absolute deviation from that value across the six matched configurations. Floors are 0.0005 mV·ms for Gx and 0.001 ms for APD differences. This conservative sensitivity screen is an empirical comparison. It does not bound the error against the continuous solution. The displayed single-grid scan is exploratory. Its brackets describe adjacent samples on that grid, including settings that may fail the multi-grid screen. Check the numerical table before interpreting each sign.

At λ = 0.95 and H = 2.2 mV from −X, the main grid gives +0.043 mV·ms. Reducing the time step to 0.025 ms changes it to −0.162 mV·ms. The display retains the value but omits the arrow because the reversal is sensitive to resolution. Changing the pacing site in the coupled model produces a new voltage field. Holding a chosen beat fixed while changing H is a separate forward calculation.

## Verifying the APD10 decrease

[Open the archived APD10 comparison](https://ajbermejov.github.io/MULE-M/svg-replay.html?view=apd10) to inspect the measurements without running the simulator. The same table appears below the λ graph in the interactive page. The two downloads contain the original duration measurements for sphere B, beat 3, 800 ms cycle, ±60 mm electrodes, Δx = 1 mm, Δt = 0.1 ms, diffusion 0.2 mm²/ms and the missing-neighbor boundary. They remain fixed when the interactive controls change.

1. Choose `fwd_APD10.csv` for pacing from −X or `rev_APD10.csv` for pacing from +X. Each file has 4,416 symmetry groups. The `mass` column counts the voxels in a group and sums to 33,552. Each `x,y,z` triple identifies a representative center in mm.
2. Sort `delta10` in ascending numerical order. Each row gives `APD10_3 − APD10_0` in ms, using H = 3 and 0 mV, respectively. Check the first row against `APD90_0` and `APD90_3`. For either pacing site, the largest decrease occurs in eight equivalent voxels represented by (19.5, −2.5, −3.5) mm.
3. For the probe at (19.5, 0.5, 0.5) mm select (19.5, −0.5, −0.5) mm, its representative under transverse reflections. The duration files allow a check of the ordering and differences. They do not contain the individual voltage samples needed to remeasure the crossings at the extreme voxel.

| Pacing from | Site | APD10 at 0 mV | APD10 at 3 mV | ΔAPD10 | APD90 at both heights |
|---|---|---:|---:|---:|---:|
| −X | Largest decrease | 141.662640 | 112.797907 | −28.864733 | 276.195735 |
| −X | Probe | 141.411814 | 112.636648 | −28.775166 | 276.418970 |
| +X | Largest decrease | 142.896121 | 113.843520 | −29.052601 | 285.752938 |
| +X | Probe | 142.651962 | 113.684602 | −28.967360 | 285.317159 |

All durations are in ms. AT is the rising 50 mV crossing. APD10 and APD90 run from AT to the falling crossings of 90% and 10% of the local peak, respectively. The crossings are interpolated between adjacent voltage samples. The probe reports APD10 only when there is a unique falling crossing.

## Analytic check

Let s = t − AT. Subtract H(1 + x/R)B(s)/2 from each native potential. B rises with a half cosine from 10 to 30 ms, is one until 160 ms, and falls to zero by 180 ms. Its integral is 150 ms. H is the theoretical reduction at the +X pole. On the 1 mm grid, the largest reduction at a cell center is 0.9875 H. The peak precedes the pulse. All corrected plateau voltages exceed 50 mV and the pulse ends before 90% recovery.

For a fixed lead and a window covering the complete beat relative to rest, the time integral is a weighted sum of local areas. The weights sum to zero. A uniform local area is therefore sufficient for cancellation. It is not required, since nonuniform maps can have a zero weighted sum too. Restoring each local area restores the integral by linearity, even when the time traces differ. Equal APD90 alone cannot guarantee either cancellation or the same integral.

Only the imposed area change has a guaranteed constant gradient. The total area can remain nonlinear. The area perturbation is ΔA = −75 H (1 + x/R). For fixed weights, Gx = Σ Wxi Ai and Σ Wxi = 0. Hence Gx(H) = Gx(0) + KH with K = −75 Σ Wxi (1 + xi/R). The intercept changes with the beat. For any one grid and lead geometry the slope is fixed.

In the continuum, the derivative of the bipolar kernel is harmonic inside the ball because both poles are outside. The mean-value property gives the central value 2/d² for its X component. Multiplication by the ball volume, the constant negative area gradient and the factor −κ/(4π) yields K∞ = κ·150 R²/(3d²) = 25/9 ms for κ = 0.5 and d = 60 mm. The [spatial quadrature](svg-geometry.csv) at 1, 0.5, 0.25 and 0.125 mm approaches this slope. The first two values are 2.66870 and 2.72180 ms. At the two finest spacings, the test covers only the operator. Convergence of the full tissue model requires a separate study.

## Additional numerical controls

[Distance and equal-area tests](svg-controls.csv). Run B at both pacing sites. Keep the 1 mm grid, the 0.1 ms step and the 800 ms cycle. Compare leads at ±45, ±60 and ±90 mm using H = 0 and H = 3 mV. The slope ratio K45/K90 is 3.9852, close to the continuum value of 4. The discrete K is 3.77–4.13% below the continuum prediction. That law applies to the imposed perturbation. It need not describe the initial integral.

Replace the original half-cosine transitions at 10–30 and 160–180 ms by 12–22 and 162–172 ms, still with a 150 ms integral of the unit pulse. G1 and G2 refer to the first and second pulse at H = 3. The integrals agree to within 10⁻⁹ mV·ms. The maximum difference between traces at 60 mm is about 12.01 µV from −X and 9.80 µV from +X. The activation, peak and APD90 were measured again. The peak and crossings of both modified native beats are unchanged, including at the boundary. The three artificial templates use a common peak of 100 mV and impose the timing analytically. Interpolation of the sampled templates introduced timing errors below 0.001 ms in the cases tested.

The two pulses yield different waveforms with the same lead integral to numerical precision. This result alone cannot establish a physiological mechanism or a diagnosis. With local pacing, identical kinetics can yield different action potential areas. We measure APD90 from local activation. Measuring recovery from the start of the beat includes the activation delay. Historical descriptions of the excited state may use different criteria.

## Data

- [444 reference settings](svg-reference.csv) include 37 values of λ, two pacing sites and six matched settings. At each of the two boundary definitions the (mm, ms) pairs are (1, 0.1), (1, 0.025) and (0.5, 0.025). direction = +1 means pacing from −X and −1 from +X. shell_mm = 0 leaves the closing parameter unchanged at voxels with any missing neighbor. With shell_mm = 1, the 1 mm shell uses a fixed radial thickness. The reported boundary always uses missing neighbors. Px omits the conductivity factor. Gduration uses a common template with area linear in measured APD90.
- [74 web replays](svg-replay.csv) cover the 37 settings at each site. errG is the maximum absolute difference in mV·ms between sampled trace integrals and projections of local areas. errArea is the largest local area discrepancy in mV·ms. The errCpp columns separate absolute discrepancies in time, voltage, integrated voltage, action potential area and source moment. The interactive page recalculates the selected coarse-grid beat and compares it with a stored C++ solution before enabling trace and cell exports. The two archived APD10 files are available independently. These are implementation checks.
- Cell exports represent symmetry classes. For a volume average, sum values weighted by `multiplicity` and divide by the sum of multiplicities. `Wx_sum` already accounts for all copies. For the plateau replay, sum `Wx_sum × (area_native_mVms − 150 × ramp_drop_mV)`. Time traces contain the complete 800 ms cycle. All overlays use the same bipolar convention.
- [Earlier verification set](svg-verification.csv) covers the original lab. Earlier simulations have their own experimental settings.

## References

- [O’Hara et al., 2011](https://doi.org/10.1371/journal.pcbi.1002061)
- [Wilson et al., 1934](https://www.sciencedirect.com/science/article/pii/S0002870334903033)
- [Global electrical heterogeneity (2016)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5159246/)
- [Geselowitz, 1983](https://pubmed.ncbi.nlm.nih.gov/6826192/) · DOI 10.1109/TBME.1983.325172
- [Mitchell & Schaeffer, 2003](https://pubmed.ncbi.nlm.nih.gov/12909250/) · DOI 10.1016/S0092-8240(03)00041-7
- [Myles et al., 2010](https://pubmed.ncbi.nlm.nih.gov/20889843/)
