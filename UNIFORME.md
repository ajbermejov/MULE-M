**Alcance histórico / Historical scope** · El arranque de 16 pasos descrito aquí precede a la extensión nominal U1 a 800 ms. Las pruebas con parámetros seleccionados L2 y paso de 1/128 ms son otra serie. The 16-step runs described here preceded the 800 ms nominal U1 extension. Runs with selected L2 parameters and a 1/128 ms step form a separate series.

# Resolución del campo y propagación acoplada

[Latidos acoplados por tramos / Segmented coupled beats](LATIDOS.md)

[English](#english) · [Módulo 10](GUIA.md#10) · [Módulo 16](GUIA.md#16)

**Los ensayos realizados aún no demuestran la convergencia espacial del latido acoplado.** El criterio de MULE-M exige dos cambios consecutivos del ECG de doce derivaciones inferiores al 2 % en el reloj original. El criterio se aplica a latidos completos en que cada malla determina su propia propagación. La tolerancia del sistema lineal mide otra propiedad.

## Qué se calculó

| Experimento | Malla cardíaca | Malla del campo | Paso y duración | Uso |
|---|---|---|---|---|
| Acoplamiento completo | L2 | L2 | 0,25 ms durante 800 ms | Repetición de los módulos 11–20 |
| Arranque acoplado | U1, U2 o U3 | El mismo nivel | 16 pasos de 0,015625 ms entre 40 y 40,25 ms | Comprobación de la realimentación inicial |
| Transferencia | U1 | U1, U2 o U3 | 0,25 ms durante 800 ms, salida cada 1 ms | Efecto del campo sobre el ECG y el ajuste |

L2 es la segunda bisección del estudio [de mallas anidadas](ESPACIAL.md). U2 y U3 pertenecen a una familia diferente. Se obtiene cada nivel dividiendo todos los tetraedros del anterior en ocho por los puntos medios de sus aristas. La diagonal más corta divide el octaedro central. Se heredan la geometría, los tensores, las regiones, los contactos y el estímulo lineal por elementos. Las cámaras mantienen índices intracelulares separados. El almacenamiento compacto de los padres originales se conserva. Los índices de trabajo y los archivos de subdivisión usan 32 bits.

| Anatomía | Nivel | Nodos de campo | Grados de libertad cardíacos | Tetraedros | Diámetro RMS cardíaco (mm) |
|---|---|---:|---:|---:|---:|
| KCL 01 | U1 | 51 356 | 20 299 | 305 448 | 3,763 |
| KCL 01 | U2 | 409 577 | 133 764 | 2 443 584 | 1,882 |
| KCL 01 | U3 | 3 268 595 | 956 878 | 19 548 672 | 0,941 |
| Gerach | U1 | 61 820 | 26 128 | 366 064 | 3,763 |
| Gerach | U2 | 492 415 | 170 789 | 2 928 512 | 1,882 |
| Gerach | U3 | 3 924 537 | 1 205 055 | 23 428 096 | 0,941 |

## Verificación

La [tabla de mallas](results/uniforme/mallas.csv) recoge el diámetro de la arista más larga por tetraedro cardíaco ponderado por volumen, la conservación del volumen por padre y dos controles de ensamblaje. Para cada operador se comparan `Pᵀ K_f P v` y `K_c v` con `v_j = sin(1,713 j)`. Un único vector de prueba puede detectar discrepancias y deja sin examinar otras direcciones del espacio.

El método usa gradientes conjugados precondicionados con un ciclo V geométrico. Cada ciclo emplea un barrido de Gauss–Seidel y su transpuesto, interpolación por puntos medios, restricción transpuesta y Cholesky con referencia fija en U1. La media del residuo se retira antes de precondicionar. Se vuelve a evaluar el [residuo relativo](results/uniforme/residuos.csv) en el sistema completo, con tolerancia 10⁻⁹. Los nodos de tetraedros pasivos cuya arista mayor supera 16 veces su altura mínima admiten una corrección local de Dirichlet antes y después del ciclo. Se aplicó a Gerach, a los arranques y a una repetición independiente del campo de KCL 01.

En [KCL 01](results/uniforme/precondicionador.csv) las ocho diferencias de contacto requirieron 794 y 220 iteraciones en U2 sin y con corrección. En U3 fueron 1 114 y 259. El mayor cambio relativo de una fila del operador restringido fue 1,80 × 10⁻⁹. El recuento excluye el coste de factorizar el bloque. Los [96 pasos de arranque](results/uniforme/arranque.csv) satisfacen la tolerancia. En U1 el error relativo de las lecturas centradas frente a un ensamblaje independiente con solución directa fue inferior a 1,4 × 10⁻¹¹. Estos 0,25 ms terminan antes de la activación ventricular.

## Transferencia con la misma propagación

Para cada fuente se calcula `Y_j = H_j P₁⟶ⱼ V₁`. El estímulo se aplica en U1. Sus voltajes se interpolan hacia U2 y U3. Para cada nivel se resuelven ocho problemas adjuntos, uno por contacto independiente respecto al brazo derecho. El operador incorpora el signo negativo de la fuente intracelular, la conversión a mV y la matriz de doce derivaciones. Al aplicar la interpolación transpuesta a las filas se evita guardar las trayectorias finas. La evolución eléctrica de U1 no recibe el campo de U2 ni de U3.

| Fuente basal | U1 a U2 | U2 a U3 | RMS del último cambio |
|---|---:|---:|---:|
| KCL 01 | 6,18 % | 4,67 % | 5,07 µV |
| Gerach | 2,66 % | 1,98 % | 2,98 µV |

El denominador es la norma de Frobenius del segundo ECG. Cada par contiene 801 instantes por derivación, sin registrar las curvas entre sí ni cambiar su escala. [Señales simuladas](results/uniforme/ondas/index.html) · [Parámetros numéricos](results/uniforme/series.csv) · [Cambios conjuntos](results/uniforme/campo.csv) · [Derivaciones](results/uniforme/por_derivacion.csv).

El módulo 12 compara seis configuraciones de fuente con conductividades fijas. Los candidatos 0 y 1 usan la cinética basal y alturas de inserción de 0 y 15 mm. Los candidatos 2 y 3 conservan esas alturas con β = 8 000 m⁻¹, τᵢₙ = 0,22 ms y retardo AV de 95 ms. El candidato 4 añade τ de cierre de 175 ms al 3. El 5 reduce además τᵢₙ a 0,16 ms. Cada malla selecciona el coste mínimo en la partición 9 de PTB-XL. La ganancia del modelo basal se ajusta por separado. Ambos métodos se evalúan en la partición 10. Cada partición contiene cinco ECG ya examinados en otros ensayos.

El candidato 5 minimizó el coste de las seis búsquedas. En U3, su RMSE en reserva fue 229,58 µV con KCL y 222,57 µV con Gerach. La señal plana obtuvo 216,61 µV. En ambas anatomías, la ganancia basal ajustada alcanzó el límite inferior de 0,10. En la fuente 5, el cambio de U2 a U3 fue 3,97 % con KCL y 4,07 % con Gerach. El valor inferior al 2 % en Gerach solo describe la comparación basal de la tabla.

[Búsqueda de fuentes](results/uniforme/busqueda_campo.csv) · [Validación](results/uniforme/validacion_campo.csv) · [Resultados individuales](results/uniforme/registros_campo.csv).

## Repetición acoplada en L2

La búsqueda poblacional completa y las optimizaciones individuales se repitieron con el solucionador directo de L2, incluidas las cuatro combinaciones de anatomía y procedencia de las imágenes sintéticas. La comparación conserva los resultados de 10 mm, L0 y L1. La comparación de mallas reajustadas incluye cambios en la selección. Los registros de PTB-XL carecen de imágenes emparejadas. Los centros y los países se simulan.

Las 553 simulaciones L2 distintas se distribuyeron entre KCL 01 (294) y Gerach (259). El mayor residuo relativo fue 9,02 × 10⁻¹⁰ como cota redondeada al alza. Las dos búsquedas de 20 propuestas conservaron los parámetros de L1. En el módulo 16, la diferencia media KCL menos Gerach fue +4,52 µV con imágenes de Gerach y −19,12 µV con imágenes de KCL. Con el mismo peso para ambas procedencias resultó −7,30 µV. En L1 había sido −8,92 µV.

[Comparación 11–20](results/uniforme/comparacion.csv) · [Parámetros L2](results/uniforme/selection.json) · [Estabilidad](results/uniforme/estabilidad.csv) · [Resultados por registro](results/uniforme/por_registro.csv) · [Contrastes](results/uniforme/contrastes.csv) · [Sensibilidad](results/uniforme/sensibilidad.csv).

## English

**The tests performed so far have not established spatial convergence for the coupled beat.** L2 is the second edge-bisection mesh. Its fully coupled 800 ms runs at 0.25 ms repeat modules 11–20 with direct factorisation. U2 and U3 are two successive eight-way subdivisions of every U1 element. The coupled U series covers only the first 16 steps of 1/64 ms after stimulus onset. The separate 800 ms field experiment uses the same U1 membrane trajectory for all three fields. Only complete beats with feedback on the respective grids are eligible for the two successive changes below 2% required by the spatial test.

The original packed files are decoded to 32-bit indices. Midpoint interpolation preserves chamber separation, tensors, stimulus support and contact stencils. The mesh tables above list field nodes, intracellular degrees of freedom, tetrahedra and volume-weighted RMS cardiac diameter in mm. The assembly test compares `Pᵀ K_f P v` with `K_c v` for `v_j = sin(1.713 j)`. This check probes a single direction. Conjugate gradients use a symmetric geometric V-cycle with forward and backward Gauss–Seidel sweeps, transposed interpolation for restriction and a grounded U1 Cholesky solve. The method removes the mean residual before preconditioning and checks the full relative residual against 10⁻⁹. On passive elements whose longest edge exceeds sixteen times their minimum altitude, a symmetric local Dirichlet correction reduced KCL iteration totals for eight contacts from 794 to 220 on U2 and from 1,114 to 259 on U3. These totals exclude factorisation. The two runs differed by at most 1.80 × 10⁻⁹ in relative restricted row norm. The corrected cycle was used for Gerach and the coupled starts. The U1 startup check against independent assembly and a direct solve agreed within 1.4 × 10⁻¹¹ after removing the common contact potential.

For each source, eight adjoints referenced to the right arm give twelve ECG leads at 801 times. Relative changes use the finer signal in the denominator without time registration or gain correction. The nominal changes for KCL were 6.18% and 4.67%. Gerach gave 2.66% and 1.98%. The finer field never feeds back into the U1 cardiac state in this experiment.

Six prespecified source configurations at unchanged conductivities are ranked by the module 12 objective on five ECGs in fold 9. A baseline gain is fitted separately. The five ECGs in fold 10 provide a repeatedly inspected reserve. [Source grid](results/uniforme/busqueda_campo.csv) · [Evaluation](results/uniforme/validacion_campo.csv) · [Paired L2 comparisons](results/uniforme/comparacion.csv). Candidate 5 minimised all six training objectives. At U3 the reserve RMSE was 229.58 µV for KCL and 222.57 µV for Gerach. A flat trace gave 216.61 µV. Gain reached its lower bound of 0.10. For candidate 5, U2 to U3 changes were 3.97% and 4.07%, respectively. The L2 series includes full population and individual searches across both anatomies and both sources of synthetic images. The 553 distinct L2 runs comprised 294 KCL and 259 Gerach simulations. Both 20-proposal searches retained the L1 population parameters. Mean fitted KCL minus Gerach RMSE was +4.52 µV with Gerach images and −19.12 µV with KCL images. Equal weighting gave −7.30 µV, compared with −8.92 µV on L1. Imaging and ECG data are unpaired. Sites and countries are simulated.

## Reproducción local / Local reproduction

En la copia de investigación con dependencias locales instaladas, macOS, Accelerate, Clang, Python con NumPy y SciPy y Node.js 24. La web estática funciona sin estas herramientas.

In the research snapshot with local dependencies, use macOS, Accelerate, Clang, Python with NumPy and SciPy, and Node.js 24. The static release requires none of these tools.

> **Solo con el proyecto fuente.** Estos comandos requieren el motor nativo y los scripts de subdivisión. La distribución web permite [recalcular puntuaciones](GUIA.md#pesos) a partir de las tablas.
>
> **Source project only.** These commands require the native solver and subdivision scripts. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
python3 -B tests/check_uniform.py
python3 -B tests/verify_refined.py --l2
python3 -B scripts/run_uniform.py /tmp/mule-replica
```

El último comando exige una ruta nueva y ejecuta el protocolo completo de este informe. Se pueden usar por orden las fases `prepare`, `uniform`, `study` y `verify`. El cálculo acoplado largo es independiente. El ejemplo avanza U3 de KCL en dos segmentos. El segundo número tras la anatomía es el paso de destino acumulado. El estado de reanudación se contrasta con las sumas del archivo de entrada, el ejecutable y los tramos guardados. Se requieren 48 640 pasos para alcanzar 800 ms. El protocolo descrito termina en el paso 16.

The last command needs a fresh path. It can also run the phases `prepare`, `uniform`, `study` and `verify` in sequence. The optional coupled extension below advances KCL U3 in two segments. The final argument is the cumulative target step. Resuming verifies the inputs, executable, checkpoint and previous segments. A full 800 ms calculation needs 48,640 steps. The reported coupled experiment ends at step 16.

> **Solo con el proyecto fuente.** Estos comandos requieren el motor nativo y los scripts de subdivisión. La distribución web permite [recalcular puntuaciones](GUIA.md#pesos) a partir de las tablas.
>
> **Source project only.** These commands require the native solver and subdivision scripts. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
python3 -B scripts/resume_uniform.py /tmp/mule-replica kcl 3 8
python3 -B scripts/resume_uniform.py /tmp/mule-replica kcl 3 16
```

[Archivo previo / Prior inventory](results/uniforme/previo.sha256) · [Inventario de investigación / Research inventory](results/uniforme/sha256.txt) · [Licencias / Licences](mule/LICENCIAS.txt). Los inventarios incluyen archivos de investigación ausentes de la web. The inventories include research files outside the static distribution.
