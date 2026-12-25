# MULE-M · Experimentos reproducibles

[Cotas de recuperación en I11-A](SENSIBILIDAD.md#es) y [libros y ejercicios](manual/README.md). Para los capítulos 20–24 utiliza el paquete completo 1.7.0.

[Recovery bounds for I11-A](SENSIBILIDAD.md#en) and [books and exercises](manual/README.en.md). Use the complete 1.7.0 package for Chapters 20–24.

## Isquemia transitoria

[Laboratorio docente](https://ajbermejov.github.io/MULE-M/fisiopatologia.html?lang=es) y [visor de investigación](https://ajbermejov.github.io/MULE-M/staff/index.html?lang=es). En el laboratorio, invierte el vector y observa el cambio de signo del ST en las doce derivaciones. Compara los niveles con una referencia común y tras alinear las líneas de base. Los trazados son sintéticos y funcionan sin conexión.

El visor se entrega vacío. Requiere el archivo verificado de los 16 casos del piloto privado. El ZIP público excluye el importador y los ECG de STAFF III. Para trabajar sin conexión, abre `fisiopatologia.html` o `staff/index.html` en la carpeta extraída. [Método](staff/METODO.md) y [condiciones de uso](staff/LEEME.txt).

## Transient ischaemia

[Teaching lab](https://ajbermejov.github.io/MULE-M/fisiopatologia.html?lang=en) and [research viewer](https://ajbermejov.github.io/MULE-M/staff/index.html?lang=en). In the lab, reverse the vector and examine the sign of the ST change across twelve leads. Compare the levels using a common reference and after aligning the baselines. All teaching traces are synthetic and work offline.

The viewer is supplied empty. It requires the verified file for the 16 private pilot cases. The public ZIP excludes the importer and STAFF III recordings. For offline use open `fisiopatologia.html` or `staff/index.html` in the extracted folder. See the [method](staff/METODO.md) and [terms](staff/LEEME.txt).

Esta guía conserva los experimentos y resultados de MULE-M 1.0. La comparación de perfiles celulares y el estudio de identificabilidad de la serie 1.1 se describen en el [protocolo I11-A](I11.md#es).

This guide retains the experiments and results from MULE-M 1.0. The [I11-A protocol](I11.md#en) describes the cell profile comparison and identifiability study introduced in the 1.1 series.

[English](#english) · [Laboratorio 12](GUIA.md#12) · [Estudio de campo](GUIA.md#10) · [Cruce anatómico](GUIA.md#16)

## Fundamento científico / Scientific basis

![Despolarización ventricular y potencial en la piel con escalas de color distintas. La derivación II se muestra a los 202 ms y el potencial celular a los 120 ms. / Ventricular depolarisation and body surface potential use different colour scales. Lead II is shown at 202 ms and the cellular action potential at 120 ms.](mule/problema-directo.png)

**Problema directo de la electrocardiografía.** A partir de la actividad eléctrica del miocardio, se calculan los potenciales en los electrodos de superficie. En el [módulo 08](GUIA.md#08), el modelo del tórax calcula los potenciales en la piel. La escala de color va de −85 a +25 mV en el miocardio y de −2,30 a +2,30 mV en la piel. A los 202 ms, la diferencia entre LL y RA da la derivación II (LL − RA = −0,440 mV). La curva celular del módulo 01 es un ejemplo independiente con el cursor a 120 ms.

**The forward problem of electrocardiography.** Given the electrical activity of the myocardium, the model predicts the potentials at the body surface electrodes. In [module 08](GUIA.md#08), the torso model calculates the potentials at the skin. The colour scale runs from −85 to +25 mV for the myocardium and from −2.30 to +2.30 mV for the skin. At 202 ms, the potential difference between LL and RA gives lead II (LL − RA = −0.440 mV). The cell trace from module 01 is a separate example with its cursor at 120 ms.

[KCL 01](KCL.md) · Shuang Qian & Martin J. Bishop · BodyParts3D © The Database Center for Life Science · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Fuentes y adaptaciones / Sources and adaptations](mule/LICENCIAS.txt)

## Preguntas y alcance

**¿Puede invertirse el orden de los modelos al añadir cuatro derivaciones sin modificar las predicciones?** En los cinco ECG de evaluación de PTB-XL, sí. Con I, II y V1–V6, KCL 01 presenta un valor menor de la raíz del error cuadrático medio (RMSE) que Gerach. Al añadir III, aVR, aVL y aVF con el mismo peso que las anteriores, el orden se invierte. La diferencia de RMSE conjunto (KCL 01 menos Gerach) pasa de −2,382 a +1,864 µV. Solo 00079 cambia de orden al analizar cada ECG por separado.

**Cómo repetirlo.** En el menú lateral, abre «Investigación» y «Sensibilidad del RMSE» y busca «¿Cuándo empatan los modelos?». El deslizador aplica un peso común a las cuatro derivaciones añadidas. El empate se produce cerca de 0,494117. Si cada uno de los doce pesos puede desviarse de uno de forma independiente, basta un límite aproximado de ±8,94 % para que exista alguna combinación que permita empatar. Son dos preguntas distintas. El límite se calcula a partir de las tablas y solo cambia al excluir un registro.

**Experimento complementario.** En el módulo 16 cambiamos el origen de las imágenes sintéticas y volvemos a ajustar cada modelo. Las imágenes proceden de otras anatomías. La [repetición de L2](LATIDOS.md) produjo 553 trayectorias y reprodujo los 260 archivos cotejados con la misma implementación. Los cinco registros de evaluación ya se habían examinado. Este análisis exploratorio no valida el uso clínico del laboratorio.

En el ajuste individual de L2, 38 de las 300 propuestas, entre ellas 5 de las 20 seleccionadas, necesitaron de 2 a 8 ms de reposo antes del origen del modelo. Solo se prolongó la señal simulada, tras comprobar que las doce derivaciones eran nulas en los primeros 40 ms y que el desplazamiento del reloj conservaba la marca de alineación. Los ECG medidos se mantuvieron intactos.

[Errores / Errors](results/seleccion/errores.csv) · [Umbrales / Thresholds](results/seleccion/robustness.csv) · [Parejas / Pairs](results/seleccion/pairs.csv) · [Latido mediano / Median beat](results/seleccion/medians.csv)

| Pregunta | Experimento | Interpretación |
|---|---|---|
| ¿Qué efecto tiene la ponderación? | Mantener fijas las dos predicciones. Variar juntas las cuatro derivaciones adicionales entre cero y uno. | El orden cambia sin repetir el ajuste. Cada modelo aporta 60 errores en total, cinco por cada una de las doce derivaciones. |
| ¿Cómo cambia la repolarización al variar la cinética de cierre? | Módulos 1 y 6. Fijar modelo, estímulo, duración y resto de parámetros. Comparar la duración del potencial de acción y el ECG al variar solo el tiempo de cierre. | Sensibilidad dentro del modelo celular. Una señal parecida puede proceder de combinaciones distintas. |
| ¿Qué parte del cambio del ECG se debe al cálculo del campo? | Módulo 10. Aplicar los operadores de campo U1, U2 y U3 a la misma trayectoria cardíaca U1. Medir la norma relativa de las doce derivaciones en el reloj original. | Entre U2 y U3 se observa un 4,67 % en KCL 01 y un 1,98 % en Gerach. La propagación se mantiene fija. [Protocolo](UNIFORME.md). |
| ¿Se mantiene el orden de los dos ajustes al cambiar la muestra? | Módulo 12. Excluir un registro de evaluación cada vez y considerar las doce derivaciones juntas. | El orden se invierte en dos de las cinco omisiones. El resultado depende de los registros incluidos. |
| ¿Qué modelo obtiene el menor RMSE medio con las imágenes sintéticas de Gerach y cuál con las de KCL 01? | Módulo 16. Cruzar ambas anatomías con los dos pares RM/TAC, manteniendo los mismos cinco ECG y el presupuesto de búsqueda. | En L2 la diferencia media KCL 01 menos Gerach es +4,52 µV con imágenes de Gerach y −19,12 µV con imágenes de KCL 01. Es un experimento de ajuste individual condicionado por la imagen. |
| ¿Se conserva la predicción de L2 al refinar el bidominio completo? | Conservar el vector de cada anatomía. Comparar latidos completos acoplados U1, U2 y U3 con el mismo paso temporal y observar el error respecto a PTB-XL. | Pregunta abierta. La comparación de campo, las primeras muestras y el residuo del sistema lineal por separado son insuficientes para contestarla. |

## Reproducción del análisis de influencia

1. Abrir **Módulo 12** y seleccionar las doce derivaciones. La sección L2 utiliza tablas precalculadas y permanece independiente del simulador interactivo. El conjunto de ajuste contiene cinco registros PTB-XL del grupo 9. Se minimizó el objetivo regularizado sobre 20 propuestas por anatomía. El grupo 10 aporta otros cinco registros, examinados en análisis anteriores.
2. Conservar los [dos vectores](results/seleccion/fijos.csv) y descargar los [errores por ECG y derivación](results/seleccion/errores.csv). Cada celda representa la raíz del error cuadrático medio (RMSE) en µV sobre 281 muestras centradas y alineadas con una regla común. La ganancia vale uno. `base` identifica el vector inicial y `flat` la predicción nula.
3. Para cada modelo calcular `raíz(suma de cuadrados de los RMSE / número de celdas)`. Cada registro pesa lo mismo. La selección completa contiene 60 celdas, que corresponden a **cinco** participantes. Tras omitir un ECG quedan 48 celdas. La vista por derivación usa cinco o cuatro celdas. Los signos se calculan antes del redondeo.
4. La diferencia KCL 01 menos Gerach es +1,864 µV (207,81 frente a 205,94 µV). La señal nula da 216,61 µV. Excluir 00079 o 00201 produce −0,248 o −0,072 µV. Comparar las [seis filas](results/seleccion/influencia.csv). El módulo 16 promedia errores individuales y utiliza otro ajuste y otra ventana. Los dos estimadores responden preguntas distintas.

## Verificación numérica

La segunda bisección L2 usa 0,25 ms. La nueva serie uniforme fija 1/128 ms en ambos modelos. Un latido de 800 ms requiere 97 280 pasos tras el estímulo de 40 ms. La distribución contiene el [control inicial](results/seleccion/tramos.csv) y [16 instantes por configuración](results/seleccion/primeros16.csv), hasta 40,125 ms. Los [latidos nominales](LATIDOS.md) usan otro vector y 1/64 ms.

La prueba exige activación de al menos el 95 % tanto auricular como ventricular, residuo relativo máximo de 10⁻⁹, cota de difusión menor que uno y 801 muestras por derivación. Se calcula `‖ECG grueso − ECG fino‖₂ / ‖ECG fino‖₂` sin realinear. Cada anatomía debe dar menos del 2 % en los dos pares sucesivos. Superar ese umbral en un par basta para incumplir el criterio. Cumplirlo solo acredita estabilidad del observable bajo este protocolo. Comparar L2 con U cambia también el paso temporal.

Para reproducir el análisis, anotar versión, huellas de los CSV, anatomía, modelo, parámetros, malla, paso, registros incluidos, derivaciones, unidades y reglas de alineación. Las señales, la geometría y los electrodos carecen de correspondencia individual. Este diseño no identifica parámetros de un paciente ni establece eficacia diagnóstica, superioridad anatómica general o validación clínica prospectiva. Los módulos de estudios multicéntricos ilustran diseños y controles.

## English

**Can adding four leads reverse the ranking of two models if their predictions stay fixed?** It does in the five PTB-XL evaluation ECGs. KCL 01 has the lower pooled root mean square error (RMSE) with I, II and V1–V6. Including III, aVR, aVL and aVF at unit weight reverses the order. The pooled RMSE difference (KCL 01 minus Gerach) changes from −2.382 to +1.864 µV. Only record 00079 changes its individual ranking.

**How to repeat the comparison.** In the navigation menu select Research and RMSE sensitivity and find “When do the models tie?”. The slider varies one shared weight for the four added leads. The tie occurs near 0.494117. A separate calculation lets each of the twelve weights vary independently around one. A bound of approximately ±8.94% permits at least one combination that yields a tie. The bound depends on which records are included and stays fixed as you move the slider.

**Complementary experiment.** In module 16 we change the source of the synthetic images and refit each model. The images come from unrelated anatomies. The [L2 rerun](LATIDOS.md#english) produced 553 trajectories and matched all 260 files compared using the same implementation. The five evaluation recordings had been inspected before this analysis. These exploratory results do not establish clinical validity.

In individual L2 fitting, 38 of 300 proposals, including 5 of the 20 selected fits, needed 2 to 8 ms of rest before model time zero. We extended only the simulated signal after checking that all twelve leads were zero during the first 40 ms and that shifting the clock preserved the alignment marker. Measured ECGs were unchanged.

[Module 12](GUIA.md#12) · [Field experiment](GUIA.md#10) · [Crossed experiment](GUIA.md#16)

[Errores / Errors](results/seleccion/errores.csv) · [Umbrales / Thresholds](results/seleccion/robustness.csv) · [Parejas / Pairs](results/seleccion/pairs.csv) · [Latido mediano / Median beat](results/seleccion/medians.csv)

| Research question | Protocol and interpretation |
|---|---|
| How does weighting affect the ranking? | Hold both predictions fixed and vary the common weight of the four extra leads from zero to one. The order changes without refitting. The 60 lead errors come from five participants. |
| How does closing kinetics affect repolarisation? | In modules 1 and 6 vary the closing time alone. Keep pacing, duration, model and other parameters fixed. Compare action potential duration and the ECG. Similar waveforms may arise from different combinations. |
| How much does field resolution change the ECG? | In module 10 impose the same U1 membrane trajectory on U1, U2 and U3 field operators. Relative ECG changes between U2 and U3 are 4.67% for KCL 01 and 1.98% for Gerach. Propagation stays fixed. [Protocol](UNIFORME.md#english). |
| Does the sample change the ranking of population fits? | In module 12 omit each fold 10 record in turn with both fits fixed. Two of five omissions reverse the ranking. |
| Which model has the lower mean RMSE with synthetic images from Gerach, and which with images from KCL 01? | In module 16 cross both anatomies with both MRI/CT pairs on the same five ECGs with equal search budgets. The mean L2 difference in individual errors (KCL 01 minus Gerach) is +4.52 µV for Gerach images and −19.12 µV for KCL 01 images. |
| Do L2 predictions persist under coupled refinement? | Keep each vector fixed, compare complete coupled U1, U2 and U3 beats at a common time step and score against PTB-XL. This remains open. Initial samples, field projection and solver residuals cannot establish convergence. |

### Replicating the population analysis

Module 12 uses precomputed results separately from its interactive solver. Each [parameter vector](results/seleccion/fijos.csv) minimises the regularised objective among 20 proposals using five fold 9 records. Five other records from fold 10 were used for evaluation and had been inspected previously. Each [cell](results/seleccion/errores.csv) contains a lead RMSE in µV over 281 centred samples with the same alignment rule and unit gain. `base` identifies the starting vector and `flat` the zero prediction.

For each model take the square root of the mean of squared cell RMSEs. Use 60 cells for five participants or 48 when leaving one out. Single-lead views use five or four cells. Compute differences before rounding. KCL 01 and Gerach yield 207.81 and 205.94 µV against 216.61 µV for the zero predictor. Their difference of +1.864 µV becomes −0.248 or −0.072 µV after removing 00079 or 00201. Check the [six estimates](results/seleccion/influencia.csv). Module 16 averages individual errors after a separate fit over a different window.

### Numerical verification

L2 uses 0.25 ms. The uniform series uses 1/128 ms for both selected vectors and 97,280 updates after the stimulus at 40 ms. The release includes the [initial checks](results/seleccion/tramos.csv) and [16 samples per run](results/seleccion/primeros16.csv) ending at 40.125 ms. [Nominal runs](LATIDOS.md) use different parameters and 1/64 ms.

Acceptance requires at least 95% activation in both atria and ventricles assessed as two groups, maximum relative residual at most 10⁻⁹, diffusion bound below one and 801 samples per lead. Each successive pair must have `‖coarse ECG − fine ECG‖₂ / ‖fine ECG‖₂` below 2% on the original clock. One failure rules out passing. Passing concerns this observable under this protocol only. L2 versus U also changes the time step.

Report the version, CSV digests, anatomy, model, parameters, mesh, time step, records, leads, units and alignment. The recordings, geometries and electrodes lack subject-level matching. The design cannot establish patient-specific parameters, diagnostic utility, general anatomical superiority or prospective clinical validation. Multicentre modules illustrate study designs and checks.

## Reproducción con el código / Source reproduction

La web estática permite repetir los cálculos de las tablas. La integración nativa requiere la copia de investigación con dependencias locales. / The static release supports table-based replication. Native integration uses the research source snapshot and its local dependencies.

macOS · Clang / Accelerate · Node.js 24 · Python 3 · NumPy · SciPy

> **Solo con el proyecto fuente.** Estos comandos requieren las pruebas y scripts de L2. La distribución web permite [recalcular puntuaciones](GUIA.md#pesos) a partir de las tablas.
>
> **Source project only.** These commands require the L2 tests and scripts. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
python3 -B tests/check_fixed.py
node --experimental-strip-types --test tests/fixed.test.mjs
VECLIB_MAXIMUM_THREADS=1 python3 -B scripts/run_fixed.py ./fixed-study --prepare
```

El cálculo crea un directorio nuevo. Un archivo `PAUSE` dentro de ese directorio detiene la ejecución al cerrar los tramos activos. Retirar esa marca y repetir sin `--prepare` reanuda el cálculo. / Use a fresh directory. Creating `PAUSE` there stops the batch after active segments close. Remove that marker and rerun without `--prepare` to resume.

`estado.html` · Tiempo aproximado tras tres tramos medidos / Timing estimate after three measured segments.  
`validacion.csv` · RMSE en mV para latidos completos / RMSE in mV for complete beats.  
`decision.csv` · Comparaciones espaciales / Spatial comparisons.  
`python3 -B scripts/fixed_report.py ./fixed-study ./first16 --stop 16` · Exportación del intervalo inicial a un directorio nuevo / Export of the initial interval to a fresh directory.


## Pilotos de fisiopatología ventricular / Ventricular pathophysiology pilots

[Brugada](brugada.html) y [taquicardia ventricular](tv.html). Esquemas docentes originales y lectores locales. El ZIP excluye las señales y anotaciones de HUCA y Leipzig. [Método, fuentes y licencias](PILOTOS.md).

[Brugada pattern](brugada.html?lang=en) and [ventricular tachycardia](tv.html?lang=en). Original teaching diagrams and local readers. HUCA and Leipzig signals and annotations are excluded from the ZIP. [Methods, sources and licences](PILOTOS.md).
