# MULE-M · Derechos de uso y procedencia

[English](#english) · [Atribuciones completas](mule/LICENCIAS.txt) · [Citas BibTeX](mule/datos.bib) · [Inventario npm](mule/inventario.csv) · [Avisos de software y fuentes](mule/AVISOS.md) · [Metadatos de los depósitos](mule/metadata.json)

El código original y su documentación asociada se ofrecen con [derechos reservados y permiso limitado de ejecución](LICENSE). El laboratorio completo incorpora material sujeto a condiciones de uso no comercial. La selección de KCL 01 en la interfaz deja instalados el corazón de Gerach, el modo histórico y los ejemplos comunes. La distribución gratuita conserva todas las atribuciones y restricciones aplicables a cada material.

## Pares sintéticos de RM y TAC

En el [ensayo cruzado](CRUCE.md) se generaron volúmenes y contornos reproducibles mediante transformación geométrica, rasterización y contrastes sintéticos. La [ficha de series](results/cruce/volumenes/series.csv) identifica los cuatro volúmenes. El origen de cada imagen es independiente del modelo que la analiza.

| Material | Procedencia y condiciones de reutilización |
|---|---|
| `volumenes/kcl01/`, descargas `MULE-M_KCL01_*` | Adaptación de Qian y Bishop (2022), [Whole Torso Computational Models 1.0](https://doi.org/10.5281/zenodo.7253863), caso 01. TAC, RM y contornos de esta carpeta bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Conservar el crédito, el enlace y la descripción de cambios. |
| `volumenes/gerach/`, descargas `MULE-M_Gerach-BP3D_*` | Adaptación de [Gerach y cols. 1.1](https://doi.org/10.5281/zenodo.10526554) y [BodyParts3D 4.0](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html). Se mantienen ambos créditos y la restricción [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) del material cardíaco. |
| Figuras combinadas | En GK el cálculo utiliza la anatomía de Gerach aunque la imagen proceda de KCL. En KG la imagen histórica incorpora material de Gerach. Identificar las capas reproducidas antes de conceder derechos editoriales. |

Las descargas del ejemplo sintético incluyen los créditos, las modificaciones y los enlaces a las licencias según el origen de la imagen. Se guardan en la extensión de texto de cada NIfTI y en el campo `attribution` de los contornos JSON. Conserva el aviso si conviertes los archivos a un formato que elimine estos datos. La [guía del ensayo](CRUCE.md) explica cómo verificar los vóxeles con las huellas históricas.

## Inventario científico

| Material y versión | Uso y transformación en MULE-M | Licencia, fuente y reconocimiento |
|---|---|---|
| Qian y Bishop, Whole Torso Computational Models 1.0 | Comparación de cinco modelos. Caso 01 en 08–10 y rama predeterminada de 11–20. Conversión de ejes y unidades, simplificación, remallado, fibras, agrupación de tejidos, interpolación y electrodos aproximados. Archivos `src/kcl*Data.ts` y `results/kcl/`. | [Zenodo](https://doi.org/10.5281/zenodo.7253863) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Artículo asociado](https://doi.org/10.1093/europace/euad146). El artículo estudia desfibrilación. La elección del caso 01 y los ECG simulados corresponden a MULE-M. |
| Gerach, Schuler, Wachter y Loewe, Four-Chamber Human Heart Model 1.1 | Módulo 07, referencia histórica, fibras, superficies y mallas acopladas de 10 y 7,5 mm. Se adaptaron las coordenadas, los materiales y la conectividad. `src/heartData.ts`, `bathData.ts` y `fineBathData.ts`. | [Zenodo](https://doi.org/10.5281/zenodo.10526554) · [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). La adaptación y redistribución amparadas por esta licencia se limitan a usos no comerciales. |
| BodyParts3D, PART-OF 4.0 | Piel, estructuras de referencia y envolventes pulmonares aproximadas en `src/thoraxData.ts` y `src/landmarkData.ts`. Se recortaron y suavizaron superficies y se registraron con la anatomía cardíaca histórica. | [Archivo oficial](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html) · [Condiciones de atribución](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html) · [Artículo](https://doi.org/10.1093/nar/gkn613). El atlas combinado conserva además las condiciones del corazón. |
| Wagner y cols., PTB-XL 1.0.3 | Diez registros de 500 Hz, muestras comprimidas sin pérdidas en `src/ptbxlData.ts`. Selección de latidos, centrado, medianas, amplitudes y comparaciones en 11–20. | [Datos y versión](https://doi.org/10.13026/kfzx-aw45) · [PhysioNet](https://physionet.org/content/ptb-xl/1.0.3/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Artículo del conjunto](https://doi.org/10.1038/s41597-020-0495-6) · [PhysioNet](https://doi.org/10.1161/01.CIR.101.23.e215). |
| Ejemplos y derivados | `src/patientData.ts` y `src/studyKclData.ts` contienen las señales simuladas de cada rama. Los pares de imágenes se distinguen en la tabla anterior. Los controles técnicos se conservan por separado. `src/clinicalDemo.json` y `src/kclClinical.json` contienen demostraciones. Los resúmenes de 17–20 reutilizan ECG públicos. | Las dos ramas mantienen los créditos de sus entradas. Los ejemplos que incorporan material de Gerach se distribuyen para uso no comercial. Al exportar trazados de PTB-XL se debe conservar el [aviso de atribución, apartado 3](mule/LICENCIAS.txt) junto al CSV. Algunas tablas de sesión identifican solo la pareja de datos, sin incluir el crédito dentro del archivo. Los ECG locales quedan fuera de esa atribución. Los estadísticos agregados documentan la procedencia sin atribuirles automáticamente la licencia de una malla. |
| Imágenes y ECG abiertos localmente | No forman parte de los conjuntos de datos publicados. Los centros y calendarios incluidos en los ejemplos son ficticios. | MULE-M no otorga derechos sobre archivos externos. Su tratamiento y publicación dependen de la autorización, protección de datos y revisión ética aplicables. |

BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International

Los [metadatos](mule/metadata.json) recogen título, creadores, versión y derechos declarados en DataCite para los dos DOI de Zenodo, junto con la dirección y huella de cada respuesta consultada. Los textos jurídicos enlazados prevalecen sobre esta síntesis. El [inventario de origen](mule/datos.sha256) registra los datos y la bibliografía antes de preparar la distribución web. Los inventarios históricos de resultados también incluyen archivos del proyecto de investigación. Las referencias de los métodos matemáticos figuran en la [bibliografía](ECGDirectProblem.bib). La cita de un artículo no concede permiso para reproducir sus figuras.

## Software, tipografía y herramientas

| Alcance | Componentes | Condiciones |
|---|---|---|
| Programa | Código y documentación originales de MULE-M | Uso en navegador, ejecución local de los verificadores Python de manual/anexo y compilación local de las fuentes LaTeX para estudio, docencia e investigación sin fines comerciales. Otras reutilizaciones del código requieren permiso, salvo derechos existentes. Las marcas y la atribución científica se gestionan por separado. |
| Interfaz y cálculo | React y React DOM 18.3.1, scheduler 0.23.2, js-tokens 4.0.0, loose-envify 1.4.0, commander 8.3.0, dicom-parser 1.8.21 y KaTeX 0.16.22 | MIT. Los [avisos](mule/AVISOS.md) conservan los textos, repositorios y versiones de las dependencias de producción del archivo de bloqueo. |
| Iconos | Lucide React 0.468.0, con elementos de Feather | ISC para Lucide y MIT para Feather. Ambos avisos están incluidos. |
| Fuentes | [Computer Modern Unicode 0.7.0](https://ctan.org/pkg/cm-unicode) y familias tipográficas de KaTeX | [SIL OFL 1.1](https://openfontlicense.org/open-font-license-official-text/). Los archivos de fuente conservan sus avisos y nombres reservados. La licencia de fuente no exige aplicar OFL al artículo que la utiliza. |
| Compilación y pruebas | TypeScript, Vite, Rollup, esbuild, Prettier, tipos y dependencias indirectas. | El [inventario](mule/inventario.csv) recoge las 78 entradas npm con versión, procedencia, SPDX e integridad. Las licencias declaradas son MIT, ISC, BSD-3-Clause y Apache-2.0. El archivo de bloqueo pertenece al proyecto de investigación. El ZIP de la aplicación incluye el inventario. |
| Entorno de cálculo | [Node.js](https://github.com/nodejs/node/blob/main/LICENSE) y [npm](https://github.com/npm/cli/blob/latest/LICENSE), [Python](https://docs.python.org/3/license.html), [NumPy](https://numpy.org/doc/stable/license.html), [SciPy](https://scipy.org/scipylib/license.html) | Herramientas externas. Node.js y npm tienen avisos propios y de terceros. Python incluye la licencia PSF. NumPy y SciPy emplean BSD de tres cláusulas y pueden incluir otros componentes. Los binarios de estas herramientas quedan fuera de la descarga. |

Se cotejaron 29 manifiestos instalados con el archivo de bloqueo. El inventario incluye la huella de 27 avisos locales, entre ellos los nueve paquetes de producción. Dos binarios opcionales de macOS ARM64 declaran licencia en el manifiesto sin aviso separado. Las otras 49 entradas opcionales se revisaron mediante `package-lock.json`. El campo `evidence` distingue esos tres niveles. El proyecto de investigación utiliza `node scripts/licences.mjs` para regenerar el inventario. La distribución web conserva el inventario original y prescinde de ese script de desarrollo.

## Uso en una revista

1. Identificar la versión del código, el caso anatómico, los DOI, las modificaciones, la partición de PTB-XL y la naturaleza sintética de las imágenes. Conservar la atribución en cada figura o suplemento que pueda circular por separado.
2. Examinar los elementos visibles en cada imagen. Si se reproduce una adaptación de Gerach, separar expresamente ese material de cualquier licencia general incompatible, incluida una licencia editorial que permita explotación comercial. La exclusión de la licencia general por sí sola no concede permiso para usos comerciales. Si el uso excede CC BY-NC, obtener autorización del titular o emplear una figura compuesta íntegramente con material compatible. La gratuidad de la descarga por sí sola no resuelve esa cuestión.
3. Distinguir las mallas y los trazados reproducidos de las métricas calculadas. La cesión a la revista debe limitarse a derechos disponibles. El expediente académico debe conservar las versiones y los avisos que acompañan a los datos. No hay aval de las instituciones de origen ni validación clínica de los resultados.

## English

The [terms of use](LICENSE) reserve rights in the original code and allow browser use, local execution of the Python checkers in manual/anexo and local compilation of the LaTeX sources for noncommercial study, teaching and research. The complete distribution contains noncommercial material even when KCL is selected. Qian and Bishop’s [KCL 1.0](https://doi.org/10.5281/zenodo.7253863), [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html) and [PTB-XL 1.0.3](https://physionet.org/content/ptb-xl/1.0.3/) carry CC BY 4.0. The [Gerach heart 1.1](https://doi.org/10.5281/zenodo.10526554) carries CC BY-NC 4.0. The earlier Gerach + BodyParts3D meshes, synthetic scans and contours are distributed for noncommercial use. The separate KCL 01 synthetic CT, MRI and contours in the [crossed comparison](CRUCE.md) are adapted from Qian and Bishop under CC BY 4.0. Both pairs use transformed surfaces, rasterisation, illustrative contrast and deterministic noise. Keep both sets of credits when reproducing combined material. The [bilingual notices](mule/LICENCIAS.txt) document adaptations. The [data bibliography](mule/datos.bib) includes dataset, study and PhysioNet citations.

The synthetic downloads include credits, modifications and licence links for the selected image source in the NIfTI text extension and the JSON contour file’s `attribution` field. Preserve this notice when converting to formats that discard these fields. The [study guide](CRUCE.md#english) explains how to check the voxels against historical hashes.

Keep attribution, licence links and a description of changes with reusable figures. Check each figure and supplement separately before granting rights to a journal. Identify third-party material separately from any blanket article licence. Uses outside CC BY-NC require a separate legal basis or permission. Public access alone does not establish noncommercial use. Computed summary statistics and copies of protected meshes or signals require separate consideration. Local imports carry no grant of rights.

The [software notices](mule/AVISOS.md) include all nine production package notices, Feather and the SIL OFL 1.1 fonts. The [lockfile inventory](mule/inventario.csv) distinguishes 27 installed packages with licence files, two platform binaries checked against their manifests and 49 optional dependencies checked only against lockfile metadata. The lockfile and the inventory generator belong to the research project. This ZIP includes the inventory. Node.js and Python are external tools.

## Módulo 08 · Operadores de transferencia

Los análisis de [TORSO.md](TORSO.md) utilizan las cinco anatomías de [Qian y Bishop](https://doi.org/10.5281/zenodo.7253863), con licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), y los registros de [PhysioNet/CinC 2007](https://physionet.org/content/challenge-2007/1.0.0/) bajo [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/). Las atribuciones y modificaciones figuran en el apartado 6 de [LICENCIAS.txt](mule/LICENCIAS.txt). El paquete incorpora señales derivadas de registros públicos. El CSV del visor incluye procedencia y licencia. Al reutilizar las tablas del directorio `results/torso` se deben conservar los avisos y enlaces. El permiso de uso de la base no sustituye los derechos sobre contenidos individuales. Los [permisos del programa](LICENSE) son independientes de estos materiales. No se distribuyen archivos de EDGAR.

El [aviso de las tablas](results/torso/AVISO.txt) identifica las dos tablas de Glasgow, las cuatro que combinan Glasgow y KCL 01, las tres de KCL y el control con esferas. Las tablas estáticas comparten ese aviso. La licencia de la base no se aplica automáticamente a cada métrica.

Module 08 retains both KCL and PhysioNet notices for the registered model. The distribution includes signals derived from public records. The Glasgow viewer CSV includes source and licence links. The [shared table notice](results/torso/AVISO.txt) identifies two Glasgow tables, four combining Glasgow with KCL 01, three using KCL and one sphere control. Keep the notice and section 6 of [LICENCIAS.txt](mule/LICENCIAS.txt) with reused tables. Database terms and individual content rights remain separate from the software licence. The database licence does not automatically apply to every metric. No EDGAR files are redistributed.

La reproducción local utiliza [NumPy 2.2.5](https://github.com/numpy/numpy/blob/v2.2.5/LICENSE.txt) y [SciPy 1.15.2](https://github.com/scipy/scipy/blob/v1.15.2/LICENSE.txt), BSD-3-Clause, y [PyAMG 5.3.0](https://github.com/pyamg/pyamg/blob/v5.3.0/LICENSE.txt), MIT. Estos paquetes se instalan por separado. Sus binarios, dependencias y licencias complementarias permanecen en la distribución de origen. The three numerical packages are offline build tools installed separately. They are absent from the browser bundle and the source archive.


## STAFF III | Piloto local / Local pilot

Los recuentos proceden de [STAFF III Database 1.0.0, Leif Sörnmo, PhysioNet (2017)](https://doi.org/10.13026/C20P4H), bajo [ODC-By 1.0](https://physionet.org/content/staffiii/view-license/1.0.0/). El [aviso del piloto](staff/datos/AVISO.txt) documenta la selección de 48 fragmentos de 16 registros, la recodificación de nueve canales, las medidas exploratorias y las citas. La aplicación incluye el visor vacío y los recuentos. El archivo de señales del piloto y el importador quedan en el entorno privado. La base derivada conserva ODC-By 1.0. Los permisos de MULE-M, los derechos sobre contenidos y la protección de datos se consideran por separado.

The pilot counts contain information from [STAFF III Database 1.0.0, Leif Sörnmo, PhysioNet (2017)](https://physionet.org/content/staffiii/1.0.0/) made available under [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/). The [pilot notice](staff/datos/AVISO.txt) documents the selection of 48 excerpts from 16 records, recoding of nine channels, exploratory measurements and references. The application includes the empty viewer and counts. The pilot signal file and importer remain private. The derivative database retains ODC-By 1.0. MULE-M software permissions, individual content rights and data protection remain separate.

## Bidominio dinámico · Dynamic bidomain

[Protocolo de refinamiento](CONVERGENCIA.md). Los espaciados de 6, 5, 4, 3,5 y 3 mm se generaron a partir del mismo KCL 01 de Qian y Bishop. El cambio consiste en remuestrear el tejido, tetraedrizar y transferir las orientaciones ventriculares. Se conserva la atribución [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) del [depósito original](https://doi.org/10.5281/zenodo.7253863). Las combinaciones con Gerach mantienen la restricción no comercial. Las columnas de resultados de PTB-XL corresponden a los ejemplos ya inventariados.

[Refinement protocol](CONVERGENCIA.md#english). The five additional volume meshes resample KCL 01, regenerate tetrahedra and transfer ventricular orientations. They retain the KCL 01 attribution above. The comparisons using Gerach retain the noncommercial restriction. All PTB-XL evaluations use the previously listed records.



PhysioNet · Pollard et al. (2026). [PhysioNet as a global platform for biomedical research](https://doi.org/10.1038/s44360-026-00096-z).

## Verificar la descarga / Verify the download

Para comprobar esta distribución, usa [SHA256SUMS.txt](SHA256SUMS.txt) desde la carpeta extraída. El [inventario del proyecto fuente](mule/datos.sha256) y los inventarios históricos de resultados cubren otras copias. Por ejemplo, la bibliografía web [datos.bib](mule/datos.bib) incorpora referencias adicionales de PhysioNet y STAFF III. El ZIP de GitHub y un ZIP adjunto a una versión pueden tener huellas distintas aunque coincidan sus archivos.

Use [SHA256SUMS.txt](SHA256SUMS.txt) in the extracted folder to verify this distribution. The [source inventory](mule/datos.sha256) and historical result inventories cover different snapshots. For example, the web [bibliography](mule/datos.bib) includes additional references for PhysioNet and STAFF III. A GitHub-generated ZIP and a release asset may have different checksums even if the files inside match.

**Corrección de la primera beta interna.** Una frase de TORSO.md atribuía al programa original la licencia MIT. El código y la documentación propios de MULE-M se rigen por [LICENSE](LICENSE). Los [componentes de terceros](mule/AVISOS.md) conservan sus propias licencias.

**Correction to the first internal beta.** TORSO.md incorrectly referred to the original software as MIT-licensed. The [MULE-M terms](LICENSE) apply to the original code and documentation. [Third-party components](mule/AVISOS.md) retain their own licences.


### ORd 2011 · Célula ventricular aislada / Isolated ventricular myocyte

Thomas O’Hara, László Virág, András Varró, Yoram Rudy. [Simulation of the Undiseased Human Cardiac Ventricular Action Potential: Model Formulation and Experimental Validation](https://doi.org/10.1371/journal.pcbi.1002061). PLOS Computational Biology 7(5), e1002061 (2011). [O’Hara-Rudy 2011 (ORd), endocardial](https://computationalphysiology.github.io/odezoo/ohara-rudy-2011/). [Physiome Model Repository, SAN-ORd, Ohara_Rudy_2011.cellml](https://models.physiomeproject.org/w/andre/SAN-ORd/file/e65b98c32226f05047cd3ca5ed6bbf22919887a1/Ohara_Rudy_2011.cellml), [registro de versión y licencia](https://github.com/ComputationalPhysiology/odezoo/blob/main/models/ohara_rudy_2011/model.toml) pmr-e65b98c, SHA-256 `57c712e043e07c45847f331fadb5295305736d231f0506ae61cb4dfea23052e0`. [Creative Commons Attribution 3.0 Unported](https://creativecommons.org/licenses/by/3.0/).

[**The ORd human ventricular action potential model**](https://models.physiomeproject.org/w/andre/SAN-ORd/file/e65b98c32226f05047cd3ca5ed6bbf22919887a1/index.html). Codificación en CellML 1.0 de **Steven Niederer**. / CellML 1.0 encoding by **Steven Niederer**.

**ES.** El registro de odezoo identifica la licencia CC BY 3.0 para este archivo CellML concreto. Se conservan los derechos de reutilización de sus ecuaciones, estados iniciales y parámetros en la traducción a JavaScript del bloque ORd. La adaptación resuelve el límite de Goldman–Hodgkin–Katz a voltaje cero, parametriza la estimulación y tres factores de escala e integra las compuertas con un paso exponencial. Las condiciones del código propio de MULE-M no restringen la licencia de este material. Los autores y repositorios originales no avalan la adaptación.

**EN.** The odezoo registry identifies this specific CellML file as CC BY 3.0. Its equations, initial states and parameters retain their reuse rights in the ORd JavaScript translation. The adaptation handles the zero-voltage Goldman–Hodgkin–Katz limit, parameterises pacing and three scale factors, and uses exponential gate integration. The terms of MULE-M's own code do not restrict the licence of this material. No endorsement by the original authors or repositories is implied.

El cable ideal utiliza el formalismo de [Mitchell y Schaeffer (2003)](https://doi.org/10.1016/S0092-8240(03)00041-7), implementado en MULE-M. / The idealised cable uses the [Mitchell and Schaeffer (2003)](https://doi.org/10.1016/S0092-8240(03)00041-7) equations implemented in MULE-M.

La [nota sobre dicom-parser](mule/AVISOS.md#dicom-parser1821) explica la diferencia entre el paquete 1.8.21 y la cadena interna 1.8.12 del proveedor.

The [dicom-parser note](mule/AVISOS.md#dicom-parser1821) explains why package 1.8.21 contains the upstream version string 1.8.12.


### Exportaciones de sesión / Session exports

Para las superficies OBJ, los comentarios identifican la procedencia de las capas de referencia o extraídas por umbral de un volumen sintético. Se conservan las indicaciones de edición. Las máscaras y los contornos locales no adquieren la licencia del ejemplo. Mantén el aviso del ejemplo al trazar sobre él, aunque dibujes un contorno de nuevo.

CSV exports of measured PTB-XL waveforms must travel with the [data credits in section 3](mule/LICENCIAS.txt). Some session tables identify only the pairing. The licence for PTB-XL does not apply to a local recording. OBJ comments identify reference layers and contours thresholded from a synthetic volume, including edits. Local contours and masks are excluded. Retain the example credits when tracing a new contour over the example.


## Pilotos de fisiopatología ventricular / Ventricular pathophysiology pilots

[Brugada](brugada.html) y [taquicardia ventricular](tv.html). Esquemas docentes originales y lectores locales. El ZIP excluye las señales y anotaciones de HUCA y Leipzig. [Método, fuentes y licencias](PILOTOS.md).

[Brugada pattern](brugada.html?lang=en) and [ventricular tachycardia](tv.html?lang=en). Original teaching diagrams and local readers. HUCA and Leipzig signals and annotations are excluded from the ZIP. [Methods, sources and licences](PILOTOS.md).

## Distribución y atribuciones / Distribution and attribution

Las adaptaciones del corazón de Gerach conservan la licencia [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). El alojamiento y las copias del repositorio no conceden una sublicencia ni amplían los derechos de uso del material ajeno. Al compartir un documento o una figura por separado, conserva la atribución y las condiciones aplicables a sus componentes. Consulta las [licencias de los materiales](mule/LICENCIAS.txt), el [aviso de STAFF III](staff/datos/AVISO.txt) y las [fuentes de los pilotos](PILOTOS.md).

Adaptations of the Gerach heart model remain subject to [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Hosting or copying the repository does not sublicense third-party material or extend its permitted uses. When sharing a document or figure separately, retain the applicable credits and terms for its components. See the [material licences](mule/LICENCIAS.txt), [STAFF III notice](staff/datos/AVISO.txt) and [pilot sources](PILOTOS.md).
