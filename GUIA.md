# MULE-M 1.7.0

El inicio abre el [módulo 08](laboratorio.html#torax). Gira el tórax y arrastra el cursor en cualquier derivación. En el menú lateral, despliega los grupos de módulos, los laboratorios y la documentación. En pantallas estrechas pulsa Navegación.

The application opens [module 08](laboratorio.html?lang=en#torax). Rotate the thorax and drag along any lead. Expand the module groups, laboratories and documentation in the sidebar. On narrow screens select Navigation.

[Capítulos 25 y 26, problemas 55–60 y controles de lectura](manual/README.md#parte-vi-mediciones-en-registros-ventriculares)  
[Chapters 25 and 26, Problems 55–60 and reading checks](manual/README.en.md#part-vi-measurements-in-ventricular-recordings)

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

## Isquemia transitoria

[Laboratorio docente](https://ajbermejov.github.io/MULE-M/fisiopatologia.html?lang=es) y [visor local de STAFF III](https://ajbermejov.github.io/MULE-M/staff/index.html?lang=es). En el laboratorio, invierte el vector y observa el cambio de signo del ST en las doce derivaciones. Compara los niveles con una referencia común y tras alinear las líneas de base. Los trazados son sintéticos. El laboratorio funciona sin conexión. «Método» muestra las ecuaciones y las ventanas de medida.

El visor se entrega vacío. Requiere el archivo verificado de los 16 casos del piloto privado. El ZIP público excluye el importador y los ECG de STAFF III. Para trabajar sin conexión, abre `fisiopatologia.html` o `staff/index.html` en la carpeta extraída. [Método](staff/METODO.md) y [condiciones de uso](staff/LEEME.txt).

## Transient ischaemia

[Teaching lab](https://ajbermejov.github.io/MULE-M/fisiopatologia.html?lang=en) and [local STAFF III viewer](https://ajbermejov.github.io/MULE-M/staff/index.html?lang=en). In the lab, reverse the vector and examine the sign of the ST change across twelve leads. Compare the levels using a common reference and after aligning the baselines. The traces are synthetic. The lab works offline. “Method” displays the equations and measurement windows.

The viewer is supplied empty. It requires the verified file for the 16 private pilot cases. The public ZIP excludes the importer and STAFF III recordings. For offline use open `fisiopatologia.html` or `staff/index.html` in the extracted folder. See the [method](staff/METODO.md) and [terms](staff/LEEME.txt).

<a id="gradiente-ventricular-en-cuatro-pasos"></a>

## Cuatro experimentos sobre el gradiente ventricular

[Abrir la guía interactiva](guia.html#svg-es)

Gx es la integral con signo de una señal bipolar simulada en el eje X. Un valor positivo apunta a +X. Esta proyección no determina el vector tridimensional ni permite hacer un diagnóstico.

1. [Potenciales prescritos con áreas uniformes](svg.html?lang=es&mode=prescribed&geo=ball&case=flat)  Cambia la secuencia de activación en la esfera. La señal puede variar durante el latido y su integral final se anula si todas las áreas son iguales. Compara los casos 04 y 05 para separar duración y área.
2. [Células acopladas en las esferas A y B](svg.html?lang=es&mode=coupled&geo=ball&case=hidden&compare=simple)  En el modelo de Mitchell–Schaeffer, invierte el polo de estimulación en ambas esferas. Compara Gx con la duración media del potencial de acción hasta el 90 % de repolarización (APD90) en cada hemisferio.
3. [Reconstrucción de la meseta](svg-replay.html?lang=es&lambda=1&act=fwd&H=0&control=plateau)  En B, estimula desde −X y sube H de 0 a 3 mV. Observa qué ocurre con Gx y la APD10 al mantener fijos el instante de activación, el pico y la APD90. Repite desde +X y comprueba la sensibilidad a la malla.
4. [O’Hara–Rudy (44 latidos)](ord.html?lang=es)  Compara los dos polos de estimulación en las cuatro series precalculadas. Los latidos muestran adaptación. Ninguna serie confirma periodicidad iónica. La diferencia de APD90 se calcula como (−X) − (+X). El paso 03 invierte el orden para la media de APD90 y conserva este orden para el mínimo.

[Diferencias I − B](ord.html?lang=es#pairs)  Compara la intervención I con el sustrato basal B en el mismo latido y polo. Alterna los dos marcadores de activación y observa si cambia la APD90. Las 88 comparaciones de las cuatro series no son independientes.

El panel avisa si un enlace contiene valores no válidos. El cambio total de Gₓ y sus tres componentes se redondean por separado. En el primer latido desde −X, la diferencia I − B en el contraste de APD90 media cambia de signo al refinar la malla de 1/12 a 1/16 mm.

Si recargas la página mientras arrastras el deslizador de latidos, el comparador recupera el último latido mostrado, incluso con una conexión lenta. Para recuperar el último latido, polo y criterio de activación, abre el comparador desde el menú lateral o la guía en el mismo navegador. Un enlace a un caso concreto tiene prioridad y conserva tu preferencia hasta que cambies un control del comparador. «Restablecer» borra la selección y vuelve a −X, latido 44 y Reposo + 50 mV. La memoria depende del almacenamiento local. Si borras los datos del navegador o mueves la carpeta, puedes perder la selección.

**[Experimento independiente con GKr](ord.html?lang=es#gkr)**  Compara el primer latido precalculado desde cada polo con el mismo gradiente de conductancia. Gx es negativo en ambos casos. Al cambiar de polo, el hemisferio con la APD90 media más corta sigue siendo −X. El resultado no predice el estado estacionario.

[Protocolo de los pasos 1–3](svg-protocol.md#español) &nbsp; [Métodos de O’Hara–Rudy](ord-methods-es.md) &nbsp; [Referencia (CSV)](svg-reference.csv) &nbsp; [Latidos (CSV)](ord-beats.csv) &nbsp; [Diferencias I − B (CSV)](ord-pairs.csv) &nbsp; [Controles numéricos (CSV)](ord-checks.csv) &nbsp; [GKr (CSV)](ord-gkr.csv)

<a id="ventricular-gradient-in-four-steps"></a>

## Four ventricular gradient experiments

[Open the interactive guide](guia.html#svg-en)

Gx is the signed integral of a simulated bipolar signal along the X axis. A positive value points to +X. This single projection cannot determine the three-dimensional vector or provide a diagnosis.

1. [Prescribed waveforms with uniform areas](svg.html?lang=en&mode=prescribed&geo=ball&case=flat)  Change the activation sequence in the sphere. The signal can vary during the beat and still integrate to zero when all areas are equal. Compare cases 04 and 05 to separate duration from area.
2. [Coupled cells in spheres A and B](svg.html?lang=en&mode=coupled&geo=ball&case=hidden&compare=simple)  In the Mitchell–Schaeffer model, reverse the pacing site in both spheres. Compare Gx with the mean action potential duration to 90% repolarisation (APD90) in each hemisphere.
3. [Plateau replay](svg-replay.html?lang=en&lambda=1&act=fwd&H=0&control=plateau)  Pace B from −X and raise H from 0 to 3 mV. Check Gx and APD10 while keeping activation time, peak and APD90 fixed. Repeat from +X and check sensitivity to grid spacing.
4. [O’Hara–Rudy (44 beats)](ord.html?lang=en)  Compare the two pacing sites across the four precomputed runs. The beats show adaptation. None of the runs confirms ionic periodicity. This step calculates the APD90 difference as (−X) − (+X). Step 03 reverses the order for mean APD90 and retains it for the minimum.

[I − B differences](ord.html?lang=en#pairs)  Compare intervention I with baseline B for the same beat and pacing site. Switch between the two activation markers and check whether APD90 changes. The 88 comparisons from the four runs are not independent observations.

The panel flags invalid link parameters. The total change in Gₓ and its three components are rounded separately. For the first beat paced from −X, the I − B difference in the mean APD90 contrast reverses sign as the mesh spacing decreases from 1/12 to 1/16 mm.

If you reload the page while dragging the beat slider, the comparison restores the last beat displayed, even on a slow connection. To restore the last beat, pacing site and activation marker, open the comparison from the navigation menu or guide in the same browser. A link to a specific case takes precedence and leaves your preference intact until you adjust a comparison control. “Reset” clears the selection and restores −X, beat 44 and Rest + 50 mV. This feature requires local storage. Clearing browser data or moving the folder may erase your selection.

**[Separate GKr experiment](ord.html?lang=en#gkr)**  Compare the precomputed first beat from each pacing site with the same conductance gradient. Gx is negative in both cases. The pacing site switches, yet the shorter mean APD90 stays on −X. The result cannot predict steady state.

[Steps 1–3 protocol](svg-protocol.md) &nbsp; [O’Hara–Rudy methods](ord-methods.md) &nbsp; [Reference (CSV)](svg-reference.csv) &nbsp; [Beats (CSV)](ord-beats.csv) &nbsp; [I − B differences (CSV)](ord-pairs.csv) &nbsp; [Numerical checks (CSV)](ord-checks.csv) &nbsp; [GKr (CSV)](ord-gkr.csv)

## Células y ECG / Cells and ECG

[Cotas y sensibilidad](https://ajbermejov.github.io/MULE-M/investigacion.html?lang=es) &nbsp; [Bounds and sensitivity](https://ajbermejov.github.io/MULE-M/investigacion.html?lang=en) &nbsp; [Método / Methods](SENSIBILIDAD.md)

[Células y ECG](I11.md#es) &nbsp; [Cells and ECG](I11.md#en) &nbsp; [Identificabilidad / Identifiability](I11.md)

El símbolo ▲ indica picos de polaridad opuesta. En la tabla general, Δt compara los tiempos de los picos de mayor valor absoluto. En «Medir Δ», B − A indica la diferencia entre los cursores. La tabla de picos resta los perfiles en el orden indicado y usa el criterio elegido, ya sea el mayor valor absoluto, el máximo positivo o el mínimo negativo. En el comparador A/B, Q alcanza 10,20 ms con la RMS nodal y 8,94 ms con la RMS integrada del campo lineal. Solo la primera medida supera los 10 ms.

The ▲ symbol marks peaks of opposite polarity. In the overview, Δt compares the times of the largest peaks by absolute voltage. In “Measure Δ”, B − A gives the difference between cursors. The peak table subtracts profiles in the order shown using the selected criterion, either the largest absolute voltage, the positive maximum or the negative minimum. In the A/B comparator, Q reaches 10.20 ms with nodal RMS and 8.94 ms with linear interpolation and integration. Only the first measure exceeds 10 ms.

## Inicio

Identificabilidad y Cotas se abren con Q a 50 µV. En el comparador, «Reproducir Q a 50 µV» recupera este par y su margen. Para contrastar Q a 25 µV, ajusta solo el margen. Las cotas corresponden al conjunto archivado. A 25 µV se muestra P en esa vista.

Identifiability and Bounds open with Q at 50 µV. In the comparator, “Reproduce Q at 50 µV” restores the pair and its margin. To examine Q at 25 µV, change only the margin. Bounds cover the archived set. At 25 µV that view shows P.

Para verificar la carpeta extraída, usa el manifiesto de la raíz [SHA256SUMS.txt](SHA256SUMS.txt). Los inventarios de convergencia, resolución espacial y ajuste uniforme describen el archivo científico completo. El paquete contiene solo los resultados seleccionados para la aplicación.

Check the extracted folder against [SHA256SUMS.txt](SHA256SUMS.txt) at its root. The convergence, spatial resolution and uniform fitting inventories describe the full research archive. This package contains only the results selected for the application.

[ZIP 1.7.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.7.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.7.0/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.6.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.6.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.6.0/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.5.2](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.2/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.2/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.5.1](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.1/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.1/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.5.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.5.0/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.4.2](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.2/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.2/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.4.1](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.1/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.1/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.4.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.4.0/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.3.5](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.5/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.5/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.3.4](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.4/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.4/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.3.3](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.3/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.3/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.3.2](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.2/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.2/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.3.1](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.1/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.1/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.3.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.0/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.3.0/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.2.3](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.3/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.3/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.2.2](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.2/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.2/MULE-M-GitHub-Pages.zip.sha256)

[ZIP 1.2.1](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.1/MULE-M-GitHub-Pages.zip) &nbsp; [SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.1/MULE-M-GitHub-Pages.zip.sha256)

[Libros y ejercicios](manual/README.md) &nbsp; [Books and exercises](manual/README.en.md) &nbsp; [Versión citada / Cited release 1.2.0](https://github.com/ajbermejov/MULE-M/releases/tag/v1.2.0) &nbsp; [ZIP 1.2.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.2.0/MULE-M-GitHub-Pages.zip)

Los capítulos 21–24 y los problemas 43–54 cubren los cuatro experimentos del gradiente ventricular, el ST sintético y el piloto de STAFF III. El paquete 1.7.0 reúne la aplicación y las herramientas del capítulo 20. El ZIP original 1.2.0 conserva el tutorial 1.1.1 y carece de esas herramientas.

Chapters 21–24 and Problems 43–54 cover the four ventricular gradient experiments, synthetic ST displacement and the STAFF III pilot study. Package 1.7.0 includes the application and Chapter 20 tools. The original 1.2.0 ZIP retains the 1.1.1 tutorial and lacks those tools.

[Guía en español](#es) &nbsp;[English guide](#en)

Descomprime el ZIP y abre `index.html`. Para ir directamente a un módulo, abre `guia.html`.

- [Comparar los potenciales de acción con el ECG](#09)
- [Ver los potenciales en la piel](#08)
- [Variar el peso de las derivaciones](#pesos)
- [Medir la influencia de un registro](#12)

Extract the ZIP and open `index.html`. To go straight to a module, open `guia.html`.

- [Compare action potentials with the ECG](#09)
- [View body surface potentials](#08)
- [Change the lead weights](#pesos)
- [Assess the effect of one recording](#12)

[Métodos / Methods](CIENCIA.md) &nbsp; [Derechos / Rights](DERECHOS.md)

## Pesos

En el menú lateral, abre «Investigación» y «Sensibilidad del RMSE» y busca «¿Cuándo empatan los modelos?». / In the navigation menu choose Research and RMSE sensitivity and find “When do the models tie?”.

[Errores / Errors](results/seleccion/errores.csv) &nbsp; [Umbrales / Thresholds](results/seleccion/robustness.csv) &nbsp; [Parejas / Pairs](results/seleccion/pairs.csv) &nbsp; [Latido mediano / Median beat](results/seleccion/medians.csv)

## 08

**Tórax / Thorax**  En el módulo 08 elige KCL 01, PhysioNet o Verificación. In module 08 choose KCL 01, PhysioNet or Verification.

## 09

**Multiescala / Multiscale**  En el módulo 09, compara los potenciales de acción y las doce derivaciones del ECG durante un mismo latido simulado. In module 09, compare the action potentials and the twelve ECG leads during the same simulated beat.

## 10

**Campo / Field**  En Ensayos, abre la comparación de trazados del módulo 10. Under Experiments open the waveform comparison in module 10.

## 12

**Influencia / Influence**  En Ensayos, abre el módulo 12 y excluye un registro para comprobar qué modelo presenta menor error. Under Experiments open module 12 and omit one recording to see which model has the lower error.

## 16

**Imágenes / Images**  En Ensayos, abre el módulo 16 para comparar el ajuste con dos pares de imágenes sintéticas. Under Experiments open module 16 to compare fits with two synthetic image pairs.

## ES

El [manual de electrocardiografía computacional](manual/es/manual.pdf) explica el cálculo del ECG y la comparación de modelos. Los capítulos 14–20 del manual y los problemas 21–42 del [cuaderno](manual/es/problemas.pdf) estudian la onda T y la recuperación ventricular. Para practicar la medición de la onda T, consulta los problemas 31–34. Para reproducir las cotas de I11-A, sigue la sección 20.6 y la [guía de lectura](manual/README.md).

Extrae el ZIP completo de esta versión. Abre guia.html para acceder a las vistas con un clic o index.html para entrar en el módulo 08. Las imágenes del README son capturas de la aplicación. La comparación de pesos solo usa errores archivados.

En el menú lateral, entra en Investigación y Sensibilidad del RMSE. Después mueve el peso entre 0 y 1 con el teclado o el ratón. En cada modelo suma los cuadrados de los [errores por derivación en µV](results/seleccion/errores.csv), con peso uno para I, II y V1–V6 y el peso elegido para las otras cuatro. Divide entre el número de registros incluidos por (8 + 4 × peso) y toma la raíz. Resta Gerach de KCL. Con los cinco ECG, pulsa las flechas del teclado para pasar de 0,494 a 0,495. La diferencia cambia de signo. El empate calculado (≈ 0,494117) queda entre esas dos posiciones del deslizador. «Aplicar peso de empate» utiliza el valor calculado antes del redondeo. La opción aparece si el empate está entre 0 y 1, incluidos los extremos. En cada instante se toma la mediana de los latidos alineados por separado para cada derivación. Esta operación puede romper la identidad II = I + III.

En 12 se conservan los [parámetros](results/seleccion/fijos.csv) elegidos en el grupo 9. El grupo 10 ya se había examinado. En 16 usa las filas l2, selected, 12 de [contrastes](results/uniforme/contrastes.csv). Promedia KG menos GG y KK menos GK por separado. La primera letra indica el modelo y la segunda la imagen sintética. Son ajustes individuales con otros intervalos temporales. En 10 distingue la transferencia prescrita de la evolución acoplada. Los ensayos realizados aún no demuestran la convergencia espacial del latido acoplado. Los módulos 17–20 reutilizan registros o simulan entornos. Sin uso diagnóstico.

En 05 y 07 puedes escribir el número de nodo para mover el electrodo o la sonda. En 16, despliega los valores de cada ECG bajo el gráfico.

En 14, el nombre del archivo identifica el ejemplo elegido, al igual que demo_image_source cuando aparece. Una máscara local puede modificar el ejemplo. Antes de compartir datos, comprueba los campos de origen del volumen y los contornos de torso y corazón en los CSV o los comentarios del OBJ. El campo de contornos distingue el ejemplo original (reference), la máscara importada (local_mask), el umbral de intensidad (threshold) y el trazado manual (manual). El prefijo edited_ indica ediciones posteriores. El valor not_used indica que el ECG usó la geometría genérica. Protege también los archivos de versiones anteriores que carezcan de esos campos.

Los controles recalculan magnitudes locales o consultan tablas según la vista. Los documentos y CSV se abren también sin conexión. El laboratorio procesa los archivos en el navegador. Usa datos anonimizados, protege las descargas y evita compartir capturas identificables. El alojamiento puede registrar las peticiones de página. Los enlaces externos tienen políticas propias.

## EN

The [computational electrocardiography manual](manual/en/manual.pdf) explains how to calculate the ECG and compare models. Chapters 14–20 of the manual and Problems 21–42 in the [workbook](manual/en/problemas.pdf) cover the T wave and ventricular recovery. Use Problems 31–34 to practise measuring the T wave. To reproduce the I11-A bounds, follow Section 20.6 and the [reading guide](manual/README.en.md).

Extract the entire ZIP for this version. Open guia.html for direct links to each view or index.html for module 08. The README images are screenshots. The weighting comparison uses stored errors only.

Open Research and RMSE sensitivity. Then move the weight from 0 to 1. For each model sum the squared [lead errors in µV](results/seleccion/errores.csv), assigning unit weight to I, II and V1–V6 and the chosen weight to the other four. Divide by the number of included records times (8 + 4 × weight) and take the square root. Subtract Gerach from KCL. With all five ECGs included, use the arrow keys to move from 0.494 to 0.495. The difference changes sign. The calculated tie (≈ 0.494117) lies between those two slider positions. “Set tie weight” uses the calculated value before rounding. This option appears when the tie falls within [0, 1]. Separate pointwise medians across beats can violate II = I + III.

Module 12 retains [parameters](results/seleccion/fijos.csv) selected on fold 9. Fold 10 had already been inspected. In 16 use l2, selected, 12 in [contrasts](results/uniforme/contrastes.csv). Average KG minus GG and KK minus GK separately. The letters identify the model and synthetic image source in that order. Individual fits use different time windows. In 10 distinguish prescribed transfer from coupled evolution. The tests performed so far have not established spatial convergence for the coupled beat. Modules 17–20 reuse recordings or simulate settings. Research and teaching only.

In 05 and 07, enter a node number to move the electrode or probe. In 16, expand the table below the plot to read the values for each ECG.

In 14, the filename identifies the selected example, as does demo_image_source when present. A local mask can change its contours. Before sharing data, check the volume and contour sources for the torso and heart in the CSV fields or OBJ comments. Contour sources distinguish original contours (reference), an imported mask (local_mask), intensity thresholding (threshold) and manual tracing (manual). The edited_ prefix marks subsequent edits. The value not_used means the ECG used generic geometry. Protect earlier exports that lack these fields as well.

Depending on the view, controls recompute values locally or display stored tables. Documents and CSVs also work offline. Files are processed in the browser. Use de-identified data, protect downloads and avoid sharing identifiable screenshots. Hosting providers may log page requests. External links have separate policies.

PhysioNet, Pollard et al. (2026). [PhysioNet as a global platform for biomedical research](https://doi.org/10.1038/s44360-026-00096-z).

## Resultados del artículo / Article results

[Umbrales por omisión / Omission thresholds](results/seleccion/robustness.csv) &nbsp; [Quince parejas / Fifteen pairs](results/seleccion/pairs.csv) &nbsp; [Latido mediano / Median beat](results/seleccion/medians.csv)

En robustness.csv, D0 y D1 son las diferencias de RMSE a peso cero y uno. Una raíz mayor que uno queda fuera del deslizador. Multiplica radius por 100 para expresarlo como porcentaje. En pairs.csv se conservan V1–V6 y se varía la pareja de derivaciones de miembros. En medians.csv se compara el máximo de |II − I − III| en la señal original y en el latido mediano de cada registro. Conserva los cinco dígitos de los identificadores.

In robustness.csv, D0 and D1 are RMSE differences at weights zero and one. A root above one lies outside the slider range. Multiply radius by 100 for a percentage. Each row in pairs.csv keeps V1–V6 and changes the limb-lead pair. In medians.csv compare the maximum of |II − I − III| in the original signal and in the median beat. Keep all five digits of the record identifiers.

## Suplemento L2 / L2 supplement

[Errores y correlaciones / Errors and correlations](results/seleccion/metrics.csv) &nbsp; [Ajuste poblacional / Population search](results/seleccion/population.csv) &nbsp; [Propuestas individuales / Individual candidates](results/seleccion/candidates.csv)

Convierte mV a µV multiplicando por 1000. Dentro de cada grupo de modelo, imagen y registro, usa solo las filas válidas de candidates.csv. Elige la propuesta i que minimiza cost. Prueba por separado dos funciones revisadas C′, primero cost − 0,12 × image_term y después cost − 0,08 × reg_term. En cada prueba, vuelve a puntuar todas las propuestas, incluida i. Cuenta un cambio solo si C′(i) − min C′ supera 10⁻¹⁰. En los 20 grupos se obtienen 6 y 4 cambios, respectivamente. Se conservan las propuestas originales.

Multiply mV by 1000 for µV. Within each model, image and record group in candidates.csv, keep only valid rows. Select the candidate i that minimises cost. Test two revised objectives C′ separately, first cost − 0.12 × image_term and then cost − 0.08 × reg_term. For each test rescore every candidate, including i. Count a switch only if C′(i) − min C′ exceeds 10⁻¹⁰. The 20 groups yield 6 and 4 switches, respectively. All candidates come from the original search.

## Marcas y ajuste individual / Timing and individual fitting

Las marcas observed_anchors_ms se cuentan desde la primera muestra. Suma el instante inicial en ms para cotejarlas con el CSV. Por encima de 500 Hz prepara señales limitadas en banda antes de reducir la frecuencia. El importador no aplica un filtro antialias adicional. Las ventanas Central y Tardía comparten la muestra de +100 ms.

En [Evaluación individual](results/seleccion/individual.csv) une selected_trial con trial en candidates.csv por modelo, imagen y registro. Para cada celda calcula la raíz de la media de RMSE_mV al cuadrado en las ocho o doce derivaciones y multiplica por 1000. Para el inicio usa initial_trial e initial_RMSE_mV. El radio de empate de la página parte de doce pesos iguales a uno. Suma K² menos G² por derivación entre los registros incluidos. Divide el valor absoluto de la suma total por la suma de los valores absolutos de esas doce contribuciones. Excluir un registro cambia el radio. El deslizador solo modifica cuatro pesos.

The observed_anchors_ms values are relative to the first sample. Add the initial time in ms to locate them in the CSV. Above 500 Hz use band-limited inputs before downsampling. The importer adds no anti-alias filter. The Central and Late windows share the sample at +100 ms.

In [Individual assessment](results/seleccion/individual.csv) match selected_trial to trial in candidates.csv by model, image and record. For each cell take the square root of the mean squared RMSE_mV across eight or twelve leads and multiply by 1000. Use initial_trial and initial_RMSE_mV for the start. The tie radius starts from twelve unit weights. Sum K² minus G² across included records for each lead. Divide the absolute total by the sum of absolute lead contributions. Omitting a record changes the radius. The slider changes only four weights.


## Pilotos de fisiopatología ventricular / Ventricular pathophysiology pilots

[Brugada](brugada.html) y [taquicardia ventricular](tv.html). Esquemas docentes originales y lectores locales. El ZIP excluye las señales y anotaciones de HUCA y Leipzig. [Método, fuentes y licencias](PILOTOS.md).

[Brugada pattern](brugada.html?lang=en) and [ventricular tachycardia](tv.html?lang=en). Original teaching diagrams and local readers. HUCA and Leipzig signals and annotations are excluded from the ZIP. [Methods, sources and licences](PILOTOS.md).
