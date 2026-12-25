# MULE-M 1.7.0 / Dirección de la integral bipolar en tejido ventricular acoplado

<a id="mule-m-152--dirección-de-la-integral-bipolar-en-tejido-ventricular-acoplado"></a>
<a id="mule-m-151--dirección-de-la-integral-bipolar-en-tejido-ventricular-acoplado"></a>
<a id="mule-m-150--dirección-de-la-integral-bipolar-en-tejido-ventricular-acoplado"></a>
<a id="mule-m-142--dirección-de-la-integral-bipolar-en-tejido-ventricular-acoplado"></a>

## Pregunta y alcance

En una derivación bipolar fija, ¿coincide el signo de la integral del pseudo-ECG con el hemisferio de menor APD90 media o con el que contiene el mínimo local? El visor permite invertir el polo de estimulación manteniendo fijo el sustrato. Presenta cuatro series de 44 latidos y un ensayo independiente con un gradiente fijo de GKr. Los resultados corresponden a una proyección axial de una esfera idealizada. No permiten reconstruir el vector espacial completo ni establecer una regla clínica.

La aplicación presenta datos archivados. Al reproducir una serie se avanza por sus registros. La velocidad solo afecta a la visualización. Para consultar el latido 44 de I desde +X se puede abrir ord.html?lang=es&pole=plus&case=I&beat=44. Los parámetros admiten minus o plus, B o I y enteros de 1 a 44. El mapa y la gráfica comparten marcador de activación. La comparación de series, los pares, los controles de malla y GKr tienen selectores propios.

El comparador de los 88 pares recuerda el latido, el polo de estimulación y el criterio de activación que elijas. Al abrir el acceso general, recupera la última selección si el navegador permite almacenar datos para esa dirección. La web y la copia local mantienen preferencias independientes. «Restablecer» borra la selección guardada y devuelve el comparador a −X, latido 44 y Reposo + 50 mV.

Para documentar una comparación, usa «Copiar enlace» en la cabecera. Los parámetros `pairPole`, `pairBeat` y `pairMarker` fijan la selección al abrir el enlace. Consultarlo deja intacta la preferencia guardada hasta que cambies un control del comparador. Sin conexión, abre la ruta copiada desde la carpeta que contiene `ord.html`.

Los enlaces a casos admiten `pairPole` (minus o plus), `pairBeat` (enteros de 1 a 44) y `pairMarker` (threshold o slope). Si se repite un parámetro se lee su primera aparición. El panel identifica los campos no válidos o repetidos e indica la selección que muestra. Para recuperar la última preferencia, utiliza el acceso general del menú lateral o de la guía.

## Modelo y estimulación

