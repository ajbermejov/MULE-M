# MULE-M 1.0 Public Beta

[Inicio / Home](index.html#studies) · [Laboratorio / Laboratory](laboratorio.html) · [Métodos / Methods](CIENCIA.md) · [Derechos / Rights](DERECHOS.md)

## ES

Abre index.html. En Ensayos, mueve el peso entre 0 y 1 con el teclado o el ratón. En cada modelo suma los cuadrados de los [errores por derivación en µV](results/seleccion/errores.csv), con peso uno para I, II y V1–V6 y el peso elegido para las otras cuatro. Divide entre el número de registros incluidos por (8 + 4 × peso) y toma la raíz. Resta Gerach de KCL. El empate de los cinco ECG se produce cerca de 0,494. En cada instante se toma la mediana de los latidos alineados por separado para cada derivación. Esta operación puede romper la identidad II = I + III.

En 12 se conservan los [parámetros](results/seleccion/fijos.csv) elegidos en el grupo 9. El grupo 10 ya se había examinado. En 16 usa las filas l2, selected, 12 de [contrastes](results/uniforme/contrastes.csv). Promedia KG menos GG y KK menos GK por separado. La primera letra indica el modelo y la segunda la imagen sintética. Son ajustes individuales con otros intervalos temporales. En 10 distingue la transferencia prescrita de la evolución acoplada. La convergencia espacial sigue abierta. Los módulos 17–20 reutilizan registros o simulan entornos. Sin uso diagnóstico.

Los controles recalculan magnitudes locales o consultan tablas según la vista. Los documentos y CSV se abren también sin conexión. El laboratorio procesa los archivos en el navegador. Usa datos anonimizados, protege las descargas y evita compartir capturas identificables. El alojamiento puede registrar las peticiones de página. Los enlaces externos tienen políticas propias.

## EN

Open index.html and select EN. Under Experiments, move the weight from 0 to 1. For each model sum the squared [lead errors in µV](results/seleccion/errores.csv), assigning unit weight to I, II and V1–V6 and the chosen weight to the other four. Divide by the number of included records times (8 + 4 × weight) and take the square root. Subtract Gerach from KCL. The five ECGs give a tie near 0.494. Separate pointwise medians across beats can violate II = I + III.

Module 12 retains [parameters](results/seleccion/fijos.csv) selected on fold 9. Fold 10 had already been inspected. In 16 use l2, selected, 12 in [contrasts](results/uniforme/contrastes.csv). Average KG minus GG and KK minus GK separately. The letters identify the model and synthetic image source in that order. Individual fits use different time windows. In 10 distinguish prescribed transfer from coupled evolution. Spatial convergence remains open. Modules 17–20 reuse recordings or simulate settings. Research and teaching only.

Depending on the view, controls recompute values locally or display stored tables. Documents and CSVs also work offline. Files are processed in the browser. Use de-identified data, protect downloads and avoid sharing identifiable screenshots. Hosting providers may log page requests. External links have separate policies.

PhysioNet · Pollard et al. (2026). [PhysioNet as a global platform for biomedical research](https://doi.org/10.1038/s44360-026-00096-z).

## Suplemento L2 / L2 supplement

[Errores y correlaciones / Errors and correlations](results/seleccion/metrics.csv) · [Ajuste poblacional / Population search](results/seleccion/population.csv) · [Propuestas individuales / Individual candidates](results/seleccion/candidates.csv)

Convierte mV a µV multiplicando por 1000. Para cada combinación de modelo, imagen y registro, usa solo las filas válidas. Compara el mínimo de cost con el de cost − 0,12 × image_term o el de cost − 0,08 × reg_term. Cuenta un cambio si la nueva función mejora en más de 10⁻¹⁰ respecto a la propuesta antes elegida. No se repite la búsqueda.

Multiply mV by 1000 for µV. Within each model, image and record combination use only valid rows. Compare the minimum of cost with that of cost − 0.12 × image_term or cost − 0.08 × reg_term. Count a switch if the new objective improves by more than 10⁻¹⁰ relative to the original choice. The search is held fixed.

## Marcas y ajuste individual / Timing and individual fitting

Las marcas observed_anchors_ms se cuentan desde la primera muestra. Suma el instante inicial en ms para cotejarlas con el CSV. Por encima de 500 Hz prepara señales limitadas en banda antes de reducir la frecuencia. El importador no aplica un filtro antialias adicional. Las ventanas Central y Tardía comparten la muestra de +100 ms.

En [Evaluación individual](results/seleccion/individual.csv) une selected_trial con trial en candidates.csv por modelo, imagen y registro. Para cada celda calcula la raíz de la media de RMSE_mV al cuadrado en las ocho o doce derivaciones y multiplica por 1000. Para el inicio usa initial_trial e initial_RMSE_mV. El radio de empate de la página parte de doce pesos iguales a uno. Suma K² menos G² por derivación entre los registros incluidos. Divide el valor absoluto de la suma total por la suma de los valores absolutos de esas doce contribuciones. Excluir un registro cambia el radio. El deslizador solo modifica cuatro pesos.

The observed_anchors_ms values are relative to the first sample. Add the initial time in ms to locate them in the CSV. Above 500 Hz use band-limited inputs before downsampling. The importer adds no anti-alias filter. The Central and Late windows share the sample at +100 ms.

In [Individual assessment](results/seleccion/individual.csv) match selected_trial to trial in candidates.csv by model, image and record. For each cell take the square root of the mean squared RMSE_mV across eight or twelve leads and multiply by 1000. Use initial_trial and initial_RMSE_mV for the start. The tie radius starts from twelve unit weights. Sum K² minus G² across included records for each lead. Divide the absolute total by the sum of absolute lead contributions. Omitting a record changes the radius. The slider changes only four weights.
