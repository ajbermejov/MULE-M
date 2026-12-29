'use strict';
const main=$('main');
const practice='&predict=1&zoom=early';
const answers=tr('La guía docente y la sección de investigación contienen las respuestas.','The instructor guide and research section contain the answers.');
function intro(){
 const home=page==='home';
 const txt=home?tr('¿Qué ocultan dos señales que coinciden en J* y a los 60 ms?','What can two signals that match at J* and 60 ms conceal?'):tr('¿Qué medimos en J*+60?','What do we measure at J*+60?');
 const z=STMeter.measure(STDATA.series['348'].ajustado);
 let full=false;
 main.innerHTML=`<div class="wrap hero"><div><div class="kicker">${home?badge+' · ST–T':tr('Práctica guiada · 15 minutos','Guided lesson · 15 minutes')}</div>
 <h1>${txt}</h1>
 <p class="sub">${tr('En estos dos tejidos simulados coinciden, al redondear, los niveles en J* y +60 ms y la pendiente media de +40 a +80 ms. Explora los primeros 120 ms y predice el orden de los máximos en una ventana de 450 ms.','The two simulated tissues match to the displayed precision at J* and +60 ms and in mean slope from +40 to +80 ms. Explore the first 120 ms and predict the order of the highest peaks in a 450 ms window.')}</p>
 <div class="inline" id="start"></div>
 <p class="muted">${answers}</p></div>
 <figure><div class="between">${legend}<small class="muted">${tr('Par 3 · Ajustada · 0,25 mm','Pair 3 · Fitted · 0.25 mm')}</small></div>
 <div id="preview"></div>
 <div class="mini"><label for="reading">${tr('Lectura','Reading')}</label><input id="reading" min="0" max="120" type="range" value="60" step="1" autocomplete="off"><output for="reading" id="timing"></output></div>
 <div class="between" id="live" aria-live="polite"></div>
 <div class="predict">
  <label for="prediction"><strong>${tr('¿Cuál alcanza antes su máximo desde su propio J*?','Which reaches its maximum sooner after its own J*?')}</strong></label>
  <select id="prediction" autocomplete="off">
   <option value="">${tr('Elige tu predicción','Choose a prediction')}</option>
   <option value="X">${tr('X primero','X first')}</option>
   <option value="Y">${tr('Y primero','Y first')}</option>
   <option value="same">${tr('A la vez','At the same time')}</option>
  </select>
  <button id="reveal" type="button" aria-pressed="false" aria-controls="preview predictionResult" autocomplete="off" disabled></button>
 </div>
 <p id="predictionResult" role="status"></p>
 <figcaption>${tr('J* se sitúa 12 ms después de la última activación de cada tejido. La banda verde cubre el intervalo de +40 a +80 ms. La predicción solo se conserva en esta página.','J* is set 12 ms after each tissue’s last activation. The green band spans +40 to +80 ms. Your prediction stays on this page only.')}</figcaption></figure></div>
 <div class="wrap bridge130"><div><div class="kicker">${tr('Nuevo · Estudio 130','New · Study 130')}</div><h2>${tr('Pon a prueba la medición','Put the measurement to the test')}</h2><p>${tr('Explora otras posiciones y modelos en cuatro experimentos. La sección de investigación incluye las soluciones.','Explore other positions and models in four experiments. The research section contains answers.')}</p></div>${cta('study',tr('Abrir el estudio','Open the study'),'outline')}</div>
 <div class="slab"><div class="wrap paths" id="steps"></div></div>
 <div class="wrap section"><div class="grid2"><div><h2>${tr('Qué se puede concluir','What can be concluded')}</h2><p>${tr('La secante mide el cambio medio con signo de la señal total. Estas simulaciones no separan la contribución de la onda T ni establecen el mejor instante de lectura en un ECG clínico.','The secant slope measures the signed mean rate of change of the total signal. These simulations do not isolate the T-wave contribution or establish the best reading time in a clinical ECG.')}</p></div>
 <div><h2>${tr('Recursos docentes','Teaching resources')}</h2><div class="inline">${link('student',words.student)}${link('teacher',words.teacher)}${link('evidence',tr('Método y datos','Methods and data'))}</div><p class="muted">${answers} ${tr('Las nuevas actividades están disponibles en español e inglés. El material histórico se conserva en inglés.','The new activities are available in Spanish and English. Historical material remains in English.')}</p></div></div></div>`;
 function paths(){
  const lab=full?'&zoom=all':practice;
  const more=(title,query)=>full?link('lab',title,'',query):`<small class="muted">${tr('Disponible al revelar las curvas','Available after you reveal the traces')}</small>`;
  $('start').innerHTML=home?cta('lab',tr('Abrir el laboratorio 1.12.0','Open laboratory 1.12.0'),'primary',lab)+link('edu',tr('Práctica de 15 min','15-minute lesson')):cta('student',words.student)+link('lab',tr('Abrir Medición','Open Measurement'),'',lab);
  $('steps').innerHTML=(home?[
   ['01 · '+words.lab,tr('Dos señales, tres medidas','Two signals, three measurements'),tr('Compara niveles y pendiente. Desplaza uno o ambos marcadores y prueba los filtros.','Compare levels and slope. Move one or both markers and test the filters.'),link('lab',tr('Medir el ST','Measure ST'),'',lab)],
   ['02 · '+tr('Tejido','Tissue'),tr('Del potencial celular al registro','From cells to the recording'),tr('Sigue el voltaje de membrana y los aportes de cada región a la señal exterior.','Follow membrane voltage and each region’s contribution to the external signal.'),more(tr('Explorar los mapas','Explore maps'),'&view=tissue')],
   ['03 · '+words.evidence,tr('Prueba de refutación','A test of robustness'),tr('Examina qué permanece y qué depende de la resolución. Incluye los resultados del ejercicio.','Examine which features persist as resolution changes. Includes exercise results.'),link('evidence',tr('Examinar la evidencia','Inspect evidence'))]
  ]:[
   ['01 · 7 min',tr('Predice y observa','Predict and observe'),tr('Compara J*, +40, +60 y +80. Calcula la secante y revela las curvas para comprobar tu predicción.','Compare J*, +40, +60 and +80. Calculate the secant, then reveal both traces to check your prediction.'),link('lab',tr('Abrir Medición','Open Measurement'),'',lab)],
   ['02 · 6 min',tr('Cambia una variable','Change one variable'),tr('Desplaza ambos marcadores +1 ms y luego solo el de Y. Reinicia y prueba ambos filtros. Después contrasta Vm y la señal exterior.','Move both markers by +1 ms, then shift Y only. Reset and try both filters. Then compare Vm and the external signal.'),more(tr('Explorar el tejido','Explore tissue'),'&view=tissue&field=vm')],
   ['03 · 2 min',tr('Intenta refutarlo','Try to disprove it'),tr('Conserva la sonda y cambia a 1/6 mm. Decide cuáles de tus observaciones se mantienen.','Keep the probe fixed and change to 1/6 mm. Decide which observations hold.'),more(tr('Probar la malla reservada','Test the held-out grid'),'&grid=72')]
  ]).map(([k,h,p,a])=>`<article><div class="kicker">${k}</div><h2>${h}</h2><p>${p}</p>${a}</article>`).join('');
 }
 const choice=$('prediction'), button=$('reveal'), reading=$('reading');
 const selected=()=>['X','Y','same'].includes(choice.value);
 function render(){
  const time=Number(reading.value);
  $('timing').value='+'+time+' ms';
  $('preview').innerHTML=drawChart(z,{compact:matchMedia('(max-width:660px)').matches,first:true,time,b:full?450:120,label:tr('Superposición de X e Y desde J*','X and Y overlaid from J*')});
  $('live').innerHTML=`<span class="tx">X &nbsp;${dec(z.X[time])} µV</span><span class="ty">Y &nbsp;${dec(z.Y[time])} µV</span>`;
 }
 function stage(){
  reading.max=full?'450':'120';
  choice.disabled=full;
  button.textContent=full?tr('Reiniciar predicción','Reset prediction'):tr('Registrar y revelar','Record and reveal');
  button.disabled=!full&&!selected();
  button.setAttribute('aria-pressed',String(full));
  if(full){
   const x=STMeter.peaks(z.X).max,y=STMeter.peaks(z.Y).max;
   const result=x===y?'same':x<y?'X':'Y';
   $('predictionResult').textContent=(result===choice.value?tr('Tu predicción coincide.','Your prediction matches.'):tr('Revisa tu predicción.','Revisit your prediction.'))+' '+tr(`Máximos desde el J* de cada tejido, X a +${x} ms e Y a +${y} ms.`,`Maxima relative to each tissue’s J* are at +${x} ms for X and +${y} ms for Y.`);
  }else{
   $('predictionResult').textContent='';
  }
  paths();render();
 }
 choice.value='';
 choice.onchange=()=>{button.disabled=!full&&!selected()};
 reading.oninput=render;
 button.onclick=()=>{
  if(!full&&!selected())return;
  full=!full;
  if(!full){reading.value='60';choice.value=''}
  stage();
  if(!full)choice.focus();
 };
 matchMedia('(max-width:660px)').addEventListener('change',render);
 stage();
}
function worksheet(){
 const student=page==='student';
 main.innerHTML=`<div class="intro"><div class="kicker">ST–T · 15 min · ${badge}</div><h1>${words[page]}</h1>
 <div class="inline">${cta('lab',student?tr('Predecir en el laboratorio','Predict in the laboratory'):words.lab,'primary',student?practice:'&zoom=all')}<button id="print">${tr('Imprimir','Print')}</button>${student?link('teacher',words.teacher):link('student',words.student)}</div>${student?`<p class="muted no-print">${answers}</p>`:''}</div>`+sheets[page][lang];
 $('print').onclick=()=>window.print();
}
function evidence(){
 const section=(a,b,c,d)=>`<section><h2>${tr(a,b)}</h2><p>${tr(c,d)}</p></section>`;
 main.innerHTML=`<div class="intro"><div class="kicker">${tr('Investigación abierta','Open research')} · ${badge}</div><h1>${tr('¿Qué identifica la pendiente del ST?','What does the ST slope identify?')}</h1>
 <p class="lead">${tr('Si dos tejidos coinciden en dos niveles y en la pendiente media, ¿tienen que coincidir también en su recuperación? Este experimento investiga qué información se pierde al resumir una curva.','If two tissues match in two levels and mean slope, must their recovery match too? This experiment asks what is lost when a curve is reduced to three numbers.')}</p>
 <div class="inline">${cta('lab',tr('Examinar los 18 contrastes','Inspect all 18 comparisons'),'primary','&view=validation')}${link('study',tr('Estudio 130 · otras sondas y modelos','Study 130 · other probes and models'))}<a href="#files">${tr('Datos y fuentes','Data and sources')} ↓</a></div></div>
 ${section('1. Demostración matemática','1. Mathematical demonstration','Sea F(t) = X(t) − Y(t). Igualar los voltajes en J* y +60 y la secante equivale a imponer F(0) = F(60) = 0 y F(80) = F(40). La última igualdad admite dos residuos no nulos. En el par 3 ajustado ambos son aproximadamente +0,238 µV.','Let F(t) = X(t) − Y(t). Matching the voltages at J* and +60 and the secant means F(0) = F(60) = 0 and F(80) = F(40). Both residuals in the last equality can be nonzero. They are about +0.238 µV each in fitted pair 3.')}
 <p>${tr('Se certificó por contracción, con aritmética racional sobre muestras archivadas y variando tres coordenadas de la sonda, que hay posiciones que satisfacen estas tres igualdades en cada par en la malla de 0,25 mm. Las lecturas que muestra el navegador usan los centros numéricos redondeados. La igualdad exacta no está demostrada para el tejido continuo.','A rational contraction argument on archived samples, varying three probe coordinates, certified positions satisfying all three equalities for each pair on the 0.25 mm grid. The browser displays rounded numerical centres. Exact equality has not been established for continuous tissue.')}</p>
 ${section('2. Simulación electrofisiológica','2. Electrophysiology simulation','Lámina endocárdica ORd de 12 × 8 mm en un baño homogéneo. Se parte de un estado basal común y se varían espacialmente las escalas de GKr y PCa. J* está 12 ms después de la última activación de cada brazo. El voltaje bipolar se refiere a la media de las primeras 25 muestras originales, anteriores a esta ventana. Los registros de desarrollo representan un primer ciclo transitorio.','A 12 × 8 mm endocardial ORd sheet in a homogeneous bath starts from a common baseline. GKr and PCa multipliers vary in space. J* is 12 ms after the last activation of each arm. The bipolar potential is referenced to the mean of the first 25 original samples preceding this window. The development recordings are transient first beats.')}
 <p>${tr('La intervención restaura GKr conservando PCa y compara la respuesta en +60 de X con la de Y. La magnitud de esa diferencia en las posiciones ajustadas es 3,806 y 1,969 µV, respectivamente para los pares 3 y 4. Cambiar la conductancia también puede cambiar el origen temporal.','The intervention restores GKr while retaining PCa and compares the responses of X and Y at +60. The absolute response differences at the fitted positions are 3.806 and 1.969 µV for pairs 3 and 4 respectively. Changing conductance may also change the time origin.')}</p>
 <div class="scroll" tabindex="0" role="region" aria-labelledby="morphologyTitle">
 <table id="morphology"><caption id="morphologyTitle">${tr('Dos pares × tres sondas por malla, sin filtro ni desplazamiento','Two pairs × three probes per grid, unfiltered with zero offsets')}</caption>
 <thead><tr><th scope="col">${tr('Malla','Grid')}</th><th scope="col">${tr('Tres márgenes','Three margins')}</th><th scope="col">${tr('Forma en X e Y','Shape in X and Y')}</th><th scope="col">${tr('Márgenes y forma','Margins and shape')}</th><th scope="col">${tr('Uso','Role')}</th></tr></thead>
 <tbody>
 <tr><th scope="row">${dec(.25,2)} mm</th><td>6 / 6</td><td>4 / 6</td><td>4 / 6</td><td>${tr('Desarrollo','Development')}</td></tr>
 <tr><th scope="row">${dec(.20,2)} mm</th><td>2 / 6</td><td>4 / 6</td><td>2 / 6</td><td>${tr('Ajuste conjunto','Joint fit')}</td></tr>
 <tr><th scope="row">1/6 mm</th><td>0 / 6</td><td>4 / 6</td><td>0 / 6</td><td>${tr('Reservada','Held out')}</td></tr>
 </tbody></table></div>
 <p>${tr('Los tres márgenes exigen d = máx(|F(0)|, |F(60)|) ≤ 0,10 µV, |g| ≤ 0,005 µV/ms y |s| ≥ 0,50 µV antes de redondear. Aquí g = [F(80) − F(40)]/40 y s = R<sub>X</sub> − R<sub>Y</sub>. Cada R resta del voltaje activo el del control con GKr restaurada. Ambos se leen a +60 desde su propio J*.','The three margins require d = max(|F(0)|, |F(60)|) ≤ 0.10 µV, |g| ≤ 0.005 µV/ms and |s| ≥ 0.50 µV before rounding. Here g = [F(80) − F(40)]/40 and s = R<sub>X</sub> − R<sub>Y</sub>. Each R subtracts the GKr-restored control voltage from the active voltage. Each is read at +60 from its own J*.')}</p>
 <p>${tr('La sonda C se fijó de antemano. Las otras posiciones se eligieron con la primera malla o con las dos primeras. Los recuentos son dependientes. En C las doce secantes son negativas. En la primera malla, C cumple los tres márgenes en ambos pares y falla la forma positiva en ambos tejidos.','Probe C was fixed in advance. The other positions were fitted on the first grid or on the first two grids. The counts are dependent. All twelve secant slopes at C are negative. On the first grid, C meets the three margins in both pairs and fails the positive shape criterion in both tissues.')}</p>
 <details id="shapeRule"><summary>${tr('Cómo reproducir el criterio de forma positiva','How to reproduce the positive shape criterion')}</summary>
 <p>${tr('Evalúa cada señal E por separado en µV, cada 1 ms desde su propio J*, sin filtro ni desplazamiento. Sea p el primer instante del máximo de 0 a 450 ms y H = E(p). Todos los extremos de los intervalos están incluidos. X e Y deben cumplir por separado todas las condiciones.','Evaluate each signal E separately in µV every 1 ms from its own J*, unfiltered with zero offset. Let p be the first time of the maximum from 0 to 450 ms and H = E(p). All interval endpoints are included. X and Y must each meet every condition.')}</p>
 <ol>
 <li>${tr('E(0) y E(60) superan 1. E(80) − E(40) supera 1.','E(0) and E(60) exceed 1. E(80) − E(40) exceeds 1.')}</li>
 <li>${tr('E(t) > 1 de 0 a p. Los 40 incrementos de 1 ms entre 40 y 80 son estrictamente positivos.','E(t) > 1 from 0 to p. All forty 1 ms increments between 40 and 80 are strictly positive.')}</li>
 <li>100 ≤ p ≤ 350 ms. H − E(80) > 5 µV.</li>
 <li>${tr('Para cada t de 80 a p, el máximo de E entre 80 y t menos E(t) no supera el 10 % de H.','For every t from 80 to p, the maximum of E from 80 to t minus E(t) is at most 10% of H.')}</li>
 <li>${tr('E(t) ≥ −0,10 H de 0 a 450 y |E(t)| ≤ 0,05 H de 425 a 450.','E(t) ≥ −0.10 H from 0 to 450 and |E(t)| ≤ 0.05 H from 425 to 450.')}</li>
 </ol>
 <p>${tr('Esta regla describe la señal total en muestras discretas. No separa una onda T ni se ha calibrado clínicamente.','This rule describes discrete samples of the total signal. It does not isolate a T wave and has no clinical calibration.')}</p></details>
 <p class="callout">${tr('Con la sonda ajustada del par 3, los máximos dominantes se separan 78 ms en las tres mallas, contados desde el J* de cada tejido. En X domina el primero y en Y el segundo. Esta separación no demuestra un retraso uniforme de la recuperación. Al refinar la malla, la coincidencia temprana se pierde en esta posición.','With the fitted probe in pair 3 the dominant peaks are 78 ms apart on all three grids, measured from each tissue’s own J*. The first peak dominates in X and the second in Y. This gap does not demonstrate a uniform delay in recovery. At this position the early match fails on finer grids.')}</p>
 <h3>${tr('Qué cambia al desplazar una sola marca','What changes when only one marker moves')}</h3>
 <p>${tr('En la malla de 0,25 mm sin filtro, lee X(t + δX) e Y(t + δY) desde los respectivos J*. Compara solo d y g. La respuesta s está disponible únicamente en condiciones nominales.','On the unfiltered 0.25 mm grid, read X(t + δX) and Y(t + δY) from the respective J* markers. Compare d and g only. The response contrast s is available only under nominal conditions.')}</p>
 <div class="scroll" tabindex="0" role="region" aria-labelledby="clockTitle">
 <table id="clockContrast"><caption id="clockTitle">${tr('Dos márgenes en seis comparaciones y d de la sonda ajustada del par 3','Two margins in six comparisons and d for fitted pair 3')}</caption>
 <thead><tr><th scope="col">δX</th><th scope="col">δY</th><th scope="col">${tr('Cumplen d y g','Meet d and g')}</th><th scope="col">d (µV)</th></tr></thead>
 <tbody><tr><th scope="row">0 ms</th><td>0 ms</td><td>6 / 6</td><td>≈ 0</td></tr>
 <tr><th scope="row">+1 ms</th><td>+1 ms</td><td>6 / 6</td><td>${dec(.074391,6)}</td></tr>
 <tr><th scope="row">0 ms</th><td>+1 ms</td><td>0 / 6</td><td>${dec(4.933807,6)}</td></tr>
 <tr><th scope="row">+1 ms</th><td>0 ms</td><td>0 / 6</td><td>${dec(4.859416,6)}</td></tr>
 <tr><th scope="row">−1 ms</th><td>−1 ms</td><td>2 / 6</td><td>${dec(.109676,6)}</td></tr></tbody></table></div>
 <p>${tr('Desplazar ambas marcas por igual conserva su separación. Cambiar una sola modifica la alineación. La sensibilidad depende también del sentido del cambio. Estas cifras no estiman el error de un lector clínico.','Equal shifts preserve the spacing between markers. Moving just one changes the alignment. Sensitivity also depends on the direction of the shift. These figures do not estimate a clinical reader’s error.')}</p>
 ${section('3. ¿Cuándo ayuda la pendiente?','3. When does slope help?','En una prueba ideal se reconoce el orden de dos formas conocidas con igual probabilidad y ruido blanco gaussiano independiente de 0,2 µV por muestra. En v72 de la fase V con la sonda C, añadir la secante a J* y +60 redujo el error del 43,67 % al 20,40 %. En los pares 3 y 4 en C a 0,25 mm, el error siguió próximo al azar, 49,95 % y 49,99 %. Es una tarea de ordenación de señales sintéticas.','An ideal observer identifies the order of two known templates with equal priors and independent Gaussian white noise of 0.2 µV per sample. In phase V case v72 at C, adding slope to J* and +60 cut error from 43.67% to 20.40%. Pairs 3 and 4 at C on the 0.25 mm grid remained near chance at 49.95% and 49.99%. This is a synthetic signal ordering task.')}
 <p>${tr('En una franja heterogénea independiente, la diferencia de voltaje cayó por debajo de 0,01 mV en el ciclo 564. Tras 2.000 ciclos el cambio escalado máximo de los estados aún era 8,48 veces el límite de 10⁻⁶. El estado periódico de los pares focales sigue sin demostrarse.','In a separate heterogeneous strip, the voltage difference fell below 0.01 mV at beat 564. After 2,000 beats the maximum scaled state change was still 8.48 times the 10⁻⁶ limit. Periodicity of the focal pairs remains unproven.')}</p>
 ${section('4. Hipótesis clínica pendiente','4. Open clinical hypothesis','Queda por comprobar, con trazados completos y lectores independientes, si registros con medidas tempranas similares difieren en su morfología tardía más de lo que explica la variabilidad de la medición. La sonda no equivale a V3. Ningún ejemplo cuantifica una fracción de T en pacientes ni establece una regla diagnóstica.','Full tracings and independent readers would be needed to test whether recordings with similar early measurements differ in late morphology by more than measurement variability. The probe is not equivalent to V3. No example quantifies a T-wave fraction in patients or establishes a diagnostic rule.')}
 <section id="files"><h2>${tr('Datos, métodos y procedencia','Data, methods and provenance')}</h2>
 <p>${tr('Descarga local. Las 36 señales son proyecciones dependientes de 12 simulaciones activas. Los CSV conservan el punto decimal y las columnas X e Y. El archivo de huellas identifica las entradas del cálculo de la fase VI.','Local downloads. The 36 traces are dependent projections of 12 active simulations. CSV files retain decimal points and X and Y labels. Source hashes identify the phase VI calculation inputs.')}</p>${downloads()}
 <p><a download href="${assets}datos/metodo.txt">${tr('Guía de reproducción y diccionario','Reproduction guide and dictionary')} ↓</a> · <a download href="${assets}datos/ruido.csv">${tr('Errores de orden','Ordering errors')} ↓</a> · <a download href="${assets}datos/periodo.csv">${tr('Evolución por ciclo','Beat history')} ↓</a></p>
 <p><a download href="${assets}datos/anexos.csv">${tr('Huellas de los anexos','Supplement hashes')} ↓</a> · <a href="${assets}datos/creditos.txt">${tr('Referencias de ORd y licencias','ORd references and licences')}</a> · <a href="${assets}st/motor.js" download>${tr('Código de medida','Measurement code')} ↓</a></p></section>`;
}
if(page==='home'||page==='edu')intro();else if(page==='evidence')evidence();else worksheet();
