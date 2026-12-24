# MULE-M · Convergencia del bidominio dinámico 3D

[Ampliación con mallas anidadas y evaluación de L1 · Nested meshes and L1 evaluation](ESPACIAL.md)

[English](#english) · [Diferencias entre resoluciones](results/convergencia/convergencia.csv) · [Resultados por derivación](results/convergencia/por_derivacion.csv) · [Repetición de los módulos 11–20](results/convergencia/comparacion.csv)

**Estado del modelo.** El esquema de flujo extrapolado cumple el criterio temporal en el ensayo sinusal de KCL 01. La sensibilidad espacial impide considerar el ECG una solución independiente de la discretización. El residuo de la ecuación elíptica mide la precisión de la resolución algebraica en una malla dada. Una concordancia mejor con los ECG de prueba tampoco demuestra convergencia.

## Medición

El [ensayo anterior](TORSO.md#2-verificación-y-refinamiento) fijó límites internos de 0,02 para el cambio relativo conjunto y de $10^{-8}$ para el residuo. Se conservan ambos. La matriz $Y$ contiene 801 instantes separados por 1 ms, entre 0 y 800 ms inclusive, y las doce derivaciones. El cálculo de referencia es el más fino del par. La medida primaria usa las señales originales, sin centrar, alinear o cambiar la ganancia.

$$
\varepsilon=\frac{\lVert Y_1-Y_2\rVert_F}{\lVert Y_2\rVert_F},
\qquad \mathrm{RMSE}=\frac{\lVert Y_1-Y_2\rVert_F}{\sqrt{801\cdot12}},
\qquad \rho=\frac{\lVert Ku-b\rVert_2}{\lVert b\rVert_2}.
$$

El sistema homogéneo en reposo tiene solución nula y residuo registrado como cero. Las doce derivaciones comparten información. El cociente conjunto mide la variación de la salida solicitada, sin asumir doce observaciones independientes. En la tabla por derivación se emplea la misma norma con una sola columna. Los valores máximos de $\rho$, los tiempos de activación en ms, el volumen activo en mL y las sumas SHA-256 constan en [series.csv](results/convergencia/series.csv). Las señales completas se incluyen en `results/convergencia/ondas`. La representación interactiva conserva una copia Float32 para el dibujo. Las tablas se calculan con los CSV, antes de esa conversión.

## Integración temporal

En el módulo 10, KCL 01, Mitchell–Schaeffer y el estímulo sinusal predeterminado definen el caso de control. Cada paso resuelve el campo extracelular en la malla acoplada de elementos finitos P1. Se usa una matriz de masa diagonal y la referencia de potencial corresponde a la media ponderada de la piel. Los detalles de materiales figuran en [KCL.md](KCL.md).

El esquema histórico (`held`) conserva el flujo durante la reacción y redondea el cruce auriculoventricular al extremo derecho del paso. El esquema ensayado (`linear`) interpola el tiempo de cruce antes de añadir el retardo. Para un pulso rectangular de amplitud $A$ que ocupa el intervalo $P$, el subpaso $I_j$ recibe $A|P\cap I_j|/|I_j|$. Así se conserva la integral de un estímulo fraccionario. La actualización celular usa punto medio explícito con subpasos de hasta 0,0625 ms en el esquema nuevo y 0,1 ms en el histórico.

Si $F_n$ es la contribución de la difusión a la derivada de $V_m$, el subpaso $j=0,\ldots,N-1$ usa

$$
F_{n,j}=F_n+\frac{j+1/2}{N}(F_n-F_{n-1}).
$$

En reposo inicial ambos flujos son cero. Para difusión aislada, la suma equivale a Adams–Bashforth de dos pasos. Se restringe el paso mediante una cota por sumas absolutas de las filas del operador intracelular con masa diagonal. La cota es dos veces más estricta que con flujo constante. El criterio controla el término difusivo. No establece por sí solo el orden ni la estabilidad del sistema acoplado con umbrales.

A 7,5 mm, reducir Δt de 0,5 a 0,25 ms cambia el ECG un **6,687 %** con flujo constante y un **0,896 %** con el esquema nuevo. A igual malla, los siguientes pares del esquema nuevo dan 0,271 %, 0,080 % y 0,077 % al dividir el paso sucesivamente por dos hasta 0,03125 ms. La comparación directa entre 0,25 y 0,03125 ms da 0,273 %. No se atribuye toda la diferencia a una sola modificación del algoritmo.

## Discretización espacial

Se conservan los puntos de contacto del torso, las etiquetas de miocardio, los parámetros eléctricos y las orientaciones ventriculares de referencia. Se reconstruye una retícula cúbica centrada en el cuerpo alrededor del corazón y se tetraedriza el conjunto con el conductor. Los números en mm designan el espaciado cardíaco nominal. El baño no se refina de forma uniforme. Las discretizaciones no son anidadas. Cambian los volúmenes de soporte del estímulo, la aproximación de la pared, las posiciones nodales efectivas y los pesos de interpolación sobre la piel.

[Geometría de cada malla](results/convergencia/geometria.csv). Los volúmenes de estímulo se obtienen sumando las masas nodales de los soportes del marcapasos sinusal y de las inserciones ventriculares. Las distancias se refieren a los sitios del corazón de visualización, en el sistema del torso. La última columna mide la separación máxima entre el contacto prescrito y el centroide de sus cuatro nodos de interpolación. Estas medidas describen posibles fuentes de variación. No aíslan el efecto causal de cada una.

En `convergencia.csv`, `first_delta_ms` es el primer cruce ventricular de la malla o paso grueso menos el de referencia. `shifted_L2_diagnostic` interpola la señal gruesa en $t+\Delta t_V$ y restringe ambas señales al intervalo común. Esta columna exploratoria no interviene en la decisión. Por ejemplo, al comparar 5 y 4 mm con Δt de 0,125 ms, el desfase de 5,23 ms explica parte de la diferencia. El cambio conjunto es 38,76 % y tras desplazar la señal queda un 24,27 %.

| h grueso / fino (mm) | ε con Δt de 0,25 ms | ε con Δt de 0,125 ms |
|---|---:|---:|
| 10 / 7,5 | 109,33 % | 109,30 % |
| 7,5 / 6 | 32,91 % | 32,95 % |
| 6 / 5 | 70,81 % | 70,77 % |
| 5 / 4 | 38,87 % | 38,76 % |
| 4 / 3,5 | 24,92 % | 24,89 % |
| 3,5 / 3 | 25,63 % | 25,52 % |

En las siete mallas, el cambio temporal entre 0,25 y 0,125 ms está entre 0,23 y 0,83 %. En el último par espacial, el cruce ventricular se desplaza 4,81 ms y el cambio tras alinear sigue en el 17,52 %. El soporte ventricular efectivo pasa de 11,35 mL en 10 mm a 21,75 mL en 7,5 mm. A 3,5 y 3 mm vale 19,17 y 19,59 mL. La variación espacial no es monótona. No se calcula un orden de Richardson con estas mallas.

## Control con voltaje prescrito

Para medir la sensibilidad de la etapa elíptica por separado, se imponen los mismos perfiles espaciales en las siete mallas. No hay integración de membrana, estímulo, retardo ni ajuste. Para cada eje, $s$ es la distancia firmada en mm al centro común (41,12228, 28,17887, 4,11066) del corazón de referencia en las coordenadas del torso. Se aplican tres campos afines $V=-30+s$ en mV, con pendiente de 1 mV/mm, y dos familias $V=-30+50\tanh((s-d)/w)$, con $w=10$ o $3$ mm y once desplazamientos $d=-60,-48,\ldots,60$ mm por eje. La norma relativa se calcula agrupando las doce derivaciones y todos los campos de cada familia.

En el par 3,5 y 3 mm el cambio es de 1,61 % para los campos afines, 2,10 % para $w=10$ mm y 2,29 % para $w=3$ mm. La señal dinámica cambia un 25,52 %. Estas pruebas controlan la fuente y todavía varían los tejidos discretos, la interpolación y los operadores. Comparar porcentajes de señales distintas no descompone aditivamente el error. El resultado orienta el siguiente ensayo hacia el soporte del estímulo y la propagación, sin descartar la contribución del campo.

[483 soluciones](results/convergencia/campos.csv) · [Diferencias por perfil](results/convergencia/operador.csv)


## Validación y ajuste

La repetición usa 7,5 mm y 0,25 ms en **ambas** anatomías. Es la malla fina del protocolo común, disponible para KCL 01 y Gerach. La elección permite comparar el proceso completo a un coste de cálculo local razonable. Las mallas más finas solo se usan para la verificación de KCL 01. Cada serie histórica conserva 10 mm, 1 ms y flujo constante. La columna `difference` es repetición menos original en las unidades de cada fila.

* **11 y 12.** El pliegue 9 de PTB-XL contiene los cinco registros de ajuste. Cada anatomía tiene veinte propuestas. La función objetivo combina error de amplitud, correlación y regularización. Se selecciona por coste de ajuste antes de evaluar los cinco registros del pliegue 10. Se comprueba que el resultado coincide con la evaluación independiente del módulo 11. El RMSE conjunto es la raíz de la media de los 60 errores cuadráticos medios. La correlación es la media de los coeficientes por derivación y registro.
* **13.** Cada biblioteca contiene 21 configuraciones. Si el vector poblacional coincide con una perturbación, se toma el primer valor libre de la misma rejilla de búsqueda. El ajuste individual conserva la partición temporal y propone hasta 16 vecinos. Para ventanas tempranas se aplica el mismo reposo analítico de hasta 40 ms que en el módulo 15, solo al modelo sinusal iniciado en reposo y tras verificar las primeras 40 muestras nulas. Las señales medidas permanecen intactas.
* **14 a 16.** Se repite el [diseño cruzado](CRUCE.md) con dos modelos y dos orígenes sintéticos de RM y TAC. Las imágenes y los ECG medidos corresponden a sujetos distintos. El control de fantoma conserva sus dos señales sintéticas originales. Cada búsqueda del módulo 16 comprende el punto inicial y 14 propuestas. Los parámetros se eligen con la parte de ajuste. La reserva evalúa la predicción final. Para los módulos 13, 15 y 16 se promedian los RMSE individuales.
* **17 a 20.** Se recalculan los cambios individuales, el resumen por centro, los cortes temporales y las medias por país. Los centros, los países y las fechas son simulados. Las cuatro combinaciones reutilizan los mismos cinco ECG. No constituyen cohortes adicionales. El módulo 19 incluye cuatro casos en plazo en el día 60. La reutilización de una reserva ya examinada hace exploratoria la comparación entre versiones.

[Resultados por registro](results/convergencia/por_registro.csv) · [Contrastes factoriales](results/convergencia/factorial.csv) · [Parámetros poblacionales](results/convergencia/selection.json). En la tabla factorial la primera letra indica el modelo y la segunda las imágenes. G representa Gerach y K representa KCL 01. En los módulos 17 a 20 el resultado original y el refinado son ya cambios de RMSE. Su diferencia compara esos cambios.


### RMSE de reserva en mV

| Módulo | Modelo | Imagen sintética | Original | Repetición |
|---|---|---|---:|---:|
| 12 | KCL 01 | — | 0,21658 | 0,20773 |
| 12 | Gerach | — | 0,20964 | 0,20669 |
| 13 | KCL 01 | — | 0,20788 | 0,19991 |
| 13 | Gerach | — | 0,19734 | 0,19427 |
| 16 | Gerach | Gerach | 0,19821 | 0,19718 |
| 16 | KCL 01 | Gerach | 0,20961 | 0,19891 |
| 16 | Gerach | KCL 01 | 0,21333 | 0,22441 |
| 16 | KCL 01 | KCL 01 | 0,20641 | 0,20292 |

En el módulo 16 disminuye el error en tres combinaciones y aumenta en una. En el control técnico con Gerach, la reducción de RMSE para el inicio perturbado (0,02292 mV) es ligeramente menor que para el directo (0,02342 mV). Se invierte el orden observado en el experimento original. Las señales objetivo del fantoma proceden del modelo histórico. Ambas reducciones son positivas en magnitud. La prueba aritmética se comprueba por separado del orden de estos efectos.

## Comprobación tras el ajuste poblacional

[Medidas por derivación](results/convergencia/post_ajuste.csv). Como control adicional, se fija el ganador de cada búsqueda del módulo 12 y se simulan dos pasos en la misma malla de 7,5 mm. Entre 0,25 y 0,125 ms, la diferencia del ECG completo es 0,534 % para KCL 01 y 0,672 % para Gerach. Se usa el reloj de simulación completo antes de cualquier comparación con los registros. La comprobación no se extiende a cada ajuste individual, protocolo o modelo celular.

### Referencia plana en la reserva individual

En los [resultados por registro](results/convergencia/por_registro.csv), la predicción nula después de centrar cada canal da un RMSE medio de 0,21408 mV. Entre el inicio del módulo 16 y la propuesta elegida, disminuye el error en los cinco registros de cada combinación. En GK, los cinco errores finales aún superan los de la señal plana. La correlación media de GK es −0,029. En cada una de las otras tres combinaciones, los cinco errores finales son inferiores a los de la señal plana. La referencia de 0,21661 mV de 12 se calculó sobre otra ventana y con otra agregación.

## Efecto del origen de la imagen

En cada registro se mantienen fijas las muestras medidas de reserva y se calculan los cuatro errores en µV. Las diferencias $d_G=KG-GG$ y $d_K=KK-GK$ comparan los dos modelos con el mismo origen de imagen. El signo negativo favorece a KCL 01. La interacción $I=d_K-d_G$ mide cuánto cambia esa diferencia al cambiar el origen de la imagen. Se considera también $B=(d_G+d_K)/2$, que asigna el mismo peso a cada origen.

| Versión y etapa | Derivaciones | Media de dG | Media de dK | Media de I | Media de B |
|---|---:|---:|---:|---:|---:|
| Original, tras ajuste | 12 | +11,40 | −6,92 | −18,32 | +2,24 |
| Refinada, inicial | 12 | −14,19 | −31,39 | −17,21 | −22,79 |
| Refinada, tras ajuste | 12 | +1,74 | −21,50 | −23,23 | −9,88 |

La interacción es negativa en los cinco ECG tras el ajuste refinado. Al retirar uno cada vez, las cinco medias de $I$ abarcan de −24,25 a −22,58 µV. Las de $d_G$ abarcan de −1,87 a +3,71 µV. Con I, II y V1–V6, la interacción media es −22,70 µV. Esta última comprobación cambia el peso de las derivaciones sin repetir el ajuste. La interacción y la inversión del signo de $B$ describen estos experimentos. La elección de un modelo para otra persona requiere evidencia independiente.

[Contrastes por registro](results/convergencia/contrastes.csv) · [Sensibilidad](results/convergencia/sensibilidad.csv). Los percentiles descriptivos se calculan sobre las $5^5=3125$ muestras ordenadas con reposición de cinco registros, sin repetir la optimización. Se selecciona el valor de rango $\lceil p\,3125\rceil$, con rangos que empiezan en uno. Con cinco observaciones, estos percentiles describen la distribución empírica y su cobertura poblacional es desconocida.

## Comprobación independiente

Una segunda implementación en Python y SciPy ensambla el sistema por inversión de bases afines, fija otra referencia de potencial y utiliza factorización LU dispersa. Para KCL 01 a 7,5 mm y 0,25 ms, la diferencia absoluta máxima sobre 9 612 valores fue de $2,40\times10^{-8}$ mV y la relativa conjunta de $2,33\times10^{-8}$. Ambas implementaciones usan la misma malla y los mismos parámetros.

Para comprobar los resultados con la versión estática se incluyen [26 ECG simulados](results/convergencia/ondas/index.html), 22 de control y cuatro con parámetros poblacionales ajustados. El nombre sin extensión coincide con el identificador de la tabla de series o incluye el prefijo del modelo ajustado. Se excluye la primera columna, que contiene el tiempo, para calcular la norma. El archivo `SHA256SUMS.txt` en la raíz verifica la entrega. Los inventarios anidados también enumeran archivos del proyecto de investigación que quedan fuera de la versión web.


## Reproducción local

El archivo de fuentes contiene las mallas, las señales de control y los ejemplos PTB-XL en uso. El cálculo no necesita cuentas, claves de acceso ni servidores externos. Se requieren las dependencias del proyecto, Node con soporte para `--experimental-strip-types` y Python con NumPy. La regeneración opcional de mallas requiere también SciPy y el archivo original verificado de [KCL 01](https://doi.org/10.5281/zenodo.7253863). Las ejecuciones completas pueden requerir varias horas de CPU. Los tiempos dependen del equipo.

En una copia de las fuentes, los siguientes comandos regeneran las ondas, recalculan los cocientes y repiten las búsquedas. El directorio de trabajo temporal debe estar fuera de las fuentes. Los resultados previos se comprueban mediante [394 sumas SHA-256](results/convergencia/previo.sha256). Los ensayos se ejecutan en una copia de los programas. La biblioteca de 21 simulaciones se vuelve a construir para cada anatomía. La caché temporal se limita a proyecciones directas determinadas por malla, anatomía, contactos y parámetros eléctricos. Las puntuaciones y decisiones de selección se vuelven a calcular.

> **Solo con el proyecto fuente.** Estos comandos requieren los scripts y datos de refinamiento. La distribución web permite [recalcular puntuaciones](GUIA.md#pesos) a partir de las tablas.
>
> **Source project only.** These commands require the refinement scripts and input data. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
node --experimental-strip-types scripts/convergence.mjs
node --experimental-strip-types scripts/spatial_audit.mjs
node --experimental-strip-types scripts/static_fields.mjs
python3 -B scripts/convergence_report.py
work="$(mktemp -d)/repeat"
npm run study:refined -- "$work"
cmp "$work/selection.json" results/convergencia/selection.json
node --experimental-strip-types scripts/convergence.mjs --optimized kcl
node --experimental-strip-types scripts/convergence.mjs --optimized gerach
python3 -B scripts/refined_report.py --collect "$work"
python3 -B scripts/interaction.py
python3 -B tests/verify_refined.py
python3 -B tests/reference_refined.py
npm test
```

El importador rechaza sobrescribir resultados detallados de la repetición si sus bytes difieren. El directorio temporal conserva los archivos para inspección, incluso si hay diferencias de redondeo entre plataformas. Para revisar las tablas distribuidas sin repetir las simulaciones, basta con `python3 -B scripts/convergence_report.py`, `python3 -B scripts/refined_report.py` y `python3 -B tests/verify_refined.py`. Los dos primeros comandos regeneran tablas derivadas. El tercer comando comprueba con NumPy geometrías, señales, costes, selección, resúmenes e intervalos. Los ensayos clásicos conservan sus propios controles.

[Procedencia y licencias](DERECHOS.md) · [Avisos de datos](mule/LICENCIAS.txt) · [Bibliografía](ECGDirectProblem.bib). El código original queda sujeto a las [condiciones de uso](LICENSE). Las licencias de las anatomías, señales, fuentes y dependencias se aplican por separado.

## English

**Scope.** The extrapolated flux scheme meets the internal time refinement criterion for the KCL 01 sinus rhythm experiment. Spatial convergence remains unconfirmed. The algebraic residual concerns the discrete field solve. Agreement with the five previously inspected PTB-XL holdout ECGs is a separate exploratory outcome.

**Method.** The equations and links above define the relative Frobenius difference and RMSE on 801 samples of all twelve leads, sampled every millisecond. The second member of each pair is the finer solution. The primary comparison uses unshifted voltages and unit gain. The prespecified internal limits are 2% for the joint ECG difference and $10^{-8}$ for the relative linear residual. The original scheme holds diffusion constant during each reaction interval. The new scheme extrapolates the flux to reaction substep midpoints, interpolates the AV threshold time and integrates the actual overlap of each rectangular stimulus with each substep. The maximum substep is 0.0625 ms. Pure diffusion reduces to the two-step Adams–Bashforth formula. This does not imply a formal order for the coupled threshold model.

**Time resolution.** At 7.5 mm, halving the time step from 0.5 to 0.25 ms changed the original ECG by 6.687% and the new ECG by 0.896%. The following three halvings produced changes of 0.271%, 0.080% and 0.077%. The 0.25 ms solution differs by 0.273% from the 0.03125 ms solution. With fitted population parameters fixed, the change between 0.25 and 0.125 ms was 0.534% for KCL 01 and 0.672% for Gerach.

**Spatial resolution.** At a 0.125 ms step, the last two spatial comparisons yielded 24.89% and 25.52%. Nominal spacings apply to cardiac sampling. The surrounding volume conductor is regenerated without uniform global refinement. These meshes are not nested. Tissue support, local stimulus volumes, nearest sites and interpolation weights change. The geometry table reports those changes. The secondary time shift uses the first ventricular activation and linear interpolation on the common time interval. It is excluded from all pass criteria.

**Prescribed voltage.** For each of three axes, the same affine voltage and two families of translated hyperbolic tangents (width parameters 10 and 3 mm) were sampled at tissue nodes on all seven grids. This bypasses time integration and pacing. Across 3.5 and 3 mm, the changes were 1.61%, 2.10% and 2.29% respectively. The 25.52% dynamic difference concerns a different signal, so these percentages cannot be subtracted to estimate a propagation error. [Fields](results/convergencia/campos.csv) · [Profile comparisons](results/convergencia/operador.csv).

**Repeated experiments.** Both forward anatomies use 7.5 mm and 0.25 ms in the repeat, compared with 10 mm and 1 ms in the original run. The population searches use 20 candidates per anatomy and five training ECGs in fold 9. Fold 10 contains five previously examined ECGs. Individual fitting uses a temporal split. The early model window may include up to 40 ms of analytically known initial rest, after verifying the constant resting segment. Recorded waveforms are unchanged. The four combinations of forward anatomy and synthetic scan source share the same five ECGs. Imaging does not belong to the ECG participants. Centers, countries and dates are simulated. The table above reports holdout RMSE in mV. Three of the four imaging combinations improved after refitting. With Gerach and KCL scans, the mean error increased by 0.01108 mV. The Gerach phantom showed a slightly larger error reduction with the direct seed than with the perturbed seed, reversing the original ordering. The repeated comparison includes the effects of parameter refitting. It cannot establish clinical or external validity.

**Flat control.** The mean per-record error for a constant centred signal on the individual holdout was 0.21408 mV. Every selected fit improved on its starting point in the repeat. With Gerach as the solver and KCL scans, all five fitted predictions still had larger errors than the flat control. Each of the other three arms beat it in all five records. The population control in module 12 uses a different window and aggregation.

**Paired comparison.** On each fixed holdout ECG, subtract Gerach model RMSE from KCL model RMSE separately with Gerach and KCL synthetic images. After fitting, the two differences averaged +1.74 and −21.50 µV. Their difference (KCL images minus Gerach images) was negative on all five records. The mean was −23.23 µV, or −22.70 µV when scoring I, II and V1–V6 only. Dropping each ECG in turn gave means between −24.25 and −22.58 µV. The equal-weight average of the two model differences changed from +2.24 to −9.88 µV across versions. [Record scores](results/convergencia/contrastes.csv) and [sensitivity](results/convergencia/sensibilidad.csv) include descriptive nearest-rank percentiles across all 3,125 ordered resamples of the five ECGs.

**Independent check.** A separate SciPy implementation with a different gauge and sparse LU reproduced 9,612 lead values at 7.5 mm and 0.25 ms with peak absolute error 2.40 × 10⁻⁸ mV. The web edition includes [26 simulated ECGs](results/convergencia/ondas/index.html) for numerical checks. Omit the first column (time in milliseconds) before computing norms. The top-level checksum list covers the web edition. Nested lists refer to the full research archive.

**Reproduction.** The commands above use an isolated workspace and the bundled inputs. The source archive includes the raw numerical traces. The report checks all 394 historical files and rejects non-identical replacements of detailed repeat outputs. See [data terms](mule/LICENCIAS.txt) and [asset provenance](DERECHOS.md).

