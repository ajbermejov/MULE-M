# MULE-M 1.7.0

## Fisiopatología ventricular

Los esquemas docentes son construcciones geométricas originales. Las curvas unen puntos definidos a mano. No proceden de una señal clínica ni de un modelo iónico. Las medidas ilustran el manejo de los cursores. Los pilotos no clasifican pacientes ni validan mecanismos.

El primer deslizador desplaza la ventana por el registro. El segundo ajusta el marcador dentro de esa ventana. Los botones − y + lo desplazan una muestra. Al cambiar de ventana se conservan las marcas. Si la marca activa queda fuera, pulsa «Volver a la marca» para recuperarla. Al cerrar los registros se eliminan de la vista y se vuelve al esquema.

### [Patrón de Brugada](brugada.html?lang=es)

En el esquema V2 equivale a 1,26 × V1. Ambos trazados comparten la misma morfología. Selecciona V1 o V2. Compara los dos trazados. Coloca la referencia en un segmento isoeléctrico y los otros dos marcadores en J y en un punto de T del mismo latido. La diferencia respecto a una única muestra de referencia es sensible al ruido y a la deriva. Desplaza J una muestra en cada sentido. La pendiente es la diferencia entre el voltaje en J + 80 ms y en J dividida por 80 ms. La muestra señalada en T no equivale necesariamente al pico. Las medidas sin datos disponibles se muestran con una raya.

