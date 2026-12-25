# MULE-M 1.7.0

[Inicio interactivo](https://ajbermejov.github.io/MULE-M/laboratorio.html?lang=es#torax) / [Interactive home](https://ajbermejov.github.io/MULE-M/laboratorio.html?lang=en#torax)  
[Documentación](index.html#anatomy) / [Documentation](index.html?lang=en#anatomy)

[Patrón de Brugada](https://ajbermejov.github.io/MULE-M/brugada.html?lang=es) / [Brugada pattern](https://ajbermejov.github.io/MULE-M/brugada.html?lang=en)  
[Taquicardia ventricular](https://ajbermejov.github.io/MULE-M/tv.html?lang=es) / [Ventricular tachycardia](https://ajbermejov.github.io/MULE-M/tv.html?lang=en)  
[Métodos y licencias / Methods and licences](PILOTOS.md)


<a id="mule-m-160"></a>
<a id="mule-m-152"></a>
<a id="mule-m-151"></a>
<a id="mule-m-150"></a>
<a id="mule-m-142"></a>
<a id="mule-m-141"></a>
<a id="mule-m-140"></a>
<a id="mule-m-135"></a>
<a id="mule-m-134"></a>
<a id="mule-m-133"></a>
<a id="mule-m-132"></a>
<a id="mule-m-131"></a>
<a id="mule-m-130"></a>
<a id="mule-m-123"></a>
<a id="mule-m-122"></a>
<a id="mule-m-121"></a>

**Multiscale Laboratory for Electrocardiology – Modelling**<br>
[Español](#gradiente-ventricular-en-cuatro-pasos) &nbsp;[English](#ventricular-gradient-in-four-steps)

**Alejandro Jesús Bermejo Valdés**<br>
Investigador independiente / Independent Researcher

[Tórax 3D y ECG de 12 derivaciones](https://ajbermejov.github.io/MULE-M/laboratorio.html#torax) &nbsp; [3D thorax and 12-lead ECG](https://ajbermejov.github.io/MULE-M/laboratorio.html?lang=en#torax)

[Isquemia transitoria](https://ajbermejov.github.io/MULE-M/fisiopatologia.html?lang=es) &nbsp; [Transient ischaemia](https://ajbermejov.github.io/MULE-M/fisiopatologia.html?lang=en) &nbsp; [Visor local sin registros / Empty local viewer](https://ajbermejov.github.io/MULE-M/staff/index.html)

<a id="gradiente-ventricular-en-cuatro-pasos"></a>

## Cuatro experimentos sobre el gradiente ventricular

[Guía de los experimentos](https://ajbermejov.github.io/MULE-M/guia.html#svg-es) &nbsp; [Protocolo de los pasos 1–3](svg-protocol.md#español)

1. [Áreas uniformes de los potenciales de acción](https://ajbermejov.github.io/MULE-M/svg.html?lang=es&mode=prescribed&geo=ball&case=flat). Cambia la activación y comprueba por qué se anula la integral final de la señal bipolar.
2. [Comparación de las esferas A y B](https://ajbermejov.github.io/MULE-M/svg.html?lang=es&mode=coupled&geo=ball&case=hidden&compare=simple). Invierte la estimulación en el tejido acoplado de Mitchell–Schaeffer.
3. [Cambios de la meseta con APD90 fija](https://ajbermejov.github.io/MULE-M/svg-replay.html?lang=es&lambda=1&act=fwd&H=0&control=plateau). Observa el signo de Gx con la activación, el pico y la APD90 fijos.
4. [Serie de 44 latidos del modelo de O’Hara–Rudy](https://ajbermejov.github.io/MULE-M/ord.html?lang=es). Compara el [latido 44 de la serie basal desde −X](https://ajbermejov.github.io/MULE-M/ord.html?lang=es&pole=minus&case=B&beat=44) con el primero. Las cuatro series precalculadas muestran adaptación sin confirmar periodicidad iónica.

**Isquemia transitoria en 1.7.0**  «Método» abre las ecuaciones y las ventanas de medida. Al retroceder o avanzar en el historial, el idioma se ajusta al enlace y se conservan los parámetros del trazado. En el [laboratorio docente](https://ajbermejov.github.io/MULE-M/fisiopatologia.html?lang=es) puedes invertir el vector y comparar el ST en doce derivaciones sintéticas. Funciona sin conexión. El [visor local de STAFF III](https://ajbermejov.github.io/MULE-M/staff/index.html?lang=es) se entrega vacío. Solo admite el archivo verificado del piloto privado. El ZIP público excluye los ECG de STAFF III y su importador. [Selección y medición](staff/METODO.md). [Ejemplo en doce derivaciones, captura de la versión 1.4.2](mule/portada.png).

**Comparación de latidos de O’Hara–Rudy**  Al recargar la página durante el arrastre del deslizador se recupera el último latido mostrado, incluso con una conexión lenta.

El menú lateral y la guía dan acceso directo a la [comparación de los 88 pares](https://ajbermejov.github.io/MULE-M/ord.html?lang=es#pairs). El panel avisa si un enlace contiene valores no válidos. El cambio total de Gₓ y sus tres componentes se redondean por separado. En el primer latido desde −X, la diferencia I − B en el contraste de APD90 media cambia de signo al refinar la malla de 1/12 a 1/16 mm.

Para recuperar el último latido, polo y criterio de activación, abre el comparador desde el menú lateral o la guía en el mismo navegador. Un enlace a un caso concreto tiene prioridad y conserva tu preferencia hasta que cambies un control del comparador. «Restablecer» borra la selección y vuelve a −X, latido 44 y Reposo + 50 mV. La memoria depende del almacenamiento local. Si borras los datos del navegador o mueves la carpeta, puedes perder la selección.

Cada par compara la intervención I con el sustrato basal B para el mismo polo y latido. Las 88 comparaciones proceden de cuatro series y no son independientes. Consulta los [métodos de O’Hara–Rudy](ord-methods-es.md) para interpretar los mapas de activación, recuperación y área.

**[Experimento independiente con GKr](https://ajbermejov.github.io/MULE-M/ord.html?lang=es#gkr)**  Compara el primer latido precalculado desde cada polo en el mismo tejido. En ambos casos Gx apunta a −X. El resultado se limita a este eje y a este latido.

<a id="ventricular-gradient-in-four-steps"></a>

## Four ventricular gradient experiments

[Experiment guide](https://ajbermejov.github.io/MULE-M/guia.html#svg-en) &nbsp; [Steps 1–3 protocol](svg-protocol.md)

1. [Uniform action potential areas](https://ajbermejov.github.io/MULE-M/svg.html?lang=en&mode=prescribed&geo=ball&case=flat). Change activation and check why the bipolar signal integrates to zero.
2. [Comparison of spheres A and B](https://ajbermejov.github.io/MULE-M/svg.html?lang=en&mode=coupled&geo=ball&case=hidden&compare=simple). Reverse the pacing site in coupled Mitchell–Schaeffer tissue.
3. [Plateau changes at fixed APD90](https://ajbermejov.github.io/MULE-M/svg-replay.html?lang=en&lambda=1&act=fwd&H=0&control=plateau). Check the sign of Gx with activation, peak and APD90 fixed.
4. [44 beats of the O’Hara–Rudy model](https://ajbermejov.github.io/MULE-M/ord.html?lang=en). Compare [beat 44 of the baseline run paced from −X](https://ajbermejov.github.io/MULE-M/ord.html?lang=en&pole=minus&case=B&beat=44) with the first beat. Four precomputed runs show adaptation without confirming ionic periodicity.

**Transient ischaemia in 1.7.0**  “Method” displays the equations and measurement windows. Back and Forward restore the language specified in the link and preserve the trace settings. In the [teaching lab](https://ajbermejov.github.io/MULE-M/fisiopatologia.html?lang=en) you can reverse the vector and compare ST changes in twelve synthetic leads offline. The [local STAFF III viewer](https://ajbermejov.github.io/MULE-M/staff/index.html?lang=en) is supplied empty. It accepts only the verified private pilot file. The public ZIP excludes STAFF III recordings and the importer. [Selection and measurement](staff/METODO.md). [Twelve-lead example captured in version 1.4.2](mule/portada.png).

**O’Hara–Rudy beat comparison**  Reloading the page while dragging the slider restores the last beat displayed, even on a slow connection.

The navigation menu and the guide link directly to the [comparison of 88 pairs](https://ajbermejov.github.io/MULE-M/ord.html?lang=en#pairs). The panel flags invalid link parameters. The total change in Gₓ and its three components are rounded separately. For the first beat paced from −X, the I − B difference in the mean APD90 contrast reverses sign as the mesh spacing decreases from 1/12 to 1/16 mm.

To restore the last beat, pacing site and activation marker, open the comparison from the navigation menu or guide in the same browser. A link to a specific case takes precedence and leaves your preference intact until you adjust a comparison control. “Reset” clears the selection and restores −X, beat 44 and Rest + 50 mV. This feature requires local storage. Clearing browser data or moving the folder may erase your selection.

Each pair compares intervention I with baseline B for the same pacing site and beat. The 88 comparisons come from four runs and are not independent. See the [O’Hara–Rudy methods](ord-methods.md) for guidance on interpreting the activation, recovery and area maps.

**[Separate GKr experiment](https://ajbermejov.github.io/MULE-M/ord.html?lang=en#gkr)**  Compare the precomputed first beat from each pacing site in the same tissue. Gx points towards −X in both cases. This result is limited to one axis and one beat.

[Latidos / Beats](ord-beats.csv) &nbsp; [Comparaciones / Pairs](ord-pairs.csv) &nbsp; [Controles / Checks](ord-checks.csv) &nbsp; [Primer latido / First beat](ord-gkr.csv) &nbsp; [Cita / Citation](CITATION.cff)

[Suplemento de reproducibilidad / Reproducibility supplement (1.3.1, 740 MB)](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.1/MULE-M-1.3.1-Reproducibilidad.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.1/MULE-M-1.3.1-Reproducibilidad.zip.sha256)

La versión 1.7.0 conserva los datos y métodos de la 1.3.1. El suplemento es opcional para usar el visor.<br>
Version 1.7.0 retains the data and methods from 1.3.1. The viewer works without the supplement.

## Aplicación y descargas / Application and downloads

[Uso y permisos](#español) &nbsp; [Usage and permissions](#english)

[Cotas y sensibilidad](https://ajbermejov.github.io/MULE-M/investigacion.html?lang=es) &nbsp; [Bounds and sensitivity](https://ajbermejov.github.io/MULE-M/investigacion.html?lang=en) &nbsp; [Método / Methods](SENSIBILIDAD.md)

[Células y ECG](I11.md#es) &nbsp; [Cells and ECG](I11.md#en) &nbsp; [Identificabilidad / Identifiability](I11.md)

**[Tutorial en español](manual/README.md)**  **[Tutorial in English](manual/README.en.md)**

**[Descargar MULE-M 1.7.0 con libros y cuadernos](https://github.com/ajbermejov/MULE-M/releases/download/v1.7.0/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.7.0/MULE-M-GitHub-Pages.zip.sha256) &nbsp;[Guía](GUIA.md#inicio) &nbsp;[Repetir análisis](GUIA.md#pesos)<br>
**[Download MULE-M 1.7.0 with books and workbooks](https://github.com/ajbermejov/MULE-M/releases/download/v1.7.0/MULE-M-GitHub-Pages.zip)**  [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.7.0/MULE-M-GitHub-Pages.zip.sha256) &nbsp;[Guide](GUIA.md#inicio) &nbsp;[Repeat analysis](GUIA.md#pesos)

[Abrir MULE-M](https://ajbermejov.github.io/MULE-M/) &nbsp; [Tres perfiles y 12 derivaciones](https://ajbermejov.github.io/MULE-M/identificabilidad.html?lang=es&mode=cell) &nbsp; [Comparador A/B](https://ajbermejov.github.io/MULE-M/identificabilidad.html?lang=es)<br>
[Open MULE-M](https://ajbermejov.github.io/MULE-M/?lang=en) &nbsp; [Three profiles and 12 leads](https://ajbermejov.github.io/MULE-M/identificabilidad.html?lang=en&mode=cell) &nbsp; [A/B comparator](https://ajbermejov.github.io/MULE-M/identificabilidad.html?lang=en)

La suma SHA-256 corresponde al ZIP adjunto a v1.7.0. GitHub genera las copias del código fuente por separado.<br>
The SHA-256 checksum covers the ZIP attached to v1.7.0. GitHub generates separate source archives.

Descomprime y abre `index.html`.<br>
Extract the ZIP and open `index.html`.

Para verificar la carpeta extraída, usa el manifiesto de la raíz [SHA256SUMS.txt](SHA256SUMS.txt). Los inventarios de convergencia, resolución espacial y ajuste uniforme describen el archivo científico completo. El paquete contiene solo los resultados seleccionados para la aplicación.

Check the extracted folder against [SHA256SUMS.txt](SHA256SUMS.txt) at its root. The convergence, spatial resolution and uniform fitting inventories describe the full research archive. This package contains only the results selected for the application.

[Versión / Release 1.6.0](https://github.com/ajbermejov/MULE-M/releases/tag/v1.6.0) &nbsp; [ZIP 1.6.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.6.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.6.0/MULE-M-GitHub-Pages.zip.sha256)

[Versión / Release 1.5.2](https://github.com/ajbermejov/MULE-M/releases/tag/v1.5.2) &nbsp; [ZIP 1.5.2](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.2/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.2/MULE-M-GitHub-Pages.zip.sha256)

[Versión / Release 1.5.1](https://github.com/ajbermejov/MULE-M/releases/tag/v1.5.1) &nbsp; [ZIP 1.5.1](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.1/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.1/MULE-M-GitHub-Pages.zip.sha256)

[Versión / Release 1.5.0](https://github.com/ajbermejov/MULE-M/releases/tag/v1.5.0) &nbsp; [ZIP 1.5.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.0/MULE-M-GitHub-Pages.zip.sha256)

[Versión / Release 1.4.2](https://github.com/ajbermejov/MULE-M/releases/tag/v1.4.2) &nbsp; [ZIP 1.4.2](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.2/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.2/MULE-M-GitHub-Pages.zip.sha256)

[Versión / Release 1.4.1](https://github.com/ajbermejov/MULE-M/releases/tag/v1.4.1) &nbsp; [ZIP 1.4.1](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.1/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.1/MULE-M-GitHub-Pages.zip.sha256)

[Versión / Release 1.4.0](https://github.com/ajbermejov/MULE-M/releases/tag/v1.4.0) &nbsp; [ZIP 1.4.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.0/MULE-M-GitHub-Pages.zip.sha256)

[Versión / Release 1.3.5](https://github.com/ajbermejov/MULE-M/releases/tag/v1.3.5) &nbsp; [ZIP 1.3.5](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.5/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.5/MULE-M-GitHub-Pages.zip.sha256)

[Versión / Release 1.3.4](https://github.com/ajbermejov/MULE-M/releases/tag/v1.3.4) &nbsp; [ZIP 1.3.4](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.4/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.4/MULE-M-GitHub-Pages.zip.sha256)

[Versión / Release 1.3.3](https://github.com/ajbermejov/MULE-M/releases/tag/v1.3.3) &nbsp; [ZIP 1.3.3](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.3/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.3/MULE-M-GitHub-Pages.zip.sha256)

[Versión / Release 1.3.2](https://github.com/ajbermejov/MULE-M/releases/tag/v1.3.2) &nbsp; [ZIP 1.3.2](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.2/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.2/MULE-M-GitHub-Pages.zip.sha256)

[Versión / Release 1.3.1](https://github.com/ajbermejov/MULE-M/releases/tag/v1.3.1) &nbsp; [ZIP 1.3.1](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.1/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.1/MULE-M-GitHub-Pages.zip.sha256)

[Versión / Release 1.3.0](https://github.com/ajbermejov/MULE-M/releases/tag/v1.3.0) &nbsp; [ZIP 1.3.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.0/MULE-M-GitHub-Pages.zip.sha256)

[Versión / Release 1.2.3](https://github.com/ajbermejov/MULE-M/releases/tag/v1.2.3) &nbsp; [ZIP 1.2.3](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.3/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.3/MULE-M-GitHub-Pages.zip.sha256)

[Versión / Release 1.2.2](https://github.com/ajbermejov/MULE-M/releases/tag/v1.2.2) &nbsp; [ZIP 1.2.2](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.2/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.2/MULE-M-GitHub-Pages.zip.sha256)

[Versión / Release 1.2.1](https://github.com/ajbermejov/MULE-M/releases/tag/v1.2.1) &nbsp; [ZIP 1.2.1](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.1/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.1/MULE-M-GitHub-Pages.zip.sha256)

[Versión citada / Cited release 1.2.0](https://github.com/ajbermejov/MULE-M/releases/tag/v1.2.0) &nbsp; [ZIP original / Original ZIP](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.0/MULE-M-GitHub-Pages.zip) &nbsp; [Commit 900443e](https://github.com/ajbermejov/MULE-M/commit/900443ea506165d9c71a80dd203ce00f6eb849cb)

Para reproducir la aplicación citada, usa el ZIP original. Contiene el tutorial anterior. Para el capítulo 20 y los problemas 31–54 utiliza el paquete 1.7.0.

Use the original ZIP to reproduce the cited software. It contains the earlier tutorial. Use the 1.7.0 package for Chapter 20 and Problems 31–54.

![Módulo 09 a 319 ms. Potenciales de acción, despolarización ventricular y ECG de doce derivaciones. / Module 09 at 319 ms. Action potentials, ventricular depolarisation and a 12-lead ECG.](mule/ecg-multiescala.png)

**[Módulo 09](GUIA.md#09)**  La figura muestra los potenciales de acción, la despolarización ventricular y las doce derivaciones del ECG durante un mismo latido simulado. A los 319 ms, durante la despolarización ventricular, la derivación II marca −0,384 mV. Las escalas verticales varían. Para comparar amplitudes, usa los mV por división de cada panel.

**[Module 09](GUIA.md#09)**  The figure shows action potentials, ventricular depolarisation and the 12-lead ECG during the same simulated beat. At 319 ms, during ventricular depolarisation, lead II reads −0.384 mV. The vertical scales vary. Use each panel’s mV per division to compare amplitudes.

**Cotas de recuperación en I11-A.** A 50 µV por derivación, la máxima RMS integral del conjunto finito queda entre 8,93756 y 9,42284 ms bajo los supuestos del archivo de 1.1.1. El [método](SENSIBILIDAD.md#es) explica cómo comprobarlo con las [matrices y los coeficientes](cotas.json).

**Recovery bounds in I11-A.** At 50 µV per lead, maximum integral RMS in the finite set lies between 8.93756 and 9.42284 ms under the assumptions of the 1.1.1 archive. The [method](SENSIBILIDAD.md#en) explains how to check this with the [matrices and coefficients](cotas.json).

**Ponderación de las derivaciones.** Con las dos predicciones fijas y los mismos cinco ECG, la diferencia de RMSE (KCL 01 menos Gerach) pasa de −2,382 µV con ocho derivaciones a +1,864 µV con doce. Prueba el peso común de III, aVR, aVL y aVF. Las demás conservan peso uno.

**Lead weighting.** With both predictions fixed on the same five ECGs, the RMSE difference (KCL 01 minus Gerach) changes from −2.382 µV with eight leads to +1.864 µV with twelve. Vary the shared weight of III, aVR, aVL and aVF. The other eight leads keep unit weight.

[Errores / Errors](results/seleccion/errores.csv) &nbsp; [Umbrales / Thresholds](results/seleccion/robustness.csv) &nbsp; [Parejas / Pairs](results/seleccion/pairs.csv) &nbsp; [Latido mediano / Median beat](results/seleccion/medians.csv)

[Guía y privacidad / Guide and privacy](GUIA.md) &nbsp; [Preguntas de investigación](CIENCIA.md) &nbsp; [Research questions](CIENCIA.md#english) &nbsp; [L2 en PTB-XL](GUIA.md#12)

| Estudio / Experiment | Método / Methods | Datos / Data |
|---|---|---|
| 08  Torso | [KCL 01](KCL.md) &nbsp; [Verificación / Verification](TORSO.md) | [KCL](results/torso/cohort.csv) &nbsp; [PhysioNet](results/torso/spatial.csv) |
| 10  Bidominio / Bidomain | [Refinamiento](CONVERGENCIA.md) &nbsp; [Refinement](CONVERGENCIA.md#english) | [ECG](results/convergencia/ondas/index.html) &nbsp; [Diferencias / Differences](results/convergencia/convergencia.csv) |
| 10  Subdivisión / Subdivision | [Mallas anidadas](ESPACIAL.md) &nbsp; [Nested meshes](ESPACIAL.md#english) | [ECG](results/espacial/ondas/index.html) &nbsp; [Diferencias / Differences](results/espacial/convergencia.csv) &nbsp; [Transferencia / Transfer](results/espacial/transferencia.csv) |
| 12  L2 en PTB-XL | [Análisis de influencia](GUIA.md#12) &nbsp; [Influence analysis](GUIA.md#12) | [RMSE](results/seleccion/errores.csv) &nbsp; [Parámetros / Parameters](results/seleccion/fijos.csv) &nbsp; [Inicio / Startup](results/seleccion/tramos.csv) |
| 10–11  Δt = 1/64 ms | [Propagación acoplada](LATIDOS.md) &nbsp; [Coupled beats](LATIDOS.md#english) | [ECG](results/latidos/inicio.csv) &nbsp; [Estado / Status](results/latidos/tramos.csv) |
| 10–12  U1, U2, U3 | [Campo y propagación](UNIFORME.md) &nbsp; [Field and propagation](UNIFORME.md#english) | [ECG](results/uniforme/ondas/index.html) &nbsp; [Campo / Field](results/uniforme/campo.csv) &nbsp; [PTB-XL](results/uniforme/validacion_campo.csv) |
| 11–20  L2 | [Segunda bisección / Second bisection](UNIFORME.md) | [Resultados / Results](results/uniforme/comparacion.csv) &nbsp; [Sensibilidad / Sensitivity](results/uniforme/sensibilidad.csv) |
| 11–20  Anatomías / Anatomies | [Comparación / Comparison](COMPARACION.md) &nbsp; [RM–TAC / MRI–CT](CRUCE.md) | [RMSE](results/espacial/comparacion.csv) &nbsp; [Interacción / Interaction](results/espacial/contrastes.csv) |

[Permisos / Permissions](LICENSE) &nbsp; [Derechos / Rights](DERECHOS.md) &nbsp; [Datos / Data](mule/LICENCIAS.txt) &nbsp; [BibTeX](mule/datos.bib) &nbsp; [Avisos / Notices](mule/AVISOS.md)

## Libros y cuadernos / Books and worked problems

Edición 1.7.0 con 26 capítulos por idioma. [Guía de prácticas](guia.html#reading)  
Edition 1.7.0 with 26 chapters per language. [Exercise guide](guia.html#reading-en)

**Electrocardiografía computacional**

*Fundamentos biofísicos y métodos numéricos*

**Computational Electrocardiography**

*Biophysical Foundations and Numerical Methods*

Alejandro Jesús Bermejo Valdés

El capítulo 3 explica por qué puede cambiar el orden de dos modelos al añadir cuatro derivaciones sin modificar sus predicciones. La sección 13.5 muestra cómo reproducir la inversión en MULE-M. La parte IV estudia la onda T y la recuperación ventricular. En las secciones 18.6–18.8 y 20.6 se deducen y comprueban las cotas del conjunto finito I11-A a partir de las matrices archivadas.

Chapter 3 explains why adding four leads can reverse the ranking of two models while their predictions stay fixed. Section 13.5 shows how to reproduce the reversal in MULE-M. Part IV examines the T wave and ventricular recovery. Sections 18.6–18.8 and 20.6 derive and verify the bounds for the finite I11-A set using the archived matrices.

| Material | Español | English |
|---|---|---|
| Libro / Book | [Manual (174 páginas)](manual/es/manual.pdf) | [Manual (174 pages)](manual/en/manual.pdf) |
| Cuaderno / Workbook | [60 problemas resueltos (72 páginas)](manual/es/problemas.pdf) | [60 worked problems (72 pages)](manual/en/problemas.pdf) |
| Anexo bilingüe / Bilingual appendix | [Análisis complementarios (pp. 1–2)](manual/anexo/anexo.pdf) | [Supplementary analyses (pp. 3–4)](manual/anexo/anexo.pdf#page=3) |
| Guía y fuentes / Guide and sources | [Lectura, LaTeX y comprobaciones](manual/README.md) | [Reading guide, LaTeX and checks](manual/README.en.md) |

La parte V desarrolla cuatro experimentos sobre el gradiente ventricular y dos capítulos sobre el segmento ST. Los [problemas 43–54](manual/es/problemas.pdf#page=53) utilizan las tablas archivadas, ejemplos sintéticos y recuentos públicos. El [anexo E–F](manual/anexo/anexo.pdf#page=5) explica cómo comprobar las tablas de ORd y reconstruir los denominadores de STAFF III con los recuentos públicos.

Part V covers four ventricular gradient experiments and two chapters on the ST segment. [Problems 43–54](manual/en/problemas.pdf#page=53) use archived tables, synthetic examples and public counts. [Appendix E–F](manual/anexo/anexo.pdf#page=6) explains how to check the ORd tables and reconstruct STAFF III denominators from public counts.

La parte VI estudia [el punto J en el patrón de Brugada](manual/es/manual.pdf#page=166) y [las medidas en la taquicardia ventricular](manual/es/manual.pdf#page=168). Los [problemas 55–60](manual/es/problemas.pdf#page=66) y los [controles del anexo](manual/anexo/anexo.pdf#page=7) se resuelven con los esquemas docentes y los recuentos agregados de las fuentes citadas.

Part VI covers [the J point in the Brugada pattern](manual/en/manual.pdf#page=166) and [measurements in ventricular tachycardia](manual/en/manual.pdf#page=168). The teaching diagrams provide the examples for [Problems 55–60](manual/en/problemas.pdf#page=66) and the [appendix checks](manual/anexo/anexo.pdf#page=8). The workbook includes aggregate counts from the cited sources.

## Fundamento científico / Scientific basis

![Despolarización ventricular y potencial en la piel con escalas de color distintas. La derivación II se muestra a los 202 ms y el potencial celular a los 120 ms. / Ventricular depolarisation and body surface potential use different colour scales. Lead II is shown at 202 ms and the cellular action potential at 120 ms.](mule/problema-directo.png)

**Problema directo de la electrocardiografía.** A partir de la actividad eléctrica del miocardio, se calculan los potenciales en los electrodos de superficie. En el [módulo 08](GUIA.md#08), el modelo del tórax calcula los potenciales en la piel. La escala de color va de −85 a +25 mV en el miocardio y de −2,30 a +2,30 mV en la piel. A los 202 ms, la diferencia entre LL y RA da la derivación II (LL − RA = −0,440 mV). La curva celular del módulo 01 es un ejemplo independiente con el cursor a 120 ms.

**The forward problem of electrocardiography.** Given the electrical activity of the myocardium, the model predicts the potentials at the body surface electrodes. In [module 08](GUIA.md#08), the torso model calculates the potentials at the skin. The colour scale runs from −85 to +25 mV for the myocardium and from −2.30 to +2.30 mV for the skin. At 202 ms, the potential difference between LL and RA gives lead II (LL − RA = −0.440 mV). The cell trace from module 01 is a separate example with its cursor at 120 ms.

[KCL 01](KCL.md)  Shuang Qian & Martin J. Bishop<br>BodyParts3D © The Database Center for Life Science  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) &nbsp; [Fuentes y adaptaciones / Sources and adaptations](mule/LICENCIAS.txt)

## Español

MULE-M reúne veinte módulos de electrocardiología computacional. El módulo 08 se abre directamente con el tórax KCL 01 y el ECG simulado a los 202 ms. Arrastra el tórax para girarlo y cualquier trazado para cambiar el instante. En «Mapa de potenciales de superficie (05)» se puede estudiar cómo se calculan las doce derivaciones con nueve electrodos de medida. El electrodo de la pierna derecha queda fuera de las fórmulas. Cada módulo incluye una guía, las ecuaciones y los controles de simulación.

El laboratorio abre en español. **English** selecciona el inglés. En el laboratorio principal, el enlace de idioma abre el mismo módulo en otra pestaña con los valores iniciales. La pestaña original conserva los ajustes y los archivos importados. En el laboratorio de isquemia transitoria y en el visor de STAFF III, el idioma cambia en la misma pestaña y se conserva la selección. Para trabajar sin conexión basta con descomprimir el ZIP de esta versión y abrir `index.html` en un navegador moderno.

**Escala del ECG.** En el mapa del torso idealizado (05), cada cuadro del trazado principal representa 40 ms y 0,5 mV. En el laboratorio, la equivalencia aparece junto al trazado y cambia con la ventana temporal y la ganancia. La cuadrícula en pantalla carece de un tamaño físico fijo.

El [módulo 08](TORSO.md) incluye campos calculados sobre la malla original y cuatro registros de PhysioNet. En el módulo 10, con la misma fuente prescrita, el ECG cambió un 4,67 % para KCL 01 y un 1,98 % para Gerach entre U2 y U3. Ningún modelo cumplió el criterio de dos cambios sucesivos inferiores al 2 %. Consulta el [método de refinamiento](UNIFORME.md) y la [tabla de cambios](results/uniforme/campo.csv).

**Tórax 3D.** Los módulos 08–10 usan [KCL 01](KCL.md). La tabla bajo el visor compara los cinco torsos originales. «Atlas» añade huesos y grandes vasos como referencias visuales. La vista «Piel» con las isolíneas desactivadas permite comparar el color del potencial con la escala en mV sin efectos de iluminación.

En 11–20, KCL 01 es la opción inicial. La anatomía histórica y los resultados de ambas ramas están disponibles en cada módulo. En 14–20 se pueden cambiar por separado el modelo y las imágenes sintéticas. La [comparación cruzada](CRUCE.md) recoge las cuatro combinaciones y sus límites.

**Acceso al motor de simulación.** En [Sensibilidad del RMSE](https://ajbermejov.github.io/MULE-M/index.html?lang=es#weights) puedes variar el peso común de cuatro derivaciones y recalcular la comparación a partir de los [errores por derivación](results/seleccion/errores.csv). El código fuente del motor de simulación de MULE-M y el archivo de búsqueda original quedan fuera de esta distribución. El autor de correspondencia del artículo facilita el código del motor previa solicitud razonable, con las restricciones que impongan las licencias de terceros.

**Uso y permisos.** El [código propio](LICENSE) tiene los derechos reservados. Para estudio, docencia e investigación sin fines comerciales puedes usar el laboratorio en el navegador, ejecutar localmente los verificadores de Python del anexo y compilar las fuentes LaTeX en tu equipo. El corazón de Gerach y colaboradores y las mallas que lo incorporan se distribuyen para fines no comerciales bajo [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). KCL, BodyParts3D y PTB-XL conservan sus licencias [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). La distribución completa está destinada a docencia e investigación no comercial. Las [atribuciones](mule/LICENCIAS.txt) enumeran las fuentes y las adaptaciones.

**Datos y resultados.** El navegador procesa los archivos localmente. Las exportaciones pueden contener datos sensibles. Los archivos clínicos individuales deben quedar fuera del repositorio y de los informes de incidencias. Las superficies pulmonares son aproximadas. Las evaluaciones PTB-XL reutilizan ECG públicos. Los escenarios simulados no aportan cohortes clínicas independientes. El laboratorio carece de validación para decisiones clínicas.

### Cómo colaborar

¿Qué mejorarías en la aplicación o en la guía? Cuéntamelo en [Ideas](https://github.com/ajbermejov/MULE-M/discussions/categories/ideas). Para proponer un trabajo conjunto, indica en [Colaboraciones](https://github.com/ajbermejov/MULE-M/discussions/categories/colaboraciones-collaborations) qué módulo te interesa, qué quieres estudiar y cómo evaluarías el resultado.

En el foro, comparte solo una descripción. No publiques datos clínicos ni personales, código ni parches.

Si quieres aportar código, espera mi autorización por escrito antes de empezar. Acordaremos en privado el alcance del trabajo, los permisos y cómo reconocer tu contribución.

## English

MULE-M comprises twenty computational electrocardiology modules. Module 08 opens with the KCL 01 thorax and the simulated ECG at 202 ms. Drag the thorax to rotate it or drag any trace to change the time. “Surface potential map (05)” shows how nine measurement electrodes yield twelve ECG leads. The right leg electrode does not enter the lead equations. Each module includes a guide, equations and simulation controls.

Select **English** in module 08 or append `?lang=en` to its URL. In the main laboratory, the language link opens the same module in a new tab with the initial settings. The original tab retains its settings and imported files. In the transient ischaemia lab and the STAFF III viewer, changing the language keeps the current tab and selection. For offline use, extract the ZIP for this version and open `index.html` in a modern browser.

**ECG grid.** In the idealised torso view (05), each grid square in the main trace spans 40 ms and 0.5 mV. In the laboratory, the label next to the trace updates with the time window and gain. Physical cell size varies with the screen and zoom level.

[Module 08](TORSO.md#english) includes fields computed on the original mesh and four PhysioNet recordings. In module 10, with the source held fixed, the ECG changed by 4.67% for KCL 01 and 1.98% for Gerach from U2 to U3. Neither model met the criterion of two successive changes below 2%. See the [refinement method](UNIFORME.md#english) and [changes by mesh](results/uniforme/campo.csv).

**3D thorax.** Modules 08–10 use [KCL 01](KCL.md). The table below the viewer compares all five source meshes. Atlas adds bones and great vessels as visual landmarks. Selecting Skin and switching off contours shows the potential colours without lighting effects for comparison with the mV scale.

Modules 11–20 default to KCL 01. The historical anatomy and both sets of reference results are available in each module. Select the solver and synthetic scans separately in 14–20. The [crossed comparison](CRUCE.md) documents all four combinations and limitations.

**Access to the simulation engine.** Under [RMSE sensitivity](https://ajbermejov.github.io/MULE-M/index.html?lang=en#weights), you can vary the shared weight of four leads and recalculate the comparison using the [per-lead errors](results/seleccion/errores.csv). This distribution excludes the MULE-M simulation engine source code and the original search archive. The engine source code is available from the corresponding author of the paper upon reasonable request, subject to applicable third-party licensing restrictions.

**Use and permissions.** The [terms of use](LICENSE) allow browser use, local execution of the Python checkers in the appendix and local compilation of the LaTeX sources for noncommercial study, teaching and research. The heart by Gerach et al. and meshes incorporating it are distributed for noncommercial use under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). KCL, BodyParts3D and PTB-XL retain their [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) licences. The complete package is intended for noncommercial education and research. [Data credits](mule/LICENCIAS.txt) list sources and adaptations.

**Data and results.** Files are processed locally in the browser. Exports can contain sensitive data. Keep individual clinical files out of the repository and issue reports. Lung surfaces are approximate. PTB-XL evaluations reuse public ECGs. Simulated scenarios provide no independent clinical cohorts. No clinical validation for patient care has been established.

### How to collaborate

What would you improve in the app or the guide? Let me know in [Ideas](https://github.com/ajbermejov/MULE-M/discussions/categories/ideas). To propose a joint project, tell me in [Collaborations](https://github.com/ajbermejov/MULE-M/discussions/categories/colaboraciones-collaborations) which module interests you, what you want to study and how you would assess the result.

Post only a description in the forum. Please do not share clinical or personal data, code or patches.

If you would like to contribute code, please wait for my written approval before you start. We’ll agree privately on the scope of the work, permissions and how to credit your contribution.

<a id="versión--version"></a>

## Historial y licencias / History and licences

[Licencias y aclaración histórica](DERECHOS.md) &nbsp; [Licences and historical clarification](DERECHOS.md#english)

## Archivos / Files

- [Guía y acceso a los libros](https://ajbermejov.github.io/MULE-M/guia.html#reading) / [Guide and reading list](https://ajbermejov.github.io/MULE-M/guia.html#reading-en)
- `investigacion.html`  Cotas y sensibilidad / Bounds and sensitivity
- `identificabilidad.html`  Comparador y módulo 01 / Comparator and module 01
- `index.html`  Inicio interactivo y documentación / Interactive home and documentation
- `laboratorio.html`  Veinte módulos / Twenty modules (34.8 MiB)
- [ECGDirectProblem.bib](ECGDirectProblem.bib)  Bibliografía / Bibliography
- [SHA256SUMS.txt](SHA256SUMS.txt)  Huellas de la distribución / Distribution checksums
- [mule/datos.sha256](mule/datos.sha256)  Huellas de los datos del proyecto fuente / Checksums of the data files in the source project

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) registra direcciones IP por seguridad. GitHub Pages logs visitor IP addresses for security.

[Procedencia y privacidad de los datos / Data sources and privacy](DATOS.md). El laboratorio incluye diez ECG de PTB-XL y cuatro ciclos promediados de Glasgow. No adjuntes registros, imágenes clínicas ni exportaciones individuales en incidencias. The laboratory includes ten PTB-XL recordings and four averaged Glasgow beats. Keep individual recordings, clinical images and exports out of issue reports.
