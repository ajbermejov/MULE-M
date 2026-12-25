# Latidos acoplados en U1, U2 y U3

**Serie nominal · 1/64 ms.** La comprobación de los vectores ajustados en L2 utiliza 1/128 ms y está documentada [por separado](CIENCIA.md).

**Nominal series · 1/64 ms.** Verification of the fitted L2 vectors uses 1/128 ms and has a [separate protocol](CIENCIA.md#english).

[English](#english) · [Módulo 10](GUIA.md#10) · [Tramos](results/latidos/tramos.csv) · [Activación](results/latidos/activacion.csv) · [ECG](results/latidos/inicio.csv) · [Decisión](results/latidos/decision.csv)

**Los cálculos disponibles abarcan 800 ms en U1, 172 ms en U2 y 62 ms en U3.** Los intervalos de U2 y U3 son insuficientes para evaluar la convergencia espacial del latido acoplado completo. En esta serie, la propagación en el miocardio y el campo extracelular se calculan en la misma malla en cada paso. En el ensayo anterior de [transferencia](UNIFORME.md), la propagación de U1 se mantuvo fija en las tres mallas de campo.

## Lectura del corte

En el intervalo común, la diferencia absoluta máxima entre U2 y U3 fue de 4,072 µV en KCL 01 y de 5,645 µV en Gerach. En ambos modelos se registró en V1, antes de la activación ventricular.

La tabla de tramos da el último paso incluido de cada cálculo. Los ficheros de esta distribución contienen un corte fijo. El visor del módulo 10 superpone las tres señales en el intervalo común y permite leer cada muestra. El ECG descargable expresa el tiempo en ms y los voltajes en mV. La gráfica usa µV. En la tabla de activación, −1 indica que el cruce aún no se ha observado. El [máximo absoluto](results/latidos/intervalo.csv) se calcula sobre los instantes y las doce derivaciones de ese intervalo. Su magnitud depende de la fase del latido.

## Latidos completos en U1

Los dos modelos alcanzaron el umbral de activación en todos los nodos. Las primeras activaciones ventriculares fueron 183,003 ms en [KCL 01](results/latidos/kcl_U1.csv) y 169,205 ms en [Gerach](results/latidos/gerach_U1.csv). Al comparar con U1 a 0,125 ms, la diferencia conjunta fue de [0,091 % y 0,127 %](results/latidos/tiempo_U1.csv), respectivamente. La norma del nuevo ECG figura en el denominador. Cambian también el paso iónico y el solucionador del campo. La comparación no estima un orden de convergencia temporal.

| [PTB-XL, partición 10](results/latidos/ptbxl.csv) | RMSE basal (µV) | Ganancia | RMSE ajustado (µV) | RMSE de cero (µV) |
|---|---:|---:|---:|---:|
| KCL 01 | 260,71 | 0,10 | 218,20 | 216,61 |
| Gerach | 279,64 | 0,10 | 217,07 | 216,61 |

El ajuste alcanzó el límite inferior de ganancia. Ambos errores superaron al del predictor plano en los registros de reserva.

## Criterio y controles

- Se usan los estímulos basales, las mismas posiciones de contacto y el mismo reloj. Se fija Δt = 1/64 ms. Tras 40 ms en reposo se requieren 48 640 pasos para llegar a 800 ms. El estímulo se integra según su solapamiento con cada paso.
- Se conserva la historia de difusión AB2, la compuerta, los cruces de activación y cuatro campos. A partir del paso 17, la extrapolación cúbica solo inicializa el gradiente conjugado. Se recalcula el residuo relativo y se exige un valor ≤ 10⁻⁹ y una cota de difusión inferior a uno en cada paso. La cota no certifica el error temporal del sistema acoplado.
- Cada latido debe tener 801 instantes enteros consecutivos, las doce derivaciones y al menos el 95 % de activación de los nodos en cada grupo, auricular y ventricular. Para cada anatomía se comparan las matrices de voltaje sin desplazamiento ni normalización de amplitud. Se exige ‖Yᶜ − Yᶠ‖F / ‖Yᶠ‖F < 0,02 tanto entre U1 y U2 como entre U2 y U3. Los campos vacíos significan que falta un latido completo. La comprobación de sensibilidad temporal requiere otra integración con un paso menor.
- El ajuste de una ganancia global emplea cinco ECG de la partición 9 de PTB-XL. Se comparan el modelo basal, la ganancia estimada y la predicción plana en cinco registros de la partición 10. Los registros ya se han examinado en el proyecto. El ajuste no interviene en la prueba espacial. Los datos no emparejan el ECG con la anatomía individual.

## Qué se ha repetido

La repetición de L2 completó 553 trayectorias acopladas. Los 260 archivos revisados coincidieron byte por byte con los del estudio previo. Se compararon 20 archivos de los módulos 11–13, 232 de los cuatro cruces de los módulos 14–20 y ocho archivos de resultados agregados, selección o control. Se utilizaron los mismos datos y la misma implementación. Se recalcularon las seis búsquedas con las señales de transferencia almacenadas y las tablas de los módulos 11–20 de L2. Al [volver a evaluar las funciones de coste](results/latidos/control_L2.csv) de 400 propuestas se recuperaron las 26 elecciones de L2. Se incluyen cuatro controles sintéticos. Los índices de los ensayos del módulo 12 empiezan en cero y los del 16 en uno.

## Reproducción local

El paquete de investigación incluye las trazas comprimidas, las matrices de derivación, las huellas SHA-256 y el código de cálculo. La web estática contiene los resúmenes y ECG simulados. El cálculo nativo usa macOS, Clang con Accelerate, Python 3.13 con NumPy y Node 24. Las órdenes se ejecutan en la raíz de la copia fuente.

> **Solo con el proyecto fuente.** Estos comandos requieren el motor nativo y los scripts de integración. La distribución web permite [recalcular puntuaciones](GUIA.md#pesos) a partir de las tablas.
>
> **Source project only.** These commands require the native solver and integration scripts. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
python3 -B tests/check_beats.py
node --experimental-strip-types --test tests/beats.test.mjs
python3 -B scripts/run_beats.py estudio-local --prepare
```

El último comando inicia un estudio nuevo de larga duración. La página local `estudio-local/estado.html` registra el último tramo cerrado. Al crear un fichero vacío llamado `PAUSE` en esa carpeta, cada cálculo se detiene después de guardar su tramo. Para continuar, una vez detenido el proceso, se retira esa marca y se ejecuta `python3 -B scripts/run_beats.py estudio-local` sin `--prepare`. Cada evaluación completa añade un anexo LaTeX con los resultados disponibles (`coupled-N.tex`) y su manifiesto de integridad. Los estados de reinicio quedan vinculados al ejecutable y a las entradas originales. Una ejecución interrumpida puede repetir el tramo abierto.

Al completar los seis latidos, `python3 -B scripts/beat_snapshot.py estudio-local corte-final --limits 48640 48640 48640` guarda un nuevo corte en un directorio inexistente. Para un corte anterior se indican tres números enteros de pasos, múltiplos de 64 ya verificados en ambas anatomías. Las primeras 16 muestras se cotejan con [el control histórico](results/uniforme/arranque.csv).

## English

[Module 10](GUIA.md#10) · [Segments](results/latidos/tramos.csv) · [Activation](results/latidos/activacion.csv) · [ECG](results/latidos/inicio.csv) · [Spatial test](results/latidos/decision.csv)

**The available simulations cover 800 ms on U1, 172 ms on U2 and 62 ms on U3.** The U2 and U3 intervals are too short to assess spatial convergence over a full coupled beat. Myocardial propagation and the extracellular field share a mesh at every step. The earlier [transfer study](UNIFORME.md#english) prescribed the U1 cardiac history on all three field meshes.

Over the shared interval, the maximum absolute difference between U2 and U3 was 4.072 µV for KCL 01 and 5.645 µV for Gerach. Both peaks occurred in V1 before ventricular activation. Module 10 plots the shared interval in µV and exports all twelve leads in mV with time in ms. A crossing time of −1 means that the threshold has yet to be reached. The [peak absolute U2–U3 difference](results/latidos/intervalo.csv) covers the time points and leads in that interval only.

Both U1 beats reached full nodal activation. Ventricular activation began at 183.003 ms in [KCL 01](results/latidos/kcl_U1.csv) and 169.205 ms in [Gerach](results/latidos/gerach_U1.csv). The [joint ECG differences](results/latidos/tiempo_U1.csv) against the archived 0.125 ms calculation were 0.091% and 0.127%, using the new beat as denominator. The ionic step and field solver also changed. The [fold 10 errors](results/latidos/ptbxl.csv) fell from 260.71 to 218.20 µV for KCL and from 279.64 to 217.07 µV for Gerach. Both fitted gains reached the lower bound of 0.10. The flat predictor had a smaller error of 216.61 µV.

The six runs share the baseline stimuli, electrode sampling and time step of 1/64 ms. Stimulus overlap is integrated per step. The first 40 ms are at rest. The solver then advances 48,640 steps to 800 ms. Each restart retains the AB2 history, gate, activation state and four fields. Starting at step 17, cubic extrapolation supplies the initial iterate of the field solve. We require a recomputed relative residual at most 10⁻⁹ and a diffusion bound below one at every step. A separate time refinement is needed to assess temporal sensitivity.

Each run must reach 95% nodal activation in both chamber groups and supply 801 consecutive integer milliseconds. Both Frobenius ratios ‖Yᶜ − Yᶠ‖F / ‖Yᶠ‖F must fall below 0.02 on the original clock and voltage scale. Empty cells indicate incomplete beats. Five PTB-XL records in fold 9 determine one gain. Five others in fold 10 compare that gain, unit gain and a flat predictor. These records have been examined before. They lack participant-matched images.

The L2 rerun completed 553 coupled trajectories. All 260 files matched the previous study byte for byte. The comparison covered 20 files for modules 11–13, 232 across all four combinations in modules 14–20 and eight summary, selection or control files. Both runs used the same data and implementation. We repeated six searches on the stored transfer signals and recomputed the L2 tables for modules 11–20. Re-evaluating the [400 archived objective values](results/latidos/control_L2.csv) recovered all 26 L2 selections, including four synthetic controls. Trial numbering starts at zero in module 12 and one in module 16.

The research package contains compressed traces, lead matrices, SHA-256 digests and the native solver. The commands above use macOS, Clang with Accelerate, Python 3.13 with NumPy and Node 24. The final command launches a long study in a new directory. The local `estado.html` page tracks verified segments. An empty `PAUSE` file stops each run at its next checkpoint. Once stopped, remove that flag and repeat the command without `--prepare`. Keep the executable and inputs unchanged. Each completed evaluation writes a cumulative LaTeX appendix (`coupled-N.tex`) and a checksum file. After all six beats finish, `python3 -B scripts/beat_snapshot.py estudio-local corte-final --limits 48640 48640 48640` exports a new snapshot without overwriting an existing directory. Smaller multiples of 64 select verified prefixes. The first 16 steps are checked against the [archived control](results/uniforme/arranque.csv).
