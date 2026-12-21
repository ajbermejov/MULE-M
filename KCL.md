# KCL 01 en MULE-M · Módulos 08–20

[Ensayo adicional en la malla original / Additional native mesh study](TORSO.md)

Las simplificaciones de 08 descritas abajo corresponden a «Modelo interactivo». «KCL 01 · Elementos finitos» usa campos calculados en la malla original con potencial cardíaco prescrito. The reduced model below applies to the interactive tab. The finite element tab uses the original mesh with imposed cardiac potentials.

[Datos de origen](https://doi.org/10.5281/zenodo.7253863) · [Mediciones de los cinco archivos](results/kcl/comparison.csv) · [English](#english)

[Comparación con la anatomía histórica](COMPARACION.md) · [Derechos de uso](DERECHOS.md)

[RM y TAC sintéticas · Ensayo cruzado de los módulos 14–20](CRUCE.md)

## Procedencia

S. Qian y M. J. Bishop, *KCL Whole Torso Computational Models*, King's College London, Zenodo, v1.0 (2022). Los modelos proceden de reconstrucciones basadas en TC y contienen estructuras de desfibrilación. La [ficha de regiones](https://zenodo.org/records/7253863/files/KCL_TorsoComputationalModels_Info.pdf?download=1) recoge los autores, las etiquetas y las conductividades del estudio. El [artículo de Qian y colaboradores](https://doi.org/10.1093/europace/euad146) describe la aplicación a desfibrilación. La [página del grupo](https://cemrg.co.uk/models/) distingue este recurso de otros conjuntos con ECG.

La [licencia CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) se conserva para los derivados de KCL. Las [atribuciones](mule/LICENCIAS.txt) detallan las transformaciones y el resto de licencias. El programa completo también incorpora la anatomía de Gerach bajo CC BY-NC 4.0. El registro de los autores originales no implica que hayan evaluado esta adaptación.

## Criterio de selección

Se analizaron los cinco ZIP de la misma versión. Se verificaron los MD5 del depósito y se registraron los SHA-256 en el CSV. La auditoría comprueba los índices, las coordenadas, las fibras, la presencia de las etiquetas necesarias y el volumen orientado de cada tetraedro. Para aristas de longitudes $\ell_j$ y volumen absoluto $V$ se calculó la razón media

$$
q=\frac{12(3V)^{2/3}}{\sum_{j=1}^6 \ell_j^2}.
$$

El valor 1 corresponde a un tetraedro regular. Se exigieron volúmenes positivos, percentil 1 de $q$ al menos 0,40, un máximo de 100 elementos por millón con $q<0,1$ y al menos 20 mm entre el miocardio y el plano axial de corte más cercano. Son criterios operativos de MULE-M. Las cinco mallas los cumplen y tienen 35 etiquetas. Todas contienen algunos elementos de baja calidad.

| Caso | Nodos | Tetraedros | P1 de q | Mediana de q | q < 0,1 por millón | Margen axial (mm) | Superficie pulmonar en el corte (%) |
|---|---:|---:|---:|---:|---:|---:|---:|
| **01** | 1 689 018 | 9 686 213 | 0,4701 | 0,8454 | 15,69 | **120,31** | **0,02238** |
| 02 | 1 821 408 | 10 367 256 | 0,4841 | **0,8560** | **10,32** | 79,39 | 0,09978 |
| 03 | 1 353 199 | 7 668 479 | 0,4797 | 0,8479 | 12,91 | 83,33 | 1,26272 |
| 04 | 1 623 948 | 9 166 617 | **0,4914** | 0,8503 | 15,27 | 54,58 | 1,83518 |
| 05 | 1 921 355 | 10 966 957 | 0,4651 | 0,8519 | 20,70 | 112,45 | 0,06563 |

El criterio decisivo fue minimizar la superficie pulmonar en los planos de truncamiento. En caso de empate se priorizan el mayor P1 y la menor frecuencia de $q<0,1$. Para la etiqueta 8 se retiran las caras internas por pares y se suman las áreas de los triángulos cuyos tres vértices distan menos de 0,01 mm de un mismo extremo axial. El porcentaje se normaliza por el área completa de la frontera pulmonar. En 01 son 58,09 de 259 576,67 mm². El margen axial es el mínimo de las dos distancias entre los extremos del miocardio y los del torso.

Esta elección prioriza la cobertura del dominio conductor después del control de calidad geométrica. El porcentaje mide la coincidencia con los planos de corte. No cuantifica el volumen pulmonar ausente, la fidelidad de la segmentación ni el error electrocardiográfico. El caso 02 sería preferible si se priorizara la mediana de calidad de los elementos originales. No hay un ECG simultáneo de referencia en esta comparación.

## Adaptación numérica

Se convierten las coordenadas de µm a mm y se aplica $(x,y,z)\mapsto(x,-y-150,z+100)$. Se refleja también la componente correspondiente de la fibra y se corrige la orientación de las superficies. La posición inicial mantiene el registro relativo del corazón, los pulmones, el esqueleto y la piel. Los desplazamientos de 08 y 09 son experimentos con el conductor fijo. Pueden introducir solapamientos con las regiones pulmonares.

- **Piel.** Se usa la intersección radial exterior de la etiqueta 2 en 117 planos y 148 direcciones. Se interpolan huecos angulares y se suaviza el radio. Las tapas artificiales tienen peso nulo en la referencia cutánea y quedan fuera del montaje.
- **Pulmones.** La etiqueta 8 determina los pulmones. La paridad de intersecciones se evalúa sobre las caras originales. El volumen discretizado a 12 mm es 4 318,27 mL frente a 4 279,36 mL en la malla de origen. La máscara pulmonar tiene tres componentes por vecindad de cara, dos de una sola celda. El conductor es conexo. La resolución no permite interpretar la topología fina.
- **Miocardio.** Las etiquetas 34 y 35 corresponden a los ventrículos y 20 y 23 a las aurículas. Se evalúa la pertenencia de los centroides en las fronteras originales. Se retiene la componente conexa mayor por compartimento. Se muestrean y cuantizan las fibras ventriculares. Los vectores auriculares son nulos. Se adopta una velocidad auricular uniforme en 08–09 y, para cada tensor de conductividad auricular, $\sigma_{\rm iso}=(\sigma_l+2\sigma_t)/3$. Esta hipótesis conserva la traza.
- **08 y 09.** El modelo de activación emplea una retícula cúbica centrada en el cuerpo de paso 3,2 mm con 30 996 nodos activos y 126 965 tetraedros. La fuente se integra con gradientes trilineales. El conductor de volúmenes finitos tiene 14 460 celdas, 2 499 pulmonares. Se aplican condiciones aislantes y potencial medio ponderado nulo en la superficie. Los diez contactos y las doce derivaciones se calculan por reciprocidad. Se resuelve directamente el campo en el instante visible.
- **10.** El bidominio y el conductor comparten el campo eléctrico en tetraedros lineales. El paso indicado se refiere a la retícula cardíaca. El torso es más grueso y los contactos interpolan cuatro nodos. La clasificación pulmonar procede de la máscara de 12 mm. Se mantienen los parámetros docentes de MULE-M, incluidos los valores efectivos de β. La sangre, el hueso, la piel y los restantes tejidos pasivos comparten la conductividad del fondo. Los dispositivos no se activan ni reciben una conductividad propia.
- **Representación.** El atlas superpone huesos y grandes vasos. La superficie cardíaca consta de 20 388 vértices y proyecta el voltaje desde cuatro vecinos del mismo compartimento auricular o ventricular. La distancia mediana al nodo más próximo es 1,32 mm y el máximo 10,85 mm antes de la transferencia adicional del bidominio. El potencial cutáneo se interpola sobre 17 318 vértices. La vista integrada aplica profundidad, iluminación y transparencia. La vista Piel sin isolíneas conserva la escala sin sombreado. Los controles ópticos no cambian los voltajes.
- **Compatibilidad.** El módulo 07 y los experimentos anteriores de 11–20 conservan sus anatomías. Si cambia la geometría se omiten los índices de electrodos y se usa el ápice local para el protocolo focal importado. Los módulos 08–10 comparten el montaje y sus CSV añaden `anatomy=KCL_01_v1.0`. Las posiciones de electrodos, los sitios de estimulación y las ramas rápidas son aproximaciones.

## Medidas de control

Los volúmenes son sumas de determinantes absolutos divididos por seis. Se excluyen las cavidades sanguíneas de ambos compartimentos musculares.

| Dominio | Nodos | Tetraedros | Pared ventricular (mL) | Pared auricular (mL) |
|---|---:|---:|---:|---:|
| Original, torso completo | 1 689 018 | 9 686 213 | 212,430 | 133,956 |
| 08–09, miocardio | 30 996 | 126 965 | 212,548 | 134,147 |
| 10, campo global, paso cardíaco 10 mm | 3 677 | 21 759 | 210,409 | 133,791 |
| 10, campo global, paso cardíaco 7,5 mm | 6 434 | 38 181 | 213,214 | 134,675 |

En el módulo 08, a 202 ms, la diferencia absoluta máxima entre el potencial directo y el obtenido por reciprocidad en los diez contactos fue de $1{,}32\cdot 10^{-8}$ mV o menos con los ajustes iniciales. Ambos métodos comparten discretización. Esta prueba verifica la coherencia interna.

| Modelo de 10 | Paso espacial (mm) | Paso temporal (ms) | Cruce AV (ms) | Inicio ventricular (ms) | Nodos auriculares activados en 800 ms | II pico a pico (mV) |
|---|---:|---:|---:|---:|---:|---:|
| Mitchell–Schaeffer | 10 | 1 | 156,0 | 223,4 | 616/616 | 0,501 |
| Mitchell–Schaeffer | 7,5 | 1 | 131,2 | 199,4 | 1255/1255 | 0,458 |
| Beeler–Reuter | 10 | 0,5 | 216,3 | 282,4 | 271/616 | 0,537 |
| Beeler–Reuter | 10 | 0,25 | 203,0 | 269,0 | 270/616 | 0,560 |
| Beeler–Reuter | 7,5 | 0,25 | 80,8 | 146,9 | 1255/1255 | 0,781 |

En todas estas simulaciones sinusales se activaron todos los nodos ventriculares. En Beeler–Reuter, manteniendo 0,25 ms, el inicio ventricular cambia unos 122 ms. La activación auricular incompleta a 10 mm exige cautela. El residuo algebraico relativo inferior a $3\cdot 10^{-12}$ en estos ensayos no acredita convergencia espacial. Los tiempos y amplitudes carecen de validación clínica. Los ejercicios posteriores con otros registros no validan KCL 01.

## Reproducción

Los cinco archivos `KCL_torso1.zip` a `KCL_torso5.zip` de [Zenodo](https://zenodo.org/records/7253863) se guardan en un directorio externo. El cálculo de referencia se realizó con Python 3.13.3, NumPy 2.2.5, SciPy 1.15.2 y Node.js 24.14. Los comandos se ejecutan en la raíz del paquete de código. El sitio estático ya contiene las reducciones y funciona sin descargar los originales.

> **Solo con el proyecto fuente.** Estos comandos requieren las herramientas de malla y los archivos originales de KCL. La distribución web permite [recalcular puntuaciones](GUIA.md#pesos) a partir de las tablas.
>
> **Source project only.** These commands require the mesh tools and original KCL files. Use the web distribution to [rescore the stored tables](GUIA.md#pesos).

```sh
python3 -B scripts/kcl_compare.py /ruta/a/los/cinco/zip
python3 -B scripts/kcl_mesh.py /ruta/a/los/cinco/zip
shasum -a 256 -c mule/datos.sha256
node --experimental-strip-types scripts/kcl_examples.mjs
node --experimental-strip-types --test tests/kcl.test.mjs
```

El cálculo geométrico utiliza semilla 42. Las versiones de las bibliotecas de triangulación, ordenamiento disperso y compresión pueden afectar a la identidad binaria. Los archivos empaquetados fijan una realización concreta.

## English

Modules 08–10 use case 01 of the [KCL Whole Torso Computational Models](https://doi.org/10.5281/zenodo.7253863), adapted under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The [audit CSV](results/kcl/comparison.csv) provides measurements and checksums for all five source meshes. All passed the laboratory's oriented volume, shape and axial clearance criteria. Case 01 minimised the fraction of lung surface coincident with the truncation planes (0.02238%) and had the greatest axial myocardial clearance (120.31 mm). Case 02 had the highest median tetrahedron quality. This ranking concerns domain coverage and mesh quality. It does not establish ECG accuracy.

The browser runs reduced geometries with the original relative pose. Modules 08–09 use 126,965 myocardial elements and a 12 mm finite-volume conductor. Module 10 couples a dynamic bidomain to a passive torso with 10 or 7.5 mm cardiac sampling. Lung tissue differs from background tissue. Ventricular fibres are sampled, while missing atrial directions are represented by isotropic conductivity with the same tensor trace. Electrode locations and pacing sites are approximate. The visual atlas and opacity controls leave calculations unchanged. Skin mode without contours displays unshaded potential. Imported settings use local electrode and focus indices when anatomies differ.

The tables report source and reduced wall volumes, atrioventricular timing, ventricular onset, atrial recruitment and lead II peak-to-peak voltage. With Beeler–Reuter at a fixed time step of 0.25 ms, only 270 of 616 atrial nodes activated on the 10 mm mesh, compared with all 1,255 on the 7.5 mm mesh. Ventricular onset differed by about 122 ms. Spatial convergence and clinical validation remain open. Modules 11–20 use KCL 01 by default and retain the earlier model in a separate session. The [comparison](COMPARACION.md) uses unrelated public ECGs and synthetic images. The commands above reproduce the audit, mesh preparation and numerical checks from the source distribution.
