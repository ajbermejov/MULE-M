# Datos y privacidad en MULE-M 1.7.0

<a id="datos-y-privacidad-en-mule-m-160"></a>
<a id="datos-y-privacidad-en-mule-m-152"></a>
<a id="datos-y-privacidad-en-mule-m-151"></a>
<a id="datos-y-privacidad-en-mule-m-150"></a>
<a id="datos-y-privacidad-en-mule-m-142"></a>
<a id="datos-y-privacidad-en-mule-m-141"></a>

<a id="datos-y-privacidad-en-mule-m-140"></a>

[English](#data-and-privacy-in-mule-m-170)

## Qué contiene la aplicación

| Origen | Material y función |
|---|---|
| Isquemia transitoria | El laboratorio docente usa un latido esquemático. La proyección de un vector sobre doce ejes ilustra cómo puede desplazarse la referencia diastólica sin cambiar el desnivel medido del ST. |
| [STAFF III](https://physionet.org/content/staffiii/1.0.0/) | El visor se entrega vacío. Se incluyen el [método](staff/METODO.md), [los créditos](staff/datos/AVISO.txt) y recuentos generales. El archivo de señales, las decisiones individuales y el importador pertenecen a la edición de investigación privada. |
| [PTB-XL 1.0.3](https://physionet.org/content/ptb-xl/1.0.3/) | Diez ECG de 500 Hz comprimidos sin pérdidas. La partición y la clave de registro permiten repetir las comparaciones de ajuste y contrastarlas con las tablas de resultados y el catálogo de origen. Se han omitido las fichas demográficas. Las imágenes simuladas y los centros ficticios no pertenecen a estas personas. |
| [PhysioNet Challenge 2007](https://physionet.org/content/challenge-2007/1.0.0/) | En el módulo 08 se emplean cuatro ciclos promediados de Glasgow con 120 sitios de registro por ciclo, doce derivaciones calculadas y geometría derivada del caso 3 para estudiar la transferencia entre superficies. Se excluyeron las cabeceras personales y las imágenes de origen. Véase el [alcance de las tablas](results/torso/AVISO.txt). |

Las señales y geometrías pueden relacionarse con sus fuentes. Una clave de registro o una huella de archivo no garantiza el anonimato. Usa solo archivos para los que tengas autorización. La [licencia de MULE-M](LICENSE) y las [condiciones de terceros](DERECHOS.md) tienen ámbitos distintos.

## Trabajo local

- Para abrir el piloto, extrae el ZIP, desconecta la red y abre `staff/index.html`. Elige el archivo local verificado. El visor no acepta los originales de PhysioNet. Solo se puede repetir la preparación completa con el importador privado.
- La selección del archivo es explícita. El visor comprueba la huella y lee los datos en memoria. Al cerrar el archivo se retiran los trazados, las tablas y las referencias de la aplicación. Esta acción no borra el original, los archivos exportados ni las copias del dispositivo. La comparación de los 88 pares recuerda por separado los ajustes de visualización.
- Usa una carpeta privada sin sincronización. No incluyas registros, imágenes, capturas, cabeceras ni resultados individuales en mensajes públicos, figuras compartidas o incidencias. Revisa también metadatos e identificadores visibles en las exportaciones.
- [GitHub Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/what-is-github-pages) registra la IP de quien visita el sitio. Al abrir enlaces externos se aplican las condiciones de sus destinos. La carga de los ECG en el visor se procesa en el navegador. El archivo seleccionado no se envía al alojamiento.

Uso docente y de investigación. Sin validación clínica. [Perfil del autor](https://github.com/ajbermejov).

<a id="data-and-privacy-in-mule-m-160"></a>
<a id="data-and-privacy-in-mule-m-152"></a>
<a id="data-and-privacy-in-mule-m-151"></a>
<a id="data-and-privacy-in-mule-m-150"></a>
<a id="data-and-privacy-in-mule-m-142"></a>
<a id="data-and-privacy-in-mule-m-141"></a>

<a id="data-and-privacy-in-mule-m-140"></a>

## Data and privacy in MULE-M 1.7.0

| Source | Content and purpose |
|---|---|
| Transient ischaemia | Projecting a vector onto twelve axes in a schematic beat shows how the diastolic baseline can shift while the measured ST displacement stays the same. |
| [STAFF III](https://physionet.org/content/staffiii/1.0.0/) | The viewer is empty. The [method](staff/METODO.md), [credits](staff/datos/AVISO.txt) and aggregate counts are included. The signal file, individual review decisions and importer are reserved for private research. |
| [PTB-XL 1.0.3](https://physionet.org/content/ptb-xl/1.0.3/) | Ten losslessly compressed 500 Hz ECGs. Folds and record keys allow readers to repeat fitting comparisons and check them against the result tables and source catalogue. Demographic records are omitted. Synthetic scans and fictional sites have no patient-level correspondence with these recordings. |
| [PhysioNet Challenge 2007](https://physionet.org/content/challenge-2007/1.0.0/) | Module 08 uses four averaged Glasgow beats with 120 recording sites per beat, twelve calculated leads and geometry derived from case 3 to study transfer between surfaces. Personal headers and original scans are excluded. See the [scope of the tables](results/torso/AVISO.txt). |

Signals and geometries can be linked to their sources. A record key or file fingerprint does not guarantee anonymity. Only use files you are authorised to process. See the [MULE-M licence](LICENSE) and [third-party terms](DERECHOS.md).

### Working locally

- To open the pilot, extract the ZIP, disconnect from the network and open `staff/index.html`. Select the verified local file. The viewer cannot read original PhysioNet files. Reproducing the full preparation requires the private importer.
- The viewer verifies the file you select and reads it in memory. Closing it clears plots, tables and application references. It leaves the original, exports and device copies in place. The 88-pair comparison separately remembers its display settings.
- Use a private folder with synchronisation disabled. Keep recordings, scans, screenshots, headers and individual results out of public messages, shared figures and issue reports. Check metadata and visible identifiers before sharing exports.
- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) logs visitors’ IP addresses. External links lead to sites with their own terms. The viewer processes the selected ECG file in the browser without sending it to the host.

For education and research only. No clinical validation. [Author profile](https://github.com/ajbermejov).


## Pilotos de fisiopatología ventricular / Ventricular pathophysiology pilots

[Brugada](brugada.html) y [taquicardia ventricular](tv.html). Esquemas docentes originales y lectores locales. El ZIP excluye las señales y anotaciones de HUCA y Leipzig. [Método, fuentes y licencias](PILOTOS.md).

[Brugada pattern](brugada.html?lang=en) and [ventricular tachycardia](tv.html?lang=en). Original teaching diagrams and local readers. HUCA and Leipzig signals and annotations are excluded from the ZIP. [Methods, sources and licences](PILOTOS.md).
