# MULE-M 1.7.0. Ventricular gradient

<a id="mule-m-152-ventricular-gradient"></a>
<a id="mule-m-151-ventricular-gradient"></a>
<a id="mule-m-150-ventricular-gradient"></a>
<a id="mule-m-142-ventricular-gradient"></a>
<a id="mule-m-141-ventricular-gradient"></a>
<a id="mule-m-140-ventricular-gradient"></a>
<a id="mule-m-131-ventricular-gradient"></a>

[Español](#español)

1. [Prescribed waveforms](svg.html?lang=en&mode=prescribed&geo=ball&case=flat)
2. [Coupled spheres A and B](svg.html?lang=en&mode=coupled&geo=ball&case=hidden&compare=simple)
3. [Replay](svg-replay.html?lang=en&lambda=1&act=fwd&H=0&control=plateau)
4. [O’Hara–Rudy (44 beats)](ord.html?lang=en)

Steps 1–3 are described below. Step 4 uses a separate ionic model. It shows four archived trajectories during adaptation. A separate [GKr gradient](ord.html?lang=en#gkr) compares opposite pacing sites in a fixed substrate on the first beat. See the [ionic protocol](ord-methods.md) for definitions and numerical checks.

## Question and endpoint

Can a graded change in the plateau reverse the signed integral of a bipolar pseudo-ECG when activation time, peak voltage and APD90 are fixed in every voxel? This is an exploratory numerical test. The plateau change is a mathematical control applied to the calculated voltage field. Only the original beat solves the coupled equations. A change in H does not represent an ion channel intervention.

The primary readout is Gx, the integral of φ(+60 mm) − φ(−60 mm) over beat 3, in mV·ms. Zero Y and Z components follow from reflection symmetry in this geometry. Compare a local minimum with a volume-weighted hemisphere mean and the mean of the outer voxels separately. A short local duration, a short regional mean and a lead-weighted integral are distinct quantities. There is no patient-specific torso or clinical SVG reconstruction.

**Sign conventions.** The positive electrode potential comes first in every bipolar subtraction. ΔAPD90 equals the volume mean for +X minus the volume mean for −X. A positive ΔAPD90 means the −X half has the shorter mean. The “Shorter” column compares the two values in each row. The minimum-side scan uses minimum (−X) minus minimum (+X), so a positive value puts the minimum in +X. The pinned comparison in the first two steps uses current integral minus pinned integral.

## Experiment

1. Prescribe identical time-shifted potentials, inspect the nonzero transient and check the final integral. Compare cases 04 and 05. The prescribed plateau pulse in this experiment has an equivalent width of 90 ms.
2. Solve the coupled Mitchell–Schaeffer monodomain in a 20 mm radius sphere. Pace x < −17 mm, then x > 17 mm with the same 800 ms cycle. Compare A (λ = 0) and B (λ = 1). The parameter τclose changes in the interior. Boundary action potentials can change through coupling. The new beat after changing pacing need not preserve timing.
3. In B, change H from 0 to 3 mV. Compare both pacing sites. At each site, hold the computed beat fixed. Replay the voltage field, then try a common upstroke and recovery, equal areas and restored native areas. Controls that equalize or restore area are mathematical identities of the linear forward operator. They check implementation.
4. Vary λ in steps of 0.05. Values above 1 extend beyond A and B. Brackets connect sampled values and are not estimates of clinical thresholds.

### Sphere B with the missing-neighbor boundary

| Pacing from | Δx (mm) | Δt (ms) | H = 0 | H = 3 mV | Common template |
|---|---:|---:|---:|---:|---:|
| −X | 1 | 0.1 | −5.337 | +2.669 | +6.392 |
| −X | 0.5 | 0.025 | −4.853 | +3.312 | +7.065 |
| +X | 1 | 0.1 | −21.611 | −13.605 | −27.701 |
| +X | 0.5 | 0.025 | −21.019 | −12.853 | −26.929 |

All three rightmost columns are in mV·ms. With a fixed 1 mm protected shell, the finer −X test goes from −5.929 to +2.236. The model-dependent H at zero ranges from 1.783 to 2.184 mV across six settings for B paced from −X. At H = 2 mV the sign is sensitive to resolution. This range measures sensitivity to numerical choices. The six settings reuse deterministic tissue models and cannot provide a statistical confidence interval.

The six rows of the sensitivity table use the same pacing site, λ and lead. Rows 1–3 protect voxels with a missing neighbor. Rows 4–6 repeat the tests with a fixed radial shell 1 mm thick. Compare 1 with 2 or 4 with 5 to reduce Δt from 0.1 to 0.025 ms at Δx = 1 mm. Compare 2 with 3 or 5 with 6 to halve Δx at fixed Δt. In the first triplet the physical thickness of the protected region also changes with Δx. Compare 1 with 4, 2 with 5 or 3 with 6 to change the boundary rule alone.

The table reports Gx at the selected H by linear interpolation of the archived endpoint integrals. On a narrow display each row becomes a list of labeled values in the same order. The λ graph accepts the arrow keys in steps of 0.05, and Home and End select the endpoints.

## Reading the sign

Define `H*` = −Gx(0)/K for the positive K of this lead. A reversal strictly inside the tested range requires −3K < Gx(0) < 0, with H expressed in mV. An endpoint equal to zero has no direction. Both baseline integrals in B are negative. Their magnitudes differ. With pacing from +X, `H*` would be about 8.10 mV on the web grid, outside the tested interval. Do not extrapolate the plateau checks to that amplitude.

A direction is displayed only if the magnitude of the primary value exceeds its largest absolute deviation across the six matched numerical configurations and the reporting floor. Floors are 0.0005 mV·ms for Gx and 0.001 ms for APD differences. This conservative sensitivity screen is an empirical comparison. It does not bound the error against the continuous solution. The displayed single-grid scan is exploratory. Its brackets describe adjacent samples on that grid, including settings that may fail the multi-grid screen. Check the numerical table before interpreting each sign.

For example at λ = 0.95 and H = 2.2 mV from −X, the main grid gives +0.043 mV·ms. Reducing the time step to 0.025 ms changes it to −0.162 mV·ms. No robust reversal should be inferred. Changing the pacing site in the coupled model produces a new voltage field. Holding a chosen beat fixed while changing H is a separate forward calculation.

## Verifying the APD10 decrease

[Open the archived APD10 comparison](svg-replay.html?lang=en&view=apd10) to inspect the measurements without running the simulator. The same table appears below the λ graph in the interactive page. The two downloads contain the original duration measurements for sphere B, beat 3, 800 ms cycle, ±60 mm electrodes, Δx = 1 mm, Δt = 0.1 ms, diffusion 0.2 mm²/ms and the missing-neighbor boundary. They remain fixed when the interactive controls change.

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

Let s = t − AT. Subtract H(1 + x/R)B(s)/2 from each native potential. B rises with a half cosine from 10 to 30 ms, is one until 160 ms, and falls to zero by 180 ms. Its integral is 150 ms. H refers to the theoretical pole. The realized maximum on cell centers at 1 mm is 0.9875 H. The peak precedes the pulse. All corrected plateau voltages exceed 50 mV and the pulse ends before 90% recovery.

For a fixed lead and a window covering the complete beat relative to rest, the time integral is a weighted sum of local areas. The weights sum to zero. A uniform local area is therefore sufficient for cancellation. It is not required, since nonuniform maps can have a zero weighted sum too. Restoring each local area restores the integral by linearity, even when the time traces differ. Equal APD90 alone cannot guarantee either cancellation or the same integral.

Only the imposed area change has a guaranteed constant gradient. The total area can remain nonlinear. The area perturbation is ΔA = −75 H (1 + x/R). For fixed weights, Gx = Σ Wxi Ai and Σ Wxi = 0. Hence Gx(H) = Gx(0) + KH with K = −75 Σ Wxi (1 + xi/R). The intercept changes with the beat. For any one grid and lead geometry the slope is fixed.

In the continuum, the derivative of the bipolar kernel is harmonic inside the ball because both poles are outside. The mean-value property gives the central value 2/d² for its X component. Multiplication by the ball volume, the constant negative area gradient and the factor −κ/(4π) yields K∞ = κ·150 R²/(3d²) = 25/9 ms for κ = 0.5 and d = 60 mm. The [spatial quadrature](svg-geometry.csv) at 1, 0.5, 0.25 and 0.125 mm approaches this slope. Only the operator is tested at the two finest spacings. Full tissue convergence is a separate question.

## Additional numerical controls

[Distance and equal-area tests](svg-controls.csv). Run B at both pacing sites. Keep the 1 mm grid, the 0.1 ms step and the 800 ms cycle. Compare leads at ±45, ±60 and ±90 mm using H = 0 and H = 3 mV. The slope ratio K45/K90 is 3.9852, close to the continuum value of 4. The discrete K is 3.77–4.13% below the continuum prediction. That law applies to the imposed perturbation. It need not describe the initial integral.

Replace the original half-cosine transitions at 10–30 and 160–180 ms by 12–22 and 162–172 ms, still with a 150 ms integral of the unit pulse. G1 and G2 refer to the first and second pulse at H = 3. The integrals agree to within 10⁻⁹ mV·ms. The maximum difference between traces at 60 mm is about 12.01 µV from −X and 9.80 µV from +X. The activation, peak and APD90 were measured again. The peak and crossings of both modified native beats are unchanged, including at the boundary. The three artificial templates use a common peak of 100 mV and impose the timing analytically. Interpolation of the sampled templates introduces small timing errors.

These tests illustrate non-uniqueness of the integrated signal. They establish neither a physiological mechanism nor a diagnosis. Identical kinetics under local pacing need not generate identical areas. APD90 is an operational choice distinct from recovery time measured from the beginning of a beat and from all possible historical definitions of the excited state.

## Data

- [444 reference settings](svg-reference.csv) include 37 values of λ, two pacing sites and six matched settings. At each of the two boundary definitions the (mm, ms) pairs are (1, 0.1), (1, 0.025) and (0.5, 0.025). direction = +1 means pacing from −X and −1 from +X. shell_mm = 0 leaves the closing parameter unchanged at voxels with any missing neighbor. A 1 mm shell uses a fixed radial thickness. The reported boundary always uses missing neighbors. Px omits the conductivity factor. Gduration uses a common template with area linear in measured APD90.
- [74 web replays](svg-replay.csv) cover the 37 settings at each site. errG is the maximum absolute difference in mV·ms between sampled trace integrals and projections of local areas. errArea is the largest local area discrepancy in mV·ms. The errCpp columns separate absolute discrepancies in time, voltage, integrated voltage, action potential area and source moment. The interactive page recalculates the selected coarse-grid beat and compares it with a stored C++ solution before enabling trace and cell exports. The two archived APD10 files are available independently. These are implementation checks.
- Cell exports represent symmetry classes. For a volume average, sum values weighted by `multiplicity` and divide by the sum of multiplicities. `Wx_sum` already accounts for all copies. For the plateau replay, sum `Wx_sum × (area_native_mVms − 150 × ramp_drop_mV)`. Time traces contain the complete 800 ms cycle. All overlays use the same bipolar convention.
- [Earlier verification set](svg-verification.csv) covers the original lab. Earlier simulations have their own experimental settings.

## Español

1. [Potenciales prescritos](svg.html?lang=es&mode=prescribed&geo=ball&case=flat)
2. [Esferas A y B acopladas](svg.html?lang=es&mode=coupled&geo=ball&case=hidden&compare=simple)
3. [Reconstrucción](svg-replay.html?lang=es&lambda=1&act=fwd&H=0&control=plateau)
4. [O’Hara–Rudy (44 latidos)](ord.html?lang=es)

Los tres primeros pasos estudian el gradiente ventricular. El cuarto muestra cuatro series de 44 latidos durante la adaptación en un modelo iónico independiente. El [gradiente de GKr](ord.html?lang=es#gkr) compara dos estímulos opuestos en el primer latido del mismo sustrato. El [protocolo iónico](ord-methods-es.md) detalla las definiciones y comprobaciones numéricas.

### Pregunta y medida principal

¿Puede una reducción gradual de la meseta invertir la integral bipolar conservando la activación, el pico y la APD90 de cada célula? La reducción es un control matemático que se aplica al campo de voltajes ya calculado. Solo el latido original resuelve las ecuaciones acopladas. El cambio de H no representa la acción de un canal iónico.

Gx es la integral de φ(+60 mm) − φ(−60 mm) durante los 800 ms del tercer latido, en mV·ms. Las componentes Y y Z se anulan por simetría en esta esfera. Conviene distinguir entre el mínimo local, la media de cada hemisferio ponderada por volumen, la media de los vóxeles de borde y la integral de la derivación. El modelo carece de torso individualizado y de calibración clínica.

**Orden de las restas.** ΔAPD90 es la media de +X menos la de −X. Si es positiva, la duración media es menor en −X. La columna «Menor» compara los dos valores de cada fila. Para identificar el lado del mínimo se calcula mínimo (−X) menos mínimo (+X). Un resultado positivo sitúa el mínimo en +X. En los pasos 1 y 2, la comparación de trazados resta la integral fijada a la actual.

### Experimento

1. Comprueba la cancelación con ondas idénticas desplazadas en el tiempo. En los casos 04 y 05, observa cómo pueden variar por separado duración y área. En este paso el pulso de meseta tiene una anchura equivalente de 90 ms.
2. En la esfera de 20 mm de radio, el modelo de monodominio de Mitchell–Schaeffer recibe estímulos en x < −17 mm o en x > 17 mm, con un ciclo de 800 ms. Compara los perfiles A (λ = 0) y B (λ = 1). Aunque τclose solo cambia en el interior, el acoplamiento puede alterar los potenciales del borde. En B desde −X, tanto la menor media como el mínimo de APD90 están en +X y Gx es negativo.
3. En B, cambia H de 0 a 3 mV sin cambiar el latido acoplado. Desde −X la integral se invierte. Desde +X, ambos valores son negativos. Compara la plantilla común, el área uniforme y la recuperación de las áreas originales. Cambiar el estímulo genera otro latido acoplado.
4. Varía λ en pasos de 0,05. Por encima de 1 se extrapola la perturbación interior de B. Las flechas del teclado recorren la gráfica. Inicio y Fin seleccionan los extremos. Los intervalos entre muestras se refieren a esta malla y a este estímulo.

### Esfera B con borde definido por vecinos ausentes

| Estímulo desde | Δx (mm) | Δt (ms) | H = 0 | H = 3 mV | Plantilla común |
|---|---:|---:|---:|---:|---:|
| −X | 1 | 0,1 | −5,337 | +2,669 | +6,392 |
| −X | 0,5 | 0,025 | −4,853 | +3,312 | +7,065 |
| +X | 1 | 0,1 | −21,611 | −13,605 | −27,701 |
| +X | 0,5 | 0,025 | −21,019 | −12,853 | −26,929 |

Las tres últimas columnas expresan Gx en mV·ms. Con una capa protegida de 1 mm y la malla fina, el estímulo desde −X da −5,929 y +2,236 mV·ms. En las seis condiciones de B desde −X, el valor de H que anula Gx varía entre 1,783 y 2,184 mV. A H = 2 mV el signo depende de la resolución. Este intervalo describe sensibilidad numérica. Las configuraciones reutilizan un modelo determinista y no permiten estimar un intervalo de confianza estadístico.

La tabla de sensibilidad mantiene fijos el estímulo, λ y la derivación. Las filas 1 a 3 protegen los vóxeles con algún vecino ausente. Las filas 4 a 6 repiten las pruebas con una capa radial de 1 mm. Compara las filas 1 y 2 o 4 y 5 para reducir Δt de 0,1 a 0,025 ms con Δx = 1 mm. Compara 2 y 3 o 5 y 6 para reducir Δx a la mitad con Δt fijo. En las tres primeras filas, el espesor físico del borde también cambia al refinar la malla. Para cambiar solo el criterio de borde, compara 1 con 4, 2 con 5 o 3 con 6. En móvil se muestran las mismas filas con una etiqueta por campo.

### Interpretación del signo

Para K positivo, `H* = −Gx(0)/K`. Para un cruce en el interior del intervalo se necesita −3K < Gx(0) < 0, con H en mV. Importan el signo inicial y la magnitud. En B desde +X, la fórmula daría unos 8,10 mV en la malla de la aplicación. Esa amplitud queda fuera de las pruebas de meseta.

La flecha solo aparece si el valor absoluto en la malla de referencia supera la mayor diferencia absoluta respecto a él en las seis configuraciones y los mínimos de 0,0005 mV·ms para Gx y 0,001 ms para las diferencias de APD90. Es un criterio empírico de sensibilidad que no acota el error frente a la solución continua. Por ejemplo, con λ = 0,95 y H = 2,2 mV desde −X, al reducir Δt a 0,025 ms la integral pasa de +0,043 a −0,162 mV·ms. En estos casos se conserva el valor y se omite la flecha. El cero carece de dirección.

### Cómo comprobar la reducción de APD10

La [comparación de APD10 archivada](svg-replay.html?lang=es&view=apd10) permite consultar y descargar los datos sin iniciar el simulador. La misma tabla aparece bajo la gráfica de λ. Los valores corresponden a la esfera B, tercer latido, ciclo de 800 ms, electrodos a ±60 mm, Δx = 1 mm, Δt = 0,1 ms, difusión de 0,2 mm²/ms y borde definido por vecinos ausentes. Son independientes de los controles interactivos.

1. Descarga `fwd_APD10.csv` para el estímulo desde −X o `rev_APD10.csv` para el estímulo desde +X. Cada archivo contiene 4.416 grupos de simetría. La columna `mass` indica el número de vóxeles por grupo y suma 33.552. Las coordenadas `x,y,z` dan el centro representativo en mm.
2. Ordena `delta10` numéricamente de menor a mayor. Cada fila contiene `APD10_3 − APD10_0` en ms, con H = 3 y 0 mV, respectivamente. Comprueba `APD90_0` y `APD90_3` en la primera fila. Para ambos estímulos, la mayor reducción corresponde a ocho vóxeles equivalentes, representados por x = 19,5, y = −2,5, z = −3,5 mm.
3. Para la sonda de x = 19,5, y = z = 0,5 mm, busca x = 19,5, y = z = −0,5 mm. Ambos puntos son equivalentes por simetría transversal. Los CSV permiten comprobar el orden y las diferencias entre duraciones. No incluyen las muestras de voltaje individuales necesarias para volver a medir los cruces en el vóxel extremo.

| Estímulo desde | Punto | APD10 a 0 mV | APD10 a 3 mV | ΔAPD10 | APD90 en ambos casos |
|---|---|---:|---:|---:|---:|
| −X | Mayor reducción | 141,662640 | 112,797907 | −28,864733 | 276,195735 |
| −X | Sonda | 141,411814 | 112,636648 | −28,775166 | 276,418970 |
| +X | Mayor reducción | 142,896121 | 113,843520 | −29,052601 | 285,752938 |
| +X | Sonda | 142,651962 | 113,684602 | −28,967360 | 285,317159 |

Todas las duraciones se expresan en ms. AT es el cruce ascendente de 50 mV. La APD10 y la APD90 se miden desde AT hasta los cruces descendentes del 90 % y del 10 % del pico local, respectivamente. Se interpola entre muestras contiguas. En la sonda solo se informa de la APD10 si hay un cruce descendente único.

### Comprobación analítica

Con s = t − AT, se resta H(1 + x/R)B(s)/2 a cada potencial original. B sube con medio coseno de 10 a 30 ms, permanece en uno hasta 160 ms y se anula a los 180 ms. Su integral es de 150 ms. El pico precede al pulso. La meseta modificada supera los 50 mV y la corrección termina antes de la repolarización al 90 %. H es la reducción teórica en el polo +X. En los centros de los vóxeles de 1 mm se alcanza como máximo 0,9875 H.

Con pesos de derivación fijos y una ventana que incluye las ondas completas respecto al reposo, Gx = Σ Wxi Ai y Σ Wxi = 0. Un área uniforme basta para cancelar la integral. También pueden cancelarse áreas desiguales cuya suma ponderada sea nula. Restaurar cada área recupera la integral por linealidad aunque los trazados difieran. La APD90 por sí sola no determina la integral.

Solo el cambio impuesto en el área tiene garantizado un gradiente constante. ΔA = −75 H (1 + x/R). Por tanto, Gx(H) = Gx(0) + KH, con K = −75 Σ Wxi (1 + xi/R). En una misma malla y derivación, K es fija. La tabla interpola Gx linealmente entre los extremos archivados de H.

En la esfera continua, la propiedad del valor medio del campo armónico de la derivación da K∞ = κ·150 R²/(3d²) = 25/9 ms para κ = 0,5 y d = 60 mm. La [cuadratura espacial](svg-geometry.csv) da 2,66870 y 2,72180 ms al refinar la malla de 1 a 0,5 mm. Los pasos de 0,25 y 0,125 mm verifican únicamente el operador espacial. No demuestran la convergencia del modelo tisular.

### Controles y archivos

- [Distancia y forma de onda](svg-controls.csv). Alejar los electrodos de ±45 a ±90 mm divide la pendiente por 3,985 frente al factor teórico 4. La fórmula corresponde al cambio impuesto en el área. Los dos pulsos de igual área tienen transiciones en 10–30 y 160–180 ms o en 12–22 y 162–172 ms. A 60 mm los trazados difieren hasta 12,01 µV desde −X y 9,80 µV desde +X. Las integrales coinciden dentro de 10⁻⁹ mV·ms. Se volvieron a medir los cruces y el pico. Las tres plantillas de 100 mV imponen AT y APD90 analíticamente. Los errores de interpolación fueron inferiores a 0,001 ms en los casos probados.
- [444 configuraciones de referencia](svg-reference.csv). Hay 37 valores de λ, dos estímulos y seis configuraciones por par. `direction` vale +1 desde −X y −1 desde +X. `shell_mm` vale 0 para el borde definido por vecinos ausentes y 1 para la capa radial de 1 mm. La media del borde siempre usa el criterio de vecino ausente. Px omite el factor de conductividad. Gduration corresponde a una plantilla con área lineal en APD90.
- [74 reconstrucciones](svg-replay.csv). `errG` es la mayor diferencia absoluta entre las integrales de los trazados y las proyecciones de las áreas locales. `errArea` es la mayor discrepancia de área local. Ambas se expresan en mV·ms. Las columnas `errCpp` separan las diferencias de tiempo, voltaje, integral, área y momento de la fuente. La página interactiva comprueba el latido con la referencia en C++ antes de habilitar los CSV de trazados y células.
- El CSV celular contiene una fila por grupo de simetría. Para la media volumétrica, pondera cada dato por `multiplicity` y divide la suma ponderada por la suma de las multiplicidades. `Wx_sum` ya incluye todas las copias. Para obtener Gx en la reconstrucción de meseta, suma `Wx_sum × (area_native_mVms − 150 × ramp_drop_mV)`. Los trazados incluyen los 800 ms.
- [Verificación del laboratorio inicial](svg-verification.csv). Estas pruebas emplean sus propias configuraciones.

## References / Referencias

- [O’Hara et al., 2011](https://doi.org/10.1371/journal.pcbi.1002061)
- [Wilson et al., 1934](https://www.sciencedirect.com/science/article/pii/S0002870334903033)
- [Global electrical heterogeneity (2016)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5159246/)
- [Geselowitz, 1983](https://doi.org/10.1109/TBME.1983.325172)
- [Mitchell & Schaeffer, 2003](https://doi.org/10.1016/S0092-8240(03)00041-7)
- [Myles et al., 2010](https://pubmed.ncbi.nlm.nih.gov/20889843/)