Para consultar señales reales, descarga y extrae [Brugada-HUCA 2.0.0](https://physionet.org/content/brugada-huca/2.0.0/). Abre la carpeta que contiene SHA256SUMS.txt, metadata.csv y files. También se admite un subconjunto con los dos primeros archivos y pares completos .hea y .dat. Cada ECG conserva 12 canales, 12 s y 100 Hz. La separación temporal es de 10 ms. El trazo une muestras sin aumentar su resolución.

En HUCA las marcas temporales se conservan al cambiar de derivación. Si cuesta identificar J en V1 o V2, localiza el final del QRS en una derivación de miembros como II o, si es preciso, en V6. Vuelve a V1 o V2 y revisa la referencia isoeléctrica en esa derivación y el mismo latido. Véase la [figura 4 del consenso EHRA](https://doi.org/10.1093/europace/euaf067). «Prominente» es una categoría cualitativa de la fuente. La tabla no indica para cada ECG si hubo provocación farmacológica.

Los 363 registros de la fuente se agrupan según basal_pattern. Hay 7 de tipo I prominente (2), 27 con patrón patológico sin subtipo (1) y 329 sin patrón patológico basal (0). Este último grupo se separa según el diagnóstico registrado en brugada, con 128 positivos y 201 negativos. Los números de la lista son ordinales de la selección local. El lector no asigna posiciones altas a los electrodos ni infiere riesgo o mecanismo.

### [Taquicardia ventricular](tv.html?lang=es)

En el esquema II equivale a −0,68 × V1. El intervalo A–B mide la separación entre dos marcas manuales. Solo representa una duración de QRS si delimita un mismo complejo en una derivación de superficie. Los ocho episodios proceden de una única grabación de un estudio electrofisiológico. No se asigna un mecanismo ni se presupone que cada episodio fuera inducido.

Selecciona juntos los archivos x108.hea, x108.dat y x108.atr de [Leipzig 1.0.0](https://physionet.org/content/leipzig-heart-center-ecg/1.0.0/). Los archivos se encuentran en la lista pública de PhysioNet. El selector recorre ocho episodios del mismo registro. Las doce derivaciones de superficie y los electrogramas ABL12 y RVA12 conservan sus nombres y 977 Hz. La segunda curva sirve de referencia temporal. Cada eje vertical tiene su propia escala en mV.

El sombreado va de la anotación de ritmo `(VT` al siguiente cambio de ritmo, excluido. Las marcas verdes son latidos de tipo X con etiqueta VT. Duración y ciclo medio tienen límites distintos. El ciclo medio se mide entre el primer y el último latido marcado, dividiendo por el número de intervalos. La frecuencia es 60 000 dividido por el ciclo medio en milisegundos. Para medir un QRS selecciona su inicio y su fin en la misma derivación de superficie. La forma del ECG no identifica por sí sola el sustrato de la taquicardia.

## Ventricular pathophysiology

The two original teaching diagrams join manually defined points. They contain no clinical waveforms or ionic simulations. The tools do not classify patients or validate disease mechanisms.

The first slider moves the window along the recording. The second positions the marker within that window. Use − and + to step by one sample. Markers stay in place when the window changes. If the active marker lies outside the window, select “Return to marker” to bring it back into view. Closing the recordings restores the teaching diagram.

### [Brugada pattern](brugada.html?lang=en)

In the diagrams V2 equals 1.26 × V1. The traces have the same morphology. Choose V1 or V2 and compare the two diagrams. Place the reference on an isoelectric segment. Mark J and a point on the T wave of the same beat. A single reference sample is sensitive to noise and drift. Shift J by one sample in each direction. ST slope is the voltage difference between J + 80 ms and J divided by 80 ms. The T marker need not coincide with the peak. A dash denotes an unavailable measurement.

Extract [Brugada-HUCA 2.0.0](https://physionet.org/content/brugada-huca/2.0.0/). Select the folder containing SHA256SUMS.txt, metadata.csv and files. A subset requires the first two files and complete .hea and .dat pairs. The reader preserves 12 leads, 12 seconds and 100 Hz. Connecting samples on screen does not improve the 10 ms resolution.

In HUCA, switching leads preserves marker times. If J is hard to locate in V1 or V2, identify QRS termination in a limb lead such as II or, if needed, in V6. Return to V1 or V2 and check the isoelectric reference in the same lead and beat as the measurement. See [Figure 4 of the EHRA consensus statement](https://doi.org/10.1093/europace/euaf067). The source uses “prominent” as a qualitative label. The table does not report drug provocation for each recording.

Of 363 records, basal_pattern identifies 7 prominent type I tracings (2), 27 abnormal tracings without a subtype (1) and 329 without a pathological baseline pattern (0). The last group includes 128 with and 201 without a recorded diagnosis according to brugada. Numbers refer to the current selection. Electrode height, mechanism and risk are not inferred.

### [Ventricular tachycardia](tv.html?lang=en)

In the diagram II equals −0.68 × V1. A–B is the time between two manual markers. It represents QRS duration only if the markers delimit one complex in a surface lead. The electrophysiology recording does not establish a mechanism or prove that each episode was induced.

Select x108.hea, x108.dat and x108.atr together from [Leipzig 1.0.0](https://physionet.org/content/leipzig-heart-center-ecg/1.0.0/). All eight episodes belong to one recording. The 12 surface leads and intracardiac ABL12 and RVA12 channels retain the original rate of 977 Hz. The second trace provides a time reference. Vertical scales are independent and labelled in mV.

Shading extends from the `(VT` rhythm marker up to but excluding the next rhythm change. Green ticks denote X beats labelled VT. Mean cycle length is the interval from the first to the last marked beat divided by the number of intervals. Rate equals 60,000 divided by mean cycle length in milliseconds. Use onset and end markers on one surface lead to measure a single QRS. An ECG alone cannot establish the substrate of the tachycardia.

## Datos y licencias / Data and licences

La aplicación verifica las huellas SHA-256 antes de mostrar los registros. No transmite ni guarda copias de las señales. Cierra los registros antes de compartir pantalla. El ZIP excluye las señales, los metadatos clínicos y las anotaciones de HUCA y Leipzig. Para revisar archivos, utiliza una copia verificada sin conexión. Incluso para una selección parcial de HUCA se lee el archivo de metadatos completo. No vincules registros con información personal. El inventario de otros datos de la aplicación figura en [Datos y privacidad](DATOS.md). Los términos de MULE-M solo se aplican al material propio. Las fuentes conservan sus respectivos derechos.

The application checks SHA-256 before displaying the records. It does not transmit the signals or store copies. Close records before screen sharing. The ZIP excludes HUCA and Leipzig signals, clinical metadata and annotations. Review files offline with a verified copy. The entire HUCA metadata file is read even for a subset. Avoid linking records to personal information. See [Data and privacy](DATOS.md#data-and-privacy-in-mule-m-170) for other data included in the application. MULE-M terms apply only to original material. Each source retains its own terms.

* Costa Cortez N, Garcia Iglesias D. [Brugada-HUCA 2.0.0](https://doi.org/10.13026/9gvk-m592). PhysioNet, 2026. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Atribuir, indicar cambios y compartir adaptaciones bajo la misma licencia o una compatible. Attribute the source, identify changes and share adaptations under the same or a compatible licence.
* Klehs S, Franke D, Alhamad B, Gebauer R, Teich L, Teich T, Paech C. [Leipzig Heart Center ECG-Database 1.0.0](https://doi.org/10.13026/7a4j-vn37). PhysioNet, 2025. [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/). La licencia de la base exige atribución y no resuelve los derechos individuales sobre cada contenido. The database licence requires attribution and does not settle individual content rights.
* Klehs S, Franke D, Alhamad B, Gebauer R, Teich L, Dähnert I, Teich T, Paech C. [Leipzig heart center ECG-database: arrhythmias in children and patients with congenital heart disease](https://doi.org/10.1088/1361-6579/ae9033). Physiological Measurement 47(8), 2026.
* Pollard TJ et al. [PhysioNet as a global platform for biomedical research](https://doi.org/10.1038/s44360-026-00096-z). Nature Health, 2026.
