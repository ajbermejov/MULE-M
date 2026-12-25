# MULE-M · Transferencia de potenciales en el torso

**10–20** · [Convergencia y repetición de los ensayos](CONVERGENCIA.md) · [Convergence and repeated experiments](CONVERGENCIA.md#english) · [CSV](results/convergencia/comparacion.csv)

[KCL 01](GUIA.md#08) · [PhysioNet](GUIA.md#08) · [Verificación](GUIA.md#08) · [English](#english) · [Licencias y atribuciones](mule/LICENCIAS.txt) · [Bibliografía de datos](mule/datos.bib)

## Alcance

«Modelo interactivo» conserva el cálculo previo. «KCL 01 · Elementos finitos» combina campos precalculados en la malla original. «PhysioNet · Cuatro casos» presenta registros de superficie y predice el potencial en puntos excluidos del ajuste. «Verificación numérica» reúne los controles de resolución y geometría. Las exportaciones CSV identifican el estudio activo. Estas vistas son independientes de las comparaciones de 11–20. Las anatomías y resultados previos de [COMPARACION.md](COMPARACION.md) y [CRUCE.md](CRUCE.md) se mantienen.

**Resultado principal.** En el caso 3 y con tres modos espaciales, el RMSE del QRS en la superficie fue 0,08306 mV para KCL 01 registrado y 0,08268 mV para el conductor de Glasgow. Una diferencia de 0,00038 mV en un ciclo promediado no establece superioridad. La estimación usa mediciones torácicas del mismo instante. La validación directa de la transferencia requiere potenciales cardíacos medidos simultáneamente.

## 1. Conductor original y representación interactiva

Se emplearon los cinco archivos de [Whole Torso Computational Models v1.0](https://doi.org/10.5281/zenodo.7253863). Las dimensiones, huellas digitales y el criterio de selección de KCL 01 figuran en [KCL.md](KCL.md). La anatomía 01 conserva 1 689 018 vértices, 9 686 213 tetraedros y las 35 etiquetas originales. KCL aporta una segmentación previa. No se realizó una nueva segmentación independiente sobre las TC originales. La resolución de los tetraedros es variable. Las geometrías proceden de modelos de desfibrilación.

En el conductor pasivo se supone régimen cuasiestático, conductividad escalar positiva por región y flujo exterior nulo. Se impone el potencial en todos los nodos de las paredes auriculares y ventriculares. Quedan 7 400 985 tetraedros pasivos y 1 161 086 incógnitas libres. Se usa P1 conforme y se mantiene la continuidad nodal. La incógnita tiene referencia fijada por el potencial prescrito.

$$
\nabla\cdot(\sigma\nabla\phi)=0,\quad n\cdot\sigma\nabla\phi=0\ \text{en la superficie exterior},
\quad K_{ij}=\sum_e\int_e\sigma_e\nabla N_i\cdot\nabla N_j\,dV.
$$

La [tabla de KCL](https://zenodo.org/records/7253863/files/KCL_TorsoComputationalModels_Info.pdf?download=1) asigna las siguientes conductividades en S/m. Los dispositivos inactivos reciben las del medio correspondiente.

| Etiquetas | Región | S/m |
|---|---|---:|
| 1, 26, 30–33 | Interior y dispositivos | 0,24725 |
| 2 | Piel | 0,117 |
| 3 | Hueso | 0,05 |
| 4–5 | Riñones e hígado | 0,1667 |
| 6–7 | Estómago y bazo | 0,1 |
| 8 | Pulmones | 0,0714 |
| 9–19, 21–22, 24–25, 27–29 | Vasos, sangre, válvulas y dispositivos | 0,6667 |
| 20, 23, 34–35 | Miocardio | Potencial impuesto |

El control homogéneo asigna 0,24725 S/m a todo el medio pasivo. Para la posición $\mathbf r$ en mm y el centro medio nodal cardíaco $\mathbf c$, se define $B(\mathbf r)=(\mathbf r-\mathbf c)^\top/60$. Las tres componentes de $\mathbf a(t)$ en mV proceden de `vectorAt` en `src/ecg.ts`. Los controles modifican eje, amplitud, frecuencia y anchura de las pulsaciones sintéticas. Se usa $\phi_H=B\mathbf a$. El experimento es un problema de Dirichlet con tres modos. El bidominio dinámico permanece en el módulo 10.

$$
K_{ff}U=-K_{fH}B,\qquad \phi_T(t)=S U\mathbf a(t),\qquad y(t)=L E\phi_T(t).
$$

$S$ interpola con pesos inversamente proporcionales al cuadrado de la distancia a cuatro nodos de piel. Los campos se guardan en precisión simple sobre 17 318 vértices de presentación. La superficie visual conserva la reducción, suavizado y tapas de [KCL.md](KCL.md). $E$ selecciona diez contactos móviles. $L$ aplica el montaje de doce derivaciones, sin contribución de RL. La combinación es lineal en la base elegida. Las ecuaciones se resuelven fuera del navegador en doble precisión mediante gradiente conjugado y precondicionamiento multigrid algebraico. Se comprueba la referencia constante y el residuo de cada columna. Los valores del visor y del CSV se calculan con las mismas muestras de 1 ms. El papel indica tiempo y voltaje por cuadro.

[Resultados de KCL 01](results/torso/native.csv) · [Cinco matrices de transferencia](results/torso/cohort.csv). Los niveles 2, 1 y 0 de KCL son subespacios algebraicos anidados de una única malla. La extensión del dato de Dirichlet es lineal cerca del centro y decrece fuera de un radio de 72 mm salvo en los nodos fijos. El residuo de cada sistema reducido se distingue de su residuo en el sistema completo. El navegador usa el nivel 0. En 02–05 se conservaron las posiciones relativas al paralelepípedo del torso y se proyectaron a la piel. La distancia máxima previa a la proyección llega a 43,55 mm. Las variaciones de las matrices incluyen error de montaje y diferencias anatómicas. No se dispone de ECG emparejados de esos cinco sujetos.

## 2. Verificación y refinamiento

Se calcula $\varepsilon=\|Y_h-Y_{ref}\|_F/\|Y_{ref}\|_F$ sobre valores sin reajuste de amplitud, fase o tiempo. La referencia de cada par es la resolución mayor. El residuo algebraico por columna es $\rho=\|Ku-b\|_2/\|b\|_2$. Se publican los máximos por columna y, en `native.csv`, el residuo de Frobenius sobre el sistema completo. Los límites de 2 % y $10^{-8}$ son criterios internos de este ensayo.

* **Solución exacta.** Con dos esferas concéntricas, radio interior $a=50$ mm, exterior $R=150$ mm, primer armónico prescrito y Neumann exterior homogéneo, la solución en la misma dirección cumple $\phi(R)=3Ra^2\phi(a)/(2a^3+R^3)$. [Cuatro refinamientos](results/torso/sphere.csv) redujeron el error a 18,78 %, 4,19 %, 1,15 % y 0,26 %. La prueba comprueba la discretización en esta geometría.
* **Glasgow.** Se triangularon las direcciones de los 352 puntos alrededor del centro ventricular y se subdividieron sus caras. El último cruce de cada rayo con la superficie de 1 100 puntos aproxima la envolvente ventricular. Cada prisma radial se dividió en tres tetraedros. Se mantuvo $\sigma=0,2$ S/m. La aproximación radial puede ocultar concavidades. Se compararon ocho campos centrados en los 120 sitios. Los cambios fueron 12,06 % y 5,80 % hasta [537 600 elementos](results/torso/shell.csv). El criterio espacial sigue pendiente.
* **Bidominio 3D. Ensayo original.** [Resultados por derivación](results/torso/dynamic.csv). Se usaron Mitchell–Schaeffer, protocolo sinusal predeterminado, KCL 01, 0–800 ms y 801 muestras por canal. Al cambiar el paso de la retícula cardíaca de 10 a 7,5 mm se modifican también el acoplamiento y la discretización del conductor. La diferencia relativa conjunta fue 105,53 % con Δt de 1 ms y 107,94 % con 0,5 ms. A igual malla, reducir Δt de 1 a 0,5 ms produjo diferencias de 9,47 % y 14,51 %. Dos niveles permiten detectar sensibilidad. No determinan un orden de convergencia. La versión dinámica sigue siendo experimental.

## 3. Registro geométrico del caso 3

Se transformaron los ejes de Glasgow con $(x,-y,z)$ y los de KCL como en [KCL.md](KCL.md). Para el ajuste se emplearon los 232 nodos de superficie fuera del conjunto de 120 y 550 vértices ventriculares alternos. Los restantes puntos se reservaron para medir la distancia unidireccional al nodo más próximo de la piel o a la interfaz ventricular con las regiones 1 y 8. La métrica depende de la densidad nodal. No representa error de un electrodo anatómicamente identificado.

Se conservó el [primer registro](results/torso/registration_initial.csv), con escalado por límites de la piel y control trilineal. En el [segundo](results/torso/registration.csv) se inicializó con la extensión y el centro ventriculares. Se compusieron doce desplazamientos por B-splines cúbicos sobre retículas de 60 mm. Cada etapa alternó correspondencias al nodo más próximo y mínimos cuadrados ponderados con regularización de las diferencias entre controles. La norma del desplazamiento diferencial se acotó por las diferencias máximas entre controles divididas por el paso, combinadas en norma euclídea. Se redujo el paso si el jacobiano discreto salía de (0,05, 12). Se comprobaron los volúmenes de los 9 686 213 elementos en cada etapa aceptada.

| Puntos fuera del ajuste | Media afín (mm) | Media final (mm) | P95 final (mm) |
|---|---:|---:|---:|
| Piel, 120 | 21,31 | 3,21 | 8,22 |
| Ventrículos, 550 | 6,55 | 1,67 | 5,14 |

El determinante final relativo varió entre 0,176 y 6,693, con cero inversiones. Cada campo continuo tiene cota de Lipschitz inferior a 1 para el desplazamiento. La comprobación de volúmenes no descarta por sí sola todas las intersecciones globales de superficies discretas. Los [controles](results/torso/displacements.csv) se almacenan por etapa, ejes x, y, z y último índice de retícula más rápido. La elección del segundo método tuvo en cuenta los resultados del primero. Esta comparación es exploratoria. Los errores siguen superando los objetivos internos de 2 mm de media cutánea y 5 mm de P95 ventricular.

## 4. Registros y predicción espacial

[PhysioNet/CinC Challenge 2007 v1.0.0](https://physionet.org/content/challenge-2007/1.0.0/) ofrece cuatro ciclos promediados. Solo el caso 3 aporta la geometría individual empleada aquí. La ficha general describe 2 kHz. En los cuatro `.dat` el primer campo indica 1,0 ms y la columna temporal avanza exactamente 1 ms. Se usa esta escala explícita sin remuestreo. Se interpretan las amplitudes enteras como µV y se dividen por 1 000 para expresar mV. La amplitud pico a pico en V4 del caso 3 es 2 159 unidades y el trazado de [escala estándar](https://physionet.org/files/challenge-2007/1.0.0/data/case0003_single.pdf) mide unos 61,2 puntos de impresión, coherentes con 2,159 mV a 10 mm/mV. Es una comprobación de escala, no un certificado de calibración.

La [especificación de Warren](https://physionet.org/files/challenge-2007/1.0.0/data/readme.txt) usa RA, LA y LL para las derivaciones periféricas. Los nodos precordiales ya tienen referencia de Wilson. La numeración comienza en uno. V1, V2, V4 y V6 corresponden a 169, 171, 216 y 219. V3 promedia 192 y 193. V5 pondera 217 y 218 en proporción 1 a 2. Se excluyeron los encabezados personales y los estudios de imagen.

Los 120 puntos de `b120` coinciden exactamente con 120 índices de `b352`. Los 352 sitios incluyen interpolaciones. En los casos 1, 2 y 4 solo se trasladan los índices y la geometría de 3. No se ha verificado la colocación individual ni la independencia del procesamiento previo. Se forman cinco grupos mediante el resto de dividir el índice, empezando en cero en `b120`, por cinco. Cada grupo de 24 se estima con los otros 96 del mismo instante. La base incluye tres coordenadas centradas, o bien tres coordenadas y cinco armónicos cuadráticos, y una constante para la referencia. Para $A=[H B_H,\mathbf1]$ se calcula $\widehat Y_B=A_B A_F^+Y_F$. La pseudoinversa usa un umbral relativo de $10^{-10}$. No hay optimización con los valores del grupo B. La proyección aprovecha mediciones del mismo ciclo.

| Caso | Operador | RMSE QRS (mV) | r de Pearson |
|---|---|---:|---:|
| 3 | KCL registrado, 3 modos | 0,08306 | 0,94778 |
| 3 | Glasgow, 3 modos | 0,08268 | 0,94827 |
| 3 | Glasgow, 8 modos | 0,05053 | 0,98104 |
| 1 | Glasgow, 8 modos | 0,05017 | 0,98786 |
| 2 | Glasgow, 8 modos | 0,05368 | 0,98674 |
| 4 | Glasgow, 8 modos | 0,07170 | 0,98345 |

[Resultados comparables de tres modos](results/torso/registered.csv) · [Predicción de ocho modos por sitio](results/torso/spatial.csv). Se agrupan las muestras de los 120 canales en las ventanas P–T y QRS declaradas en cada cabecera. La correlación es conjunta. Los sitios y tiempos no son réplicas independientes. Cambian la geometría, los materiales y la representación de la fuente. Estos errores no corresponden a doce derivaciones predichas sin datos de superficie. No constituyen validación clínica.

### Procedencia de los CSV

El CSV del visor de Glasgow incluye los enlaces a la base y a [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/). Las diez tablas de resultados de este documento comparten un [aviso de procedencia](results/torso/AVISO.txt). Conserva ese aviso si separas alguna tabla.

- `shell.csv` y `spatial.csv` usan la geometría del caso 3 de Fady Dawoud. La segunda incluye errores de predicción de los cuatro ciclos de Glasgow.
- `registration_initial.csv`, `registration.csv`, `displacements.csv` y `registered.csv` combinan Glasgow con el modelo KCL 01 de Qian y Bishop, bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- `native.csv`, `cohort.csv` y `dynamic.csv` usan KCL. `sphere.csv` corresponde al control analítico de esferas concéntricas.

## 5. Reproducción local

El navegador no necesita instalar Python ni acceder a un servidor de cálculo. La reproducción científica emplea el archivo de fuentes, Node.js 24, Python 3.13, NumPy 2.2.5, SciPy 1.15.2 y PyAMG 5.3.0. Los solucionadores grandes requieren memoria local para matrices dispersas de millones de filas. Las últimas cifras pueden variar por el álgebra lineal de la plataforma. Los avisos de producto matricial de Accelerate se contrastan con controles de finitud y residuos explícitos. Las predicciones se cotejan con mínimos cuadrados independientes.

Los cinco ZIP de [Zenodo](https://zenodo.org/records/7253863) permanecen sin extraer en el directorio indicado por `KCL`. El directorio `GLASGOW` contiene solo los nueve archivos de [este inventario](results/torso/physionet.sha256), descargables de [PhysioNet](https://physionet.org/content/challenge-2007/1.0.0/data/). Las sumas SHA-256 de Glasgow se calcularon localmente. Los ensayos se regeneran en una copia de trabajo, conservando el paquete publicado y sus huellas.

> **Solo con el proyecto fuente.** Estos comandos requieren los scripts de transferencia y las entradas originales de KCL y Glasgow. La distribución web permite [recalcular puntuaciones](GUIA.md#pesos) a partir de las tablas.
>
> **Source project only.** These commands require the transfer scripts and original KCL and Glasgow inputs. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
npm ci
npm test
python3 -B tests/test_transfer.py
python3 -B scripts/native_torso.py "$KCL"
python3 -B scripts/transfer_cohort.py "$KCL"
node --experimental-strip-types scripts/torso_dynamic.mjs
python3 -B scripts/sphere_reference.py
python3 -B scripts/glasgow.py "$GLASGOW"
python3 -B scripts/register_torso.py "$KCL" "$GLASGOW" --initial
python3 -B scripts/register_torso.py "$KCL" "$GLASGOW"
python3 -B scripts/registered_transfer.py "$KCL" "$GLASGOW"
node --experimental-strip-types --test tests/transfer.test.mjs
```

El cálculo directo con mediciones simultáneas se ejecuta por separado mediante `python3 -B scripts/paired_forward.py entrada.npz salida.csv`. El archivo local requiere matrices numéricas y no admite objetos serializados. Contiene `xyz_mm` de tamaño N×3, `cells` de M×4 con índices desde cero y volumen orientado positivo, `sigma_S_m` de longitud M, `cardiac_nodes` y `surface_nodes` disjuntos, `cardiac_ms` y `surface_ms` idénticos y crecientes, y `cardiac_mV` y `surface_mV` de canales por instante. Los nodos cardíacos deben representar la frontera cardíaca prescrita. Las porciones no prescritas reciben flujo natural nulo. Se requiere registro espacial previo y control de cobertura e interpolación por el responsable del experimento. El programa calcula $H=-E K_{ff}^{-1}K_{fH}$ por reciprocidad, retira la media de los electrodos en cada instante y compara sin reajustar amplitud o latencia. Solo escribe métricas en un archivo nuevo. El ensayo automatizado usa una solución lineal fabricada. Ningún registro pareado real se ha ejecutado. [Maastricht](https://matthijs.cluitmans.net/academic/data/) ofrece mediciones experimentales caninas previa solicitud y [EDGAR](https://www.ecg-imaging.org/edgar-database) requiere registro. Véase [Bergquist y cols.](https://doi.org/10.1016/j.compbiomed.2021.104476) para el contexto experimental.

## English

**Scope.** Module 08 retains its previous interactive experiment. Its additional tabs show original-mesh FEM, spatial prediction and verification. The figures above use decimal commas. The interface and CSV files provide the same calculations in both languages. Previous module 11–20 studies remain separate.

**Native operator.** The five KCL models retain their original material labels. KCL 01 includes 9,686,213 tetrahedra and 35 tags. The source CT was not resegmented independently. The myocardial wall nodes carry a prescribed linear combination of three coordinate fields. Conductivity values in S/m follow the KCL table in section 1. The passive operator uses 7,400,985 P1 tetrahedra, 1,161,086 free degrees of freedom and a zero-flux exterior. Offline double-precision solves use algebraic multigrid preconditioning. Four-node interpolation transfers the three fields to the existing 17,318-vertex display. The browser combines them, samples ten adjustable contacts and computes twelve leads. A 0.24725 S/m homogeneous control shares the source. This prescribed source experiment is separate from the dynamic bidomain. The five-model sensitivity experiment includes contact projection uncertainty of up to 43.55 mm.

**Numerical limits.** Section 2 defines relative Frobenius changes and algebraic residuals. Concentric-sphere errors fell from 18.78% to 0.26% over four refinements. The Glasgow radial shell changed by 5.80% on the final refinement. In the dynamic bidomain, changing the cardiac spacing from 10 to 7.5 mm changed the joint ECG by 105.53% at a 1 ms time step. Reducing the time step to 0.5 ms changed the ECG by 9.47% and 14.51% on the respective meshes. The original two-level study did not establish spatial or temporal convergence. The [refined experiment](CONVERGENCIA.md#english) reports the new time scheme and the remaining spatial sensitivity.

**Registration.** KCL skin and ventricular interfaces were fitted to 232 surface and 550 alternating ventricular sites. The initial trilinear trial is archived. The second method starts with ventricular alignment and composes twelve cubic B-spline displacements with bounds on their derivatives. All original tetrahedra retained positive signed volume. The final relative Jacobian range was 0.176–6.693. Held-out nearest-node distances averaged 3.21 mm at 120 surface sites and 1.67 mm at 550 ventricular sites. The ventricular 95th percentile reached 5.14 mm. Method selection was exploratory. Nearest-node distances do not establish electrode localisation accuracy.

**Glasgow data.** The four records are averaged beats. The general webpage reports 2 kHz while every file header and time column specifies 1 ms. The latter is used without resampling. Integer amplitudes are interpreted as µV, checked against the standard-scale V4 plot, and converted to mV. Limb channels and Wilson-referenced nodes follow Warren's instructions in section 4. Only case 3 has matching individual geometry. Its 120 indices also serve as proxies for cases 1, 2 and 4. The 352 surface nodes include interpolations. Five disjoint groups of 24 sites are predicted using 96 other surface values at the same instant, with a constant gauge term. The table in section 4 pools held-out QRS samples. At three modes the case 3 RMSE is 0.08306 mV for registered KCL and 0.08268 mV for Glasgow. Eight Glasgow modes yield 0.05053 mV. The twelve displayed ECG traces come from the recording. Spatial prediction cannot establish clinical or direct transfer validity.

**Reproduction.** The commands in section 5 use the source archive, Node.js 24 and Python 3.13 with NumPy 2.2.5, SciPy 1.15.2 and PyAMG 5.3.0. Point `KCL` to the five original ZIPs and `GLASGOW` to the nine files listed in the locally generated SHA-256 inventory. Regenerate in a separate working copy. Browser use requires none of these offline tools. The paired-data script accepts a positive tetrahedral mesh, conductivities, distinct boundary-node indices, identical time arrays and two channel-by-time potential matrices with the exact field names listed in section 5. All indices are zero-based. Unspecified boundaries are insulated. It compares common-average recordings without fitting the torso signals, writing only metrics. The executable test uses manufactured data. Real simultaneous cardiac and body-surface measurements remain outstanding.

**CSV provenance.** The Glasgow viewer CSV includes the database and licence links. Keep the [shared notice](results/torso/AVISO.txt) with any separate table. Glasgow case 3 geometry underlies `shell.csv` and `spatial.csv`. The latter also reports prediction errors for the four averaged beats. The two registration tables, `displacements.csv` and `registered.csv` combine Glasgow with KCL 01. The native, cohort and dynamic tables use KCL. The sphere control is independent of both datasets.

**Attribution.** Contains information from [PhysioNet/CinC Challenge 2007 v1.0.0](https://physionet.org/content/challenge-2007/1.0.0/) made available under [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/). Case 3 geometry by Fady Dawoud. Adapted [Whole Torso Computational Models](https://doi.org/10.5281/zenodo.7253863) by Shuang Qian and Martin Bishop, King's College London, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Retain [all notices](mule/LICENCIAS.txt) with derived data. The original MULE-M software is subject to the [terms in LICENSE](LICENSE). Third-party components retain their [own licences](mule/AVISOS.md). Separate noncommercial terms for the historical Gerach geometry remain in force.
