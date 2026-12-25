# MULE-M 1.6.0 (I11-A)

<a id="mule-m-152-i11-a"></a>
<a id="mule-m-151-i11-a"></a>
<a id="mule-m-150-i11-a"></a>
<a id="mule-m-142-i11-a"></a>
<a id="mule-m-141-i11-a"></a>
<a id="mule-m-140-i11-a"></a>
<a id="mule-m-131-i11-a"></a>
<a id="mule-m-122-i11-a"></a>
<a id="mule-m-121-i11-a"></a>

[Libros y ejercicios](manual/README.md) &nbsp; [Books and exercises](manual/README.en.md) &nbsp; [v1.2.0](https://github.com/ajbermejov/MULE-M/releases/tag/v1.2.0)

[Español](#es) &nbsp; [English](#en) &nbsp; [I11-A](I11.md) &nbsp; [Licencias / Licences](mule/LICENCIAS.txt)

<a id="es"></a>

## Cotas y sensibilidad

[Comparar los pares](https://ajbermejov.github.io/MULE-M/investigacion.html?lang=es) &nbsp; [Medir la onda T](https://ajbermejov.github.io/MULE-M/identificabilidad.html?lang=es&mode=cell)

La pregunta se refiere al conjunto finito de cuatro ejes de I11-A, sobre KCL 01 y con activación común. Buscamos si dos mapas pueden diferir en al menos 10 ms de RMS integral de recuperación y, a la vez, respetar el margen de RMS eléctrica en **cada** una de las doce derivaciones. Las señales se comparan en 161 muestras de 180 a 500 ms, incluidos ambos extremos. Los umbrales son exploratorios y carecen de interpretación clínica directa.

<a id="qué-se-sabe-sobre-el-máximo"></a>

### Cotas de la RMS integral máxima para cada margen eléctrico

M es la mayor RMS integral entre los pares compatibles. Para cada par, D es la RMS nodal ponderada y H la RMS integral. La tabla muestra ambas medidas aproximadas para el par compatible con mayor D. El intervalo de M se redondea hacia fuera.

| Margen | Pares | D (ms) | H (ms) | Intervalo de M (ms) | ¿M ≥ 10 ms? |
|---|---:|---:|---:|---|---|
| 25 µV | 35 | 5,18658 | 4,48318 | 4,48317 ≤ M ≤ 4,71978 | No |
| 50 µV | 450 | 10,20211 | 8,93757 | 8,93756 ≤ M ≤ 9,42284 | No |
| 75 µV | 1.759 | 16,42727 | 14,15010 | 14,15010 ≤ M ≤ 15,20712 | Sí |

A 50 µV el par Q supera los 10 ms nodales y queda por debajo en la medida integral. La cota superior de M descarta que otro par compatible alcance los 10 ms integrales en este conjunto.

El margen mínimo E\* necesario para alcanzar 10 ms integrales satisface **50 < E\* ≤ 63,23361 µV**. El extremo inferior es abierto porque el conjunto es finito y M a 50 µV es menor que 10 ms. La cota superior procede de un par con 15,05485 ms nodales y 13,06342 ms integrales. En la vista del ejemplo inverso se usa un margen ilustrativo de 60 µV. Con ocho canales el máximo es 57,05 µV en V5. Con doce pasa a 63,23 µV en III. Esa selección no proporciona el máximo integral a 60 µV.

### Mapa y control matemático

La diferencia de recuperación es x = Fu. El vector u contiene las diferencias de cuatro coeficientes en ms. Se usa F centrada tal como está almacenada. La recuperación de cada mapa es activación + 280 ms + F aplicado a sus coeficientes. En cada tetraedro de peso p (volumen relativo) se calculan dos aportes en ms².

- Aporte a H² de la interpolación lineal de x, igual a p[(Σxᵢ)² + Σxᵢ²]/20.
- Aporte a Dᵥ² − H², igual a p Σ(i<j)(xᵢ − xⱼ)²/20, sumado sobre las seis aristas. Dᵥ usa masas geométricas, con un cuarto del volumen relativo de cada tetraedro por vértice.

Al sumar los 6.066 elementos se recuperan los cuadrados globales. La identidad por aristas es exacta para Dᵥ. Las masas nodales guardadas para D se redondearon al exportarlas. Se comprueba que la discrepancia en la igualdad de cuadrados para los ejemplos es inferior a 10⁻⁸ ms². El corte modifica la parte visible de la malla. Los totales siguen incluyendo todo el volumen. Las caras muestran el aporte de su elemento, con sombreado. Los mapas A y B usan la misma escala.

Sean N = Fᵀ diag(mass) F y B la matriz de la forma cuadrática H². Con q = 0,99753204, los cuatro menores principales sucesivos de q²N − B son positivos para los decimales archivados, verificados con aritmética entera. Así, H ≤ qD y el máximo nodal guardado da un techo para M. El par que alcanza ese máximo aporta un ejemplo y, por tanto, un suelo para M. El certificado comprueba las formas cuadráticas. Se supone que los máximos nodales archivados en 1.1.1, redondeados hacia arriba, acotan D para todos los pares compatibles y que son correctos los errores eléctricos de los pares usados como testigos. Los recuentos y la clasificación eléctrica se conservan de esa versión. El resultado depende del conjunto finito, la malla, la base y la activación prescrita.

### Cómo se afina la cota superior

La RMS de una diferencia de señales sin restar su media es al menos el valor absoluto de esa media. Esta desigualdad permite descartar pares sin reconstruir sus señales.

Para u = a − b, la diferencia de recuperaciones nodales es Fu. Las dos activaciones coinciden. En la plantilla I11-A, las dos rampas de repolarización tienen la misma forma y duran 60 ms. Para todos los coeficientes del diseño, las transiciones completas quedan entre 179 y 501 ms. La integral de la diferencia de las dos rampas normalizadas, con el signo de la señal A − B, es el desplazamiento Fu. Por tanto, el vector de medias continuas en µV es

**μ = (100 000 / 322) L T F u.**

T proyecta los potenciales nodales sobre los diez contactos y L construye las doce derivaciones. El factor 100 000 convierte la amplitud de 100 mV en µV. Las 161 muestras de 180 a 500 ms son los puntos medios de intervalos de 2 ms que cubren 322 ms. La derivada de la rampa truncada es Lipschitz con constante K = π²/(2 × 60²) ms⁻². Para cada rampa, el error de integración en un intervalo de anchura h es como máximo K h³/24. Con dos rampas, h = 2 ms y la máxima suma absoluta por fila ‖LT‖∞ < 0,087, el error de la media por derivación es inferior a 100 000 × 0,087 × 2K h²/24 < 5 µV.

Para un margen ε, se conservan provisionalmente los pares con D a lo sumo igual al máximo nodal archivado redondeado hacia arriba a cinco decimales y ‖μ‖∞ ≤ ε + 5 µV. El máximo de H sobre este conjunto da otra cota superior. La tabla usa la menor de las dos cotas superiores con redondeo hacia fuera. Los 5 µV cubren la discretización temporal de la media y mantienen intacto el criterio de compatibilidad eléctrica.

A 50 µV, D ≤ 10,20212 ms deja 21 096 pares. De ellos, 44 tienen H ≥ 10 ms y en todos ‖μ‖∞ supera 70 µV. La condición ‖μ‖∞ ≤ 55 µV deja 7 425 candidatos entre los 21 096. Su H máxima es 9,422832… ms. Los 450 compatibles del archivo están dentro de ese conjunto bajo las hipótesis indicadas. El argumento se limita a la plantilla I11-A y a los doce canales. Los perfiles celulares ORd del módulo 01 tienen otra forma de onda.

El archivo [cotas.json](cotas.json) permite reproducir las cotas superiores de M y los recuentos filtrados sin reconstruir el ECG. Incluye los pares testigo para las cotas inferiores y el ejemplo inverso de 15 ms que acota E\* por arriba. Las matrices se expresan como numeradores enteros en texto divididos por un denominador común. Forma las 56 616 parejas sin repetición de las 337 filas de `grid_ms` y añade las 19 de `extra_pairs_ms` sin cruzarlas. Para cada diferencia u, calcula D² = uᵀNu, H² = uᵀBu y μ = Cu, con C en `C_uV_per_ms`. Compara D² con el cuadrado de `nodal_cap_ms` y la mayor componente absoluta de μ con ε + 5. Toma la raíz del máximo H² retenido y redondea hacia arriba a cinco decimales. Los recuentos en `archived_counts` proceden del estudio eléctrico inicial.

### Derivaciones y sensibilidad

La RMS agrupada es la raíz del promedio de los cuadrados de las RMS por derivación. El criterio eléctrico usa el máximo. El saldo es el margen menos ese máximo. Las casillas modifican los cálculos para el par mostrado y mantienen fijas las cotas de doce canales. Las ocho derivaciones son I, II y V1–V6. A 25 µV, 55 pares cumplen en ocho y 35 en doce. Al retirar solo V5 de las doce se admiten 15 más. La omisión es una comparación de canales calculados con los mismos electrodos.

La matriz compara por separado P a 25 µV o Q a 50 µV con sus siete variantes. Cada fila usa las doce derivaciones. Para Q, el desplazamiento nominal de los objetivos precordiales en 10 mm eleva el máximo de 49,62 a 61,65 µV. El saldo cambia de +0,38 a −11,65 µV. La indicación de cambio se refiere a la compatibilidad eléctrica. Se muestra «Sin dato» cuando no se ha verificado H para la variante. Estas condiciones no estiman probabilidades poblacionales.

### Cursores de la onda T

En el módulo 01, abre una derivación y pulsa **Medir Δ**. La comparación usa los perfiles visibles y una referencia de 0 µV en 180–560 ms, con paso de 2 ms. El modo absoluto conserva el signo del primer pico de mayor módulo, incluidos los extremos de la ventana. En los modos de polaridad se exige un extremo global interior del signo elegido. Solo en estos dos modos, si dos muestras están a 10⁻⁹ µV o menos del extremo, la selección se considera ambigua. También se identifican y excluyen los picos del borde y los ausentes en esos modos. Se omiten las diferencias que necesitan un pico inválido.

Los cursores miden B − A. La diferencia entre perfiles sigue el orden escrito en la tabla. En aVF, tercio exterior y fondo Epi, M − Endo da +82 ms y +171,13 µV con el criterio absoluto. Los picos tienen signos opuestos. La diferencia temporal de superficie no equivale a ΔAPD90. La anchura se mide entre los cruces más próximos de la mitad del pico firmado, por interpolación lineal. Si falta un cruce, queda sin valor. Las áreas firmada y absoluta abarcan toda la ventana. La integración lineal separa los segmentos que cruzan el cero.

### Archivos y procedencia

Las figuras SVG y PNG corresponden a la vista elegida. El SVG del mapa contiene la imagen ráster de la malla con leyenda vectorial. Los CSV usan punto decimal y secciones con cabeceras propias. En el estudio se incluyen las contribuciones de todos los elementos. El campo `margin_uV` corresponde al escenario. La matriz conserva su propio margen (P, 25 µV o Q, 50 µV), identificado por `reference_margin_uV` en CSV y `sensitivity_margin_uV` en JSON. Cada condición declara su paso en `condition_step_ms`. Los campos `min_lo_open` en CSV y `minimum_lower_open` en JSON indican que el extremo inferior de E\* está excluido. La sesión JSON se abre en el mismo módulo. En el módulo 01 usa **Importar**. Las señales de los perfiles se comprueban frente al archivo de referencia y se vuelven a calcular las medidas. Las sesiones de 1.1.0 y 1.1.1 se abren en sus visores originales.

El estudio lee los resúmenes de 1.1.1 y las trazas de P y Q conservadas en sesiones 1.1.0. Se contrastaron la malla, los parámetros, la recuperación y las doce RMS con 1.1.1. El margen de la sesión antigua era 25 µV. El margen seleccionado aquí se aplica a los mismos errores guardados. Los demás ejemplos incluyen RMS por derivación. Los datos se procesan en el navegador. La malla procede de [Whole Torso Computational Models 1.0, caso 01](https://doi.org/10.5281/zenodo.7253863), de Shuang Qian y Martin Bishop, bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se remalló, se convirtieron las coordenadas y se derivaron campos ventriculares y proyecciones a diez contactos. Véanse [KCL](KCL.md) y [avisos de terceros](mule/AVISOS.md).

<a id="en"></a>

## Bounds and sensitivity

[Compare pairs](https://ajbermejov.github.io/MULE-M/investigacion.html?lang=en) &nbsp; [Measure the T wave](https://ajbermejov.github.io/MULE-M/identificabilidad.html?lang=en&mode=cell)

For the finite four-axis I11-A set on KCL 01 with shared activation, can two maps have an integral recovery RMS difference of at least 10 ms while keeping electrical RMS within the margin in **every** lead? The electrical window contains 161 samples from 180 to 500 ms inclusive. These exploratory criteria have no direct clinical interpretation.

<a id="what-the-maximum-tells-us"></a>

### Bounds on the maximum integral RMS at each electrical tolerance

M denotes the highest integral RMS among compatible pairs. For each pair, D is the weighted nodal RMS and H is the integral RMS. The table gives both approximate values for the compatible pair with the largest D. The bounds on M are rounded outwards.

| Margin | Pairs | D (ms) | H (ms) | Range for M (ms) | M ≥ 10 ms? |
|---|---:|---:|---:|---|---|
| 25 µV | 35 | 5.18658 | 4.48318 | 4.48317 ≤ M ≤ 4.71978 | No |
| 50 µV | 450 | 10.20211 | 8.93757 | 8.93756 ≤ M ≤ 9.42284 | No |
| 75 µV | 1,759 | 16.42727 | 14.15010 | 14.15010 ≤ M ≤ 15.20712 | Yes |

At 50 µV, Q exceeds 10 ms in nodal RMS and falls short in integral RMS. The upper bound on M rules out any compatible pair reaching 10 ms integral RMS in this set.

The minimum electrical margin E\* for 10 ms integral RMS satisfies **50 < E\* ≤ 63.23361 µV**. The lower endpoint is open because the set is finite and M at 50 µV is below 10 ms. The upper bound comes from a pair with 15.05485 ms nodal and 13.06342 ms integral RMS. The inverse example uses 60 µV to illustrate the effect of lead selection. The largest RMS is 57.05 µV in V5 with eight leads and 63.23 µV in III with twelve. This example does not give the maximum integral RMS at 60 µV.

### Map and mathematical checks

The recovery difference is x = Fu, where u contains four coefficient differences in ms. We use the archived centred matrix F. Each recovery field equals activation + 280 ms + F applied to its coefficients. Each tetrahedron with relative volume p contributes two terms in ms².

- Its contribution to H² for the linearly interpolated field is p[(Σxᵢ)² + Σxᵢ²]/20.
- Its contribution to Dᵥ² − H² is p Σ(i<j)(xᵢ − xⱼ)²/20 over all six edges. Dᵥ uses geometric nodal masses, one fourth of the relative element volume at each vertex.

The 6,066 elements sum to the global squared quantities. The edge identity is exact for Dᵥ. The archived masses used for D carry rounding error. The residual in the squared identity is checked to be below 10⁻⁸ ms² for the examples. The section controls visibility. Totals always cover the entire volume. Surface shading is applied to element colours. Maps A and B share a scale.

Let N = Fᵀ diag(mass) F and let B represent H². For q = 0.99753204, the four leading principal minors of q²N − B are positive, checked using integer arithmetic on the archived decimals. Hence H ≤ qD. The archived maximum of D provides a ceiling for M, and the pair reaching it provides a lower bound. The certificate verifies the quadratic forms. We assume that the nodal maxima archived in 1.1.1, rounded upwards, bound D for all compatible pairs and that the electrical errors of the witness pairs are correct. Counts and electrical classifications are retained from that version. This argument depends on the finite set, mesh, basis and prescribed activation.

### Tightening the upper bound

The uncentred RMS of a signal difference is at least the absolute value of its mean. This gives a necessary test without reconstructing the waveforms.

For u = a − b the nodal recovery difference is Fu. Both activations coincide. In the I11-A template both repolarisation ramps have the same shape and last 60 ms. The full transitions lie between 179 and 501 ms for every design coefficient vector. Integrating the difference of the two normalised ramps with the sign of signal A − B gives the shift Fu. The vector of continuous means in µV is therefore

**μ = (100 000 / 322) L T F u.**

T projects nodal potentials onto ten contacts and L forms the twelve leads. The factor 100 000 converts the 100 mV amplitude to µV. The 161 samples from 180 to 500 ms are the midpoints of 2 ms intervals covering 322 ms. The clipped ramp has a Lipschitz derivative with constant K = π²/(2 × 60²) ms⁻². For each ramp the integration error on an interval of width h is at most K h³/24. With two ramps, h = 2 ms and the largest absolute row sum ‖LT‖∞ < 0.087, the error in each lead mean is less than 100 000 × 0.087 × 2K h²/24 < 5 µV.

For margin ε, retain candidate pairs with D at most the archived nodal maximum rounded upwards to five decimal places and ‖μ‖∞ ≤ ε + 5 µV. The largest H over this set gives another upper bound. The table uses the smaller of the two upper bounds rounded outwards. The 5 µV allowance covers time discretisation of the mean and leaves the electrical acceptance criterion unchanged.

At 50 µV, D ≤ 10.20212 ms leaves 21,096 pairs. Of these, 44 have H ≥ 10 ms and all have ‖μ‖∞ above 70 µV. Applying ‖μ‖∞ ≤ 55 µV to the 21,096 pairs leaves 7,425 candidates. Their largest H is 9.422832… ms. Under the stated assumptions this set contains the 450 compatible pairs in the archive. The argument applies to the I11-A template and all twelve leads. The ORd cell profiles in module 01 use a different waveform.

The [cotas.json](cotas.json) file allows replication of the upper bounds on M and the filtered counts without reconstructing the ECG. It includes the witnesses for the lower bounds and the 15 ms inverse example giving the upper bound on E\*. Each matrix uses integer numerator strings and a common denominator. Form all 56,616 unordered pairs of distinct rows of `grid_ms` and add the 19 pairs in `extra_pairs_ms` individually. For each difference u, compute D² = uᵀNu, H² = uᵀBu and μ = Cu using `C_uV_per_ms` for C. Compare D² with the square of `nodal_cap_ms` and the largest absolute component of μ with ε + 5. Take the square root of the largest retained H² and round upwards to five decimal places. Counts in `archived_counts` come from the original electrical study.

### Leads and sensitivity

Pooled RMS is the square root of the mean of squared lead RMS values. The maximum decides electrical compatibility. Headroom is the margin minus that maximum. Checkboxes change the current pair comparison while the bounds retain all twelve leads. The eight leads are I, II and V1–V6. At 25 µV, 55 pairs qualify with eight and 35 with twelve. Omitting V5 alone from twelve admits 15 additional pairs. Omission retains all electrodes.

The matrix compares P at 25 µV or Q at 50 µV against seven variants using twelve leads. For Q, moving nominal chest targets by 10 mm increases the maximum from 49.62 to 61.65 µV. Headroom changes from +0.38 to −11.65 µV. The “Changed” column refers to electrical compatibility. Unverified integral values appear as “No data”. These conditions do not estimate population probabilities.

### T-wave cursors

In module 01, open a lead and select **Measure Δ**. Measurements use visible profiles, a 0 µV reference and a 180–560 ms window at 2 ms intervals. Absolute mode keeps the signed first largest absolute sample, including endpoints. Polarity modes require a unique interior global extremum of the chosen sign. Only in these two modes, two or more samples within 10⁻⁹ µV of the extremum count as a tie. Missing peaks, ties and endpoints are flagged and excluded in these modes. Differences requiring such a peak are unavailable.

Cursors measure B − A. Profile differences follow the table order. In aVF with the outer third and Epi background, M − Endo gives +82 ms and +171.13 µV in absolute mode. These peaks have opposite signs. The surface time difference is distinct from ΔAPD90. Width uses the closest crossings at half the signed peak by linear interpolation. Both crossings must exist. Signed and absolute areas cover the full window, splitting linearly interpolated segments at zero crossings.

### Files and provenance

SVG and PNG figures reflect the selected view. The map SVG embeds a raster rendering with a vector legend. CSV sections have individual headers and use decimal points. The study exports all element contributions. The `margin_uV` field refers to the scenario. The matrix has its own margin (P at 25 µV or Q at 50 µV), recorded as `reference_margin_uV` in CSV and `sensitivity_margin_uV` in JSON. Each condition reports its time step in `condition_step_ms`. The fields `min_lo_open` in CSV and `minimum_lower_open` in JSON mark the lower endpoint of the interval for E\* as excluded. Restore JSON sessions in the same module. Use **Import** in module 01, where profile signals are checked against the archive and measurements are recomputed. Versions 1.1.0 and 1.1.1 remain readable in their respective viewers.

The study uses 1.1.1 summaries and P and Q traces saved in 1.1.0 sessions. Mesh, parameters, recovery and all twelve RMS values were checked against 1.1.1. The original session margin was 25 µV. The current margin is applied to those same stored errors. Other examples have lead RMS values. Processing stays in the browser. The mesh derives from [Whole Torso Computational Models 1.0, case 01](https://doi.org/10.5281/zenodo.7253863) by Shuang Qian and Martin Bishop, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes include remeshing, coordinate conversion, ventricular fields and projection to ten contacts. See [KCL](KCL.md) and [third-party notices](mule/AVISOS.md).

### Source identifiers / Identificadores de origen

- [MULE-M v1.1.1](https://github.com/ajbermejov/MULE-M/releases/tag/v1.1.1)  ZIP SHA-256 `1e5dba2b72e8d78120c9298621e581e91811f27d5f0340ba5dd0683fd2d121ff`
- I11 JSON SHA-256 `215948c2ea9f6c314308eceb7be60d4f6c341b683d38dc8696a835d155c02e0e`
- KCL 01 SHA-256 `7757c208e921a7fd069ae263b9c4440665bf2c527ca2c8e3e4feecb47428aaad`
- `search.four.curve`, `search.four.inverse`, `search.four.newly_compatible_on_omission`, `verification.records`
