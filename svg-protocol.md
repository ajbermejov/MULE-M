# MULE-M 1.3.0 · Ventricular gradient

[Experiment 1](svg.html?lang=en&mode=prescribed&geo=ball&case=flat) · [Experiment 2](svg.html?lang=en&case=hidden&compare=simple) · [Experiment 3](svg-replay.html?lang=en&lambda=1&act=fwd&H=3&control=plateau) · [Experiment 4](ord.html) · [Español](#español)

Steps 1–3 are described below. Step 4 uses a separate ionic model. [O’Hara–Rudy · 44 beats](ord.html) shows four archived trajectories during adaptation. A separate [GKr gradient](ord.html#gkr) compares opposite pacing sites in a fixed substrate on the first beat. See the [ionic protocol](ord-methods.md) for definitions and numerical checks.

## Question and endpoint

Can a graded change in the plateau reverse the signed integral of a bipolar pseudo-ECG when activation time, peak voltage and APD90 are fixed in every voxel? This is an exploratory numerical test. The perturbation is imposed on the calculated voltage field. It does not solve a second ionic or propagation model.

The primary readout is Gx, the integral of φ(+60 mm) − φ(−60 mm) over beat 3, in mV·ms. Zero Y and Z components follow from reflection symmetry in this geometry. Compare a local minimum with a volume-weighted hemisphere mean and the mean of the outer voxels separately. A short local duration, a short regional mean and a lead-weighted integral are distinct quantities. There is no patient-specific torso or clinical SVG reconstruction.

## Experiment

1. Prescribe identical time-shifted potentials, inspect the nonzero transient and check the final integral. Compare cases 04 and 05. The prescribed plateau pulse in this experiment has an equivalent width of 90 ms.
2. Solve the coupled Mitchell–Schaeffer monodomain in a 20 mm radius sphere. Pace x < −17 mm, then x > 17 mm with the same 800 ms cycle. Compare A (λ = 0) and B (λ = 1). The parameter τclose changes in the interior. Boundary action potentials can change through coupling. The new beat after changing pacing need not preserve timing.
3. In B, change H from 0 to 3 mV. Compare both pacing sites. At each site, hold the computed beat fixed. Replay the voltage field, then try a common upstroke and recovery, equal areas and restored native areas. Controls that equalize or restore area are mathematical identities of the linear forward operator. They check implementation.
4. Vary λ in steps of 0.05. Values above 1 extend beyond A and B. Brackets connect sampled values and are not estimates of clinical thresholds.

| B · pacing | Δx (mm) | Δt (ms) | H = 0 | H = 3 mV | Common template |
|---|---:|---:|---:|---:|---:|
| −X | 1 | 0.1 | −5.337 | +2.669 | +6.392 |
| −X | 0.5 | 0.025 | −4.853 | +3.312 | +7.065 |
| +X | 1 | 0.1 | −21.611 | −13.605 | −27.701 |
| +X | 0.5 | 0.025 | −21.019 | −12.853 | −26.929 |

All three rightmost columns are in mV·ms. With a fixed 1 mm protected shell, the finer −X test goes from −5.929 to +2.236. The model-dependent H at zero ranges from 1.783 to 2.184 mV across six settings for B paced from −X. At H = 2 mV the sign is sensitive to resolution. This interval describes numerical sensitivity, not a confidence interval. The tests reuse deterministic tissue models.

## Reading the sign

Define H* = −Gx(0)/K for the positive K of this lead. A reversal strictly inside the tested range requires −3K < Gx(0) < 0, with H expressed in mV. An endpoint equal to zero has no direction. Both baseline integrals in B are negative. Their magnitudes differ. With pacing from +X, H* would be about 8.10 mV on the web grid, outside the tested interval. Do not extrapolate the plateau checks to that amplitude.

A direction is displayed only if the magnitude of the primary value exceeds its largest absolute deviation across the six matched numerical configurations and the reporting floor. Floors are 0.0005 mV·ms for Gx and 0.001 ms for APD differences. This conservative sensitivity screen is an empirical comparison. It does not bound the error against the continuous solution. The displayed single-grid scan is exploratory. Its brackets describe adjacent samples on that grid, including settings that may fail the multi-grid screen. Check the numerical table before interpreting each sign.

For example at λ = 0.95 and H = 2.2 mV from −X, the main grid gives +0.043 mV·ms. Reducing the time step to 0.025 ms changes it to −0.162 mV·ms. No robust reversal should be inferred. Changing the pacing site in the coupled model produces a new voltage field. Holding a chosen beat fixed while changing H is a separate forward calculation.

## Analytic check

Let s = t − AT. Subtract H(1 + x/R)B(s)/2 from each native potential. B rises with a half cosine from 10 to 30 ms, is one until 160 ms, and falls to zero by 180 ms. Its integral is 150 ms. H refers to the theoretical pole. The realized maximum on cell centers at 1 mm is 0.9875 H. The peak precedes the pulse. APD10 measures the time from AT to the downward crossing of 90% of the local peak. It can change. In B paced from −X the largest measured APD10 change at H = 3 mV was −28.865 ms, at a site with APD90 unchanged at 276.196 ms. The displayed probe is a different site. All corrected plateau voltages exceed 50 mV and the pulse ends before 90% recovery. AT is the rising 50 mV crossing. APD90 ends at the downward 10% crossing of the local peak.

Only the imposed area change has a guaranteed constant gradient. The total area can remain nonlinear. The area perturbation is ΔA = −75 H (1 + x/R). For fixed weights, Gx = Σ Wxi Ai and Σ Wxi = 0. Hence Gx(H) = Gx(0) + KH with K = −75 Σ Wxi (1 + xi/R). The intercept changes with the beat. For any one grid and lead geometry the slope is fixed.

In the continuum, the derivative of the bipolar kernel is harmonic inside the ball because both poles are outside. The mean-value property gives the central value 2/d² for its X component. Multiplication by the ball volume, the constant negative area gradient and the factor −κ/(4π) yields K∞ = κ·150 R²/(3d²) = 25/9 ms for κ = 0.5 and d = 60 mm. The independent [spatial quadrature](svg-geometry.csv) at 1, 0.5, 0.25 and 0.125 mm approaches this slope. Only the operator is tested at the two finest spacings. Full tissue convergence is a separate question.

## Additional numerical controls

[Distance and equal-area tests](svg-controls.csv). Run B at both pacing sites. Keep the 1 mm grid, the 0.1 ms step and the 800 ms cycle. Compare leads at ±45, ±60 and ±90 mm using H = 0 and H = 3 mV. The slope ratio K45/K90 is 3.9852, close to the continuum value of 4. The discrete K is 3.77–4.13% below the continuum prediction. That law applies to the imposed perturbation. It need not describe the initial integral.

Replace the original half-cosine transitions at 10–30 and 160–180 ms by 12–22 and 162–172 ms, still with a 150 ms integral of the unit pulse. G1 and G2 refer to the first and second pulse at H = 3. The integrals agree to within 10⁻⁹ mV·ms. The maximum difference between traces at 60 mm is about 12.01 µV from −X and 9.80 µV from +X. The activation, peak and APD90 were measured again. The peak and crossings of both modified native beats are unchanged, including at the boundary. The three artificial templates use a common peak of 100 mV and impose the timing analytically. Interpolation of the sampled templates introduces small timing errors.

These tests illustrate non-uniqueness of the integrated signal. They establish neither a physiological mechanism nor a diagnosis. The original prescribed-waveform control assumes that the observation window captures complete waves relative to rest. Identical area is sufficient, not necessary. Identical kinetics under local pacing need not generate identical areas. APD90 is an operational choice distinct from recovery time measured from the beginning of a beat and from all possible historical definitions of the excited state.

## Data

- [444 reference settings](svg-reference.csv) include 37 values of λ, two pacing sites and six matched settings. At each of the two boundary definitions the (mm, ms) pairs are (1, 0.1), (1, 0.025) and (0.5, 0.025). direction = +1 means pacing from −X and −1 from +X. shell_mm = 0 leaves the closing parameter unchanged at voxels with any missing neighbor. A 1 mm shell uses a fixed radial thickness. The reported boundary always uses missing neighbors. Px omits the conductivity factor. Gduration uses a common template with area linear in measured APD90.
- [74 web replays](svg-replay.csv) cover the 37 settings at each site. errG is the maximum absolute difference in mV·ms between sampled trace integrals and projections of local areas. errArea is the largest local area discrepancy in mV·ms. The errCpp columns separate absolute discrepancies in time, voltage, integrated voltage, action potential area and source moment. The web application recalculates the selected coarse-grid beat and compares it with a stored C++ solution before enabling exports. These are implementation checks.
- Cell exports represent symmetry classes. Multiply by multiplicity for volume averages. Wx_sum already accounts for all copies. For the plateau replay, sum Wx_sum times (area_native_mVms − 150 ramp_drop_mV). Time traces contain the complete 800 ms cycle. All overlays use the same bipolar convention.
- [Earlier verification set](svg-verification.csv) covers the original lab. Earlier simulations have their own experimental settings.

## Español

[Potenciales prescritos](svg.html?lang=es&mode=prescribed&geo=ball&case=flat) · [Esferas A y B](svg.html?lang=es&case=hidden&compare=simple) · [Reconstrucción](svg-replay.html?lang=es&lambda=1&act=fwd&H=3&control=plateau)

La pregunta es si una modificación gradual de la meseta puede invertir la integral bipolar conservando la activación, el pico y la APD90 de cada célula. La intervención se aplica al campo de voltajes ya calculado. El modelo no identifica un canal iónico ni demuestra que el corazón humano responda así.

1. Comprueba la cancelación con ondas idénticas desplazadas en el tiempo. En los casos 04 y 05, observa cómo pueden variar por separado duración y área.
2. Compara los perfiles A y B. En B desde −X, la media y el mínimo de APD90 están en +X y Gx es negativo. Invierte en ambas esferas el estímulo manteniendo el ciclo de 800 ms. El acoplamiento puede cambiar los potenciales al cambiar el lugar de estimulación.
3. En B desde −X, modifica H entre 0 y 3 mV. La reducción comienza después del pico y termina antes del cruce de repolarización al 90 %. Se conservan AT, pico y APD90. Pueden cambiar otros tiempos de repolarización. El mismo latido puede dar integrales de signo opuesto. Al partir de +X, ambas integrales siguen siendo negativas. Al igualar las áreas se cancela la integral y al restaurarlas se recupera por linealidad.
4. Explora λ. Por encima de 1 se extrapola la perturbación interior de B. El barrido y la tabla de sensibilidad separan el efecto de malla, paso temporal y definición de la capa protegida. A H = 2 mV el signo es sensible. El cruce varía entre 1,783 y 2,184 mV en las seis condiciones ensayadas para B desde −X.

La tabla anterior expresa Gx en mV·ms. La pendiente analítica de la corrección en una esfera continua es 25/9 ms. La pendiente calculada pasa de 2,66870 a 2,72180 ms al refinar la malla de 1 a 0,5 mm. Las otras dos mallas solo verifican la cuadratura espacial. Las 444 configuraciones y 74 reconstrucciones reutilizan el modelo y no representan pacientes ni observaciones independientes.

La decisión de mostrar una flecha exige que el valor absoluto en la malla de referencia supere la mayor diferencia absoluta respecto a él en las seis configuraciones, con mínimos de 0,0005 mV·ms para Gx y 0,001 ms para las diferencias de APD90. Es un criterio empírico de sensibilidad. Para un cruce en el interior del intervalo se necesita −3K < Gx(0) < 0. Importan el signo inicial y la magnitud. Por ejemplo, con λ = 0,95 y H = 2,2 mV desde −X, reducir el paso temporal invierte el signo. En esos casos se conserva el valor y se omite la flecha.

[Ensayos adicionales](svg-controls.csv). Alejar los electrodos de ±45 a ±90 mm divide la pendiente por 3,985 frente al factor teórico 4. La fórmula corresponde al cambio impuesto en el área. Para los dos pulsos de igual área, las señales a 60 mm difieren hasta 12,01 µV desde −X y 9,80 µV desde +X y sus integrales coinciden dentro de 10⁻⁹ mV·ms. Se volvieron a medir los cruces y el pico. Las plantillas sintéticas imponen los tiempos de forma analítica y admiten pequeños errores de interpolación al muestrear.

En B desde −X, H = 3 mV, la mayor reducción local de APD10 fue de 28,865 ms en la malla de 1 mm. En ese vóxel, x = 19,5 mm, y = −2,5 mm y z = −3,5 mm, la APD90 se mantuvo en 276,196 ms. La sonda visible corresponde a otro punto. APD10 mide desde la activación hasta el descenso al 90 % del pico y APD90 hasta el descenso al 10 %. Los tres tiempos objetivo de activación de las plantillas coinciden analíticamente con AT. La interpolación de las plantillas muestreadas introduce diferencias de AT y APD90 inferiores a 0,001 ms en los casos probados.

El [cuarto paso](ord.html) muestra cuatro series de 44 latidos durante la adaptación en un modelo iónico independiente. El [protocolo iónico](ord-methods.md) detalla las definiciones y comprobaciones numéricas.

## References / Referencias

[O’Hara et al., 2011](https://doi.org/10.1371/journal.pcbi.1002061)


[Wilson et al., 1934](https://www.sciencedirect.com/science/article/pii/S0002870334903033) · [Global electrical heterogeneity (2016)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5159246/) · [Geselowitz, 1983](https://doi.org/10.1109/TBME.1983.325172) · [Mitchell & Schaeffer, 2003](https://doi.org/10.1016/S0092-8240(03)00041-7) · [Myles et al., 2010](https://pubmed.ncbi.nlm.nih.gov/20889843/)
