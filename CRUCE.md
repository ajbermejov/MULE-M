# MULE-M · Ensayo cruzado con RM y TAC sintéticas

> **10 mm · 1 ms**. Este informe conserva el ensayo original. La [repetición a 7,5 mm y 0,25 ms](CONVERGENCIA.md) cambió el signo de la diferencia media al ponderar por igual ambas fuentes de imagen.
>
> This report preserves the original study. In the [repeat at 7.5 mm and 0.25 ms](CONVERGENCIA.md#english) the mean difference with equal weights for both image sources changed sign.

[English](#english) · [Tabla de resultados](results/cruce/comparacion.csv) · [Valores por ECG](results/cruce/por_registro.csv) · [Cortes de ajuste y reserva](results/cruce/cortes.csv) · [Series y huellas](results/cruce/volumenes/series.csv) · [Derechos y citas](DERECHOS.md)

El origen de la imagen cambia qué modelo obtiene el menor error. Con la imagen histórica, el modelo histórico obtiene menor RMSE tras el ajuste en los cinco registros. Con la imagen de KCL 01, el modelo KCL obtiene menor RMSE en cuatro de los cinco. Ponderando ambas fuentes por igual, el error medio final es **0,205771 mV para Gerach + BodyParts3D y 0,208011 mV para KCL 01**. La diferencia descriptiva es 0,002241 mV. El experimento depende de dos anatomías y cinco ECG sin correspondencia individual con esas anatomías.

## Uso en los módulos 14–20

«Cambiar modelo» abre otra pestaña con las mismas imágenes de ejemplo y cambia la malla de cálculo. «Cambiar imágenes» conserva el modelo y cambia la anatomía que genera el TAC y la RM. La combinación inicial es KCL 01 en ambos campos. Los enlaces conservan el idioma y el módulo. Los estudios locales se quedan en su sesión.

La primera letra identifica el **modelo** y la segunda las **imágenes**. G designa Gerach + BodyParts3D y K designa KCL 01. En la dirección de la aplicación, `anatomy=legacy` selecciona el modelo G y `images=gerach` selecciona la imagen G. La combinación `?anatomy=legacy&images=kcl#imagenes` abre GK.

«Comparación cruzada · RM y TAC» muestra los ensayos del paquete. Los controles de la sesión no recalculan esa tabla. Las descargas de RM y TAC reproducen el ejemplo público original en NIfTI. El archivo JSON contiene los contornos de referencia sin modificaciones manuales. Los nombres de las descargas de sesión identifican el modelo y la selección del ejemplo. La columna `demo_image_source`, cuando figura en el CSV, describe ese ajuste del laboratorio. En el módulo 14, los CSV de anatomía y ECG y los comentarios del OBJ indican por separado el origen del volumen y de los contornos de cada región. Una máscara local puede superponerse al ejemplo sintético. El nombre del archivo y la modalidad por sí solos no determinan la procedencia. Protege todas las exportaciones de sesión. Los formatos estrictos de intercambio mantienen sus identificadores de protocolo.

### Créditos y verificación de las descargas

Cada descarga de ejemplo conserva la atribución de la fuente de imagen, con los cambios y enlaces de [licencia](mule/LICENCIAS.txt). KCL 01 procede de Qian y Bishop, CC BY 4.0. El ejemplo histórico combina el corazón de Gerach, CC BY-NC 4.0, y BodyParts3D, CC BY 4.0. Conserva los créditos al convertir los archivos. El origen de las imágenes puede diferir del modelo de cálculo.

Los contornos JSON añaden el campo `attribution` y mantienen las coordenadas originales. Los NIfTI añaden una extensión de texto con el mismo crédito en JSON (`ecode = 6`). La rejilla, la transformación `sform` y los vóxeles se conservan. Cambian la posición de inicio de los vóxeles y la huella del archivo completo.

Para comprobar una descarga `.nii`, elige en [series.csv](results/cruce/volumenes/series.csv) la fila de la fuente y modalidad. Lee `vox_offset` en la cabecera y calcula SHA-256 desde esa posición sobre los `4 × ni × nj × nk` bytes de vóxeles Float32 en orden little-endian. Compara el resultado con `sha256_voxels_le`. La columna `sha256_nii` corresponde al archivo completo descomprimido del ensayo original, con los vóxeles a partir del byte 352. Los controles del proyecto fuente siguen usando sus archivos originales.

## Resultados

| Medida | GG | KG | GK | KK |
|---|---:|---:|---:|---:|
| 14 · RMSE de diámetros torácicos, mm | 0,204 | 11,663 | 7,292 | 0,690 |
| 14 · RMSE de diámetros cardíacos, mm | 4,863 | 13,307 | 13,184 | 7,445 |
| 14 · Corrección local aplicada, % | 100 | 62,5 | 100 | 100 |
| 15 · P95 torácico en cortes reservados, mm | 11,278 | 30,785 | 23,768 | 1,714 |
| 15 · P95 cardíaco en cortes reservados, mm | 6,515 | 19,132 | 20,810 | 22,388 |
| 15 · Corrección local con cortes de ajuste, % | 100 | 62,5 | 100 | 62,5 |
| 15 · RMSE previo a la optimización, mV | 0,20308 | 0,21294 | 0,22750 | 0,20976 |
| 16 · RMSE final, mV | 0,19821 | 0,20961 | 0,21333 | 0,20641 |
| 16 · Correlación media | 0,39536 | 0,22024 | 0,10965 | 0,21548 |
| 17 · Cambio de RMSE, mV | −0,00487 | −0,00333 | −0,01417 | −0,00335 |
| 18 · Cambio en la red, mV | −0,00487 | −0,00333 | −0,01417 | −0,00335 |
| 19 · Cambio en plazo al día 60, mV | −0,00431 | −0,00301 | −0,01039 | −0,00172 |
| 20 · Cambio por país al día 60, mV | −0,00437 | −0,00310 | −0,01383 | −0,00231 |

El análisis del módulo 20 ponderado por paciente coincide con el de 17. El resumen por país asigna el mismo peso a cada país. En 17–20 un cambio negativo significa menor RMSE tras el ajuste.

### Contrastes

Sea `Y(modelo, imagen)` la media de los RMSE individuales en mV. Los contrastes por imagen son `dG = KG − GG` y `dK = KK − GK`. En el módulo 16, dG = +0,011400 y dK = −0,006919 mV. La media equilibrada `(dG + dK)/2` estima la diferencia K menos G en estos dos ejemplos. La interacción `dK − dG` vale −0,018320 mV. La inversión del orden según el origen de las imágenes aconseja presentar las cuatro celdas junto a la media.

Antes del ajuste de 16, la diferencia equilibrada era −0,003940 mV. Después, el modelo G presenta menor RMSE equilibrado en cuatro registros y el modelo K en uno. La correlación final media es 0,25251 y 0,21786, respectivamente. El control de señal plana alcanza 0,21408 mV en las cuatro celdas. La magnitud del cambio depende también del valor inicial.

### Generación de imágenes

- Se intersectan las superficies de cada atlas con filas de una cuadrícula de 240 × 164 × 85 vóxeles de 2 × 2 × 5 mm. Ambos canales comparten el origen LAS (−239, 163, −210) mm y pasos (+2, −2, +5) mm. La exportación [NIfTI-1](https://nifti.nimh.nih.gov/nifti-1/documentation/nifti1fields.html) utiliza Float32, unidades milimétricas y `sform` en RAS. La compresión de los archivos `.nii.gz` es reversible.
- Se aplican las mismas transformaciones de referencia y el mismo generador de ruido con semilla 2175. En mm, el torso y los pulmones usan `(0,84x, 0,87y, 0,90z + 20)`. El corazón usa `(0,91(x + 12) + 5, 0,94(y + 28) − 4, 1,02(z + 6) + 3)`. El tejido cardíaco activo, la piel y los pulmones proceden del modelo elegido. Las reglas de grasa y hueso son esquemáticas. Las intensidades son ilustrativas y carecen de calibración radiológica. No se simula la adquisición física de un escáner.
- El TAC se usa para la envolvente del torso y la RM para la cardíaca. Los contornos se obtienen directamente de la geometría rasterizada. El ensayo evalúa el ajuste con esas referencias conocidas. La precisión de una segmentación automática a partir de intensidades requiere otro experimento. Los índices JSON comienzan en cero. Los índices de cortes en los CSV comienzan en uno.
- En G se obtuvieron 81 contornos torácicos y 23 cardíacos. En K se obtuvieron 69 y 15. El mayor intervalo entre contornos cardíacos de K es 15 mm. El módulo 14 utiliza todos los contornos. El 15 reserva doce cortes torácicos en ambos casos y siete cortes cardíacos en G o cinco en K. Los dos modelos usan exactamente las mismas particiones para cada fuente. El P95 es el percentil 95 de las distancias de los puntos de los contornos reservados a las intersecciones de la malla. Cada valor geométrico corresponde a un único ejemplo por fuente.
- El registro mantiene el control de jacobianos de la [comparación previa](COMPARACION.md). La corrección local puede reducirse después del escalado global. Con el ajuste parcial de 15, KK se limita al 62,5 % y el P95 cardíaco llega a 22,388 mm. La coincidencia del atlas con la fuente no garantiza un ajuste preciso en los cortes reservados.

### ECG y optimización

Los ajustes usan las bibliotecas eléctricas congeladas de 13 y los mismos registros 00057, 00079, 00129, 00201 y 00203 de [PTB-XL 1.0.3](https://physionet.org/content/ptb-xl/1.0.3/). La partición temporal conserva siete segundos de ajuste y tres de prueba. Se verifican las marcas temporales entre celdas. Cada caso evalúa quince candidatos, incluido el inicial. Se selecciona por coste de ajuste y se calcula el RMSE en los latidos de reserva. Cada registro pesa lo mismo.

En KK, el perfil inicial de 00057 sitúa la marca a 178 ms. La ventana de −180 a +380 ms incluye un instante a −2 ms del origen del modelo. El modelo sinusal de Mitchell–Schaeffer se inicializa en equilibrio, con voltaje −80 mV, compuerta 1 y potencial extracelular 0. Se usa la solución analítica de reposo durante los 40 ms anteriores al origen únicamente si el tramo anterior al estímulo es nulo y la marca queda inalterada. Se contrastó con 40 pasos explícitos adicionales. Los 281 puntos de las doce derivaciones coincidieron. Las señales medidas y el extremo final de la ventana permanecen intactos.

Las sedes, visitas y países de 17–20 son simulados. El módulo 19 incluye cuatro casos en plazo y el 20 incluye cinco casos en tres países. Las repeticiones de las mismas observaciones en cuatro celdas no aumentan el tamaño muestral. El diseño equilibra la procedencia de las imágenes. Persisten la dependencia entre malla y generador, el uso de sólo dos anatomías, las diferencias de discretización y regularización, las bibliotecas específicas de cada modelo y la ausencia de correspondencia entre imágenes y ECG. No se ha establecido superioridad clínica.

### Reproducción y conservación

En una copia limpia del paquete de código, con Node.js 24, Python 3.13 y NumPy 2.2, se puede repetir el ensayo de la siguiente manera.

> **Solo con el proyecto fuente.** Estos comandos requieren los scripts de cruce y los volúmenes de imagen. La distribución web permite [recalcular puntuaciones](GUIA.md#pesos) a partir de las tablas.
>
> **Source project only.** These commands require the comparison scripts and image volumes. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
npm ci
npm run study:cross
npm test
shasum -a 256 -c results/cruce/previo.sha256
shasum -a 256 -c results/cruce/sha256.txt
shasum -a 256 -c mule/source.sha256
```

El comando regenera `results/cruce/`, comprueba los 157 archivos anteriores y ejecuta siete verificaciones Python por combinación. Comparar `mule/source.sha256` con la copia original permite detectar cambios incluso si se regeneran las huellas del ensayo. Los decimales finales y el flujo comprimido pueden variar entre plataformas. Los hashes de NIfTI sin comprimir y de los vóxeles se conservan en `volumenes/series.csv`.

Los datos completos se organizan por `modelo-imagen` dentro de `results/cruce/`. Los pares están en `volumenes/gerach/` y `volumenes/kcl01/`. Cada carpeta contiene `ct.nii.gz`, `mr.nii.gz` y `contornos.json`. Los archivos `prueba.nii.gz`, `etiquetas.nii.gz` y las señales `sintetico-*.csv` se mantienen como controles técnicos independientes, excluidos de la comparación principal. Las ejecuciones GG y KG reproducen los resultados de la [comparación inicial](COMPARACION.md). El SHA-256 del paquete de código previo es `be72f971c6176a34452655e912220d38923af79feda7c477a17c1bb3999f47a4`.

## English

The first letter identifies the solver model and the second the synthetic image source. G is Gerach + BodyParts3D and K is KCL 01. “Switch model” holds the example scans fixed. “Switch images” keeps the model fixed. Both open an independent tab. KK is the default. The comparison panel contains fixed reference results and offers the original synthetic CT, MRI and contours for download. Local files and manual edits stay out of these downloads.

**Download credits and verification.** Each example download includes the selected image source, changes and [licence links](mule/LICENCIAS.txt). KCL 01 comes from Qian and Bishop under CC BY 4.0. The historical example combines the Gerach heart under CC BY-NC 4.0 with BodyParts3D under CC BY 4.0. Keep the credits when converting files.

The JSON contour file adds an `attribution` field and retains the original coordinates. NIfTI files include the same credit as JSON in a text extension (`ecode = 6`). The grid, `sform` and voxel values are unchanged. The voxel offset and whole-file hash change.

For a downloaded `.nii`, select the image source and modality in [series.csv](results/cruce/volumenes/series.csv). Starting at the header’s `vox_offset`, compute SHA-256 over the `4 × ni × nj × nk` bytes of little-endian Float32 voxels. Compare the result with `sha256_voxels_le`. The `sha256_nii` column covers the original uncompressed study files with voxel data at byte offset 352. The source project checks still use those original files.

In module 14, the anatomy and ECG session CSVs and the OBJ comments report volume and contour sources separately for the torso and heart. A local mask can be applied to a synthetic volume. The filename and the optional demo_image_source field refer to the selected example. Neither identifies the origin of the current contours. Protect all session exports.

Both pairs use a 240 × 164 × 85 grid, 2 × 2 × 5 mm spacing and seed 2175. The channels have illustrative contrast. Contours are derived from anatomy, so these runs assess registration with known contours. KCL has 69 torso and 15 cardiac contours. The earlier model has 81 and 23. Module 15 withholds 12 torso slices and either five KCL or seven historical cardiac slices. KK permits full local correction in module 14 and 62.5% with training slices alone in module 15. The held-out cardiac distance P95 is 22.388 mm in KK.

The five PTB-XL records have no matching scans. Each solver uses its frozen module 13 library and 15 candidates per case. The first seven seconds are used for fitting and the remaining three seconds for evaluation. The 178 ms simulated fiducial in KK required the known resting solution before model time zero, verified against 40 explicit solver steps. No measured samples were changed. Visits, sites and countries are simulated.

After optimisation, the model difference K minus G is +0.011400 mV on G images and −0.006919 mV on K images. Equal weighting yields mean RMSEs of 0.205771 mV for G and 0.208011 mV for K. The interaction is −0.018320 mV. Balancing the image source leaves other sources of bias, including the use of the same anatomical families for generation and fitting. These repeated measurements provide no evidence of clinical superiority. The commands above rerun the comparison and check both sets of results. See [rights and citations](DERECHOS.md) for reuse conditions.
