# MULE-M · Convergencia espacial del bidominio

[English](#english) · [Estudio anterior](CONVERGENCIA.md) · [Criterio](results/espacial/decision.csv) · [Mallas](results/espacial/mallas.csv) · [Series](results/espacial/series.csv) · [Pares](results/espacial/convergencia.csv) · [Derivaciones](results/espacial/por_derivacion.csv) · [Módulos 11–20](results/espacial/comparacion.csv)

**Estado del cálculo.** El ECG dinámico sigue dependiendo de la discretización. El ensayo exige dos refinamientos espaciales consecutivos con un cambio inferior al 2 % en el ECG conjunto, activación auricular y ventricular de al menos el 95 % y residuo relativo máximo inferior a $10^{-8}$. Ninguna de las dos series que refinan corazón y conductor satisface el criterio. La repetición de los ajustes en L1 mide su sensibilidad al cambio de malla.

## Qué se mantiene fijo

Cada anatomía conserva su dominio tetraédrico de partida L0, de espaciado cardíaco nominal de 7,5 mm. Las coordenadas de los electrodos, sus pesos de interpolación, las fibras, la asignación de materiales y los sitios de estimulación se heredan del elemento padre. En las geometrías adaptadas, la subdivisión se hace después de aplicar la deformación. Los grados de libertad intracelulares auriculares y ventriculares permanecen separados aunque coincidan en el espacio. El potencial extracelular es común.

La marca inicial del estímulo se define en los nodos de L0. Cada nuevo vértice recibe el valor medio de los extremos de su arista dentro de la misma cámara. Si $P$ interpola un campo lineal a trozos y $M$ es la matriz de masa diagonal por suma de filas, $\mathbf{1}^{T}M_fPs=\mathbf{1}^{T}M_cs$. La integral de cada pulso se conserva al subdividir una geometría fija. En el caso basal, los volúmenes efectivos auricular y ventricular son 1,351 y 21,749 mL en KCL 01 y 3,399 y 16,621 mL en Gerach. Se mantiene la aproximación original de las zonas de estimulación.

| Rama | Construcción | Índice en los archivos |
|---|---|---|
| L0–L4 | En cada barrido se bisecan aristas largas e incidentes en uno o más tetraedros. Se divide toda la estrella de cada arista y se permite un solo corte por elemento y barrido. | 0–4 |
| U1 | Partiendo de L0, los seis puntos medios y la diagonal más corta del octaedro central dan ocho tetraedros por elemento. | 8 |
| B1–B7 | Se parte de L0 y se excluyen las aristas que pertenecen a cualquier tetraedro de tejido cardíaco. Se vuelve a resolver el bidominio dinámico en cada barrido. | 11–17 |

Para la bisección se propone la arista más larga de cada elemento. Se descartan las candidatas de longitud inferior al 90 % del diámetro máximo entre los elementos incidentes. Se procesan en orden decreciente de longitud. Los diámetros se miden por la arista de mayor longitud. El diámetro cuadrático medio de los tetraedros cardíacos $h_\mathrm{rms}=(\sum_e |T_e| h_e^2/\sum_e |T_e|)^{1/2}$ se pondera por volumen. En KCL 01 baja de 7,52 a 5,88 mm en L4 y a 3,76 mm en U1. El máximo de L4 aún supera 7,47 mm. L4 y U1 pertenecen a ramas distintas. No se asigna un orden de Richardson.

## Señales y estabilidad

Cada uno de los [46 ECG sintéticos](results/espacial/ondas/index.html) contiene 801 muestras por derivación entre 0 y 800 ms. El código `baseline` identifica el modelo basal y `frozen` el vector elegido en el ajuste poblacional anterior. Los 52 pares incluyen cambios de malla y de paso temporal. El cambio principal es $\|Y_c-Y_f\|_F/\|Y_f\|_F$, sin desplazar trazados, centrar ni ajustar ganancias. El campo `shifted_L2_diagnostic` usa el primer cruce ventricular y queda fuera de la decisión.

| Par espacial | KCL · 0,25 ms | Gerach · 0,25 ms | KCL · 0,125 ms | Gerach · 0,125 ms |
|---|---:|---:|---:|---:|
| L0–L1 | 48,69 % | 16,49 % | 48,60 % | 16,44 % |
| L1–L2 | 31,50 % | 20,73 % | 31,41 % | 20,67 % |
| L2–L3 | 23,00 % | 15,57 % | 22,94 % | 15,52 % |
| L3–L4 | 21,63 % | 30,23 % | 21,48 % | 30,08 % |
| L0–U1 | 78,73 % | 65,46 % | 78,54 % | 65,20 % |

En el estudio pasivo, los dos últimos cambios fueron 4,61 % y 4,14 % en KCL y 1,82 % y 0,80 % en Gerach. Gerach cumplió el criterio de cambio en esta rama con el miocardio fijo. Esta comprobación solo informa sobre el conductor pasivo de esa geometría. Con los parámetros poblacionales congelados, los cambios L0–L1 y L1–L2 fueron del 22,79 % y 12,17 % en KCL y del 13,03 % y 13,25 % en Gerach.

La reacción usa Mitchell–Schaeffer y subpasos de hasta 0,0625 ms. El flujo extrapolado y el cruce auriculoventricular interpolado se describen en el [protocolo temporal](CONVERGENCIA.md). Si la cota inicial por suma de valores absolutos no basta, se comprueba la norma infinito tras un escalado diagonal positivo. Para $D=1000\Delta t M^{-1}K_i/(\beta C_m)$ y $p>0$, el radio espectral está acotado por $\max_i (|D|p)_i/p_i$. Se prueban hasta 16 escalados positivos. Cada uno constituye una cota por sí mismo. Se exige un valor estrictamente inferior a uno. La comprobación controla la difusión aislada. El sistema acoplado también se ensaya reduciendo el paso temporal.

[Controles del ajuste](results/espacial/estabilidad.csv) · [Comparación con los ECG archivados](results/espacial/reproduccion.csv) · [Parámetros poblacionales](results/espacial/selection.json)

## Qué cambia en el campo y en la propagación

Sea $H$ el operador lineal que transforma el voltaje de membrana en doce derivaciones en una malla fija. Para cada instante se calcula la señal intermedia $H_f P V_c$ aplicando el operador de la malla fina al voltaje interpolado de la gruesa. Se usan campos recíprocos de diferencias de potencial entre contactos. La identidad

$$
Y_f-Y_c=(H_fP-H_c)V_c+H_f(V_f-PV_c)
$$

separa el cambio de transferencia y el cambio en la evolución eléctrica, que incluye la respuesta a la realimentación extracelular. El resultado depende del orden de sustitución. Los porcentajes no se suman. Para reconstruir el cuadrado de la norma conjunta hay que añadir el producto cruzado normalizado, `cross_term`. El CSV directo redondea a precisión simple los potenciales nodales antes de muestrear los electrodos. El cálculo recíproco usa doble precisión. La diferencia se recoge en `reciprocity_L2`.

[Diez sustituciones](results/espacial/transferencia.csv) · [Trazados intermedios](results/espacial/transferencia/index.html)

Entre L3 y L4, con un paso de 0,25 ms, la transferencia cambia un 3,49 % en KCL y un 1,40 % en Gerach. El término asociado a la evolución eléctrica tiene una norma relativa del 21,77 % y del 30,52 %, respectivamente. En los diez pares, ese término es el mayor. Una mayor precisión en la resolución del sistema lineal por sí sola resulta insuficiente.

## Ajuste y evaluación

El módulo 10 muestra las series archivadas y permite calcular L0 y L1 en KCL 01. El módulo 11 dispone de L1 para las dos anatomías. Las exportaciones indican la subdivisión y el espaciado de partida. En los módulos 11–20 la tabla de comparación reúne las tres versiones y la diferencia entre L1 y L0. El módulo 16 permite examinar los cinco registros por separado, con ambas fuentes de imagen y con ocho o doce derivaciones.

Las dos búsquedas de 20 propuestas en L1 eligieron los mismos vectores poblacionales que en L0. Tras el ajuste conjunto, la diferencia media de RMSE de KCL 01 menos Gerach fue +2,18 µV con imágenes de Gerach y −20,01 µV con imágenes de KCL 01. Al dar el mismo peso a cada origen, la diferencia fue −8,92 µV. En el estudio original era +2,24 µV y en L0, −9,88 µV.

Se usan diez ECG de PTB-XL. Cinco intervienen en el ajuste poblacional y cinco en la evaluación, con ventanas separadas para las fases individuales. Los mismos cinco registros se han examinado en varias versiones. Las imágenes de RM y TAC son sintéticas y no corresponden a los participantes. Las asignaciones de sedes, países y fechas son simuladas. El análisis es exploratorio y carece de validación clínica independiente.

[Por registro](results/espacial/por_registro.csv) · [Contrastes](results/espacial/contrastes.csv) · [Sensibilidad](results/espacial/sensibilidad.csv) · [Factorial](results/espacial/factorial.csv) · [Derechos](DERECHOS.md) · [Datos](mule/LICENCIAS.txt)

## English

**The dynamic ECG remains sensitive to spatial resolution.** The [joint test](results/espacial/decision.csv) requires two successive spatial changes below 2% in the unaligned twelve-lead signal, atrial and ventricular activation of at least 95% each and peak relative field residual below $10^{-8}$. Neither joint series qualifies. L1 fitting is a sensitivity experiment.

L0 retains the 7.5 mm parent mesh for each anatomy. L1–L4 use conforming edge bisections. We nominate the longest edge per tetrahedron, retain candidates at least 90% as long as the greatest incident diameter and process them in descending length order. Each cut affects every incident cell. A cell can be cut once per sweep. B1–B7 start independently at L0 and exclude any edge belonging to cardiac tissue. U1 inserts all six midpoints per L0 tetrahedron and splits the central octahedron along its shortest diagonal. File indices 0–4, 11–17 and 8 identify these branches. We report the maximum and the volume-weighted RMS of the longest cardiac edge. The sweeps do not correspond to uniform halvings.

Materials, fibres, skin stencils and pacing sites are inherited. Deformation precedes subdivision in fitted geometries. Interpolation of the P1 stimulation masks conserves their integrals with row-sum lumped mass. Atrial and ventricular degrees of freedom remain distinct at shared nodes. The extrapolated flux integrator uses Mitchell–Schaeffer kinetics and reaction steps up to 0.0625 ms. When the initial row-sum bound is inconclusive, a positive diagonal similarity scaling bounds the largest diffusion eigenvalue. The dimensionless bound must be strictly below one. Each accepted scaling supplies its own upper bound. Halving the field step checks the coupled solution separately.

| Pair | KCL · 0.25 ms | Gerach · 0.25 ms | KCL · 0.125 ms | Gerach · 0.125 ms |
|---|---:|---:|---:|---:|
| L0–L1 | 48.69% | 16.49% | 48.60% | 16.44% |
| L1–L2 | 31.50% | 20.73% | 31.41% | 20.67% |
| L2–L3 | 23.00% | 15.57% | 22.94% | 15.52% |
| L3–L4 | 21.63% | 30.23% | 21.48% | 30.08% |
| L0–U1 | 78.73% | 65.46% | 78.54% | 65.20% |

The last two passive changes were 4.61% and 4.14% in KCL and 1.82% and 0.80% in Gerach. The latter result concerns passive refinement with a fixed myocardium. Each [waveform](results/espacial/ondas/index.html) contains 801 samples per lead on a 1 ms clock. The [52 comparisons](results/espacial/convergencia.csv) use the finer signal in the denominator without centring, alignment or gain changes. The aligned column is diagnostic only. The previous population vectors remain fixed in `frozen` runs.

The [intermediate ECGs](results/espacial/transferencia/index.html) project the coarse trajectory through the refined transfer map. The ordered substitution above separates changes in field transfer and electrical state. Extracellular feedback on propagation enters the state term. The two norms are not additive. The [decomposition](results/espacial/transferencia.csv) includes the normalised cross term and discrepancy between direct and reciprocal contact sampling. The state term is larger in all ten substitutions.

Both 20-proposal searches selected the same population vectors on L1 and L0. After joint fitting, mean KCL minus Gerach RMSE was +2.18 µV with Gerach images and -20.01 µV with KCL images. Giving equal weight to the two sources gave -8.92 µV, compared with +2.24 µV originally and −9.88 µV on L0.

Module 10 runs L1 for KCL 01. Module 11 supports both anatomies. Stored results for modules 11–20 compare the original protocol, L0 and L1. Module 16 displays individual contrasts. Five PTB-XL ECGs informed population fitting. The other five were used repeatedly for evaluation with separate individual fitting windows. The synthetic MRI and CT images are unrelated to the participants. Centres, countries and dates are simulated. No independent clinical validation follows.

The [archive manifest](results/espacial/previo.sha256) and [new study manifest](results/espacial/sha256.txt) refer to the full research tree. The website contains selected numerical tables and simulated signals. Its own integrity inventory is [SHA256SUMS.txt](SHA256SUMS.txt). [Data terms](mule/LICENCIAS.txt) · [Rights](DERECHOS.md)

