# MULE-M 1.6.0 | STAFF III

<a id="mule-m-152--staff-iii"></a>
<a id="mule-m-151--staff-iii"></a>
<a id="mule-m-150--staff-iii"></a>
<a id="mule-m-142--staff-iii"></a>
<a id="mule-m-141--staff-iii"></a>
<a id="mule-m-140--staff-iii"></a>

[Español](#español) / [English](#english)

## Español

### Qué se puede comprobar

El laboratorio docente utiliza latidos sintéticos. El visor local permite medir cambios del ST en registros reales de angioplastia coronaria. El ZIP público incluye el código de las dos vistas y esta descripción agregada. Para reproducir el piloto se necesitan los registros de origen y el importador privado con las decisiones de lectura. El visor solo acepta el archivo exacto del piloto. La comprobación de su huella acredita la identidad del archivo. La selección y las medidas carecen de adjudicación clínica independiente.

### Selección de la muestra

La [base STAFF III 1.0.0](https://physionet.org/content/staffiii/1.0.0/) aporta 152 inflados de 104 personas. La tabla resume los filtros acumulados aplicados a la hoja de anotaciones. Puede haber más de un archivo por persona.

| Criterio | Inflados | Personas |
|---|---:|---:|
| Hoja de origen | 152 | 104 |
| Tras excluir archivos con inflados inferidos o final supuesto | 138 | 100 |
| Tras excluir avisos de posible inversión de derivación o signo | 132 | 95 |
| Un solo inflado por archivo | 126 | 92 |
| Al menos 30 s antes, 60 s de inflado y 60 s después | 51 | 48 |
| Sin marca de inyección desde 30 s antes del inflado hasta 60 s después del desinflado | 22 | 21 |
| Diferencia de duración total entre cabecera y hoja de hasta 2 s | 16 | 16 |

El importador limita la búsqueda a grupos de columnas de la hoja con un campo para inyecciones. Verifica los 22 candidatos y los 16 registros finales. La ausencia de una marca no descarta una inyección. Como comprobación adicional, señala si hay marcas entre 60 s antes del inflado y 90 s después del desinflado. Los subgrupos de primer inflado y de margen ampliado sin marcas se solapan. El rótulo de la arteria procede de la hoja y no se infiere del ECG.

### Ventanas de diez segundos

Los intervalos se fijaron antes de medir el cambio de ST. El origen temporal es la hoja. En los 16 registros, la marca de inflado del archivo de eventos está 1 ms después y la de desinflado coincide. El extremo inicial se incluye y el final se excluye.

| Fase | Desde | Hasta | Origen |
|---|---:|---:|---|
| Previo local | −15 s | −5 s | Inflado |
| Inflado tardío | −15 s | −5 s | Desinflado |
| Posterior | +45 s | +55 s | Desinflado |
| Control adicional fuera del visor | −30 s | −20 s | Inflado |

Cuatro episodios siguieron a otro inflado. Los inflados duraron de 209 a 319 s. La ventana tardía corresponde a tiempos de exposición distintos. La posterior no demuestra recuperación ni reperfusión. El control adicional empleó solo el procedimiento A.

<a id="de-las-muestras-a-la-medida"></a>

### Procesamiento de la señal y medición del ST

1. **Adquisición.** Se conservan I, II, III y V1 a V6 a 1.000 Hz, con 0,625 µV por unidad y montaje Mason–Likar en miembros. La III adquirida puede diferir de II − I. Antes de calcular medianas se obtienen aVR = −(I + II)/2, aVL = I − II/2 y aVF = II − I/2 muestra a muestra. Las medianas por canal pueden alterar esas identidades. Las amplitudes usan las muestras calibradas sin filtrar ni remuestrear.
2. **Procedimiento A.** Para detectar QRS en I, II y V1 a V6 se aplica una banda de 9 a 32 Hz en ambos sentidos, con energía multicanal integrada en 32 ms y separación mínima de 290 ms. Para alinear cada complejo se busca en ±44 ms la mayor similitud normalizada con un complejo representativo de la ventana. Se redondea el coeficiente a cuatro decimales antes de exigir un mínimo de 0,90.
3. **Procedimiento B.** En las mismas señales se combinan pendientes multicanal con separación mínima de 235 ms. Se retiraron manualmente 20 detecciones espurias de 590 y se recalcularon los controles. Se exigen 180 ms antes y 220 ms después. Se señalan los RR que difieren más del 20 % de la mediana, la correlación inferior a 0,95 y el cociente de normas fuera del intervalo de 0,65 a 1,50. Se excluyen del emparejamiento los complejos afectados.
4. **Emparejamiento y punto J.** Para cada marca A admisible se busca la marca B apta más próxima a 55 ms como máximo, sin reutilizarla. Hubo 526 pares aptos. Se exigieron al menos cuatro por ventana y una unión QRS–ST discernible. La inspección de la plantilla mediana y el contraste de métodos orientaron la elección de J en pasos de 5 ms. Se usaron 486 latidos de 44 ventanas. La reconstrucción aplica las decisiones conservadas.
5. **Amplitud.** En cada latido se resta la mediana de la referencia [−80, −60) ms o [−95, −75) ms respecto a la marca A. Se toma la mediana de 11 muestras centradas en J, J+20, J+40 o J+60 ms y después la mediana entre latidos. La referencia puede contener actividad auricular y la banda de J puede incluir QRS terminal. El punto de medida puede separarse de la curva de medianas por muestra.
6. **Diferencia y redondeo.** ΔST resta el ST previo de la misma derivación con el mismo ajuste, incluso si se oculta la curva previa. El visor recalcula el ST antes de restar y muestra un decimal. La dispersión archivada tiene cuatro decimales. En las tablas privadas se guardaron las diferencias con cinco decimales. Para los resúmenes de magnitud se redondeó a cuatro decimales la mediana de |ΔST| en I, II y V1 a V6 por persona antes de obtener la mediana del grupo.

### Cómo interpretar los avisos

| Fase | Sin avisos | Solo B | Cautela principal con o sin B | Sin ST |
|---|---:|---:|---:|---:|
| Previo | 5 | 5 | 6 | 0 |
| Inflado tardío | 1 | 2 | 9 | 4 |
| Posterior | 0 | 7 | 9 | 0 |
| Total | 6 | 14 | 24 | 4 |

Se estimó el ST en 44 de 48 ventanas. Las 12 comparaciones disponibles entre el previo y el inflado tuvieron al menos un aviso en alguna de las fases. Un aviso puede proceder de una sola derivación. En cuatro inflados se conservó solo el trazado. Estas ausencias pueden sesgar los resúmenes. El guion indica que falta la medida o la comparación. El cero sí es un valor.

- **Control principal fijo.** Se definió con conocimiento de los trazados. A J+20 ms se señala una dispersión máxima entre derivaciones superior a 40 µV con la primera referencia o un cambio absoluto superior a 35 µV al sustituirla por la segunda. También se consideran menos de siete pares, ruido focal superior a 100 µV, recorrido de referencia superior a 250 µV, J inestable en B o una diferencia entre métodos superior a 10 ms. Se añadieron avisos por morfologías distintas y variación sistemática tras inspeccionar las secuencias.
- **Control complementario B fijo.** Usa sus propios latidos y su punto J. Compara [J+10, J+30) ms con [−110, −80) ms respecto a la marca B. Señala dispersión superior a 25 µV o desviación individual superior a 100 µV respecto de la mediana. También señala forma o RR atípicos, menos de seis complejos aptos, J ausente o variable en más de 10 ms al variar el criterio de pendiente, ruido superior a 25 µV en bloques de 100 ms alejados del QRS y diferencia superior a 250 µV entre los percentiles 90 y 10 de la referencia.
- **Selección actual.** La dispersión es 1,4826 veces la mediana de las desviaciones absolutas respecto de la mediana entre latidos. No es un intervalo de confianza del cambio. El visor señala cuándo supera 40 µV para la derivación y el ajuste elegidos, incluido el previo oculto si interviene en la comparación. Es una comprobación de sensibilidad sin valor diagnóstico. No reclasifica las ventanas. Entre las 20 ventanas con estimación sin cautela principal, superaron ese corte 34 de 1.920 combinaciones de derivación, referencia e instante en ocho ventanas, todas fuera del ajuste principal.

La unidad de observación es la persona. Las fases, derivaciones y ajustes son mediciones relacionadas. El piloto es exploratorio. No permite estimar prevalencia, localizar una lesión ni validar el modelo sintético.

[Uso local y privacidad](LEEME.txt) | [Fuente, modificaciones y referencias](datos/AVISO.txt)

## English

### What can be checked

The teaching lab uses synthetic beats. The local viewer measures ST changes in real coronary angioplasty recordings. The public ZIP includes the code for both views and this aggregate description. Reproducing the pilot requires the source recordings and the private importer with the retained reading decisions. The viewer accepts only the exact pilot file. Its fingerprint verifies file identity. Selection and measurements lack independent clinical adjudication.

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
| Total recording duration within 2 s between header and sheet | 16 | 16 |

The importer searches only groups of columns with an injection field. It checks the 22 candidates and 16 final recordings. A missing mark does not rule out an injection. A separate check flags marks from 60 s before inflation to 90 s after deflation. The first-inflation subgroup and the subgroup with no marks in the wider interval overlap. The vessel label comes from the sheet and cannot be inferred from this analysis of the ECG.

### Ten-second windows

Intervals were set before measuring ST changes. Timing follows the annotation sheet. In all 16 recordings, the event file marks inflation 1 ms later and deflation at the same time. Intervals include the start and exclude the end.

| Phase | From | To | Time origin |
|---|---:|---:|---|
| Local baseline | −15 s | −5 s | Inflation |
| Late inflation | −15 s | −5 s | Deflation |
| After deflation | +45 s | +55 s | Deflation |
| Additional control outside the viewer | −30 s | −20 s | Inflation |

Four episodes followed another inflation. Inflations lasted 209 to 319 s, so the late window represents different exposure times. The final window does not establish recovery or reperfusion. The additional control used procedure A alone.

<a id="from-samples-to-measurements"></a>

### Signal processing and ST measurement

1. **Acquisition.** The pilot retains I, II, III and V1 to V6 at 1,000 Hz, with 0.625 µV per unit and Mason–Likar limb placement. Recorded III can differ from II − I. Before calculating medians, the viewer derives aVR = −(I + II)/2, aVL = I − II/2 and aVF = II − I/2 sample by sample. Channel medians need not preserve these identities. Amplitudes use calibrated samples without filtering or resampling.
2. **Procedure A.** QRS detection in I, II and V1 to V6 uses a bidirectional 9 to 32 Hz bandpass, multichannel energy integrated over 32 ms and a minimum separation of 290 ms. Alignment searches within ±44 ms for maximum normalised similarity to a representative complex in the window. The coefficient is rounded to four decimals before applying the 0.90 minimum.
3. **Procedure B.** A second procedure combines multichannel slopes in the same signals with a minimum separation of 235 ms. Manual review removed 20 spurious detections out of 590 and the checks were repeated. Beats require 180 ms before and 220 ms after the mark. Flags cover RR intervals deviating more than 20% from the median, correlation below 0.95 and norm ratios outside 0.65 to 1.50. Affected complexes are excluded from matching.
4. **Matching and J point.** Each eligible A mark is matched to the nearest eligible B mark within 55 ms, without reuse. There were 526 eligible pairs. Each window required at least four pairs and a discernible QRS–ST junction. Median template inspection and comparison of the procedures guided the choice of J in 5 ms steps. Measurements used 486 beats from 44 windows. Reconstruction applies the retained decisions.
5. **Amplitude.** Each beat is adjusted by subtracting the median of the reference interval [−80, −60) ms or [−95, −75) ms relative to mark A. The median of 11 samples centred at J, J+20, J+40 or J+60 ms is taken first, followed by the median across beats. The reference may include atrial activity and the band centred at J may include terminal QRS. The measurement dot can lie off the pointwise median curve.
6. **Change and rounding.** ΔST subtracts the pre-inflation ST in the same lead at the same settings, even when the baseline curve is hidden. The viewer recalculates ST before subtraction and displays one decimal place. Stored spread has four decimals. Private tables stored changes to five decimals. For magnitude summaries, the median of |ΔST| across I, II and V1 to V6 for each participant was rounded to four decimals before computing the group median.

### How to interpret the flags

| Phase | No flags | B only | Primary caution with or without B | No ST |
|---|---:|---:|---:|---:|
| Before | 5 | 5 | 6 | 0 |
| Late inflation | 1 | 2 | 9 | 4 |
| After | 0 | 7 | 9 | 0 |
| Total | 6 | 14 | 24 | 4 |

ST could be estimated in 44 of 48 windows. All 12 available comparisons between baseline and inflation had at least one flag in either phase. A flag may concern a single lead. Four inflation windows retained only the tracing. These missing measurements may bias summaries. A dash means no measurement or comparison is available. Zero is a valid value.

- **Fixed primary check.** Criteria were set with knowledge of the tracings. At J+20 ms, flags cover a maximum spread across leads above 40 µV with the first reference or an absolute shift above 35 µV when switching to the second reference. Further criteria include fewer than seven pairs, local noise above 100 µV, reference range above 250 µV, unstable J in B or a difference between procedures above 10 ms. Flags for distinct morphologies and systematic variation were added after inspecting the sequences.
- **Fixed supplementary check B.** This check uses its own beats and J point. It compares [J+10, J+30) ms with [−110, −80) ms relative to mark B. It flags spread above 25 µV or an individual deviation above 100 µV from the median. Other flags cover atypical shape or RR, fewer than six eligible complexes, missing J or J varying by more than 10 ms across slope criteria, noise above 25 µV in 100 ms blocks away from QRS and a difference above 250 µV between the 90th and 10th percentiles of the reference.
- **Current settings.** Spread is 1.4826 times the median absolute deviation from the median across beats. It is not a confidence interval for the change. The viewer indicates when spread exceeds 40 µV for the selected lead and settings, including a hidden baseline used in the comparison. This sensitivity check has no diagnostic significance and does not reclassify windows. Among the 20 windows with estimates and no primary caution, 34 of 1,920 combinations of lead, reference and time exceeded this cut-off in eight windows, all outside the primary settings.

The participant is the unit of observation. Phases, leads and settings are related measurements. This exploratory pilot cannot establish prevalence, locate a lesion or validate the synthetic model.

[Local use and privacy](LEEME.txt) | [Source, modifications and references](datos/AVISO.txt)

Contains information from [STAFF III Database 1.0.0](https://doi.org/10.13026/C20P4H) (Leif Sörnmo, PhysioNet, 2017) made available under [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/).
