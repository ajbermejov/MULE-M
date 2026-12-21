# MULE-M · Comparación inicial de anatomías en los módulos 11–20

> Este informe conserva la primera comparación. Las cifras de 14–20 se refieren a las imágenes históricas. El [ensayo cruzado](CRUCE.md) incorpora las de KCL 01. Para reproducir esta serie en la interfaz, el origen de imagen debe ser Gerach + BodyParts3D (`?images=gerach#imagenes`).
>
> This archived comparison used the earlier imaging pair. The [crossed study](CRUCE.md) includes KCL 01 scans as well. Choose Gerach + BodyParts3D as the image source to reproduce the earlier results.

[English](#english) · [Resultados agregados](results/comparacion/anatomias.csv) · [Resultados por ECG](results/comparacion/registros.csv) · [Licencias y citas](DERECHOS.md) · [Geometría KCL](KCL.md)

KCL 01 es la anatomía predeterminada. «Abrir Gerach + BodyParts3D» mantiene la sesión actual y abre la configuración histórica en otra pestaña. En 11–13, «Comparar resultados de referencia» muestra los ensayos reproducibles del paquete, aunque se hayan modificado los controles o abierto archivos locales. El CSV de esa tabla y el CSV de la simulación activa son independientes.

**Resultado principal.** KCL 01 produjo un RMSE inicial inferior en los cinco ECG de reserva. Tras optimizar cada modelo por separado, Gerach + BodyParts3D produjo un RMSE inferior en los cinco. En KCL 01, la diferencia entre el RMSE optimizado y el de una señal plana centrada fue de −0,0000293 mV. La correlación media fue 0,1622. Esa proximidad al control limita la interpretación de la reducción del RMSE.

| Módulo y medida | n | Gerach + BodyParts3D | KCL 01 |
|---|---:|---:|---:|
| 11 · RMSE inicial en reserva, mV | 5 | 0,325447 | 0,261947 |
| 11 · RMSE con ganancia ajustada, mV | 5 | 0,221383 | 0,217804 |
| 12 · RMSE de ajuste, mV | 5 | 0,214147 | 0,213268 |
| 12 · RMSE optimizado en reserva, mV | 5 | 0,209640 | 0,216584 |
| 12 · Correlación media en reserva | 5 | 0,29761 | 0,16222 |
| 12 · RMSE de la señal plana, mV | 5 | 0,216613 | 0,216613 |
| 13 · RMSE medio individual, mV | 5 | 0,197341 | 0,207884 |
| 14 · RMSE de diámetros torácicos, mm | 1 | 0,204 | 11,663 |
| 14 · RMSE de diámetros cardíacos, mm | 1 | 4,863 | 13,307 |
| 15 · RMSE medio tras adaptar, mV | 5 | 0,203084 | 0,212937 |
| 16 · RMSE medio tras optimizar, mV | 5 | 0,198211 | 0,209611 |
| 17 · Cambio medio, mV | 5 | −0,004873 | −0,003325 |
| 18 · Cambio en la red simulada, mV | 5 | −0,004873 | −0,003325 |
| 19 · Cambio en plazo al día 60, mV | 4 | −0,004313 | −0,003013 |
| 20 · Cambio ponderado por país al día 60, mV | 5 | −0,004370 | −0,003100 |

### Diseño y límites

- **Anatomía.** Se comparan dos conjuntos corazón, conductor, electrodos y discretización. Cambian también el muestreo de fibras y los sitios de estímulo. Es imposible aislar el efecto de la piel del torso con este diseño. Ambas ramas emplean el modelo reducido del laboratorio. El ensayo estándar usa Mitchell–Schaeffer, protocolo sinusal, resolución nominal de 10 mm y paso de campo de 1 ms.
- **11 y 12.** Los diez ECG de [PTB-XL 1.0.3](https://physionet.org/content/ptb-xl/1.0.3/) se mantienen fijos. La partición 9 aporta cinco registros al ajuste y la 10 aporta 00057, 00079, 00129, 00201 y 00203 a la reserva. Se evalúan 12 derivaciones con 281 muestras por mediana, entre −180 y +380 ms. El RMSE conjunto es la raíz del promedio de los residuos al cuadrado. La correlación es la media de los 60 coeficientes de Pearson. La ganancia estimada en la partición 9 alcanzó el límite inferior de 0,1 en ambas ramas. La búsqueda de 12 es independiente de esa corrección. La reserva ya se había examinado en 11 y carece de independencia externa.
- **Parámetros cruzados.** Cada búsqueda evaluó 20 propuestas. El mínimo del coste en la partición 9 fue el intento 16 histórico y el 14 KCL, con numeración desde cero. Los vectores (z en mm, β en miles de m⁻¹, τᵢₙ y τclose en ms, σ del torso y σᵢ transversal en S/m, retardo en ms) fueron (25, 5, 0,20, 175, 0,42, 0,019, 95) y (15, 4, 0,16, 175, 0,34, 0,019, 95). Con el vector histórico, el RMSE de reserva fue 0,209640 y 0,229403 mV, respectivamente. Con el vector KCL fue 0,212862 y 0,216584 mV. El contraste cruzado se calculó después de congelar los vectores.
- **13.** Cada biblioteca contiene 21 simulaciones en torno al mínimo de su rama. Se evitó duplicar τᵢₙ = 0,16 ms en KCL usando 0,20 ms como perturbación. El ajuste individual emplea los primeros siete segundos y la evaluación los tres restantes. Se informa la media aritmética de los cinco RMSE individuales. Esa media difiere del RMSE conjunto de todas las muestras.
- **14.** Un mismo ejemplo sintético, construido con la anatomía histórica, sirve de objetivo para las dos mallas. Esta elección favorece a la referencia histórica. Se mantuvieron los contornos y los archivos NIfTI. La corrección local admite 60 iteraciones en la referencia histórica y 500 en KCL. Se acepta una deformación cuando cada razón de determinantes queda entre 0,12 y 6 veces el producto de las escalas de referencia. Para el ejemplo predeterminado se aplicó el 100 % y el 62,5 % de la corrección local, respectivamente, después del escalado global. El mínimo del jacobiano de KCL fue 0,14173 en 21 759 tetraedros. La positividad local por sí sola no certifica fidelidad anatómica.
- **15 y 16.** Se acoplan las imágenes simuladas con los mismos cinco ECG públicos, sin correspondencia anatómica entre sujetos. La optimización explora 15 candidatos por caso. Los controles sintéticos se registran aparte y se excluyen de la tabla. El conjunto de prueba de 15 sirve como estado inicial de 16. Se promedian los errores por registro.
- **17 a 20.** Se usa el cambio de RMSE final menos inicial dentro de cada caso. Un valor negativo significa que el error disminuyó. Los módulos reutilizan los mismos casos y ensayan distintas reglas de inclusión y ponderación. Hay tres sedes simuladas en 18. Al día 60 entran cuatro visitas en plazo en 19 y cinco registros repartidos entre tres países en 20. Los calendarios, visitas, centros y países son ficticios. El ejercicio permite comprobar el cálculo y el intercambio de datos. Estos resultados no demuestran validez clínica ni prospectiva.

### Reproducción en el paquete de código

Los archivos originales permanecen en `results/` y los nuevos en `results/kcl01/`. El módulo 11 incorpora una exportación histórica nueva en `results/validacion/`. El inventario `results/legacy.sha256` fija 65 archivos extraídos de la versión previa, incluidos `src/patientData.ts` y `src/clinicalDemo.json`. El SHA-256 de su archivo de código era `11e0f0035a5420bea9d88ba5c0f64ebabba6ce96153ee2c660ae50061797f0ef`. La rama KCL usa `src/studyKclData.ts` y `src/kclClinical.json`. Las series y los registros que admiten reimportación distinguen los protocolos de KCL con el sufijo `_KCL01`. El campo `KCL_minus_legacy` resta el valor de la rama histórica al de KCL. En 17–20 es una diferencia de cambios.

Ejecución de referencia con Node.js 24.14.0, Python 3.13.3 y NumPy 2.2.5. La regeneración de las mallas originales también utiliza SciPy 1.15.2. En una copia limpia del código, los comandos siguientes comprueban los archivos, repiten el cálculo y verifican los resultados. El proceso de repetición sobrescribe únicamente las nuevas salidas y la exportación de 11. Los programas individuales sin `--kcl` siguen apuntando a la serie histórica.

> **Solo con el proyecto fuente.** Estos comandos requieren los scripts de comparación y sus datos de entrada. La distribución web permite [recalcular puntuaciones](GUIA.md#pesos) a partir de las tablas.
>
> **Source project only.** These commands require the comparison scripts and their inputs. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
npm ci
shasum -a 256 -c results/legacy.sha256
npm run study:kcl
shasum -a 256 -c mule/datos.sha256
shasum -a 256 -c results/comparacion/huellas.sha256
shasum -a 256 -c mule/source.sha256
npm test
for study in validation optimization personalization imaging paired calibration clinical multicenter prospective international
do
  python3 -B "tests/reference_${study}.py" --kcl || exit 1
done
```

El cálculo de los indicadores en Python emplea los mismos datos y, cuando se necesita el campo simulado, el mismo solucionador. Verifica las métricas y varias propiedades de las mallas. Una réplica independiente del solucionador y una cohorte externa con imágenes y ECG emparejados siguen pendientes. Las huellas de referencia se conservan en `mule/source.sha256`. Un cambio de plataforma o de versión puede alterar los últimos decimales. Cualquier divergencia requiere comprobar la salida antes de sustituir las huellas.

## English

KCL 01 is the default in modules 11–20. “Open Gerach + BodyParts3D” opens a separate session. The comparison panel contains archived reference runs. Live adjustments and local files do not affect its values. Both [summary](results/comparacion/anatomias.csv) and [record-level](results/comparacion/registros.csv) files report KCL minus the earlier model. The table lists Gerach first and KCL second.

These are two complete heart–torso configurations. Cardiac anatomy, fibres, electrodes, stimulation and discretisation also differ. In modules 11–12, five PTB-XL ECGs in fold 9 were used for fitting and five in fold 10 for evaluation. Each median beat contains 281 samples per lead. RMSE pools all samples, and Pearson correlation averages 60 coefficients. Each fit used 20 trials. KCL had lower initial RMSE on all five records. After optimisation the earlier model had lower RMSE on all five. KCL achieved 0.216584 mV against 0.216613 mV for a flat signal, with mean correlation 0.1622. Fold 10 had already been inspected in module 11.

Each module 13 library contains 21 simulations. The first seven seconds are used for individual fitting and the remaining three seconds for testing. Individual RMSEs are averaged. The common synthetic imaging target in module 14 was generated with the earlier anatomy, favouring that model. The historical and KCL meshes allowed 100% and 62.5% of the requested deformation, respectively, with 60 and 500 local correction iterations available. The minimum KCL Jacobian was 0.14173. Modules 15–16 pair synthetic images with unrelated public ECGs for the workflow demonstration. Modules 17–20 reuse the five cases. They report changes in RMSE after fitting, with simulated sites, visits and countries. Negative changes indicate lower error. These exercises provide no evidence of clinical or prospective validity.

Run the commands above in a clean source copy. The Python checks share the forward solver. The source manifest preserves reference hashes across reruns. KCL series and registry formats carry a `_KCL01` suffix. See [rights and citations](DERECHOS.md) before reusing data or figures.
