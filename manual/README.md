# Electrocardiografía computacional

*Fundamentos biofísicos y métodos numéricos*

**Alejandro Jesús Bermejo Valdés** | [English edition](README.en.md) | [Abrir MULE-M](https://ajbermejov.github.io/MULE-M/)

Si mantenemos fijas las predicciones, ¿puede invertirse el orden de los modelos al añadir cuatro derivaciones? En los cinco registros de evaluación de PTB-XL, KCL 01 obtuvo el menor RMSE agrupado con I, II y V1–V6. Al añadir III, aVR, aVL y aVF con peso unitario, el modelo basado en Gerach obtuvo el menor error. El manual explica cómo se calculan los potenciales de superficie y cómo influye la medida del error en la comparación de los modelos.

| Lectura | Español | English |
|---|---|---|
| Fundamentos y métodos (174 páginas) | [Manual](es/manual.pdf) | [Manual](en/manual.pdf) |
| 60 problemas resueltos (72 páginas) | [Cuaderno](es/problemas.pdf) | [Problem book](en/problemas.pdf) |
| Análisis complementarios (8 páginas) | [Páginas 1 y 2](anexo/anexo.pdf) y [5](anexo/anexo.pdf#page=5), [7](anexo/anexo.pdf#page=7) | [Pages 3 and 4](anexo/anexo.pdf#page=3) and [6](anexo/anexo.pdf#page=6), [8](anexo/anexo.pdf#page=8) |

La edición 1.7.0 reúne 26 capítulos y 60 problemas resueltos. La parte V estudia el gradiente ventricular, el desnivel del ST en trazados sintéticos y el piloto de STAFF III. Se conserva el acceso al [estudio original](https://github.com/ajbermejov/MULE-M/tree/v1.0.0).

**Sin conexión.** Descomprime el paquete 1.7.0 completo. Abre [la guía](../guia.html#reading) y conserva la carpeta `manual/anexo` en su sitio para las prácticas del capítulo 20. El ZIP histórico 1.2.0 contiene el tutorial 1.1.1 y carece de estos verificadores.

<a id="del-modelo-a-la-aplicación"></a>

## Capítulos y prácticas en MULE-M

| Quiero entender… | Capítulos | Práctica en MULE-M 1.7.0 |
|---|---|---|
| Cómo llega la actividad cardíaca a los electrodos | 1 | [09 Multiescala](https://ajbermejov.github.io/MULE-M/laboratorio.html?lang=es#multiescala) y [08 Tórax](https://ajbermejov.github.io/MULE-M/laboratorio.html?lang=es#torax) |
| Qué cambia al refinar la malla | 2 | [10 Campo](https://ajbermejov.github.io/MULE-M/laboratorio.html?lang=es&view=resolution#bidominio3d) |
| Por qué se invierte el orden y qué registro influye más | 3 y 13 | [Peso de las derivaciones](https://ajbermejov.github.io/MULE-M/index.html?lang=es#weights) y [12 Influencia](https://ajbermejov.github.io/MULE-M/laboratorio.html?lang=es&view=influence#optimizacion) |
| Cómo influye el origen de las imágenes sintéticas | 4 y 5 | [16 Imágenes](https://ajbermejov.github.io/MULE-M/laboratorio.html?lang=es&view=comparison#optimizacion3d) y atlas de doce derivaciones |
| Qué ocurre al cambiar los pesos, el tiempo o la observación | 6–12 | Problemas 9–16 y 19–20, con el anexo |

## Parte V. Gradiente ventricular y segmento ST

| Capítulo | Práctica | Cuaderno |
|---|---|---|
| [21. Área del potencial de acción](es/manual.pdf#page=135) | [Fuentes prescritas, acoplamiento y reconstrucción](../guia.html#svg-es) | [43–45](es/problemas.pdf#page=54) |
| [22. Adaptación en ORd](es/manual.pdf#page=143) | [Diferencias I − B](../ord.html?lang=es#pairs) y [GKr](../ord.html?lang=es#gkr) | [46–48](es/problemas.pdf#page=57) |
| [23. Desnivel del ST](es/manual.pdf#page=151) | [Trazados sintéticos](../fisiopatologia.html?lang=es#method) | [49–51](es/problemas.pdf#page=60) |
| [24. Piloto de STAFF III](es/manual.pdf#page=157) | [Selección, medidas y valores ausentes](../staff/METODO.md#español) | [52–54](es/problemas.pdf#page=63) |

Desde la carpeta principal ejecuta `python3 manual/anexo/verificar_gradiente.py`. El [verificador](anexo/verificar_gradiente.py) lee tres tablas archivadas de ORd. El [anexo E–F](anexo/anexo.pdf#page=5) distingue la comprobación numérica de la interpretación de recuentos agregados. Se puede trabajar sin el archivo privado del piloto.

## Parte VI. Mediciones en registros ventriculares

| Capítulo | Práctica | Cuaderno |
|---|---|---|
| [25. El punto J en el patrón de Brugada](es/manual.pdf#page=166) | [Sensibilidad a la posición del punto J](../brugada.html?lang=es) | [55–57](es/problemas.pdf#page=67) |
| [26. Medidas en la taquicardia ventricular](es/manual.pdf#page=168) | [Duración del episodio, ciclo e intervalo A–B](../tv.html?lang=es) | [58–60](es/problemas.pdf#page=70) |

Los [controles del anexo](anexo/anexo.pdf#page=7) se pueden repetir con los esquemas docentes. La [lectura de archivos locales](../PILOTOS.md) es opcional. Los ocho episodios de Leipzig proceden de un único registro. Los archivos originales de HUCA y Leipzig se obtienen por separado.

## Ponderación de las derivaciones

Para una primera comprobación, abre **Ensayos** y busca la opción «**¿Cuándo empatan los modelos?**». Lleva el peso común de III, aVR, aVL y aVF de cero a uno. La diferencia de RMSE agrupado, K menos G, pasa de −2,382 a +1,864 µV. En la sección 13.5 del manual se reproduce el cálculo a ambos lados del empate.

## Recuperación ventricular en MULE-M 1.2.0

Los [problemas 31–42](es/problemas.pdf#page=40) empiezan en la página 40 del PDF del cuaderno. Para comprobar las cotas del capítulo 18 solo necesitas la [tabla de matrices](anexo/cotas.json) incluida y el [programa de verificación](anexo/cotas12.py). Desde esta carpeta, con Python 3.9 o posterior y sin instalar paquetes adicionales, ejecuta

    python3 anexo/cotas12.py anexo/cotas.json

A 50 µV hay 7.425 candidatos tras el filtrado y 450 parejas eléctricamente compatibles según el archivo. La máxima RMS integral del conjunto compatible queda entre 8,93756 y 9,42284 ms bajo las hipótesis del [método](https://github.com/ajbermejov/MULE-M/blob/v1.2.0/SENSIBILIDAD.md#es). Las 56.635 comparaciones pertenecen al diseño finito de cuatro ejes sobre KCL 01. Los máximos nodales y los errores eléctricos de los ejemplos se toman del archivo. La comprobación no reconstruye los ECG ni repite la búsqueda.

Abre [Cotas y sensibilidad](https://ajbermejov.github.io/MULE-M/investigacion.html?lang=es) y guarda una sesión JSON. Para contrastar los parámetros, distancias, márgenes y valores de las derivaciones seleccionadas, sustituye el nombre de ejemplo por el de tu archivo.

    python3 anexo/cotas12.py anexo/cotas.json --session estudio.json

El [archivo de matrices de la versión 1.2.0](https://github.com/ajbermejov/MULE-M/blob/v1.2.0/cotas.json) se reproduce sin cambios. Incluye la atribución de la geometría a Shuang Qian y Martin J. Bishop, KCL 01, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

### Medidas de la onda T y comparación A/B

La [parte IV](es/manual.pdf#page=74) comprende los capítulos 14–20. En [Células y ECG](https://ajbermejov.github.io/MULE-M/identificabilidad.html?lang=es&mode=cell), compara el tiempo y el voltaje del pico tardío en V1 para los perfiles Endo y M. Después abre el [comparador de mapas](https://ajbermejov.github.io/MULE-M/identificabilidad.html?lang=es) y examina las parejas P y Q. Los [problemas 21–30](es/problemas.pdf#page=29) comienzan tras el índice de la página 28.

El [protocolo I11-A](https://github.com/ajbermejov/MULE-M/blob/v1.2.0/I11.md#es) emplea una fuente prescrita distinta de las curvas celulares ORd. Las 56.635 comparaciones sintéticas del diseño de cuatro ejes pertenecen a un estudio independiente de los cinco registros de PTB-XL. Ninguna pareja cumplió simultáneamente los límites de 10 ms y 25 µV. El resultado se limita a las parejas examinadas.

Identificabilidad y Cotas se abren con Q a 50 µV. En el comparador, «Reproducir Q a 50 µV» recupera este par y su margen. Para contrastar Q a 25 µV, ajusta solo el margen. Las cotas corresponden al conjunto archivado. A 25 µV se muestra P en esa vista.

Para el apartado 20.2, fija el margen en 25 µV antes de seleccionar P. Conserva los 25 µV al elegir Q y después sube a 50 µV.

Fija el margen en 25 µV y exporta Q como JSON y, desde esta carpeta, ejecuta el [programa de comprobación](anexo/comprobar11.py) con Python 3.9 o posterior. Sustituye Q.json por la ruta de tu archivo.

    python3 anexo/comprobar11.py Q.json
    python3 anexo/comprobar11.py Q.json --margin 50

En Q, al pasar de 25 a 50 µV, las derivaciones que cumplen el margen pasan de 3 a 12. En la malla nominal la RMS nodal de 10,20211 ms supera el umbral de 10 ms. Al integrar el cuadrado de la diferencia interpolada linealmente se obtienen 8,93757 ms. Solo se cumple el criterio conjunto con la medida nodal y el margen de 50 µV. Esta comparación mantiene fijos el ECG y los mapas.

El programa compara las derivaciones con los contactos, comprueba los parámetros y vuelve a calcular las métricas de los mapas a partir de las matrices exportadas. Calcula ambas distancias a partir de las diferencias nodales, los pesos y los tetraedros (capítulos 17 y 19). Con una exportación de señales ORd, calcula los extremos, su instante y las diferencias M menos Endo. Un asterisco señala polaridades opuestas. Obtén los archivos JSON en la aplicación.

En el módulo 01, mantén visibles M y Endo al guardar el JSON de «Medir Δ» para obtener su diferencia. Esta medición se limita a los perfiles visibles. La exportación general de señales conserva los tres. El programa usa el criterio de la sesión o, si no hay medición guardada, el modo absoluto. Para elegir el modo usa `--peak abs`, `--peak pos` o `--peak neg`. Se indican la anchura a media altura, las áreas con signo y absoluta y, cuando hay dos cursores, la diferencia B menos A. Una medida ausente queda sin valor. Sustituye T.json por el nombre de tu exportación.

    python3 anexo/comprobar11.py T.json --peak abs
    python3 anexo/comprobar11.py T.json --peak pos

El anexo bilingüe reúne cuatro análisis complementarios de las predicciones archivadas. Los ajustes del estudio original se mantienen fijos.

<a id="lectura-de-la-versión-120"></a>

<a id="lectura-de-la-versión-152"></a>
<a id="lectura-de-la-versión-151"></a>
<a id="lectura-de-la-versión-150"></a>
<a id="lectura-de-la-versión-142"></a>
<a id="lectura-de-la-versión-141"></a>
<a id="lectura-de-la-versión-140"></a>
<a id="lectura-de-la-versión-135"></a>
<a id="lectura-de-la-versión-134"></a>
<a id="lectura-de-la-versión-133"></a>
<a id="lectura-de-la-versión-132"></a>
<a id="lectura-de-la-versión-131"></a>
<a id="lectura-de-la-versión-130"></a>
<a id="lectura-de-la-versión-123"></a>
<a id="lectura-de-la-versión-122"></a>
<a id="lectura-de-la-versión-121"></a>

<a id="lectura-de-la-versión-160"></a>

### Lectura de la versión 1.7.0

En el comparador A/B, el verde exige compatibilidad en las doce derivaciones y al menos 10 ms con ambas medidas espaciales. En Q a 50 µV se cumplen dos de las tres condiciones. El indicador sigue en ámbar. Consulta la tabla de sensibilidad del capítulo 19 para comparar mallas y posiciones de los electrodos.

Al importar una comparación de 1.1.0, 1.1.1, 1.2.0, 1.2.1, 1.2.2, 1.2.3, 1.3.0, 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5, 1.4.0, 1.4.1, 1.4.2, 1.5.0, 1.5.1, 1.5.2, 1.6.0, 1.6.1 o 1.7.0, conserva el orden de las derivaciones y de las muestras. El orden de las claves de cada objeto JSON es indiferente. Los problemas 22, 26, 29 y 30 explican la polaridad, las decisiones y la sensibilidad. Con el mismo criterio de pico, el triángulo y el asterisco indican picos válidos de signos opuestos.

La tabla general usa el mayor valor absoluto. En «Medir Δ» se puede elegir la polaridad. Para aVF en el tercio exterior con fondo Epi, M menos Endo da +82 ms con el mayor valor absoluto (con asterisco) y +6 ms con el pico positivo (sin asterisco). Comprueba el criterio que imprime el programa. Las sesiones de cotas 1.2.0, 1.2.1, 1.2.2, 1.2.3, 1.3.0, 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5, 1.4.0, 1.4.1, 1.4.2, 1.5.0, 1.5.1, 1.5.2, 1.6.0, 1.6.1 y 1.7.0 se cotejan con las doce RMS archivadas, incluso si ocultas canales. El verificador comprueba cifras y selección, sin certificar la procedencia del archivo ni el aspecto de la pantalla.

[Paquete completo 1.7.0](https://github.com/ajbermejov/MULE-M/releases/download/v1.7.0/MULE-M-GitHub-Pages.zip) ([SHA-256](https://github.com/ajbermejov/MULE-M/releases/download/v1.7.0/MULE-M-GitHub-Pages.zip.sha256)) y [aplicación citada 1.2.0](https://github.com/ajbermejov/MULE-M/releases/tag/v1.2.0).

## Datos y alcance

Los cinco registros de evaluación ilustran una comparación retrospectiva. Las estimaciones dependen de las predicciones archivadas y del criterio de error. Las imágenes son sintéticas. Estos ejemplos no establecen qué derivaciones deben utilizarse para el diagnóstico.

Con los [errores por derivación](https://github.com/ajbermejov/MULE-M/blob/v1.0.0/results/seleccion/errores.csv) y los [contrastes individuales](https://github.com/ajbermejov/MULE-M/blob/v1.0.0/results/uniforme/contrastes.csv) se pueden repetir el cálculo principal y el apartado A del anexo. Desde la raíz del repositorio, con Python 3.9 o posterior, ejecuta

    python3 manual/anexo/remuestreo.py results

El programa también admite la ruta al ZIP de la aplicación o a `ESM_1.zip`. Recorre las 3.125 secuencias de participantes sin ejecutar el motor. Los apartados B–D y el análisis detallado de las ondas requieren datos intermedios que no se incluyen en esta carpeta.

## Edición y compilación

El [manual](es/manual.tex) y el [cuaderno](es/problemas.tex) están escritos en LaTeX. Las referencias del manual se editan en [refs.bib](es/refs.bib). Las figuras son vectoriales. La portada se traza con TikZ a partir de las coordenadas de [V6](es/figures/v6.tex). La composición utiliza Libertinus y LibertinusT1Math. Desde esta carpeta, con TeX Live, pdfLaTeX, BibTeX y latexmk, ejecuta

    latexmk -cd -pdf -halt-on-error es/manual.tex es/problemas.tex
    latexmk -cd -pdf -halt-on-error en/manual.tex en/problemas.tex
    latexmk -cd -pdf -halt-on-error anexo/anexo.tex

La compilación no necesita los registros clínicos. Para consultar las fuentes de datos y condiciones de uso, véanse el apartado de procedencia del manual, [Derechos y atribuciones](../DERECHOS.md) y la [licencia del proyecto](../LICENSE).

Fuentes de los problemas [21–30](es/casos11.tex), [31–42](es/casos12.tex) y [43–54](es/casos15.tex). [55–60](es/casos17.tex).

Fuentes de los capítulos [14–20](es/recuperacion.tex), [21–22](es/gradiente.tex) y [23–24](es/isquemia.tex). [25–26](es/pilotos17.tex). [Anexo](anexo/pilotos17.tex).

Usa los verificadores del paquete 1.7.0 para sus exportaciones. Comprueban los valores numéricos y los campos indicados. Para confirmar que se restaura una sesión completa, importa el JSON en la vista donde lo guardaste.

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