Se utilizó la variante endocárdica de O’Hara, Virág, Varró y Rudy (2011), con corriente rápida de sodio original y 41 variables de estado. [Artículo](https://doi.org/10.1371/journal.pcbi.1002061). [Fuente CellML](https://models.physiomeproject.org/w/andre/SAN-ORd/file/e65b98c32226f05047cd3ca5ed6bbf22919887a1/Ohara_Rudy_2011.cellml), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). El experimento acopla células e introduce perfiles espaciales de conductancia y permeabilidad.

La esfera tiene radio 20 mm. La difusión isotrópica de voltaje usa D = 0,12 mm²/ms y flujo normal nulo. Se estimula un casquete, x < −17 mm o x > 17 mm, con −40 µA/µF desde 5 hasta 6 ms. El ciclo dura 800 ms. Los electrodos permanecen en ±60 mm sobre X.

## Ensayo independiente de GKr

Con x en mm, el multiplicador relativo es GKr(x) = 1 − 0,10 tanh(x/4) / tanh(5). Vale 1,10 en −20 mm y 0,90 en +20 mm. Los factores de PCa y GKs son unitarios. Cada coordenada del estado inicial se interpola linealmente a partir de células preestimuladas con incrementos de GKr de 0,01. El estado inicial espacial es idéntico en ambos ensayos principales. Solo cambia el casquete estimulado. La preestimulación celular no garantiza la periodicidad del tejido.

Los dos ensayos principales tienen 40.226 anillos con h = 1/8 mm. El criterio previo elegía para el refinamiento el polo estimulado con menor media en su propio hemisferio. Se daba prioridad a −X en caso de dos candidatos o de ninguno. Solo −X enfrentó las predicciones y se repitió a h = 1/12 mm con 90.480 anillos. Los tres registros emplean el mismo integrador explícito, paso de voltaje de 0,010 ms y bloque iónico de 0,100 ms. Cada anillo mostró una activación y una recuperación.

Se exigió que Gₓ y los contrastes medios con ambos marcadores mantuvieran el signo y que cada magnitud fina superara el doble del cambio absoluto entre mallas. Las proyecciones por caras, contorno exterior y superficie esférica coincidieron en signo. El contraste en dos mallas evalúa la estabilidad del signo sin demostrar convergencia asintótica.

En −X la media menor se encuentra en el hemisferio estimulado. La predicción del polo opuesto sería +X. La integral negativa apunta hacia −X. Al estimular +X coinciden las dos predicciones. La inversión del estímulo altera el orden de las activaciones medias y la magnitud de Gₓ. El mínimo local también se encuentra en −X en los tres registros. Este ensayo discrimina las predicciones regional y de polo opuesto, pero no separa la media del mínimo. GKr puede modificar la duración, la forma y el área.

El archivo ord-gkr.csv incluye left y right como registros principales y fine como refinamiento. pace indica el signo del polo. outer y sphere representan proyecciones alternativas de área en mV·ms por flujo de contorno y extrapolación a la esfera. drift es la deriva fraccionaria entre principio y final. mean y slope describen duración por umbral y por pendiente. min y slopeMin son los respectivos mínimos. kr es el multiplicador relativo y rest el voltaje de reposo en mV. delta_rt, delta_ATd y los demás campos delta restan +X a −X. Para compartir el refinamiento se puede usar ord.html?lang=es&view=fine&krField=rt&krMarker=slope#gkr.

## Cuatro series de 44 latidos

B aproxima un campo de duraciones mediante un multiplicador de GKr limitado a [0,8, 1,2]. Con u = x/20 y r² = x² + ρ² en mm², el parámetro auxiliar es 150 + 5u − 16 𝟙(r < 19)(1 − r²/400)(1 + u). Este parámetro se transforma mediante una tabla de 451 objetivos y una curva celular de conductancia. El objetivo de duración procede de células aisladas de Mitchell–Schaeffer y equivale a APD90(τ) − APD90(150 ms). Cinco objetivos excedieron la tolerancia de 1 ms. Para I se multiplican PCa, GKr y GKs locales de B por 1 − 0,20f, 1 − 0,05f y 1 + 0,15f, con f = (u + 1)/2. Ninguna de las 729 ternas de conductancias cumplió los dos objetivos de forma en el ancla, cambios de −3 ± 0,3 mV en la meseta y de −450 ± 45 mV·ms en el área. Se seleccionó de manera exploratoria el menor error máximo normalizado. La intervención no reprodujo la inversión a polo fijo de la reconstrucción.

La interpolación bilineal parte de 7 niveles de conductancia y 9 fracciones de intervención, con 41 estados por combinación. B e I tienen historias de preestimulación propias. La comparación entre sustratos incluye esas diferencias de inicialización.

La malla de h = 0,125 mm contiene 40.226 anillos de volumen 2πρh². El paso de voltaje es 0,020 ms. Las compuertas se actualizan exponencialmente y las demás variables por punto medio, con paso fino cerca de la activación y bloques de 0,20 ms lejos de ella. Cada latido comienza en el estado terminal del anterior. La ventana común dura 35,2 s por serie. Incluye una sola vez los 12 primeros ciclos. La continuación utilizó los 41 estados al final del latido 12.

## Magnitudes y convenciones

V₀ es el voltaje local justo antes del estímulo y Vp el máximo local y P = Vp − V₀ la amplitud. AT es el cruce ascendente de V₀ + 50 mV. RT90 es el instante de cruce descendente de V₀ + 0,1 P tras el máximo, medido desde el inicio del ciclo. APD90 = RT90 − AT. El marcador alternativo ATd se sitúa en el punto medio del intervalo con la mayor pendiente ΔV/Δt entre los 5 y los 800 ms, incluido el pulso. Se conserva RT90 y se sustituye AT por ATd al calcular la duración.

La señal es e(t) = φ(+60 mm,t) − φ(−60 mm,t). Se calcula Gₓ = ∫₀ᵀ [e(t) − e(5 ms⁻)] dt por trapecios. La integral bruta omite la resta. El operador de caras W tiene κ = 0,5. Por linealidad Gₓ = Σᵢ Wᵢ Aᵢ, con Aᵢ = ∫₀ᵀ Vᵢ(t) dt − T V₀ᵢ. Un Gₓ positivo apunta a +X. Áreas uniformes y pesos de suma cero bastan para anular la integral. La igualdad de APD90 por sí sola no garantiza áreas iguales.

Para todo estadístico S se define ΔS = S(−X) − S(+X). Una Δ positiva indica que el valor menor está en +X. El paso 03 invierte el orden para la media de APD90 y conserva este orden para el mínimo. Se exige Gₓ × ΔS > 0 para la concordancia. Los ceros y empates no cuentan. Los signos se evalúan antes de redondear. Dentro de cada hemisferio las medias se ponderan por volumen. Un cuantil es el primer valor ordenado cuya fracción acumulada de volumen alcanza el nivel elegido.

## Archivos, mapas y controles

ord-beats.csv contiene las series B-1, B1, I-1 e I1. El sufijo −1 indica estímulo en −X y 1 en +X. gx y raw representan integrales corregida y bruta en mV·ms. Los sufijos Minus y Plus indican hemisferios. mean y min usan el umbral. atd y atdMin usan ATd. inner y atdInner restringen la media a r < 18 mm sin cambiar la derivación. q01, q05, q10, q25 y median son los percentiles 1, 5, 10, 25 y 50, con prefijo atdQ o atdMedian para la pendiente. Son análisis retrospectivos.

AT, ATd, rt, lag, amp y area recogen medias hemisféricas de tiempos, desfase ATd − AT, amplitud sobre el reposo y área corregida. Los tiempos se expresan en ms, la amplitud en mV y el área en mV·ms. peakX y peakRho localizan el anillo de APD90 mínima por umbral en mm. slopeX y slopeRho emplean la pendiente. lagMin y lagMax son extremos con signo. lag5Pct mide el porcentaje de volumen con desfase absoluto mayor de 5 ms. slopeDuringPulse cuenta los anillos con 5 ≤ ATd < 6 ms.

Los mapas representan cortes meridionales reflejados respecto a X. Cada bloque de 0,25 mm promedia por volumen hasta cuatro anillos, nueve en la malla fina de GKr. La sonda indica el centro del bloque, que puede estar parcialmente ocupado. Se redondean los tiempos y la amplitud a dos decimales, el área a unidades y el multiplicador de conductancia a cuatro decimales. Cada campo y marcador tiene una escala fija entre registros del mismo experimento. El símbolo del mínimo y las tablas usan la malla nativa.

En el archivo de sensibilidad hay 55 condiciones del primer latido a dominio completo, cada una con dos marcadores. Las 30 seleccionadas permiten comparar la ventana común, el refinamiento espacial, el paso temporal y la simetría angular. Las otras 25 también muestran concordancia de la media por ambos marcadores según las tablas de origen. Las mallas u y v ampliaron el diseño inicial. Se añadió w después de observar la discrepancia del mínimo basal en −X.

En ord-checks.csv se registran 30 controles del primer latido con dos lecturas cada uno. Siete configuraciones abarcan cuatro casos. La configuración w abarca B e I solo desde −X. p reutiliza el primer latido de las series. u y v comparan 1/12 y 1/16 mm con el mismo paso de voltaje de 0,00625 ms y bloque iónico de 0,10 ms, con difusión tardía estabilizada. w reduce a la mitad ambos pasos sobre v. El control axisimétrico ax usa los mismos pasos e integrador que sym4. Los controles sym4, asym4 y asym6 tienen 4, 4 y 6 sectores azimutales, h = 0,125 mm, paso de 0,010 ms y bloque de 0,20 ms. Los dos últimos multiplican el estímulo por 1 + 0,1(ρ/20)cos θ. La resolución angular es limitada y la suma axial puede ocultar diferencias entre sectores.

Con simetría, los ocho campos de sym4 coinciden con ax en cada sector. Con estímulo asimétrico, el rango angular local de APD90 por umbral alcanza 14,340 ms en asym6. Entre cuatro y seis sectores, la diferencia máxima a igual ángulo es 0,778 ms, aunque el cambio máximo de Gₓ es 0,00522 mV·ms.

APD90 y RT90_ATd identifican duraciones por umbral y pendiente. x, rho, r y sector localizan el mínimo global. dmin y dmean son los contrastes de mínimo y media. lag_at_min_minus y lag_at_min_plus dan el desfase en cada mínimo. En −X el mínimo por umbral cambia de lado entre u y v. En +X la menor media y el mínimo quedan en hemisferios opuestos en ambas mallas y con ambos marcadores, aunque cambia la posición del anillo. En I desde −X, en x = −16,53125 mm y ρ = 10,46875 mm, ATd pasó de 37,903 a 15,248 ms de v a w. AT cambió menos de 0,01 ms. Identificar la causa requiere trazas locales de corriente.

## Pares y descomposición

Para ord-pairs.csv se emparejan B e I por polo y ciclo. Cada diferencia se calcula como I − B. dG y dRaw comparan integrales corregida y bruta. ddAPD, ddSlope, ddRT y ddArea comparan contrastes hemisféricos de duración por umbral y pendiente, recuperación y área corregida. Gₓ aumenta en 88/88 pares. ΔAPD90 media disminuye en 87/88 con cada marcador. La excepción, primer latido desde −X, es sensible al refinamiento.

El control del primer latido desde −X compara las mallas u (1/12 mm) y v (1/16 mm) con paso de voltaje de 0,00625 ms y bloque iónico de 0,10 ms. Se resta el contraste hemisférico medio de B al de I en cada malla. Por umbral, la diferencia pasa de +0,012 a −0,009 ms. Por pendiente, de +0,012 a −0,010 ms. Esta comparación solo comprende ese latido y polo. El recuento 87/88 corresponde a las series de 1/8 mm.

La columna I − B y el cambio total de Gₓ se calculan antes de redondear. Por ello, la suma manual de las tres contribuciones mostradas puede diferir en 0,001 mV·ms del total.

En cada anillo D es la duración seleccionada, P = Vp − V₀ la amplitud y F = A/(D P) el área normalizada. Se parte de los factores de B y se sustituyen uno a uno por los de I. Se atribuye cada cambio del producto al factor reemplazado. Se promedian los seis órdenes de sustitución y se proyecta cada contribución con los mismos pesos W. La contribución de D se expresa como

Σᵢ Wᵢ (Dᵢᴵ − Dᵢᴮ) (2PᵢᴮFᵢᴮ + PᵢᴵFᵢᴮ + PᵢᴮFᵢᴵ + 2PᵢᴵFᵢᴵ) / 6.

Una permutación cíclica da las otras dos contribuciones. Los campos threshold o slope terminados en D, P o F expresan estos componentes en mV·ms. Error es su suma menos dG. El componente de amplitud tiene la mayor magnitud en los 88 pares para ambos marcadores. F incluye toda la forma de onda y depende de P y D. El reparto depende de la factorización elegida. No permite estimar efectos causales independientes.

maxRest, maxAT, maxAmp y maxAPD miden diferencias absolutas máximas por anillo con el umbral original. over…Pct mide el porcentaje de volumen por encima de 0,1 mV, 0,5 ms, 0,5 mV y 1 ms, respectivamente. Los máximos de activación y amplitud exceden las tolerancias en todos los pares y la duración en 71. Estas comparaciones son retrospectivas y dependientes.

## Periodicidad e interpretación

drift es la mayor variación fraccionaria absoluta respecto al valor previo entre ocho concentraciones de sodio, potasio y calcio en sus compartimentos. Se multiplica por 100 para expresarla en porcentaje. Se comparan el final de ciclo y el instante previo al estímulo si preCompared = 1. Los ciclos 1 y 13 carecen del par preestímulo y no cuentan para periodicidad. El 13 sí compara duración y reposo con el 12. dAPD y dRest son los cambios absolutos máximos de duración por umbral y reposo respecto al latido anterior. El selector de pendiente no altera el criterio de periodicidad.

Se requieren diez comparaciones completas consecutivas con drift < 0,0001, dAPD < 0,1 ms y dRest < 0,1 mV, captura y recuperación únicas, voltaje final bajo el umbral de recuperación o igual a él, estados finitos y concentraciones positivas. Ninguna de las 168 comparaciones completas cumple los tres umbrales simultáneamente.

La media, la mediana y el percentil 25 concuerdan con Gₓ en 176/176 con ambos marcadores. El mínimo y la recuperación media más temprana concuerdan en 0/176. El percentil 5 concuerda en 88/176 por umbral y 0/176 por pendiente. Se trata de cuatro trayectorias dependientes en adaptación. La menor media también queda al lado opuesto al estímulo en todas ellas.

En esta formulación la difusión actúa sobre el voltaje y la carga del estímulo se contabiliza en el potasio. Con L como operador de difusión sellado, Q como carga iónica equivalente por capacitancia incluidos los tampones y U = ∫₀ᵀ V dt, el balance semidiscreto exacto es L U = [V(T) − V(0)] − [Q(T) − Q(0)]. Si V y Q se repiten localmente y la integración es exacta, L U = 0. En una malla conexa U es constante. La integral bruta se anula y la corregida conserva −T W V₀. Las tolerancias operativas no garantizan ese cierre ni predicen el signo en régimen periódico.

Los CSV permiten contrastar las mediciones archivadas. El visor no contiene el integrador iónico, las series temporales nativas de voltaje ni los estados de reinicio.
